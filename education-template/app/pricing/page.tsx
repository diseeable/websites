import type { Metadata } from "next";
import PricingCard from "@/app/components/PricingCard";
import FAQ from "@/app/components/FAQ";

export const metadata: Metadata = {
  title: "Pricing — Craft School",
  description: "Choose the plan that fits your learning goals. Free access to start, Pro for everything.",
};

const faqItems = [
  {
    question: "Can I switch plans at any time?",
    answer: "Yes. You can upgrade or downgrade at any time. When you upgrade, you get immediate access to all Pro features. When you downgrade, you keep Pro access until the end of your billing period.",
  },
  {
    question: "Is the Free plan really free?",
    answer: "Yes. No credit card required. You get access to selected lessons across all four courses — enough to get a real feel for the teaching style and quality before you commit.",
  },
  {
    question: "What does the Team plan include that Pro doesn't?",
    answer: "The Team plan adds cohort access for your entire team, group coaching sessions, a dedicated account manager, and custom invoicing. It is designed for companies investing in their team's design skills.",
  },
  {
    question: "Do certificates expire?",
    answer: "No. Certificates of completion are yours for life. They are tied to the specific course version you completed — if the course is updated, you can re-complete it for a new certificate.",
  },
];

export default function PricingPage() {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <span className="section-label">Pricing</span>
          <h1>
            {/* TODO: copy */}
            Simple pricing. No surprises.
          </h1>
          <p>
            {/* TODO: copy */}
            Start free and upgrade when you are ready. No long-term contracts, no hidden fees.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="pricing-grid">
            <PricingCard
              tier="Free"
              price="$0"
              description="Access selected lessons across all courses. No credit card required."
              features={[
                "Selected lessons from all 4 courses",
                "Community access (read-only)",
                "Course previews and syllabi",
                "Weekly newsletter",
              ]}
              ctaLabel="Get started free"
              ctaHref="/signup"
            />
            <PricingCard
              tier="Pro"
              price="$29"
              period="mo"
              description="Full access to every course, the community, and certification. The complete Craft School experience."
              features={[
                "All 4 courses — full access",
                "All future courses included",
                "Active community membership",
                "Certificates of completion",
                "Downloadable resources",
                "Priority support",
                "Cancel any time",
              ]}
              ctaLabel="Start Pro — $29/mo"
              ctaHref="/signup"
              featured
            />
            <PricingCard
              tier="Team"
              price="$19"
              period="seat/mo"
              description="Everything in Pro, plus cohort access, group coaching, and team-level reporting. Minimum 3 seats."
              features={[
                "Everything in Pro",
                "Live cohort access for all seats",
                "Monthly group coaching call",
                "Team progress dashboard",
                "Custom invoicing",
                "Dedicated account manager",
                "Volume discounts available",
              ]}
              ctaLabel="Talk to us"
              ctaHref="/contact"
            />
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section" style={{ borderTop: "1px solid #e4e4e4" }}>
        <div className="container">
          <div style={{ maxWidth: "720px", margin: "0 auto" }}>
            <div style={{ marginBottom: "48px" }}>
              <span className="section-label">FAQ</span>
              <h2 className="section-title">Pricing questions</h2>
            </div>
            <FAQ items={faqItems} />
          </div>
        </div>
      </section>
    </main>
  );
}
