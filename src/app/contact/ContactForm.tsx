"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { creativeKits } from "@/lib/creative-kits";

type Status = "idle" | "sending" | "sent" | "error";

const input =
  "mt-1.5 block w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-ink placeholder:text-muted/70 focus:border-sky focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky/20";

function FinancingFields() {
  return (
    <fieldset className="space-y-5">
      <legend className="mb-4 text-xl font-semibold text-ink">Your project</legend>
      <label className="block text-sm font-medium text-ink">
        What kind of project are you looking to finance?
        <textarea name="project" required maxLength={2000} rows={3} className={input}
          placeholder="For example, buying a rental property or renovating a duplex" />
      </label>
      <label className="block text-sm font-medium text-ink">
        How much total capital are you looking for? (optional)
        <input name="totalCapital" maxLength={80} className={input} placeholder="Estimated total in USD" />
      </label>
    </fieldset>
  );
}

function WorkflowFields() {
  return (
    <>
      <label className="block text-sm font-medium text-ink">
        What would you like to automate? <span className="text-sky">*</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="What manual process is costing your team the most time?"
          className={input}
        />
      </label>

      <details className="rounded-lg border border-line px-4 py-3">
        <summary className="cursor-pointer text-sm font-medium text-ink">Add company details <span className="font-normal text-muted">(optional)</span></summary>
        <div className="mt-4 space-y-4">
          <label className="block text-sm font-medium text-ink">Company<input name="company" autoComplete="organization" className={input} /></label>
          <label className="block text-sm font-medium text-ink">Direct phone<input name="phone" type="tel" autoComplete="tel" className={input} /></label>
          <label className="block text-sm font-medium text-ink">Current software<input name="stack" placeholder="e.g. QuickBooks, HubSpot, Google Workspace" className={input} /></label>
        </div>
      </details>
    </>
  );
}

function CreativeKitFields() {
  return (
    <>
      <label className="block text-sm font-medium text-ink">
        Which kit are you interested in? <span className="text-sky">*</span>
        <select name="kit" className={input} required defaultValue="">
          <option value="" disabled>Select a kit</option>
          {creativeKits.map((kit) => <option key={kit} value={kit}>{kit}</option>)}
        </select>
      </label>
      <label className="block text-sm font-medium text-ink">
        When do you need it? <span className="text-sky">*</span>
        <input name="timeline" className={input} required maxLength={160} placeholder="A date, a rough window, or Still deciding" />
      </label>
      <label className="block text-sm font-medium text-ink">
        What are you launching or promoting? (optional)
        <textarea name="message" className={input} maxLength={2000} rows={4} />
      </label>
    </>
  );
}

export function ContactForm({ financing = false, creative = false }: { financing?: boolean; creative?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6" role="status">
        <h3 className="text-lg font-semibold text-emerald-900">{financing ? "Your financing inquiry was sent" : creative ? "Your quote request was sent" : "Your evaluation request is received"}</h3>
        <p className="mt-1 text-sm text-emerald-800">
          {financing || creative ? "Our team will follow up using the email you provided." : `Your request is with our team. An engineer will review it and reply ${site.responseTime.toLowerCase()}.`}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-5" noValidate={false}>
      {financing && <>
        <input type="hidden" name="inquiryType" value="financing" />
        <FinancingFields />
      </>}
      <fieldset className="grid gap-5 sm:grid-cols-2">
        {financing && <legend className="mb-4 text-xl font-semibold text-ink">Your contact details</legend>}
        <label className="block text-sm font-medium text-ink">
          Full name <span className="text-sky">*</span>
          <input name="name" required autoComplete="name" className={input} />
        </label>
        <label className="block text-sm font-medium text-ink">
          {financing ? "Email address" : "Work email"} <span className="text-sky">*</span>
          <input name="email" type="email" required autoComplete="email" className={input} />
        </label>
        {financing && (
          <label className="block text-sm font-medium text-ink sm:col-span-2">
            Phone number (optional)
            <input name="phone" type="tel" autoComplete="tel" maxLength={40} className={input} />
          </label>
        )}
      </fieldset>

      {creative && <input type="hidden" name="inquiryType" value="creative-kit" />}
      {!financing && (creative ? <CreativeKitFields /> : <WorkflowFields />)}

      {/* Honeypot — hidden from people, catches bots */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "error" && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {error} You can also email us at{" "}
          <a className="font-semibold underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-lg bg-brand px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-deep disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : financing ? "Send financing inquiry" : creative ? "Request a creative kit quote" : "Request a Systems Evaluation"}
      </button>
    </form>
  );
}
