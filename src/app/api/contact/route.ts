import { NextResponse } from "next/server";
import { site } from "@/lib/site";
import { creativeKits } from "@/lib/creative-kits";

/**
 * Contact form handler.
 * Delivers submissions by email through Resend (https://resend.com) when these
 * environment variables are set in Vercel:
 *   RESEND_API_KEY     – API key from Resend
 *   CONTACT_TO_EMAIL   – inbox that receives leads
 *   CONTACT_FROM_EMAIL – verified sender, e.g. "Website <leads@advantageaisolutions.pro>"
 */

const MAX = { name: 120, email: 200, phone: 40, company: 160, stack: 400, message: 5000 };

function clean(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bots fill the hidden field — pretend success.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const financing = body.inquiryType === "financing";
  const outdoor = body.inquiryType === "outdoor";
  const creative = body.inquiryType === "creative-kit";
  const kit = creativeKits.find((option) => option === body.kit);
  const timeline = clean(body.timeline, 160);
  const name = clean(body.name, MAX.name);
  const email = clean(body.email, MAX.email);
  const phone = clean(body.phone, MAX.phone);
  const company = clean(body.company, MAX.company);
  const project = clean(body.project, 2000);
  const loanAmount = clean(body.loanAmount, 80);
  const totalCapital = clean(body.totalCapital, 80);
  const message = clean(body.message, MAX.message);
  const area = clean(body.area, 160);
  const budgetRange = clean(body.budget, 120);
  const targetDates = clean(body.dates, 160);

  const lead: Record<string, string> = outdoor ? {
    name, email,
    Area: area,
    "Budget range": budgetRange,
    "Target dates": targetDates,
  } : creative ? {
    name, email,
    "Creative kit": kit ?? "",
    "Requested timeline": timeline,
    "Project details": clean(body.message, 2000),
  } : financing ? {
    name, email, phone,
    "Project to finance": project,
    "Requested loan (USD)": loanAmount,
    "Total capital sought (USD)": totalCapital,
  } : {
    name, email, phone, company,
    stack: clean(body.stack, MAX.stack),
    message,
  };

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email);
  if (outdoor) {
    if (!name || !area || !targetDates || !emailOk) {
      return NextResponse.json({ error: "Please add your name, a valid email, the area, and your target dates." }, { status: 422 });
    }
  } else if (creative) {
    if (!name || !emailOk || !kit || !timeline) {
      return NextResponse.json({ error: "Please add your name, a valid email, a creative kit and your timeline." }, { status: 422 });
    }
  } else if (!name || (financing ? !project : !message) || !emailOk) {
    return NextResponse.json({ error: financing ? "Please add your project, name and a valid email." : "Please add your name, a valid email and your workflow bottleneck." }, { status: 422 });
  }

  const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || site.email;
  const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || "Advantage AI Website <website@advantageaisolutions.pro>";
  // Accept the lowercase name too (the Vercel variable was created as resend_api_key).
  const RESEND_API_KEY = process.env.RESEND_API_KEY || process.env.resend_api_key;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    console.warn("[contact] Email delivery not configured.");
    return NextResponse.json({ error: "Our form is being set up." }, { status: 503 });
  }

  const rows = Object.entries(lead)
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#64748b;vertical-align:top">${k}</td><td style="padding:4px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
    .join("");

  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`,
      to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
      reply_to: lead.email,
      subject: outdoor
        ? `Outdoor placement inquiry — ${name}`
        : financing
          ? `Real estate financing inquiry — ${name}`
          : creative
            ? `Creative kit quote request — ${kit}`
            : `New operations review request — ${name}${company ? ` (${company})` : ""}`,
      html: `<h2 style="font-family:sans-serif">New website inquiry</h2><table style="font-family:sans-serif;font-size:14px">${rows}</table>`,
    }),
    });
  } catch (err) {
    console.error("[contact] Resend request failed (check RESEND_API_KEY value):", err);
    return NextResponse.json({ error: "We couldn't send your message right now." }, { status: 502 });
  }

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return NextResponse.json({ error: "We couldn't send your message right now." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
