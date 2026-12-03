import { Button, Container, CtaBand, Eyebrow, SectionHeading } from "@/components/ui";
import { ServicesHero } from "@/components/ServicesHero";
import { ServiceAssistant } from "@/components/ServiceAssistant";

const problems = [
  ["01", "Invoice intake", "/services#document-parsing"],
  ["02", "Purchase orders", "/services#document-parsing"],
  ["03", "Contract fields", "/services#document-parsing"],
  ["04", "CRM sync", "/services#pipeline-orchestration"],
  ["05", "Accounting handoff", "/services#pipeline-orchestration"],
  ["06", "Exception review", "/contact"],
  ["07", "Audit trail", "/services#pipeline-orchestration"],
  ["08", "Operational forecasts", "/services#forecasting"],
] as const;
const capabilities = [
  { number: "01", tag: "Document intelligence", title: "From document to usable data.", body: "Extract the fields that matter from invoices, purchase orders and contracts. Validate them before they reach your systems.", path: "Documents → Validation → Your database", href: "/services#document-parsing" },
  { number: "02", tag: "Workflow automation", title: "Let the handoffs handle themselves.", body: "Connect repetitive tasks with event-driven pipelines, clear exception handling and a record of what happened.", path: "Trigger → Process → Human review", href: "/services#pipeline-orchestration" },
  { number: "03", tag: "Systems integration", title: "Make your existing tools work together.", body: "Move information between your CRM, accounting software and databases, without replacing the systems your team knows.", path: "CRM ↔ Operations ↔ Reporting", href: "/services#integrations" },
];
const consultingServices = [
  { title: "AI Strategy & Readiness", body: "Assess your data, systems, and team readiness. Prioritize AI projects by business value and feasibility." },
  { title: "Business Process Automation", body: "Reduce manual work in intake, approvals, and reporting. Keep people in charge of exceptions." },
  { title: "Custom AI Solutions", body: "Design AI tools around your workflows and connect them to the systems your team uses." },
  { title: "Digital Transformation", body: "Plan how to modernize legacy processes and roll out changes in manageable stages." },
  { title: "AI Training & Implementation", body: "Train your team on the tools they’ll use and put review and support practices in place." },
];

const steps = [
  { title: "Find the right workflow", body: "Review the manual work, software dependencies and business value. Start with one clearly defined problem." },
  { title: "Design the handoffs", body: "Map your data, validation rules and human checkpoints before building the integration." },
  { title: "Test before going live", body: "Compare a staged pipeline with verified records. Review exceptions and agree on success criteria." },
  { title: "Launch with ownership", body: "Receive source code, documentation, monitoring and a walkthrough your team can use." },
];
const faqs = [
  ["Do we need to replace our current software?", "The focus is connecting to the software you already use. We assess APIs, data access and integration constraints during the evaluation, before agreeing on a scope."],
  ["Where should we start?", "Choose one repetitive workflow with clear inputs and outputs: invoice intake, record synchronization or a recurring reporting handoff. The evaluation helps determine feasibility and what to measure."],
  ["What happens after I request an evaluation?", "An engineer reviews your request and replies within one business day. We clarify the workflow and arrange next steps together. The form requests a conversation; it does not reserve a calendar slot."],
  ["Who owns the finished system?", "You retain the code, data and documentation. Engagements use defined milestones, with scope and pricing agreed before implementation."],
];

export default function Home() {
  return <>
    <ServicesHero />

    <section className="section-space" aria-label="Apps and financing">
      <Container className="grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl border border-line bg-surface p-7">
          <h2 className="text-2xl font-semibold text-ink">Custom app development</h2>
          <p className="mt-3 text-ink-soft">Give customers a place to book, request quotes, or manage their accounts. Build a tool your team can use every day.</p>
          <a href="/services#custom-apps" className="mt-5 inline-block text-link">Explore custom apps</a>
        </article>
        <article className="rounded-2xl border border-line bg-surface p-7">
          <h2 className="text-2xl font-semibold text-ink">Real estate loan brokerage</h2>
          <p className="mt-3 text-ink-soft">We broker loans for investment property purchases, renovations, and refinances. We also offer referrals to lending partners.</p>
          <a href="/services#real-estate-financing" className="mt-5 inline-block text-link">Explore financing inquiries</a>
        </article>
      </Container>
    </section>

    <section className="section-space bg-white" id="problems">
      <Container>
        <div className="section-intro">
          <SectionHeading eyebrow="Where to start" title={<>What should your team<br />stop doing manually?</>} />
          <p>Pick one repetitive handoff. We connect it to the software you already run, with validation and a person on the exceptions.</p>
        </div>
        <div className="problem-grid">
          {problems.map(([n, label, href]) => (
            <a key={n} href={href}><small>{n}</small><strong>{label}</strong></a>
          ))}
        </div>
      </Container>
    </section>

    <section id="capabilities" className="section-space bg-white">
      <Container>
        <div className="section-intro"><SectionHeading eyebrow="What we build" title={<>Practical systems.<br />A clearer way to work.</>} /><p>Start where the friction is. We connect AI to a specific business process, with the validation, visibility and human oversight it needs.</p></div>
        <div className="capability-grid">{capabilities.map(c=><article className="capability-card" key={c.number}><div className="capability-top"><span>{c.number}</span><span>{c.tag}</span></div><h3>{c.title}</h3><p>{c.body}</p><div className="capability-path">{c.path}</div><a href={c.href} className="text-link">Explore service <span aria-hidden="true">↗</span></a></article>)}</div>
      </Container>
    </section>

    <section id="ai-consulting" aria-labelledby="ai-consulting-heading" className="section-space">
      <Container>
        <h2 id="ai-consulting-heading" className="max-w-2xl text-3xl font-semibold text-ink sm:text-4xl">
          AI Consulting. Smarter Business. Better Results.
        </h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {consultingServices.map(({ title, body }) => (
            <li key={title} className="rounded-2xl border border-line bg-surface p-7">
              <h3 className="text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button href="/contact">Request an AI Consultation</Button>
        </div>
      </Container>
    </section>

    <ServiceAssistant />

    <section className="ownership-section section-space">
      <Container className="ownership-grid">
        <div><Eyebrow>Built to be operated</Eyebrow><h2>Automation should make work simpler.<br /><span>Including the work of managing it.</span></h2><p>Useful AI is more than a model. It is a system that fits your operations and stays understandable after launch.</p><Button href="/services" variant="light">See our approach</Button></div>
        <div className="ownership-list">{[["01", "Human checkpoints", "Review exceptions and keep consequential decisions in the right hands."],["02","Defined milestones", "Agree on deliverables and fixed-price scope before the build begins."],["03","Your code. Your control.","Keep the source, documentation and runbooks your team needs to operate the system."]].map(([n,t,b])=><div key={n}><span>{n}</span><div><h3>{t}</h3><p>{b}</p></div></div>)}</div>
      </Container>
    </section>

    <section className="section-space process-section" id="approach"><Container><div className="section-intro"><SectionHeading eyebrow="From first conversation to production" title="One workflow. A clear path." /><p>A focused first integration gives you something concrete to evaluate, before expanding to the rest of your operations.</p></div><ol className="process-grid">{steps.map((s,i)=><li key={s.title}><span className="step-number">0{i+1}</span><h3>{s.title}</h3><p>{s.body}</p></li>)}</ol></Container></section>

    <section className="section-space bg-white"><Container className="faq-layout"><SectionHeading eyebrow="A few things to know" title="Clear answers before we build." /><div className="faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></Container></section>
    <CtaBand title="What could your team stop doing manually?" body="Tell us about one workflow. We’ll help you understand where AI fits, what it would take to build, and what to measure." cta="Request a Systems Evaluation" />
  </>;
}
