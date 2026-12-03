import { answerFromWebsite } from "./website-answers";

const assistantUrl = "https://advantage-ai-solutions-api.vercel.app/chat";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const message = body && typeof body === "object" && "message" in body &&
    typeof body.message === "string" ? body.message.trim() : "";

  if (message.length < 3 || message.length > 1000) {
    return Response.json({ error: "Enter a question between 3 and 1,000 characters." }, { status: 400 });
  }

  const websiteAnswer = answerFromWebsite(message);
  if (websiteAnswer) {
    return Response.json(websiteAnswer, { headers: { "Cache-Control": "no-store" } });
  }

  try {
    const upstream = await fetch(assistantUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    });
    if (upstream.ok) {
      return Response.json(await upstream.json(), { headers: { "Cache-Control": "no-store" } });
    }
  } catch {
    return Response.json({ error: "Service assistant unavailable." }, { status: 502 });
  }

  return Response.json({ error: "Service assistant unavailable." }, { status: 502 });
}
