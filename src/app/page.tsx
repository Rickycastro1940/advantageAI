import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { OutdoorCoverage } from "@/components/OutdoorCoverage";
import { OutdoorPlacementForm } from "@/components/OutdoorPlacementForm";
import { ServiceAssistant } from "@/components/ServiceAssistant";
import { Container } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { site, telHref } from "@/lib/site";
import styles from "./home.module.css";

const title = `${site.name} | Marketing and media for AI companies`;
const description =
  "Advantage AI Solutions makes AI companies look as good as their product works. Launch graphics, decks, booth visuals and swag, plus AI consulting for businesses. Based in Miramar, Florida.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/",
  absolute: true,
  image: {
    url: "/images/merch/shirt-redesign.jpg",
    width: 1024,
    height: 1024,
    alt: "Concept mockup of a black Advantage AI t-shirt on a lime background.",
  },
});

const kits = [
  {
    n: "01",
    title: "Launch Kit",
    for: "A product release, a city opening, or the first time you say what the product does.",
    body: "A small set of pieces that announce the same thing, in the same words, so the launch does not splinter across channels.",
    items: ["Announcement graphic set", "5 to 8 social posts", "One-page overview", "Email header"],
  },
  {
    n: "02",
    title: "Pitch + Story Deck",
    for: "Investors, buyers, or partners who need the product explained before they are asked for anything.",
    body: "A narrative first, then slides. We start from what the product actually does, then design the deck.",
    items: ["Narrative outline", "Slide design", "Two revision rounds"],
  },
  {
    n: "03",
    title: "Event Kit",
    for: "A booth, a conference, or a room where people see you from across the hall.",
    body: "Visuals with few words and one clear action. They can match a launch kit or a deck if you already have one.",
    items: ["Booth backdrop or banner", "Table signage and handouts", "Badge and lanyard design"],
  },
  {
    n: "04",
    title: "Swag Kit",
    for: "A launch, a booth, or a team that wants something people keep.",
    body: "We design the artwork and coordinate with a print vendor. We do not run a print shop.",
    items: ["Stickers, shirts, notebooks, totes, and lanyards", "Artwork files for the printer", "Coordination with a print vendor"],
  },
  {
    n: "05",
    title: "Monthly creative retainer",
    for: "Teams that ship often and do not want to start from zero each month.",
    body: "A set number of graphics, deck pages, or social assets each month. The count and the kind of work are agreed before the month starts.",
    items: ["Graphics, deck pages, or social assets", "A monthly count agreed up front", "Work that can follow a launch, a deck, or an event kit"],
  },
];

const merch = [
  {
    src: "/images/merch/stickers-redesign.jpg",
    alt: "Concept sticker mockup for Advantage AI Solutions.",
    caption: "Stickers",
  },
  {
    src: "/images/merch/shirt-redesign-folded.jpg",
    alt: "Concept mockup of a folded black Advantage AI t-shirt.",
    caption: "T-shirt",
  },
  {
    src: "/images/merch/lanyard-redesign.jpg",
    alt: "Concept mockup of an Advantage AI lanyard and badge.",
    caption: "Lanyard and badge",
  },
];

const formats = [
  {
    n: "01",
    title: "Billboard",
    src: "/images/outdoor/billboard-advantage.jpg",
    alt: "Concept mockup of a highway billboard for Advantage AI beside a South Florida highway. Not a real placement.",
    body: "A large message beside a South Florida highway. Static or digital, depending on what the media company offers. Few words, readable at speed.",
    fit: "a launch, a conference week, or a city opening.",
  },
  {
    n: "02",
    title: "Bus bench",
    src: "/images/outdoor/bench-advantage.jpg",
    alt: "Concept mockup of a bus bench ad for Advantage AI on a Brickell sidewalk. Not a real placement.",
    body: "Street-level presence where people wait, including corridors such as Brickell. A short line and a way to reach the product.",
    fit: "repeat visibility in one neighborhood.",
  },
  {
    n: "03",
    title: "Building",
    src: "/images/outdoor/building-advantage.jpg",
    alt: "Concept mockup of a building-wall display for Advantage AI on a Miami street. Not a real placement.",
    body: "A wall display in a busy district, where the building carries the message for people on foot.",
    fit: "a brand moment in a dense area.",
  },
  {
    n: "04",
    title: "Mobile billboard",
    src: "/images/outdoor/mobile-billboard-advantage.jpg",
    alt: "Concept mockup of a mobile billboard truck for Advantage AI on a South Florida street. Not a real placement.",
    body: "A truck or trailer carrying a billboard, driving a planned route through South Florida streets and event areas. Few words, readable from the curb.",
    fit: "a conference week, a launch, or coverage that moves with the audience.",
  },
];

const liaisonSteps = [
  {
    title: "Choose the format",
    body: "We talk through the launch, the area and the budget, then narrow to billboard, bus bench, building, mobile billboard, or a mix.",
  },
  {
    title: "Match the place to the audience",
    body: "We look at who passes by: commuters, conference traffic, or people near pickup areas. Then we request options from the media company.",
  },
  {
    title: "Prepare the creative",
    body: "We design art to the media company's specs: few words, one clear action, readable from a distance.",
  },
  {
    title: "Coordinate the booking",
    body: "We relay questions, proofs and approvals between you and the media company until the campaign is scheduled.",
  },
];

const outdoorTies = [
  "A QR code on the art",
  "A web address made for the campaign",
  "Impression figures from the media company",
  "Digital copy that changes by time of day",
  "Social posts and a page that match the board",
];

const robotaxiChannels = [
  {
    n: "01",
    title: "Digital car-top screens",
    body: "Screens on rideshare vehicles, visible to people on the street. The media company provides the screens. We plan the message and prepare the creative.",
  },
  {
    n: "02",
    title: "In-car tablet screens",
    body: "Tablet screens inside rideshare vehicles, in front of the rider during the trip. We design the ad to the screen specs.",
  },
  {
    n: "03",
    title: "Uber in-app Journey Ads",
    body: "Placements inside the Uber app during a ride. Uber sells the placement. We help shape the message and prepare the creative.",
  },
  {
    n: "04",
    title: "Outdoor near pickup areas",
    body: "Billboards, bus benches, building displays and mobile billboards near robotaxi pickup areas in Brickell, Wynwood, Downtown and South Beach.",
  },
];

const robotaxiConcepts = [
  {
    src: "/images/robotaxi/wrap-concept.png",
    alt: "Concept mockup of an Advantage AI vehicle wrap on a dark green sedan on a Brickell street. Not a Tesla, Waymo, or Uber vehicle.",
    caption: "Vehicle wrap",
  },
  {
    src: "/images/robotaxi/cabin-screen-concept.png",
    alt: "Concept mockup of an in-cabin screen ad reading Meet your AI teammate. Not a Tesla, Waymo, or Uber screen.",
    caption: "In-cabin screen",
  },
];

const reasons = [
  {
    title: "AI engineering in-house",
    body: "We build AI agents and workflows for businesses, so technical features do not get lost in translation.",
  },
  {
    title: "20+ years in advertising, radio and media production",
    body: "Clear writing for the eye and the ear, from a single graphic to a spoken spot.",
  },
  {
    title: "Talk to a real engineer",
    body: "A real engineer replies within one business day.",
  },
];

const consulting = [
  {
    title: "Automated document parsing",
    body: "Pull the details you need from invoices, contracts and forms. Send exceptions to a person for review.",
  },
  {
    title: "Pipeline orchestration",
    body: "Pass new inquiries, orders and tasks to the right person, with a record of each handoff.",
  },
  {
    title: "Systems integration",
    body: "Connect the tools you use for sales, scheduling and accounting so your team enters information once.",
  },
];

const listingSteps = [
  { n: "01", title: "Listing video", body: "Short videos made from listing footage." },
  { n: "02", title: "Buyer inquiry", body: "“Can I see it Saturday?” The showing request is saved." },
  { n: "03", title: "Agent follow-up", body: "The agent confirms the time." },
];

const clients = [
  {
    title: "Mobil 1 Lube Express",
    meta: "Auto service in Lauderhill, Florida",
    body: "A still ad and a vertical motion spot promoting the Lauderhill shop’s oil-change service.",
  },
  {
    title: "Andre Barrett, The Barrett Group",
    meta: "South Florida real estate",
    body: "Two campaign flyers for homebuyers, one promoting new-construction tours and one introducing the Hometown Heroes program.",
  },
];

export default function Home() {
  return (
    <>
      <div className={styles.home}>
        <section aria-labelledby="home-title" className={styles.hero}>
          <Container className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>Based in {site.location.city}, {site.location.region}</p>
              <h1 id="home-title">Marketing and media for <em>AI companies.</em></h1>
              <p className={styles.lead}>
                <strong>Advantage AI Solutions makes AI companies look as good as their product works.</strong>{" "}
                Launch graphics, decks, booth visuals and swag.
              </p>
              <div className={styles.proof}>
                <p>Built by an AI engineer.</p>
                <p>20+ years in advertising, radio and media production.</p>
              </div>
              <div className={styles.ctas}>
                <Link className={styles.btn} href="/contact/creative-kit">Request quote</Link>
                <Link className={`${styles.btn} ${styles.btnOutline}`} href="#offer">See the creative kits</Link>
              </div>
              <p className={styles.ctaNote}>An engineer replies within one business day.</p>
            </div>
            <div>
              <Image
                src="/images/merch/shirt-redesign.jpg"
                alt="Concept mockup of a black Advantage AI t-shirt on a lime background."
                width={1024}
                height={1024}
                priority
                sizes="(min-width: 860px) 520px, 100vw"
                className={styles.shotImage}
              />
            </div>
          </Container>
        </section>

        <section id="offer" aria-labelledby="offer-title" className={`${styles.section} ${styles.alt}`}>
          <Container>
            <p className={styles.tag}>What we make</p>
            <h2 id="offer-title">Creative kits for <em>AI companies.</em></h2>
            <p className={styles.intro}>This is the work we sell to AI companies. Pick one kit for a launch or an event, or keep a monthly retainer when you ship often. Scope is agreed up front. Pricing is set per project.</p>
            <div className={`${styles.cards} ${styles.kits}`}>
              {kits.map((kit) => (
                <article key={kit.n} className={styles.card}>
                  <p className={styles.num}>{kit.n}</p>
                  <h3>{kit.title}</h3>
                  <p className={styles.kitFor}><strong>For:</strong> {kit.for}</p>
                  <p>{kit.body}</p>
                  <ul>
                    {kit.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
            <div className={styles.merch}>
              {merch.map((item) => (
                <figure key={item.src}>
                  <Image src={item.src} alt={item.alt} width={1024} height={1024} sizes="(min-width: 860px) 360px, 100vw" className={styles.merchImage} />
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
            <p className={styles.note}>Concept mockups, not produced.</p>
            <p className={styles.note}>Pricing is set per project. Tell us what you are launching and we will scope it.</p>
            <div className={styles.ctas}>
              <Link className={styles.btn} href="/contact/creative-kit">Request quote</Link>
            </div>
          </Container>
        </section>

        <section id="outdoor" aria-labelledby="outdoor-title" className={styles.section}>
          <Container>
            <p className={styles.tag}>Outdoor advertising</p>
            <h2 id="outdoor-title">Billboards, bus benches, buildings and mobile billboards, <em>through one contact.</em></h2>
            <p className={styles.intro}>Outdoor puts an AI product in a real place. A billboard, a bus bench, a building wall or a mobile billboard makes software feel local. It shows up near a launch, a conference or a robotaxi pickup area, where people already are.</p>
            <p className={styles.intro}>Advantage AI plans the placement, prepares the creative and coordinates the booking with the outdoor advertising company.</p>
            <div className={styles.ctas}>
              <a className={styles.btn} href="#placement-options">Get placement options</a>
            </div>
            <div className={`${styles.cards} ${styles.cols4}`}>
              {formats.map((format) => (
                <article key={format.n} className={`${styles.card} ${styles.formatCard}`}>
                  <figure className={styles.art}>
                    <Image
                      src={format.src}
                      alt={format.alt}
                      width={1280}
                      height={720}
                      sizes="(min-width: 860px) 560px, 100vw"
                      className={styles.formatImage}
                    />
                    <figcaption className={styles.mockBadge}>Concept mockup, not a real placement</figcaption>
                  </figure>
                  <div className={styles.formatBody}>
                    <p className={styles.num}>{format.n}</p>
                    <h3>{format.title}</h3>
                    <p>{format.body}</p>
                    <p className={styles.fit}><strong>Good for:</strong> {format.fit}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className={`${styles.note} ${styles.noteTight}`}>Concept mockups for Advantage AI. Not real placements.</p>

            <h3 className={styles.blockTitle}>How the liaison service works</h3>
            <ol className={styles.flowList}>
              {liaisonSteps.map((step, index) => (
                <li key={step.title}>
                  <span className={styles.step}>{index + 1}</span>
                  <strong>{step.title}</strong>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>

            <h3 className={`${styles.blockTitle} ${styles.tiesTitle}`}>Tie outdoor to your online presence</h3>
            <p className={styles.tiesCopy}>The board can send someone to the product. When the format allows it, we also plan a simple way to see whether they came.</p>
            <ul className={styles.chips}>
              {outdoorTies.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className={styles.measure}>We do not publish scan or impression counts. Scans and visits come from the QR code or the campaign address. Impression figures are included only when the media company provides them.</p>

            <h3 className={styles.blockTitle}>Corridors we plan for</h3>
            <p className={styles.tiesCopy}>Broward and Miami-Dade, from the highway to the block. Select a place. We ask the media company what is open there for your dates.</p>
            <OutdoorCoverage />

            <div id="placement-options" className={styles.placement}>
              <h3 className={styles.blockTitle}>Get placement options</h3>
              <p className={styles.tiesCopy}>Tell us the area, a budget range and your target dates. An engineer replies within one business day.</p>
              <OutdoorPlacementForm />
            </div>

            <p className={styles.disclaimer}>Advantage AI is an independent liaison. We do not own or operate outdoor media. Availability, specs, approvals and pricing come from the media company and are set per project.</p>
          </Container>
        </section>

        <section id="robotaxi" aria-labelledby="robotaxi-title" className={`${styles.section} ${styles.alt}`}>
          <Container>
            <p className={styles.tag}>Robotaxi and Cybercab</p>
            <h2 id="robotaxi-title">Reach riders near <em>Miami robotaxis.</em></h2>
            <p className={styles.intro}>Tesla Cybercab rides launched in Miami on December 10, 2026, and Waymo also runs in Miami. Tesla has no public advertising program for Cybercab or Robotaxi yet. Advantage AI can help AI companies reach riders now through rideshare media. We act as the liaison and handle strategy and creative.</p>
            <div className={`${styles.cards} ${styles.cols2}`}>
              {robotaxiChannels.map((channel) => (
                <article key={channel.n} className={styles.card}>
                  <p className={styles.num}>{channel.n}</p>
                  <h3>{channel.title}</h3>
                  <p>{channel.body}</p>
                </article>
              ))}
            </div>

            <h3 className={styles.blockTitle}>Concept mockups</h3>
            <p className={styles.tiesCopy}>A vehicle wrap and an in-cabin screen ad. Campaign art is designed to the specs for each placement.</p>
            <div className={styles.concepts} role="group" aria-describedby="robotaxi-disclaimer">
              {robotaxiConcepts.map((item) => (
                <figure key={item.src}>
                  <Image src={item.src} alt={item.alt} width={1280} height={720} sizes="(min-width: 860px) 560px, min(100vw, 1280px)" className={styles.conceptImage} />
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
            <p id="robotaxi-disclaimer" className={styles.disclaimer}>Concept visuals. Not affiliated with or endorsed by Tesla, Waymo or Uber.</p>

            <div className={`${styles.callout} ${styles.calloutSolid}`}>
              <p><strong>You deal with us. We deal with the media companies.</strong> These plans use rideshare screens, Uber in-app Journey Ads and outdoor placements. Advantage AI does not sell advertising on Tesla or Waymo vehicles. Availability, specs, approvals and pricing come from each media company and are set per project.</p>
              <Link className={styles.btn} href="/contact">Request a robotaxi media plan</Link>
            </div>
          </Container>
        </section>

        <section id="why" aria-labelledby="why-title" className={styles.section}>
          <Container className={styles.why}>
            <div>
              <p className={styles.tag}>Why Advantage AI</p>
              <h2 id="why-title">An engineer who understands the product. <em>A media pro who knows the message.</em></h2>
              <p className={styles.intro}>Most creative teams restyle what you hand them. We start by learning what your AI product does, then say it plainly.</p>
            </div>
            <div className={styles.points}>
              {reasons.map((reason) => (
                <div key={reason.title} className={styles.point}>
                  <strong>{reason.title}</strong>
                  <span>{reason.body}</span>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section id="consulting" aria-labelledby="consulting-title" className={`${styles.section} ${styles.alt}`}>
          <Container>
            <p className={styles.tag}>Also from Advantage AI</p>
            <h2 id="consulting-title">AI consulting for <em>businesses.</em></h2>
            <p className={styles.intro}>We are an independent AI consulting company. We build AI agents and workflows that cut manual work and get requests to the right people faster.</p>
            <div className={`${styles.cards} ${styles.cols3}`}>
              {consulting.map((service) => (
                <article key={service.title} className={styles.card}>
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                </article>
              ))}
            </div>
            <p className={styles.note}>
              Also: custom forecasting models and custom app development.{" "}
              <Link className={styles.textLink} href="/agent-lab">Explore the agent workflow demos</Link>
            </p>
          </Container>
        </section>

        <section id="realtors" aria-labelledby="realtors-title" className={styles.section}>
          <Container>
            <p className={styles.tag}>For realtors</p>
            <h2 id="realtors-title">Give your next listing a <em>follow-up plan.</em></h2>
            <p className={styles.intro}>We turn listing footage into short videos and set up a way to capture showing requests in one place, so the agent can follow up.</p>
            <div id="listing-example" className={`${styles.cards} ${styles.cols3}`}>
              {listingSteps.map((step) => (
                <article key={step.n} className={styles.card}>
                  <p className={styles.num}>{step.n}</p>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
            <p className={styles.note}>Illustrative example.</p>
            <div className={styles.callout}>
              <p><strong>Commercial real estate investment financing.</strong> Buying, renovating or refinancing an investment property? We can follow up about loan brokerage or a referral to a lending partner. Lending partners determine eligibility and terms.</p>
              <Link className={`${styles.btn} ${styles.btnOutline}`} href="/contact/financing">Ask about financing</Link>
            </div>
          </Container>
        </section>

        <section id="client-work" aria-labelledby="clients-title" className={`${styles.section} ${styles.alt} ${styles.work}`}>
          <Container>
            <p className={styles.tag}>Client work</p>
            <h2 id="clients-title">Campaign work for <em>local businesses.</em></h2>
            <p className={styles.intro}>Examples from South Florida clients. These are local-business projects, not AI-company work.</p>
            <div className={`${styles.cards} ${styles.cols2}`}>
              {clients.map((client) => (
                <article key={client.title} className={styles.card}>
                  <h3>{client.title}</h3>
                  <p className={styles.meta}>{client.meta}</p>
                  <p>{client.body}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section id="contact" aria-labelledby="contact-title" className={`${styles.section} ${styles.cta}`}>
          <Container>
            <h2 id="contact-title">Tell us what you are <em>launching.</em></h2>
            <p className={styles.intro}>A focused conversation with a real engineer. Tell us about your product, your timeline and where creative is stuck.</p>
            <div className={styles.ctas}>
              <Link className={styles.btn} href="/contact/creative-kit">Request quote</Link>
            </div>
            <p className={styles.contactLine}>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <span className={styles.dot}> · </span>
              <a href={telHref(site.phone)}>{site.phone}</a>
            </p>
          </Container>
        </section>
      </div>
      <ServiceAssistant />
    </>
  );
}
