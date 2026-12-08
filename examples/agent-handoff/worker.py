"""Run one role against a shared, local MCP endpoint."""
import argparse
import asyncio
import json
import socket

import httpx
import uvicorn
from fastapi import FastAPI
from fastapi.responses import HTMLResponse
from mcp import ClientSession
from mcp.client.streamable_http import streamable_http_client
from pydantic import BaseModel


class QueueStatus(BaseModel):
    pending: int


async def run(role, url):
    async with streamable_http_client(url) as (reader, writer, _):
        async with ClientSession(reader, writer) as session:
            await session.initialize()

            async def call(tool, **args):
                result = await session.call_tool(tool, args)
                if result.isError:
                    raise RuntimeError(result.content[0].text)
                return json.loads(result.content[0].text)

            if role == "frontend":
                await call("publish", stage="contract", payload={
                    "path": "/queue", "field": "pending", "type": "integer",
                    "html": """<label>Pending reviews <output id="count">Loading</output></label>
<script type="module">
const response = await fetch("/queue");
const {pending} = await response.json();
document.querySelector("#count").textContent = pending;
</script>"""
                })
            elif role == "backend":
                spec = (await call("receive", stage="contract"))["payload"]
                app = FastAPI()

                @app.get("/", response_class=HTMLResponse)
                def dashboard():
                    return spec["html"]

                @app.get(spec["path"], response_model=QueueStatus)
                def queue():
                    return {spec["field"]: 3}

                server = uvicorn.Server(uvicorn.Config(app, log_level="warning"))
                with socket.socket() as sock:
                    sock.bind(("127.0.0.1", 0))
                    task = asyncio.create_task(server.serve(sockets=[sock]))
                    try:
                        while not server.started:
                            if task.done():
                                await task
                                raise RuntimeError("Endpoint stopped before startup")
                            await asyncio.sleep(.02)
                        await call("publish", stage="endpoint", payload={"port": sock.getsockname()[1]})
                        await call("receive", stage="verified")
                    finally:
                        server.should_exit = True
                        await task
            else:
                spec = (await call("receive", stage="contract"))["payload"]
                port = (await call("receive", stage="endpoint"))["payload"]["port"]
                async with httpx.AsyncClient(base_url=f"http://127.0.0.1:{port}") as http:
                    page = (await http.get("/")).raise_for_status()
                    if page.text != spec["html"]:
                        raise ValueError("Frontend artifact mismatch")
                    schema = (await http.get("/openapi.json")).raise_for_status().json()
                    model = schema["paths"][spec["path"]]["get"]["responses"]["200"]["content"]["application/json"]["schema"]["$ref"].split("/")[-1]
                    declared = schema["components"]["schemas"][model]["properties"][spec["field"]]
                    response = (await http.get(spec["path"])).raise_for_status()
                value = response.json()[spec["field"]]
                if declared["type"] != spec["type"] or type(value) is not int:
                    raise ValueError("Response did not match the UI contract")
                event = await call("publish", stage="verified", payload={
                    "status": response.status_code, "pending": value, "schema": declared["type"]
                })
                print(json.dumps(event))


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("role", choices=["frontend", "backend", "devops"])
    parser.add_argument("url")
    args = parser.parse_args()
    asyncio.run(run(args.role, args.url))
