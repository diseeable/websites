import type { Metadata } from "next";
import PricingTable from "../components/PricingTable";
import FAQ from "../components/FAQ";

export const metadata: Metadata = {
  title: "Pricing — ProductName", /* TODO: copy */
  description: "Simple, transparent pricing. Start free, scale as you grow.", /* TODO: copy */
};

const pricingFaqs = [
  {
    question: "Is there a free plan?", /* TODO: copy */
    answer:
      "Yes. Our free tier gives you access to the core features with generous limits. No credit card required to get started.", /* TODO: copy */
  },
  {
    question: "What payment methods do you accept?", /* TODO: copy */
    answer:
      "We accept all major credit and debit cards via Stripe. Enterprise customers can pay by invoice.", /* TODO: copy */
  },
  {
    question: "Can I cancel anytime?", /* TODO: copy */
    answer:
      "Absolutely. Cancel from your account settings at any time. You will retain access until the end of your billing period.", /* TODO: copy */
  },
  {
    question: "Do you offer annual billing?", /* TODO: copy */
    answer:
      "Yes — annual plans save you [TODO: X]% compared to monthly billing. Switch in your account settings.", /* TODO: copy */
  },
];

export default function PricingPage() {
  return (
    <main>
      {/* Page header */}
      <section className="page-header">
        <div className="container">
          <span className="section-label">Pricing</span>
          <h1>
            {/* TODO: copy */}
            Plans that grow with you
          </h1>
          <p>
            {/* TODO: copy */}
            Start free. Upgrade when your team is ready. No surprise charges,
            no lock-in.
          </p>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <PricingTable />

          {/* Feature comparison table */}
          <table className="pricing-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Free</th>
                <th>Pro</th>
                <th>Enterprise</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Projects</td>
                <td>3</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td>Team members</td>
                <td>5</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td>Analytics</td>
                <td>Basic</td>
                <td>Advanced</td>
                <td>Custom</td>
              </tr>
              <tr>
                <td>Storage</td>
                <td>1 GB</td>
                <td>50 GB</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td>API access</td>
                <td>&#10005;</td>
                <td>&#10003;</td>
                <td>&#10003;</td>
              </tr>
              <tr>
                <td>SSO / SAML</td>
                <td>&#10005;</td>
                <td>&#10005;</td>
                <td>&#10003;</td>
              </tr>
              <tr>
                <td>SLA</td>
                <td>&#10005;</td>
                <td>99.9% uptime</td>
                <td>Custom SLA</td>
              </tr>
              <tr>
                <td>Support</td>
                <td>Community</td>
                <td>Priority email</td>
                <td>Dedicated manager</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ borderTop: "1px solid #e4e4e4" }}>
        <div className="container">
          <div style={{ maxWidth: "720px" }}>
            <span className="section-label">FAQ</span>
            <h2 className="section-title" style={{ marginBottom: "48px" }}>
              {/* TODO: copy */}
              Common questions about pricing
            </h2>
            <FAQ items={pricingFaqs} />
          </div>
        </div>
      </section>
    </main>
  );
}
