"""Read the bus as events arrive, retaining a portable transcript for the site."""
import asyncio
import json
import sys
from mcp import ClientSession
from mcp.client.streamable_http import streamable_http_client


async def observe(url):
    trace = []
    async with streamable_http_client(url) as (reader, writer, _):
        async with ClientSession(reader, writer) as session:
            await session.initialize()
            for stage in ("contract", "endpoint", "verified"):
                result = await session.call_tool("receive", {"stage": stage})
                if result.isError:
                    raise RuntimeError(result.content[0].text)
                event = json.loads(result.content[0].text)
                payload = event["payload"].copy()
                if stage == "contract":
                    payload.pop("html")  # Omit component source from the public receipt.
                trace.append({**event, "payload": payload})
                print(f'{event["elapsed_ms"]} ms  {stage}  {json.dumps(payload)}',
                      file=sys.stderr, flush=True)
    return trace


if __name__ == "__main__":
    print(json.dumps(asyncio.run(observe(sys.argv[1])), indent=2))
