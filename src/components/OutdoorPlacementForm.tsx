"use client";

import { useId, useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import styles from "@/app/home.module.css";

type Status = "idle" | "sending" | "sent" | "error";

const areas = [
  "I-95",
  "Florida's Turnpike",
  "I-595",
  "US-1",
  "Fort Lauderdale",
  "Las Olas",
  "Fort Lauderdale Beach",
  "Hollywood",
  "Aventura",
  "Design District",
  "Wynwood",
  "Downtown Miami",
  "Brickell",
  "South Beach",
  "Coconut Grove",
  "Coral Gables",
];

function RequiredMark() {
  return (
    <>
      <span className="sr-only"> (required)</span>
      <span aria-hidden="true"> *</span>
    </>
  );
}

export function OutdoorPlacementForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const areaListId = useId();
  const errorId = useId();
  const mail = `mailto:${site.email}?subject=${encodeURIComponent("Outdoor placement options")}`;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = event.currentTarget;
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
      <p className={styles.formStatus} role="status">
        Your placement request is with the team. An engineer will reply {site.responseTime.toLowerCase()}.
      </p>
    );
  }

  return (
    <form className={styles.placementForm} onSubmit={onSubmit} aria-labelledby="placement-options" noValidate={false}>
      <input type="hidden" name="inquiryType" value="outdoor" />
      <div className={styles.formGrid}>
        <label className={styles.field}>
          <span>Full name<RequiredMark /></span>
          <input name="name" required autoComplete="name" maxLength={120} />
        </label>
        <label className={styles.field}>
          <span>Work email<RequiredMark /></span>
          <input name="email" type="email" required autoComplete="email" maxLength={200} />
        </label>
        <label className={styles.field}>
          <span>Area<RequiredMark /></span>
          <input name="area" required list={areaListId} maxLength={160} placeholder="Brickell, I-95, Fort Lauderdale…" autoComplete="off" />
          <datalist id={areaListId}>
            {areas.map((area) => <option key={area} value={area} />)}
          </datalist>
        </label>
        <label className={styles.field}>
          <span>Budget range</span>
          <input name="budget" maxLength={120} placeholder="Your range, in your own words" autoComplete="off" />
        </label>
        <label className={`${styles.field} ${styles.fieldWide}`}>
          <span>Target dates<RequiredMark /></span>
          <input name="dates" required maxLength={160} placeholder="A launch week, a conference, or a date range" autoComplete="off" />
        </label>
      </div>

      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "error" && (
        <p id={errorId} className={styles.formError} role="alert">
          {error} You can also email{" "}
          <a href={mail}>{site.email}</a>.
        </p>
      )}

      <button className={styles.btn} type="submit" disabled={status === "sending"} aria-describedby={status === "error" ? errorId : undefined}>
        {status === "sending" ? "Sending…" : "Get placement options"}
      </button>
    </form>
  );
}
