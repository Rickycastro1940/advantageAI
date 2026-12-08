"use client";

import { useState } from "react";
import { questions, type Step } from "@/lib/telemetry-demo";

export function Telemetry() {
  const [question, select] = useState(0);
  const [steps, setSteps] = useState<Step[]>([]);
  const [busy, setBusy] = useState(false);
  async function run() {
    setBusy(true);
    setSteps([]);
    try {
      const response = await fetch("/api/agent-lab", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question }) });
      if (!response.ok || !response.body) throw new Error();
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let pending = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const lines = (pending + value).split("\n");
        pending = lines.pop() || "";
        for (const line of lines) {
          const step: Step = JSON.parse(line);
          setSteps(previous => [...previous, step]);
        }
      }
    } catch {
      setSteps(previous => [...previous, { worker: "Connection interrupted", message: "Run the sample again." }]);
    } finally {
      setBusy(false);
    }
  }
  return <div className="mt-6">
    <label htmlFor="sample" className="block font-semibold">Choose a question</label>
    <select id="sample" value={question} disabled={busy} onChange={e => { select(Number(e.target.value)); setSteps([]); }} className="mt-2 w-full max-w-full whitespace-normal rounded-sm border bg-white p-3 text-[#17201b]">
      {questions.map((q, i) => <option key={q} value={i}>{q}</option>)}
    </select>
    <button onClick={run} disabled={busy} className="mt-4 bg-[#174633] px-5 py-3 font-semibold text-white disabled:opacity-70">{busy ? "Running…" : "Run analysis"}</button>
    <div aria-live="polite">
      {steps.map(step => <section key={step.worker} className="mt-5 border-t border-[#abb9ad] pt-3">
        <h3 className="font-semibold">{step.worker}</h3><p>{step.message}</p>
        {step.samples && <ul aria-label="Hourly booking error rates" className="mt-3 space-y-1">
          {step.samples.map(s => <li key={s.hour} className="grid grid-cols-[4rem_1fr_4rem] items-center gap-2 tabular-nums">
            <span>{s.hour}</span><span className="h-2 bg-[#d7dfd4]"><span className="block h-full bg-[#276044]" style={{width: (s.rate / Math.max(...step.samples!.map(row => row.rate)) * 100) + "%"}} /></span><span>{s.rate}%</span>
          </li>)}
        </ul>}
      </section>)}
    </div>
  </div>;
}
