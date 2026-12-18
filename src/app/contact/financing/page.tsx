import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { site, telHref } from "@/lib/site";
import { ContactForm } from "../ContactForm";

export const metadata: Metadata = pageMetadata({
  title: "Real estate financing inquiry",
  description: "Contact Advantage AI Solutions about an investment property loan or a referral to a lending partner.",
  path: "/contact/financing",
});

export default function FinancingContactPage() {
  return (
    <section>
      <Container className="max-w-4xl py-14 sm:py-20">
        <Eyebrow>Real estate loan brokerage</Eyebrow>
        <h1 className="mt-5 text-4xl font-semibold leading-tight text-ink sm:text-5xl">Ask about financing</h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
          Tell us about your investment property and the funding you need. Estimates are welcome.
          We’ll follow up about loan brokerage or a referral to a lending partner.
        </p>
        <div className="mt-8 rounded-2xl border border-line bg-surface px-5 pb-6 pt-1 sm:px-8 sm:pb-8">
          <ContactForm financing />
        </div>
        <address className="mt-8 space-y-2 border-t border-line pt-6 text-sm not-italic text-ink-soft">
          <h2 className="text-lg font-semibold text-ink">Prefer to email or call?</h2>
          <p><a className="break-words underline underline-offset-4" href={`mailto:${site.email}?subject=Real%20estate%20financing%20inquiry`}>{site.email}</a></p>
          <p><a className="underline underline-offset-4" href={telHref(site.phone)}>{site.phone}</a></p>
        </address>
      </Container>
    </section>
  );
}
