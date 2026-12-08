"""Ephemeral event log shared by three local worker processes."""
import asyncio
from time import monotonic

from mcp.server.fastmcp import FastMCP

bus = FastMCP("Advantage handoff", stateless_http=True, json_response=True)
started = monotonic()
events = []
changed = asyncio.Condition()


@bus.tool()
async def publish(stage: str, payload: dict) -> dict:
    """Append a stage once, in workflow order. Identical retries are safe."""
    stages = ["contract", "endpoint", "verified"]
    async with changed:
        for event in events:
            if event["stage"] == stage:
                if event["payload"] != payload:
                    raise ValueError("Conflicting retry")
                return event
        if len(events) >= len(stages) or stage != stages[len(events)]:
            raise ValueError("Unexpected stage")
        event = {"sequence": len(events) + 1, "stage": stage, "elapsed_ms": round((monotonic() - started) * 1000), "payload": payload}
        events.append(event)
        changed.notify_all()
        return event


@bus.tool()
async def receive(stage: str) -> dict:
    """Wait for an event, including events published before this call."""
    async with changed:
        await asyncio.wait_for(changed.wait_for(
            lambda: any(event["stage"] == stage for event in events)
        ), timeout=20)
        return next(event for event in events if event["stage"] == stage)


app = bus.streamable_http_app()
