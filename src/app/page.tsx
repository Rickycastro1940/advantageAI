import type { Metadata } from "next";
import styles from "./editorial-home.module.css";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui";
import { ServiceAssistant } from "@/components/ServiceAssistant";
import { ClientProfiles } from "@/components/ClientProfiles";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const consultation = "Request an AI Consultation";
const services = [
  { title: "Automated Document Parsing", description: "Pull the details you need from invoices, contracts, and forms. Send exceptions to a person for review.", href: "/services#document-parsing" },
  { title: "Pipeline Orchestration", description: "Pass new inquiries, orders, and tasks to the right person, with a record of each handoff.", href: "/services#pipeline-orchestration" },
  { title: "Systems Integration", description: "Connect the tools you use for sales, scheduling, and accounting so your team enters information once.", href: "/services#integrations" },
  { title: "Custom Forecasting Models", description: "Use your sales and operating history to plan for busy weeks, inventory, and staffing.", href: "/services#forecasting" },
  { title: "Custom App Development", description: "Build a customer portal, booking tool, or dashboard around the work your team does every day.", href: "/services#custom-apps" },
];

const action = "inline-flex min-h-12 items-center justify-center bg-[#174630] px-6 py-3 text-center text-sm font-bold text-white hover:bg-[#266644]";
const rule = "border-[#acbaad]";

function ListingReplay() {
  return (
    <figure className="mt-8" aria-labelledby="listing-example">
      <figcaption id="listing-example" className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[#acbaad] pb-3">
        <h2 className="font-display text-lg font-semibold">From listing video to showing request</h2>
        <span className="text-sm text-[#4b5d50]">Illustrative example</span>
      </figcaption>
      <ol aria-label="Listing workflow" className="mt-3 grid gap-3 md:grid-cols-[1.4fr_1fr_1fr]">
        <li className="flex min-w-0 flex-col overflow-hidden rounded-sm bg-[#dce6d8]">
          <div className="relative min-h-44 flex-1 overflow-hidden bg-[#e0ded1]">
            <Image src="/images/miramar-listing.png" alt="Illustrative South Florida home with a shaded front porch and palms" fill sizes="(min-width: 1280px) 470px, (min-width: 768px) 40vw, 100vw" className="object-cover object-center" />
          </div>
          <h3 className="flex gap-2 px-4 py-3 text-sm font-semibold"><span className="text-[#235d3b]">01</span> Listing video</h3>
        </li>
        <li className="flex min-w-0 flex-col rounded-sm border border-[#afc0b1] bg-[#e9ede3]">
          <div className="flex flex-1 flex-col justify-center gap-2 px-5 py-6 sm:px-6">
            <p className="text-sm text-[#4b5d50]">Message from a buyer</p>
            <blockquote className="font-display text-xl font-medium leading-snug">“Can I see it Saturday?”</blockquote>
          </div>
          <h3 className="flex gap-2 border-t border-[#afc0b1] px-4 py-3 text-sm font-semibold"><span className="text-[#235d3b]">02</span> Buyer inquiry</h3>
        </li>
        <li className="flex min-w-0 flex-col rounded-sm bg-[#dcebdc] text-[#14231a]">
          <div className="flex flex-1 flex-col justify-center px-5 py-6 sm:px-6">
            <p className="font-display text-xl font-semibold leading-snug">Showing request saved</p>
            <dl className="mt-3 space-y-1 text-sm text-[#345341]">
              <div className="flex flex-wrap gap-x-2"><dt className="font-bold">Requested</dt><dd>Saturday</dd></div>
              <div className="flex flex-wrap gap-x-2"><dt className="font-bold">Next step</dt><dd>Agent confirms time</dd></div>
            </dl>
          </div>
          <h3 className="flex gap-2 border-t border-[#a9bead] px-4 py-3 text-sm font-semibold"><span>03</span> Agent follow-up</h3>
        </li>
      </ol>
    </figure>
  );
}

export default function Home() {
  return (
    <div className={`${styles.home} bg-[#faf9f3] text-[#17251c] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[#397c55]`}>
      <section aria-labelledby="home-title" className={`${styles.hero} border-b border-[#b8c4b8] bg-[#f3f1e7]`}>
        <Container className="py-10 sm:py-14 lg:py-16">
          <div className="grid items-center gap-9 lg:grid-cols-[minmax(0,.97fr)_minmax(0,1.03fr)] lg:gap-14">
            <div>
              <h1 id="home-title" className={styles.headline}>
                AI consulting for <em>South Florida</em> businesses.
              </h1>
              <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-[#445248] sm:text-lg">We build AI workflows that capture inquiries, process documents, and connect the tools your team already uses.</p>
              <Link className={`${action} mt-6`} href="/contact">{consultation}</Link>
            </div>
            <figure className={styles.photoPlate}>
              <div className="relative aspect-[5/4] overflow-hidden bg-[#c5d2c3] sm:aspect-[4/3]">
                <Image
                  src="/images/production-and-ai-workflow.png"
                  alt="Broadcast microphone beside a workstation showing the steps of an automation workflow"
                  fill
                  sizes="(min-width: 1280px) 630px, (min-width: 1024px) 53vw, 100vw"
                  className="object-cover"
                  preload
                />
              </div>
              <figcaption className="px-1 pt-3 pb-1 text-sm leading-snug text-[#dce6d8]">
                <span>Illustrative production and workflow setup</span>
              </figcaption>
            </figure>
          </div>
          <nav aria-label="Explore Advantage" className={`${styles.sectionNav} mt-9 flex flex-wrap gap-x-6 gap-y-1 pt-3 lg:mt-12`}>
            <a href="#capabilities" className="py-2 text-sm font-semibold text-[#235d3b] underline underline-offset-4">AI Consulting</a>
            <a href="#commercial-real-estate" className="py-2 text-sm font-semibold text-[#235d3b] underline underline-offset-4">Commercial real estate</a>
            <a href="#realtors" className="py-2 text-sm font-semibold text-[#235d3b] underline underline-offset-4">For realtors</a>
            <a href="#client-work" className="py-2 text-sm font-semibold text-[#235d3b] underline underline-offset-4">Client work</a>
          </nav>
        </Container>
      </section>

      <section id="capabilities" aria-labelledby="consulting-title" className="scroll-mt-32">
        <Container className="grid gap-8 py-14 sm:py-20 md:grid-cols-[.65fr_1.35fr] md:gap-14">
          <div>
            <h2 id="consulting-title" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">What we build</h2>
            <p className="mt-4 max-w-[35ch] leading-relaxed text-[#4b5d50]">Start with a job your team does by hand. We’ll map what software can handle and where a person should make the call.</p>
            <p className="mt-4 max-w-[35ch] leading-relaxed text-[#4b5d50]">Based in Miramar, we pair AI engineering with 20+ years in advertising, radio, and media production.</p>
          </div>
          <ul className={`border-t ${rule}`}>
            {services.map(({ title, description, href }) => (
              <li key={title} className={`border-b ${rule}`}>
                <Link href={href} className="grid gap-2 py-5 hover:text-[#235d3b] sm:grid-cols-[.85fr_1.15fr] sm:gap-5">
                  <h3 className="font-display text-lg font-semibold underline decoration-[#607265] underline-offset-4">{title}</h3>
                  <p className="mt-1 max-w-[60ch] leading-relaxed text-[#4b5d50]">{description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="commercial-real-estate" aria-labelledby="commercial-title" className={`${styles.financing} scroll-mt-32 border-y border-[#b8c4b8] bg-[#183728] text-[#f3f1e7]`}>
        <Container className="grid items-center gap-7 py-12 sm:py-16 md:grid-cols-[1fr_1.05fr] md:gap-12">
          <div>
            <h2 id="commercial-title" className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Commercial real estate investment financing</h2>
            <p className="mt-4 max-w-[50ch] leading-relaxed text-[#dae7d7]">Buying, renovating, or refinancing an investment property? Tell us about the property and the funding you need. We can follow up about loan brokerage or a referral to a lending partner.</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link className={styles.financeAction} href="/contact/financing">Ask about financing</Link>
              <Link href="/services#real-estate-financing" className="text-sm font-semibold text-[#d8eab9] underline underline-offset-4">About loan brokerage</Link>
            </div>
            <p className="mt-4 text-sm text-[#c5d9c5]">Lending partners determine eligibility and terms.</p>
          </div>
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-[#141816]">
              <Image
                src="/images/south-florida-commercial-property.png"
                alt="One-story South Florida retail plaza with shaded storefronts and palm trees"
                fill
                sizes="(min-width: 1280px) 570px, (min-width: 768px) 48vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-sm text-[#c5d9c5]">Illustrative commercial property in South Florida</figcaption>
          </figure>
        </Container>
      </section>
      <section id="realtors" aria-labelledby="realtors-title" className="scroll-mt-32">
        <Container className="py-12 sm:py-16">
          <div className="grid items-end gap-4 md:grid-cols-[1fr_.85fr] md:gap-10">
            <div>
              <h2 id="realtors-title" className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Give your next listing a follow-up plan.</h2>
              <p className="mt-2 text-sm font-semibold text-[#235d3b]">For realtors</p>
            </div>
            <p className="max-w-[52ch] leading-relaxed text-[#445248]">We turn listing footage into short videos and set up a way to capture showing requests in one place, so the agent can follow up.</p>
          </div>
          <ListingReplay />
        </Container>
      </section>

      <ClientProfiles />
      <div className="text-[#f1f2ea] [&_a:focus-visible]:outline-[#a3e5ad] [&_.assistant-showcase]:bg-none [&_.assistant-showcase]:bg-[#141816] [&_.assistant-showcase]:before:hidden [&_.assistant-card]:before:hidden [&_.assistant-card-heading]:bg-none [&_.assistant-card-heading]:bg-[#22372b]">
        <ServiceAssistant />
      </div>

      <section aria-labelledby="consultation-title" className={`border-y ${rule} bg-[#dce6d8]`}>
        <Container className="flex flex-wrap items-center justify-between gap-5 py-10">
          <div>
            <h2 id="consultation-title" className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">What happens after someone reaches out?</h2>
            <p className="mt-2 text-[#445248]">Tell us where inquiries come in and where follow-up gets stuck.</p>
          </div>
          <Link className={action} href="/contact">{consultation}</Link>
        </Container>
      </section>
    </div>
  );
}
