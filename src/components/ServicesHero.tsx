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
          Build a web app for your customers or team, connect the systems you already use, or start a conversation about financing an investment property.
        </p>
        <div className="mt-8">
          <Button href="/contact">Request a Systems Evaluation</Button>
        </div>
      </Container>
    </section>
  );
}
