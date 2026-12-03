import Link from "next/link";
import { Container } from "@/components/ui";
import { ServiceAssistant } from "@/components/ServiceAssistant";
import styles from "./invoice-home.module.css";

const consultation = "Request an AI Consultation";

const services = [
  { title: "Automated Document Parsing", description: "Extract and validate fields from invoices, purchase orders, contracts, and forms.", href: "/services#document-parsing" },
  { title: "Pipeline Orchestration", description: "Automate handoffs with review queues, retries, and a record of what happened.", href: "/services#pipeline-orchestration" },
  { title: "Systems Integration", description: "Connect your accounting, CRM, and operations tools so records move between them.", href: "/services#integrations" },
  { title: "Custom Forecasting Models", description: "Use your own operating data to anticipate demand, inventory, and resource needs.", href: "/services#forecasting" },
  { title: "Custom App Development", description: "Build a focused internal tool, dashboard, or customer portal around the way your team works.", href: "/services#custom-apps" },
];

function InvoiceWorkflow() {
  return (
    <figure id="invoice-workflow" className={styles.workflow}>
      <figcaption className={styles.workflowHead}>
        <h2>Follow the invoice</h2>
        <span>Example · Synthetic data</span>
      </figcaption>
      <ol className={styles.stages} aria-label="Invoice workflow">
        <li className={styles.capture}>
          <h3><span>01</span> Invoice received</h3>
          <div className={styles.invoice}>
            <div className={styles.invoiceTop}><strong>INVOICE</strong><span>INV-1042</span></div>
            <p><strong>Aster Office Supply</strong><br />Bill to Harbor Studio</p>
            <dl>
              <div><dt>Invoice date</dt><dd>Dec 1, 2026</dd></div>
              <div><dt>Purchase order</dt><dd>PO-0387</dd></div>
            </dl>
            <table>
              <thead><tr><th scope="col">Item</th><th scope="col">Amount</th></tr></thead>
              <tbody><tr><td>Office supplies</td><td>$480.00</td></tr></tbody>
            </table>
            <div className={styles.total}><strong>Total due</strong><strong>$480.00</strong></div>
          </div>
        </li>
        <li className={styles.extract}>
          <h3><span>02</span> Fields extracted</h3>
          <dl className={styles.fields}>
            <div><dt>Vendor</dt><dd>Aster Office Supply</dd></div>
            <div><dt>Invoice</dt><dd>INV-1042</dd></div>
            <div><dt>Total</dt><dd>$480.00</dd></div>
            <div><dt>PO</dt><dd>PO-0381</dd></div>
          </dl>
        </li>
        <li className={styles.review}>
          <h3><span>03</span> Human review</h3>
          <div className={styles.exception}>
            <strong><span aria-hidden="true">!</span> PO mismatch flagged</strong>
            <p>Accounts payable checks the invoice and corrects the PO to <b>PO-0387</b>.</p>
          </div>
        </li>
        <li className={styles.post}>
          <h3><span>04</span> Posted to accounting</h3>
          <div className={styles.record}>
            <span className={styles.check} aria-hidden="true">✓</span>
            <div><strong>Vendor bill validated</strong><p>INV-1042 · PO-0387</p></div>
            <strong className={styles.amount}>$480.00</strong>
          </div>
        </li>
      </ol>
    </figure>
  );
}

export default function Home() {
  return (
    <div className={styles.home}>
      <section aria-labelledby="home-title">
        <Container className={styles.hero}>
          <div className={styles.pitch}>
            <p className={styles.kicker}>AI consulting &amp; automation</p>
            <h1 id="home-title">Less manual work.<br /><em>Fewer errors.</em></h1>
            <p>We build AI workflows that move documents into the systems you already use and bring in your team when something needs a closer look.</p>
            <Link className={styles.cta} href="/contact">{consultation} <span aria-hidden="true">↗</span></Link>
            <a className={styles.jump} href="#capabilities">Explore AI consulting <span aria-hidden="true">↓</span></a>
          </div>
          <InvoiceWorkflow />
        </Container>
      </section>

      <section id="capabilities" className={styles.consulting} aria-labelledby="consulting-title">
        <Container className={styles.editorial}>
          <div>
            <h2 id="consulting-title">AI Consulting</h2>
            <p>Start with one workflow that slows your team down. We’ll map what can be automated and where a person should review the work.</p>
          </div>
          <ul className={styles.services}>
            {services.map(({ title, description, href }) => (
              <li key={title}>
                <Link href={href}>
                  <div><h3>{title}</h3><p>{description}</p></div>
                  <span aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ServiceAssistant />

      <section className={styles.contact} aria-labelledby="consultation-title">
        <Container className={styles.contactInner}>
          <div>
            <h2 id="consultation-title">Which handoff would you automate first?</h2>
            <p>Tell us what arrives, who handles it, and where it needs to go.</p>
          </div>
          <Link className={styles.cta} href="/contact">{consultation} <span aria-hidden="true">↗</span></Link>
        </Container>
      </section>
      <Container className={styles.related}>
        <span>Also from Advantage</span>
        <Link href="/services#real-estate-financing">Real estate loan brokerage <span aria-hidden="true">↗</span></Link>
      </Container>
    </div>
  );
}
