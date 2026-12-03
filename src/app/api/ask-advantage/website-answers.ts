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
    answer: "The Client Work section shows two examples: a still ad and a short motion spot for Mobil 1 Lube Express in Lauderhill, and two homebuyer campaign flyers for Andre Barrett of The Barrett Group. The homepage shows the client images, with the motion spot and full real estate flyers available in each profile.",
    sources: [{ title: "Client work", path: "/#client-work" }],
  },
  {
    matches: (message: string) =>
      /\b(?:listing videos?|showing requests?|realtors?|real[ -]estate agents?)\b/i.test(message) &&
      /\b(?:follow[ -]?up|inquir(?:y|ies)|showing requests?|video|leads?)\b/i.test(message),
    answer: "Advantage helps realtors turn listing footage into short videos and set up a way to capture showing requests in one place. In the homepage example, the buyer’s request goes to the agent, who confirms the showing time. You can request a consultation to talk through the tools your team uses.",
    sources: [
      { title: "Listing workflow example", path: "/#listing-example" },
      { title: "Request an AI Consultation", path: "/contact" },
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
