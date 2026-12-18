import type { Metadata } from "next";
import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { ContactForm } from "../ContactForm";

export const metadata: Metadata = pageMetadata({
  title: "Request a Creative Kit Quote",
  description: "Tell us which creative kit you need and your target timeline.",
  path: "/contact/creative-kit",
});

export default function CreativeKitQuotePage() {
  return (
    <section className="relative overflow-hidden">
      <Container className="relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
        <div>
          <Eyebrow>Creative kits</Eyebrow>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.12] text-ink sm:text-5xl">Request a creative kit quote.</h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-soft">Tell us what you’re launching, which kit fits and when you need it. We’ll use that to scope the work. Pricing is set per project.</p>
          <Link className="mt-6 inline-block text-sm font-semibold text-ink underline underline-offset-4" href="/#offer">Review the creative kits</Link>
        </div>
        <div className="rounded-2xl border border-line bg-white p-6 shadow-xl shadow-ink/5 sm:p-9">
          <h2 className="text-2xl font-semibold">Tell us what you need</h2>
          <ContactForm creative />
          <p className="mt-5 text-xs leading-relaxed text-muted">Please don’t include confidential files. You can also email <a className="underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </Container>
    </section>
  );
}
