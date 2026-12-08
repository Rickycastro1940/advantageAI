import Link from "next/link";
import { Container } from "@/components/ui";
import { Telemetry } from "./Telemetry";
import receipt from "./verified.json";

export const metadata = { title: "Agent workflow demos | Advantage AI Solutions", alternates: { canonical: "/agent-lab" } };

export default function AgentLab() {
  return <div className="bg-[#f5f6ee] text-[#17201b]">
    <header className="bg-[#17201b] py-12 text-[#f5f6ee] md:py-20"><Container>
      <Link href="/#capabilities" className="underline underline-offset-4">AI consulting</Link>
      <h1 className="mt-6 max-w-[18ch] font-display text-4xl font-semibold leading-tight md:text-6xl">See how agents share the work.</h1>
      <p className="mt-4 max-w-prose">Follow a booking error from first signal to report. Then see how three workers agree on what a dashboard should show.</p>
    </Container></header>
    <Container className="grid gap-12 py-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
      <section className="min-w-0"><h2 className="font-display text-3xl font-semibold">Find the booking spike</h2>
        <p className="mt-3">Run a question against six hours of synthetic booking data. The router chooses which workers to call.</p><Telemetry />
      </section>
      <section className="min-w-0"><h2 className="font-display text-3xl font-semibold">A dashboard handoff</h2>
        <p className="mt-3">Recorded local run. Three separate processes exchanged updates through one MCP server.</p>
        <ol className="mt-6 space-y-5 border-l-2 border-[#42785a] pl-5">
          <li><h3 className="font-semibold">Frontend requests a count</h3><p>The queue display needs a whole number of pending reviews. It publishes that requirement.</p></li>
          <li><h3 className="font-semibold">Backend supplies the endpoint</h3><p>A waiting worker reads the contract, starts a FastAPI endpoint, and publishes its address.</p></li>
          <li><h3 className="font-semibold">DevOps checks the handoff</h3><p>The worker checks the page, API schema, and live response.</p></li>
        </ol>
        <details className="mt-6 border-y border-[#abb9ad] py-4"><summary className="cursor-pointer font-semibold">Inspect the verified response</summary>
          <p className="mt-3">GET /queue · HTTP {receipt.payload.status} · {receipt.payload.schema}</p>
          <pre className="mt-2 bg-[#17201b] p-4 text-[#d3e9d7]">{JSON.stringify({pending: receipt.payload.pending}, null, 2)}</pre>
        </details>
      </section>
    </Container>
  </div>;
}
