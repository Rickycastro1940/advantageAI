import Link from "next/link";
import { Container } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { Telemetry } from "./Telemetry";
import { Handoff } from "./Handoff";
import { Approval } from "./Approval";

export const metadata = pageMetadata({
  title: "Agent workflow demos",
  description:
    "See how agents share the work. Follow a booking error from first signal to report, inspect a shared queue, and decide whether to approve a booking change.",
  path: "/agent-lab",
});

export default function AgentLab() {
  return <div className="bg-[#f5f6ee] text-[#17201b]">
    <header className="bg-[#17201b] py-12 text-[#f5f6ee] md:py-20"><Container>
      <Link href="/#consulting" className="underline underline-offset-4">AI consulting</Link>
      <h1 className="mt-6 max-w-[18ch] font-display text-4xl font-semibold leading-tight md:text-6xl">See how agents share the work.</h1>
      <p className="mt-4 max-w-prose">Follow a booking error from first signal to report. Inspect a shared work queue, then decide whether to approve a booking change.</p>
    </Container></header>
    <Container className="grid gap-12 py-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
      <section className="min-w-0"><h2 className="font-display text-3xl font-semibold">Find the booking spike</h2>
        <p className="mt-3">Run a question against six hours of synthetic booking data. The router chooses which workers to call.</p><Telemetry />
      </section>
      <Handoff />
    </Container>
    <Container><Approval /></Container>
  </div>;
}
