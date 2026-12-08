import type { Metadata } from "next";
import styles from "./airtime-home.module.css";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui";
import { LogoMark } from "@/components/Logo";
import { ServiceAssistant } from "@/components/ServiceAssistant";
import { ClientProfiles } from "@/components/ClientProfiles";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const consultation = "Request an AI Consultation";
const services = [
  { title: "Automated Document Parsing", description: "Pull the details you need from invoices, contracts, and forms. Send exceptions to a person for review.", href: "/services#document-parsing", illustration: "document" },
  { title: "Pipeline Orchestration", description: "Pass new inquiries, orders, and tasks to the right person, with a record of each handoff.", href: "/services#pipeline-orchestration", illustration: "pipeline" },
  { title: "Systems Integration", description: "Connect the tools you use for sales, scheduling, and accounting so your team enters information once.", href: "/services#integrations", illustration: "integration" },
  { title: "Custom Forecasting Models", description: "Use your sales and operating history to plan for busy weeks, inventory, and staffing.", href: "/services#forecasting", illustration: "forecast" },
  { title: "Custom App Development", description: "Build a customer portal, booking tool, or dashboard around the work your team does every day.", href: "/services#custom-apps" },
];

const action = "inline-flex min-h-12 items-center justify-center bg-[#174633] px-5 py-3 text-center text-sm font-bold text-[#f5f6ee] hover:bg-[#17201b]";

function ListingReplay() {
  return (
    <figure className="mt-8" aria-labelledby="listing-example">
      <figcaption id="listing-example" className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[#c6d3c9] pb-3">
        <h2 className="font-display text-lg font-semibold">From listing video to showing request</h2>
        <span className="text-sm text-[#17201b]">Illustrative example</span>
      </figcaption>
      <ol aria-label="Listing workflow" className={`${styles.listingStrip} mt-3 grid md:grid-cols-[1.4fr_1fr_1fr]`}>
        <li className="flex min-w-0 flex-col overflow-hidden bg-[#f5f6ee]">
          <div className="relative min-h-44 flex-1 overflow-hidden bg-[#c6d3c9]">
            <Image src="/images/miramar-listing.png" alt="Illustrative South Florida home with a shaded front porch and palms" fill sizes="(min-width: 1280px) 470px, (min-width: 768px) 40vw, 100vw" className="object-cover object-center" />
          </div>
          <h3 className="flex gap-2 px-4 py-3 text-sm font-semibold"><span className="text-[#174633]">01</span> Listing video</h3>
        </li>
        <li className="flex min-w-0 flex-col bg-[#f5f6ee]">
          <div className="flex flex-1 flex-col justify-center gap-2 px-5 py-6 sm:px-6">
            <p className="text-sm text-[#17201b]">Message from a buyer</p>
            <blockquote className="font-display text-xl font-medium leading-snug">“Can I see it Saturday?”</blockquote>
          </div>
          <h3 className="flex gap-2 border-t border-[#c6d3c9] px-4 py-3 text-sm font-semibold"><span className="text-[#174633]">02</span> Buyer inquiry</h3>
        </li>
        <li className="flex min-w-0 flex-col bg-[#c6d3c9] text-[#17201b]">
          <div className="flex flex-1 flex-col justify-center px-5 py-6 sm:px-6">
            <p className="font-display text-xl font-semibold leading-snug">Showing request saved</p>
            <dl className="mt-3 space-y-1 text-sm text-[#174633]">
              <div className="flex flex-wrap gap-x-2"><dt className="font-bold">Requested</dt><dd>Saturday</dd></div>
              <div className="flex flex-wrap gap-x-2"><dt className="font-bold">Next step</dt><dd>Agent confirms time</dd></div>
            </dl>
          </div>
          <h3 className="flex gap-2 border-t border-[#c6d3c9] px-4 py-3 text-sm font-semibold"><span>03</span> Agent follow-up</h3>
        </li>
      </ol>
    </figure>
  );
}

export default function Home() {
  return (
    <div className={`${styles.home} bg-[#f5f6ee] text-[#17201b]`}>
      <section aria-labelledby="home-title" className={styles.hero}>
        <Container className={styles.heroGrid}>
          <div>
            <h1 id="home-title" className={styles.heroTitle}>AI consulting for businesses</h1>
            <p className={styles.heroCopy}>Advantage AI Solutions is an independent AI consulting company. We build AI agents and workflows that cut manual work and get requests to the right people faster.</p>
            <Link className={`${action} ${styles.inverseAction}`} href="/contact">{consultation}</Link>
          </div>
          <figure aria-labelledby="cue-title" className={styles.cueSheet}>
            <div className="relative aspect-[12/5] overflow-hidden border-b border-[#c6d3c9]/40 bg-[#17201b]">
              <Image
                src="/images/ai-agent-wireframe.webp"
                alt=""
                fill
                sizes="(min-width: 1280px) 560px, (min-width: 860px) 46vw, 100vw"
                className="object-cover object-[center_37%]"
                preload
              />
              <div className={styles.orbitBrand}>
                <div className={styles.orbitMark} aria-hidden="true">
                  <LogoMark className={styles.orbitLogo} />
                </div>
                <span>Advantage AI<br /> Solutions</span>
              </div>
            </div>
            <figcaption id="cue-title" className={styles.cueTitle}>Example: AI agent handles a catering inquiry</figcaption>
            <dl>
              <div className={styles.cueRow}>
                <dt>AI agent</dt>
                <dd>
                  <strong>“What date and how many guests?”</strong>
                  <span>The AI agent asks a website visitor for the details needed to handle the request.</span>
                </dd>
              </div>
              <div className={styles.cueRow}>
                <dt>Inquiry received</dt>
                <dd>
                  <strong>Friday lunch, 24 guests</strong>
                  <span>The agent records the requested date, headcount, and callback number in one place.</span>
                </dd>
              </div>
              <div className={`${styles.cueRow} ${styles.cueNext}`}>
                <dt>Next step</dt>
                <dd>
                  <strong>Restaurant team calls back</strong>
                  <span>The agent routes the request to the catering team, which calls the customer to confirm availability.</span>
                </dd>
              </div>
            </dl>
            <details className={styles.handoff}>
              <summary>See what the catering team receives</summary>
              <div className={styles.handoffBody}>
                <p>Sample request</p>
                <dl>
                  <div><dt>Service</dt><dd>Friday lunch catering</dd></div>
                  <div><dt>Guest count</dt><dd>24</dd></div>
                  <div><dt>Callback number</dt><dd>Captured in the inquiry</dd></div>
                  <div><dt>Assigned to</dt><dd>Catering team</dd></div>
                  <div><dt>Status</dt><dd>Availability needs confirmation</dd></div>
                </dl>
              </div>
            </details>
          </figure>
        </Container>
      </section>

      <section id="capabilities" aria-labelledby="consulting-title" className={`${styles.systems} scroll-mt-32`}>
        <Container className={styles.consulting}>
          <div className={styles.consultingIntro}>
            <h2 id="consulting-title" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">What we build</h2>
            <div>
              <p>Start with a job your team does by hand. We’ll map what software can handle and where a person should make the call.</p>
              <p>Based in Miramar, we pair AI engineering with 20+ years in advertising, radio, and media production.</p>
              <Link href="/agent-lab" className="mt-4 inline-block font-semibold underline underline-offset-4">Explore the agent workflow demos</Link>
            </div>
          </div>
          <ul className={styles.serviceRail}>
            {services.map(({ title, description, href, illustration }) => (
              <li key={title}>
                <Link href={href} className={styles.illustratedService}>
                  <div>
                    <h3 className={`${styles.serviceName} underline decoration-[#174633] underline-offset-4`}>{title}</h3>
                    <p className="mt-1 max-w-[60ch] leading-relaxed text-[#17201b]">{description}</p>
                  </div>
                  {illustration && (
                    <Image
                      src={`/images/services/${illustration}.webp`}
                      width={480}
                      height={260}
                      sizes="(min-width: 1024px) 280px, (min-width: 768px) 200px, 100vw"
                      alt=""
                      className={styles.serviceImage}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="commercial-real-estate" aria-labelledby="commercial-title" className={`${styles.financing} scroll-mt-32 border-b border-[#c6d3c9]`}>
        <Container className={styles.propertyFeature}>
          <div>
            <h2 id="commercial-title" className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Commercial real estate investment financing</h2>
            <p className="mt-4 max-w-[50ch] leading-relaxed">Buying, renovating, or refinancing an investment property? Tell us about the property and the funding you need. We can follow up about loan brokerage or a referral to a lending partner.</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link className={`${action} ${styles.inverseAction}`} href="/contact/financing">Ask about financing</Link>
              <Link href="/services#real-estate-financing" className="text-sm font-semibold underline underline-offset-4">About loan brokerage</Link>
            </div>
            <p className="mt-4 text-sm text-[#c6d3c9]">Lending partners determine eligibility and terms.</p>
          </div>
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden bg-[#141816]">
              <Image
                src="/images/south-florida-commercial-property.png"
                alt="One-story South Florida retail plaza with shaded storefronts and palm trees"
                fill
                sizes="(min-width: 1280px) 570px, (min-width: 768px) 48vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-sm text-[#c6d3c9]">Illustrative commercial property in South Florida</figcaption>
          </figure>
        </Container>
      </section>
      <section id="realtors" aria-labelledby="realtors-title" className={`${styles.realtors} scroll-mt-32`}>
        <Container className="py-12 sm:py-16">
          <div className="grid items-end gap-4 md:grid-cols-[1fr_.85fr] md:gap-10">
            <div>
              <h2 id="realtors-title" className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Give your next listing a follow-up plan.</h2>
              <p className="mt-2 text-sm font-semibold text-[#174633]">For realtors</p>
            </div>
            <p className="max-w-[52ch] leading-relaxed text-[#17201b]">We turn listing footage into short videos and set up a way to capture showing requests in one place, so the agent can follow up.</p>
          </div>
          <ListingReplay />
        </Container>
      </section>

      <ClientProfiles />
      <section id="website-partnership" aria-labelledby="website-title" className="scroll-mt-32 bg-[#17201b] text-[#f5f6ee]">
        <Container className="grid gap-8 py-12 md:grid-cols-[4fr_5fr] md:gap-16 md:py-20">
          <div>
            <h2 id="website-title" className="max-w-[17ch]">Turn website visits into booked calls.</h2>
            <p className="mt-4 max-w-[42ch]">When a buyer asks about a listing, your site can capture the inquiry, offer a showing time, and tell your team who needs a call.</p>
            <Link href="/contact" className={`${action} ${styles.inverseAction} mt-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4`}>Request a strategy call</Link>
          </div>
          <div>
            <dl className="divide-y divide-[#52675b] border-y border-[#52675b]">
              {[
                ["Build", "Give visitors a fast mobile site with one clear next step."],
                ["Maintain", "We handle hosting, backups, security updates, and site edits."],
                ["Market", "Reach local buyers through search, email, and campaign pages."],
                ["Make it money", "Connect forms, booking, and your CRM so each lead gets a follow-up."],
              ].map(([title, description]) => (
                <div key={title} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-5">
                  <dt className="text-lg font-semibold text-[#c1e9ca]">{title}</dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
            <details className="border-b border-[#52675b]">
              <summary className="cursor-pointer py-4 font-semibold focus-visible:outline focus-visible:outline-2">How does the partnership work?</summary>
              <p className="pb-5">We map the path to a sale, build and connect your tools, then launch and track inquiries. A one-time build covers setup. Monthly care covers updates, campaigns, and conversion reporting.</p>
            </details>
            <details className="border-b border-[#52675b]">
              <summary className="cursor-pointer py-4 font-semibold focus-visible:outline focus-visible:outline-2">Can we use our current site?</summary>
              <p className="pb-5">Often, yes. We review what you have first. If you need a new site, most builds take two to four weeks, depending on the integrations.</p>
            </details>
          </div>
        </Container>
      </section>


      <div className="[&_.assistant-showcase]:bg-none [&_.assistant-showcase]:!bg-[#17201b] [&_.assistant-showcase]:before:hidden [&_.assistant-card]:before:hidden [&_.assistant-card-heading]:bg-none [&_.assistant-card-heading]:!bg-[#174633]">
        <ServiceAssistant />
      </div>

      <section aria-labelledby="consultation-title" className={styles.closingPanel}>
        <Container className="flex flex-wrap items-center justify-between gap-5 py-10">
          <div>
            <h2 id="consultation-title" className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">What happens after someone reaches out?</h2>
            <p className="mt-2 text-[#c6d3c9]">Tell us where inquiries come in and where follow-up gets stuck.</p>
          </div>
          <Link className={`${action} ${styles.inverseAction}`} href="/contact">{consultation}</Link>
        </Container>
      </section>
    </div>
  );
}
