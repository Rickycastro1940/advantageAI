"use client";

import { useState } from "react";

const durations = [1, 2, 2, 4, 5, 7];
const baseline = 3;
const proposed = 8;
const timeouts = (limit: number) => durations.filter(seconds => seconds > limit).length;
const primary = "min-h-11 bg-[#174633] px-4 py-2 font-semibold text-white";
type Phase = "idle" | "review" | "applied" | "declined";

export function Approval() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [draft, setDraft] = useState(proposed);
  const [reviewed, setReviewed] = useState(proposed);
  const [active, setActive] = useState(baseline);
  const revised = draft !== reviewed;

  function start() {
    setDraft(proposed);
    setReviewed(proposed);
    setActive(baseline);
    setPhase("review");
  }

  return <section aria-labelledby="approval-title" className="grid gap-8 border-t border-[#abb9ad] py-12 md:grid-cols-[.8fr_1.2fr] md:gap-16">
    <div>
      <h2 id="approval-title" className="font-display text-3xl font-semibold">Who approves the change?</h2>
      <p className="mt-3 max-w-prose">A booking lookup stops after three seconds. Let the workflow read six synthetic requests and draft a fix. You decide how long customers should wait.</p>
      <p className="mt-4 text-sm">Browser sandbox · Changes last for this run.</p>
    </div>
    <div>
      <p className="border-b border-[#abb9ad] pb-3 font-semibold">Active booking timeout · {active} seconds</p>
      {phase === "idle" && <button className={primary + " mt-4"} onClick={start}>Read logs and draft a patch</button>}
      {phase === "review" && <>
        <p className="mt-4">The sample requests took {durations.join(", ")} seconds. At the current limit, {timeouts(active)} of {durations.length} time out.</p>
        <label className="mt-4 block font-semibold" htmlFor="timeout">Proposed timeout</label>
        <select id="timeout" className="mt-1 min-h-11 border bg-white px-3 text-[#17201b]" value={draft} onChange={e => setDraft(Number(e.target.value))}>
          {[4, 5, 6, 7, 8].map(n => <option key={n} value={n}>{n} seconds</option>)}
        </select>
        <div aria-live="polite" className="my-4 bg-[#17201b] p-4 text-[#f5f6ee]">
          <p className="font-semibold">{revised ? "Draft edited · review required" : "Paused for approval"}</p>
          <pre className="my-3 whitespace-pre-wrap text-sm">{`− booking_timeout: ${active}s\n+ booking_timeout: ${draft}s`}</pre>
          <p>{draft >= 7 ? "Higher" : "Moderate"} wait-time risk. A stalled lookup could hold a customer for {draft - active} extra seconds. Replaying the sample predicts {timeouts(draft)} timeouts.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {revised ? <button className={primary} onClick={() => setReviewed(draft)}>Review revised plan</button>
            : <button className={primary} onClick={() => { setActive(reviewed); setPhase("applied"); }}>Approve and replay sample</button>}
          <button className="min-h-11 underline underline-offset-4" onClick={() => setPhase("declined")}>Decline change</button>
        </div>
      </>}
      {(phase === "applied" || phase === "declined") && <div className="mt-4" role="status">
        <h3 className="text-xl font-semibold">{phase === "applied" ? "Approved patch applied" : "Change declined"}</h3>
        <p className="mt-1">{phase === "applied"
          ? `The workflow resumed with your ${active}-second limit and replayed all six requests. Timeouts fell from ${timeouts(baseline)} to ${timeouts(active)}.`
          : "The workflow stopped before applying the patch. The three-second limit is still active."}</p>
        <button className="mt-3 min-h-11 underline underline-offset-4" onClick={start}>Start a fresh run</button>
      </div>}
    </div>
  </section>;
}
