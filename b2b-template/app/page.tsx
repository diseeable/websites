import Hero from "@/app/components/Hero";
import MetricsBar from "@/app/components/MetricsBar";
import ValueProp from "@/app/components/ValueProp";
import FeatureSection from "@/app/components/FeatureSection";
import TestimonialCard from "@/app/components/TestimonialCard";
import CaseStudyCard from "@/app/components/CaseStudyCard";
import CTASection from "@/app/components/CTASection";
import Link from "next/link";

const testimonials = [
  {
    metric: "2.4×",
    quote: "We closed deals twice as fast after switching. The automation workflows alone saved our RevOps team 20 hours a week.", /* TODO: copy */
    author: "Sarah Chen",
    role: "VP Revenue Operations",
    company: "Acme Corp",
  },
  {
    metric: "60%",
    quote: "Onboarding used to take 6 weeks. Now we're live with new customers in under 2. That's a game changer for NRR.", /* TODO: copy */
    author: "Marcus Webb",
    role: "Director of Operations",
    company: "Globex Industries",
  },
  {
    metric: "$4.2M",
    quote: "We attribute $4.2M in additional ARR directly to the pipeline visibility and forecasting accuracy we gained.", /* TODO: copy */
    author: "Priya Nair",
    role: "Chief Revenue Officer",
    company: "Apex Solutions",
  },
  {
    metric: "99.9%",
    quote: "Our compliance team was skeptical at first. After seeing the SOC 2 report and GDPR controls, they approved it same week.", /* TODO: copy */
    author: "Tom Ricci",
    role: "CISO",
    company: "Acme Corp",
  },
];

const caseStudies = [
  {
    slug: "acme-corp",
    company: "Acme Corp",
    metric: "2.4× faster deal cycles",
    excerpt: "How Acme Corp eliminated manual handoffs and doubled their close rate in 90 days.", /* TODO: copy */
    industry: "Technology",
  },
  {
    slug: "globex-industries",
    company: "Globex Industries",
    metric: "60% reduction in onboarding time",
    excerpt: "Globex cut customer onboarding from 6 weeks to under 2 using automated workflows.", /* TODO: copy */
    industry: "Manufacturing",
  },
  {
    slug: "apex-solutions",
    company: "Apex Solutions",
    metric: "$4.2M additional ARR",
    excerpt: "Apex unlocked $4.2M in net new ARR by improving forecast accuracy and pipeline hygiene.", /* TODO: copy */
    industry: "Financial Services",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <MetricsBar />

      <div className="container">
        {/* Value props */}
        <ValueProp />

        {/* Feature sections */}
        <div>
          <FeatureSection
            title="See every deal, every risk, in real time" /* TODO: copy */
            description="Stop flying blind. Our pipeline intelligence layer surfaces at-risk deals, predicts close dates, and tells your reps exactly what to do next." /* TODO: copy */
            bullets={[
              "AI-powered deal scoring and risk flags",
              "Accurate forecasting with confidence intervals",
              "Real-time pipeline health dashboard",
            ]}
            mediaLabel="Pipeline analytics screenshot"
          />
          <FeatureSection
            title="Automate the work that kills your team&apos;s productivity" /* TODO: copy */
            description="From lead routing to renewal triggers, our workflow engine handles the repetitive work so your team can focus on relationships." /* TODO: copy */
            bullets={[
              "Visual no-code workflow builder",
              "300+ pre-built automation templates",
              "Cross-team handoff automation",
            ]}
            reverse
            mediaLabel="Automation builder screenshot"
          />
          <FeatureSection
            title="Connect every tool your revenue team already uses" /* TODO: copy */
            description="Native bidirectional sync with Salesforce, HubSpot, Slack, and 100+ more tools. No data loss, no duplicate work." /* TODO: copy */
            bullets={[
              "Two-way sync with your CRM",
              "Slack and Teams notifications",
              "Open API for custom integrations",
            ]}
            mediaLabel="Integrations screenshot"
          />
        </div>

        {/* Testimonials */}
        <section className="section">
          <div className="section-header-centered">
            <span className="section-label">Social proof {/* TODO: copy */}</span>
            <h2 className="section-title">Trusted by revenue leaders everywhere</h2> {/* TODO: copy */}
          </div>
          <div className="testimonial-grid">
            {testimonials.map((t) => (
              <TestimonialCard key={t.author} {...t} />
            ))}
          </div>
        </section>

        {/* Case studies */}
        <section className="section">
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "48px" }}>
            <div>
              <span className="section-label">Customer stories {/* TODO: copy */}</span>
              <h2 className="section-title">From the customers</h2> {/* TODO: copy */}
            </div>
            <Link href="/customers" style={{ fontSize: "13px", fontWeight: 600, color: "#888", letterSpacing: "0.04em" }}>
              See all case studies →
            </Link>
          </div>
          <div className="case-study-grid">
            {caseStudies.map((cs) => (
              <CaseStudyCard key={cs.slug} {...cs} />
            ))}
          </div>
        </section>
      </div>

      <CTASection
        headline="Ready to close more deals?" /* TODO: copy */
        subhead="Join 500+ revenue teams that have accelerated their pipeline with CompanyName." /* TODO: copy */
        primaryLabel="Book a demo"
        primaryHref="/demo"
        secondaryLabel="Start for free"
        secondaryHref="/demo"
      />
    </>
  );
}
