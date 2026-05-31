import PricingTable from "@/app/components/PricingTable";
import ComparisonTable from "@/app/components/ComparisonTable";
import FAQ from "@/app/components/FAQ";
import CTASection from "@/app/components/CTASection";
import Link from "next/link";

const pricingFAQs = [
  {
    question: "How does pricing work?",
    answer: "Starter is free forever. Growth is priced per seat, billed annually. Enterprise pricing is custom based on your team size, usage, and contract terms. Contact our sales team for a quote.", /* TODO: copy */
  },
  {
    question: "Can I switch plans?",
    answer: "Yes. You can upgrade from Starter to Growth at any time. Upgrading from Growth to Enterprise is handled by our sales team, who will help you migrate with zero downtime.", /* TODO: copy */
  },
  {
    question: "What counts as a user seat?",
    answer: "Any user who logs into CompanyName counts as a seat. You can add read-only stakeholder views for free — they don't count toward your seat limit.", /* TODO: copy */
  },
  {
    question: "Do you offer monthly billing?",
    answer: "Growth plans can be billed monthly at a small premium, or annually for the best rate. Enterprise contracts are annual. Contact us for details.", /* TODO: copy */
  },
  {
    question: "What happens when I reach my seat limit?",
    answer: "You'll receive a notification when you're approaching your seat limit, with a clear upgrade path. We won't lock anyone out unexpectedly.", /* TODO: copy */
  },
  {
    question: "Is there a free trial?",
    answer: "Starter is free forever with no credit card required. Growth plans include a 14-day free trial with full features. Enterprise includes a structured proof-of-concept period.", /* TODO: copy */
  },
];

export default function PricingPage() {
  return (
    <>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">Pricing</span>
          <h1>Simple, transparent pricing</h1> {/* TODO: copy */}
          <p>
            {/* TODO: copy */}
            Start free. Scale as you grow. No hidden fees, no seat traps.
          </p>
        </div>

        {/* TODO: monthly/annual toggle */}

        <section style={{ marginBottom: "80px" }}>
          <PricingTable />
        </section>

        {/* Comparison table */}
        <section style={{ marginBottom: "80px" }}>
          <h2 className="section-title" style={{ marginBottom: "32px" }}>Compare plans</h2>
          <ComparisonTable />
        </section>

        {/* Enterprise callout */}
        <section style={{ padding: "64px", background: "#f5f5f5", marginBottom: "80px", textAlign: "center" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "16px" }}>
            {/* TODO: copy */}
            Need something custom?
          </h2>
          <p style={{ fontSize: "16px", color: "#666", lineHeight: 1.7, maxWidth: "48ch", margin: "0 auto 32px" }}>
            {/* TODO: copy */}
            Enterprise deals include custom pricing, dedicated support, SLA guarantees, and white-glove onboarding. Let&apos;s talk.
          </p>
          <Link href="/demo" className="btn-primary">Talk to sales</Link>
        </section>

        {/* FAQ */}
        <section style={{ marginBottom: "80px" }}>
          <h2 className="section-title" style={{ marginBottom: "40px" }}>Pricing FAQ</h2>
          <FAQ items={pricingFAQs} />
        </section>
      </div>

      <CTASection
        headline="Start for free today" /* TODO: copy */
        subhead="No credit card required. Get started in 5 minutes." /* TODO: copy */
        primaryLabel="Get started free"
        primaryHref="/demo"
        secondaryLabel="Talk to sales"
        secondaryHref="/contact"
      />
    </>
  );
}
