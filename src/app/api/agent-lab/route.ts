import initSqlJs from "sql.js/dist/sql-asm.js";
import { getVercelOidcToken } from "@vercel/oidc";
import { unstable_cache } from "next/cache";
import { questions, type Sample, type Step } from "@/lib/telemetry-demo";

const intents = ["report", "chart", "investigate"] as const;
type Intent = typeof intents[number];

const classify = unstable_cache(async (index: number): Promise<Intent> => {
  const token = process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN || await getVercelOidcToken();
  const response = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "recursive/flint-v1.1", max_tokens: 300, temperature: 0,
      messages: [
        { role: "system", content: "Return one word. report for a written summary, chart for a plot, investigate for identifying an anomalous hour." },
        { role: "user", content: questions[index] },
      ],
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) {
    console.warn("Agent lab gateway status", response.status);
    throw new Error("Router unavailable");
  }
  const choice = (await response.json()).choices?.[0]?.message?.content?.trim().toLowerCase();
  if (!intents.includes(choice)) throw new Error("Unknown route");
  return choice;
}, ["telemetry-intent-v1"], { revalidate: 86400 });

async function analyze(): Promise<Sample[]> {
  const SQL = await initSqlJs();
  const db = new SQL.Database();
  try {
    db.run("CREATE TABLE bookings (hour TEXT, attempts INTEGER, failures INTEGER)");
    const counts = [[90, 1], [100, 1], [125, 2], [100, 14], [120, 2], [110, 1]];
    counts.forEach(([attempts, failures], i) => {
      db.run("INSERT INTO bookings VALUES (?, ?, ?)", [String(9 + i).padStart(2, "0") + ":00", attempts, failures]);
    });
    const [result] = db.exec("SELECT hour, ROUND(100.0 * SUM(failures) / SUM(attempts), 1) FROM bookings GROUP BY hour ORDER BY hour");
    return result.values.map(([hour, rate]) => ({ hour: String(hour), rate: Number(rate) }));
  } finally {
    db.close();
  }
}

function visualize(samples: Sample[]): Step {
  return { worker: "Visualization", message: "Booking errors as a percentage of attempts, by hour.", samples };
}

function report(chart: Step, flagged: Sample[]): Step {
  return { worker: "Report generator", message: flagged.length
    ? `Across ${chart.samples?.length} hours, ${flagged.length} crossed the 5% review threshold. Check booking logs for ${flagged.map(s => s.hour).join(", ")} before assigning a cause.`
    : "All sampled hours stayed below the review threshold." };
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const index = body?.question;
  if (!Number.isInteger(index) || index < 0 || index >= questions.length) {
    return Response.json({ error: "Choose a sample question." }, { status: 400 });
  }
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const emit = (step: Step) => controller.enqueue(encoder.encode(JSON.stringify(step) + "\n"));
      try {
        let intent: Intent;
        let source = "Language model";
        try {
          intent = await classify(index);
        } catch {
          intent = intents[index];
          source = "Preset route (model unavailable)";
        }
        emit({ worker: "Router", message: `${source} · ${intent}` });
        const samples = await analyze();
        const flagged = samples.filter(sample => sample.rate >= 5);
        emit({ worker: "Data analyst", message: flagged.map(s => `${s.hour} reached ${s.rate}% booking errors.`).join(" ") || "No hourly rate reached 5%." });
        if (intent !== "investigate") {
          const chart = visualize(samples);
          emit(chart);
          if (intent === "report") emit(report(chart, flagged));
        }
      } catch {
        emit({ worker: "Run interrupted", message: "The analysis could not finish. Please try again." });
      } finally {
        controller.close();
      }
    },
  });
  return new Response(stream, { headers: { "Content-Type": "application/x-ndjson", "Cache-Control": "no-store" } });
}
