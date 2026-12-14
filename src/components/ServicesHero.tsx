import { Button, Container, Eyebrow } from "@/components/ui";

export function ServicesHero() {
  return (
    <section id="integrations" className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <Container className="relative py-16 sm:py-24">
        <Eyebrow>Advantage AI Solutions</Eyebrow>
        <h1 className="mt-5 max-w-3xl text-4xl font-light leading-[1.1] text-ink sm:text-5xl">
          Custom apps, automation, and real estate financing inquiries
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Three kinds of work, scoped with you before anything is built. A custom app for customers or your team. Automation that connects the tools you already use. Or a financing conversation for an investment property.
        </p>
        <ul className="mt-6 max-w-2xl space-y-3 text-base leading-relaxed text-ink-soft">
          <li><strong className="font-semibold text-ink">Custom apps.</strong> A portal, quote tool, booking app, dashboard, or internal tool. We start with a focused prototype and agree on the first release.</li>
          <li><strong className="font-semibold text-ink">Automation.</strong> Pull details from documents, pass work to the right person, and connect sales, scheduling, and accounting so your team enters information once.</li>
          <li><strong className="font-semibold text-ink">Real estate financing.</strong> We broker loans for investment purchases, renovations, and refinances, and we can refer you to a lending partner. The partner sets eligibility and terms.</li>
        </ul>
        <div className="mt-8">
          <Button href="/contact">Request a Systems Evaluation</Button>
        </div>
      </Container>
    </section>
  );
}
