const CHAT_URL = "https://advantage-ai-solutions-api.vercel.app/chat";
const MAX_BODY_BYTES = 8192;

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return Response.json({ error: "Expected JSON." }, { status: 415 });
  }

  const reader = request.body?.getReader();
  if (!reader) return Response.json({ error: "Missing question." }, { status: 400 });

  const bytes = new Uint8Array(MAX_BODY_BYTES);
  let size = 0;
  let message: string;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (size + value.byteLength > bytes.length) {
        void reader.cancel().catch(() => undefined);
        return Response.json({ error: "Request is too large." }, { status: 413 });
      }
      bytes.set(value, size);
      size += value.byteLength;
    }
    const body: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size)));
    const text = (body as { message?: unknown } | null)?.message;
    if (typeof text !== "string" || text.trim().length < 3 || text.trim().length > 1000) {
      return Response.json({ error: "Enter a question between 3 and 1,000 characters." }, { status: 400 });
    }
    message = text.trim();
  } catch {
    return Response.json({ error: "Invalid question." }, { status: 400 });
  }

  try {
    const upstream = await fetch(CHAT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
      redirect: "error",
    });
    if (!upstream.ok) throw new Error("Assistant request failed");
    return Response.json(await upstream.json(), { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Assistant temporarily unavailable." }, { status: 502 });
  }
}
