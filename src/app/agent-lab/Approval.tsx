"use client";

import { useState } from "react";

const sample = [1, 2, 2, 4, 5, 7];
const baseline = 3;
const defaults = [4, 5, 6, 7, 8];
const misses = (seconds: number) => sample.filter(duration => duration > seconds).length;
const primary = "min-h-11 bg-[#174633] px-4 py-2 font-semibold text-white";
type Phase = "idle" | "review" | "applied" | "declined";
type Plan = { version: number; from: number; to: number };

function LookupResults({ before, after, applied }: { before: number; after: number; applied?: boolean }) {
  return <details className="my-4 border-y border-[#abb9ad]">
    <summary className="cursor-pointer py-3 font-semibold">{applied ? "Inspect replay results" : "Compare the six lookups"}</summary>
    <table className="mb-4 w-full table-fixed text-left text-sm tabular-nums">
      <caption className="pb-3 text-left">{applied ? "Synthetic replay" : "Projected outcomes"} · A lookup finishing exactly at the limit succeeds.</caption>
      <thead><tr className="border-b border-[#abb9ad]">
        <th scope="col" className="py-2">Lookup</th>
        <th scope="col">Duration</th><th scope="col">At {before}s</th><th scope="col">At {after}s</th>
      </tr></thead>
      <tbody>{sample.map((seconds, i) => <tr key={i} className="border-b border-[#d6ddd5]">
        <th scope="row" className="py-2 font-normal">#{i + 1}</th><td>{seconds}s</td>
        <td>{seconds <= before ? "Finished" : "Timed out"}</td>
        <td className={seconds > before && seconds <= after ? "font-semibold text-[#174633]" : ""}>
          {seconds <= after ? "Finished" : "Timed out"}
        </td>
      </tr>)}</tbody>
    </table>
  </details>;
}

export function Approval() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [active, setActive] = useState(baseline);
  const [plan, setPlan] = useState<Plan>({ version: 1, from: baseline, to: 8 });
  const [draft, setDraft] = useState(8);
  const [history, setHistory] = useState<string[]>([]);
  const revised = draft !== plan.to;
  const remaining = misses(active);

  function start() {
    setActive(baseline);
    setDraft(8);
    setPlan({ version: 1, from: baseline, to: 8 });
    setHistory(["Read six sample lookup times. Drafted plan 1 with one second of headroom above the slowest lookup."]);
    setPhase("review");
  }

  function review(target: number) {
    const version = plan.version + 1;
    setPlan({ version, from: active, to: target });
    setDraft(target);
    setHistory(previous => [...previous, `Drafted plan ${version}: ${active}s to ${target}s. Awaiting approval.`]);
    setPhase("review");
  }

  function decide(approve: boolean) {
    if (phase !== "review" || (approve && revised)) return;
    if (approve) setActive(plan.to);
    setHistory(previous => [...previous, approve
      ? `Approved plan ${plan.version}. Applied ${plan.to}s and replayed six requests: ${misses(plan.to)} timed out.`
      : `Declined the change. Kept the active ${active}s limit.`]);
    setPhase(approve ? "applied" : "declined");
  }

  const statuses = phase === "idle" ? ["Ready", "Queued", "Queued", "Queued"]
    : phase === "applied" ? ["Complete", "Complete", "Approved", "Complete"]
    : phase === "declined" ? ["Complete", "Complete", "Declined", "Stopped"]
    : ["Complete", revised ? "Edited" : "Complete", revised ? "Review edits" : "Waiting for you", "Blocked"];

  return <section aria-labelledby="approval-title" className="grid gap-8 border-t border-[#abb9ad] py-12 md:grid-cols-[.8fr_1.2fr] md:gap-16">
    <div>
      <h2 id="approval-title" className="font-display text-3xl font-semibold">Who approves the change?</h2>
      <p className="mt-3 max-w-prose">A booking lookup gives up after three seconds. Review the proposed fix and decide how long customers should wait.</p>
      <ol aria-label="Execution plan" className="my-5 max-w-md list-inside list-decimal divide-y divide-[#abb9ad]">
        {["Read sample logs", "Draft the patch", "Get human approval", "Apply and replay"].map((step, i) =>
          <li key={step} className="py-2">{step}<span className="float-right pl-2 font-semibold text-[#174633]">{statuses[i]}</span></li>)}
      </ol>
      <p className="text-sm">Browser sandbox · Six synthetic booking requests</p>
    </div>
    <div>
      <p className="border-b border-[#abb9ad] pb-3 font-semibold" role="status">Active booking timeout · {active} seconds</p>
      {phase === "idle" && <button className={primary + " mt-4"} onClick={start}>Read logs and draft a patch</button>}
      {phase === "review" && <>
        <p className="my-4">With the current limit, {remaining} of {sample.length} lookups time out.</p>
        <label className="block font-semibold" htmlFor="timeout">Proposed timeout</label>
        <select id="timeout" className="mt-1 min-h-11 border bg-white px-3 text-[#17201b]" value={draft} onChange={e => setDraft(Number(e.target.value))}>
          {defaults.filter(n => n > active).map(n => <option key={n} value={n}>{n} seconds</option>)}
        </select>
        <div aria-live="polite" className="my-4 bg-[#17201b] p-4 text-[#f5f6ee]">
          <p className="font-semibold">{revised ? "Unreviewed edit" : `Plan ${plan.version} · Paused for approval`}</p>
          <pre className="my-3 whitespace-pre-wrap text-sm">{`− booking_timeout: ${plan.from}s\n+ booking_timeout: ${draft}s`}</pre>
          <p>{draft >= 7 ? "Higher" : "Moderate"} wait-time risk. A stalled lookup could hold a customer for {draft - active} extra seconds. Projected timeouts fall from {remaining} to {misses(draft)} in this sample.</p>
        </div>
        <LookupResults before={plan.from} after={draft} />
        <div className="flex flex-wrap items-center gap-4">
          {revised ? <button className={primary} onClick={() => review(draft)}>Review revised plan</button>
            : <button className={primary} onClick={() => decide(true)}>Approve plan {plan.version} and replay</button>}
          <button className="min-h-11 underline" onClick={() => decide(false)}>Decline change</button>
        </div>
      </>}
      {(phase === "applied" || phase === "declined") && <div className="mt-4">
        <h3 className="text-xl font-semibold">{phase === "applied" ? "Replay complete" : "Change declined"}</h3>
        <p className="mt-1">{phase === "declined" ? `Execution stopped. The active limit is ${active} seconds.`
          : `Plan ${plan.version} ran at ${active} seconds. ${sample.length - remaining} of six lookups finished within the limit.`}</p>
        {phase === "applied" && <LookupResults before={plan.from} after={active} applied />}
        {phase === "applied" && remaining > 0 && <div className="mt-4 border-l-2 border-[#598868] pl-4">
          <p>The slowest lookup took {Math.max(...sample)} seconds. The workflow can draft a follow-up using that limit.</p>
          <button className="min-h-11 font-semibold underline" onClick={() => review(Math.max(...sample))}>Draft follow-up plan</button>
        </div>}
        <button className="mt-3 min-h-11 underline" onClick={start}>Start a fresh run</button>
      </div>}
      {history.length > 0 && <details className="mt-5 border-t border-[#abb9ad] pt-3"><summary className="cursor-pointer font-semibold">Decision history</summary>
        <ol className="mt-2 list-decimal space-y-2 pl-5">{history.map((line,i) => <li key={i}>{line}</li>)}</ol></details>}
    </div>
  </section>;
}
