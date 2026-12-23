import { site } from "@/lib/site";

const topics = [
  {
    matches: (message: string) =>
      /\b(?:financ(?:e|ing)|loans?|refinanc(?:e|ing)|mortgages?)\b/i.test(message) &&
      /\b(?:commercial|real[ -]estate|investment propert(?:y|ies)|lending partners?)\b/i.test(message),
    answer: "You can use the financing inquiry form to tell Advantage about your commercial or investment property and the funding you need. Advantage can follow up about loan brokerage or a referral. Lending partners determine eligibility, rates, and terms.",
    sources: [
      { title: "Real estate loan brokerage", path: "/services#real-estate-financing" },
      { title: "Ask about financing", path: "/contact/financing" },
    ],
  },
  {
    matches: (message: string) =>
      /\b(?:client (?:work|profiles?|campaigns?)|campaign examples?|mobil\s*1|lube express|andre barrett|barrett group)\b/i.test(message),
    answer: "The Client Work section describes two South Florida examples. Mobil 1 Lube Express in Lauderhill has a still ad and a vertical motion spot for the shop’s oil-change service. Andre Barrett of The Barrett Group has two homebuyer campaign flyers, one for new-construction tours and one for the Hometown Heroes program. These are local-business projects, not AI-company work.",
    sources: [{ title: "Client work", path: "/#client-work" }],
  },
  {
    matches: (message: string) =>
      /\b(?:listing videos?|showing requests?|realtors?|real[ -]estate agents?)\b/i.test(message) &&
      /\b(?:follow[ -]?up|inquir(?:y|ies)|showing requests?|video|leads?)\b/i.test(message),
    answer: "Advantage helps realtors turn listing footage into short videos and set up a way to capture showing requests in one place. In the homepage example, the buyer’s request goes to the agent, who confirms the showing time. You can request a consultation to talk through the tools your team uses.",
    sources: [
      { title: "Listing workflow example", path: "/#listing-example" },
      { title: "Request a consultation", path: "/contact" },
    ],
  },
  {
    matches: (message: string) =>
      /\b(?:robotaxis?|cybercabs?|rideshare|journey ads|car-tops?|in-car tablets?|in-cabin|vehicle wraps?)\b/i.test(message),
    answer: "Tesla Cybercab rides launched in Miami on December 10, 2026, and Waymo also runs in Miami. Tesla has no public advertising program for Cybercab or Robotaxi yet. Advantage AI can help AI companies reach riders now through rideshare media: digital car-top screens, in-car tablet screens, Uber in-app Journey Ads, and outdoor placements near robotaxi pickup areas in Brickell, Wynwood, Downtown and South Beach. Advantage acts as the liaison and handles strategy and creative. Advantage is not affiliated with or endorsed by Tesla, Waymo or Uber, and does not sell advertising on Tesla or Waymo vehicles. Pricing is set per project.",
    sources: [
      { title: "Robotaxi and Cybercab", path: "/#robotaxi" },
      { title: "Request a robotaxi media plan", path: "/contact" },
    ],
  },
  {
    matches: (message: string) =>
      /\b(?:outdoor(?: advertising)?|billboards?|bus benches|building displays?|mobile billboards?|liaison)\b/i.test(message),
    answer: "Advantage AI helps AI companies with billboards, bus benches, building displays, and mobile billboards in Broward and Miami-Dade. A mobile billboard is a truck or trailer carrying a billboard on a planned route through South Florida streets and event areas. The outdoor section has an interactive map of highways and neighborhoods, including I-95, Florida's Turnpike, I-595, US-1, Fort Lauderdale, Hollywood, Aventura, Wynwood, Downtown Miami, Brickell, and South Beach. The Turnpike is a billboard corridor through both Broward and Miami-Dade. Outdoor can make a software product feel real and local, near a launch, a conference, or a robotaxi pickup area. Advantage plans the placement, prepares the creative, and coordinates the booking. Measurement can include a QR code, a campaign web address, and impression figures when the media company provides them. Advantage does not publish scan or impression counts. Advantage AI is an independent liaison and does not own or operate outdoor media. Availability, specs, approvals, and pricing come from the media company and are set per project.",
    sources: [
      { title: "Outdoor advertising", path: "/#outdoor" },
      { title: "Get placement options", path: "/#placement-options" },
    ],
  },
  {
    matches: (message: string) =>
      /\b(?:creative kits?|launch kit|pitch deck|swag|merch|booth visuals?|lanyards?)\b/i.test(message),
    answer: "Advantage AI makes creative kits for AI companies: a Launch Kit, a Pitch + Story Deck, an Event Kit, a Swag Kit, and a monthly creative retainer. Pick one kit for a launch or an event, or keep a steady flow of assets going each month. Scope is agreed up front. Pricing is set per project.",
    sources: [
      { title: "Creative kits", path: "/#offer" },
      { title: "Request a quote", path: "/contact/creative-kit" },
    ],
  },
  {
    matches: (message: string) =>
      /\b(?:pric(?:e|es|ing)|cost|how much does)\b/i.test(message),
    answer: "Pricing is set per project. Tell Advantage what you are launching and the team will scope it. Advantage does not publish package prices. For outdoor placements, availability, specs, approvals, and pricing come from the outdoor advertising company.",
    sources: [
      { title: "Creative kits", path: "/#offer" },
      { title: "Request a quote", path: "/contact/creative-kit" },
    ],
  },
];

export function answerFromWebsite(message: string) {
  const topic = topics.find(({ matches }) => matches(message));
  if (!topic) return null;

  return {
    business: site.name,
    mode: "curated_retrieval",
    supported: true,
    answer: topic.answer,
    sources: topic.sources.map(({ title, path }) => ({
      title,
      url: new URL(path, site.url).href,
    })),
  };
}
