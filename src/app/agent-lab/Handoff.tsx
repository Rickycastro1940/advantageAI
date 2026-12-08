"use client";

import { useState } from "react";
import trace from "./verified.json";

const roles = [
  { name: "Frontend", action: "Publish the contract", description: "The review counter needs an integer from GET /queue. Its worker publishes the component and the field it expects." },
  { name: "Backend", action: "Start the endpoint", description: "The backend’s pending MCP read resolves. It serves the component and FastAPI endpoint, then announces the listening port." },
  { name: "DevOps", action: "Test the integration", description: "The verifier reads both events, requests the page and endpoint, and checks the response against the OpenAPI schema." },
];

export function Handoff() {
  const [index, select] = useState(0);
  const event = trace[index];
  return <section className="min-w-0">
    <h2 className="font-display text-3xl font-semibold">Three workers, one handoff</h2>
    <p className="mt-3">Inspect a recorded local run. Each worker reads the event it needs from a shared MCP server.</p>
    <fieldset className="mt-6">
      <legend className="mb-2 font-semibold">Inspect a worker</legend>
      <div className="flex flex-wrap gap-2">{roles.map((role, i) =>
        <button type="button" key={role.name} aria-pressed={i === index} onClick={() => select(i)}
          className="min-h-11 border border-[#47644e] px-3 aria-pressed:bg-[#174633] aria-pressed:text-white">{role.name}</button>
      )}</div>
    </fieldset>
    <div aria-live="polite" className="mt-4 border-l-4 border-[#598868] bg-[#17201b] p-5 text-[#f5f6ee]">
      <p className="text-sm text-[#bfddc6]">Event {event.sequence} of {trace.length} · {event.elapsed_ms} ms after startup</p>
      <h3 className="mt-2 text-xl font-semibold">{roles[index].action}</h3>
      <p className="mt-2">{roles[index].description}</p>
      <pre className="mt-4 overflow-x-auto border-t border-[#52675b] pt-3 text-sm">{JSON.stringify(event.payload, null, 2)}</pre>
    </div>
    <details className="mt-4"><summary className="cursor-pointer font-semibold underline underline-offset-4">Run the workers locally</summary>
      <p className="mt-3">The observer prints each handoff as it arrives. Use one runner or launch each worker in its own terminal.</p>
      <a className="mt-2 inline-block underline" href="https://github.com/Rickycastro1940/advantageAI/tree/preview/handoff-and-approval/examples/agent-handoff">Open the runnable example</a>
    </details>
  </section>;
}
