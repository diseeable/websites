import { notFound } from "next/navigation";
import FeatureSection from "@/app/components/FeatureSection";
import TestimonialCard from "@/app/components/TestimonialCard";
import CTASection from "@/app/components/CTASection";

const solutionData: Record<string, {
  name: string;
  eyebrow: string;
  description: string;
  features: Array<{ title: string; description: string; bullets: string[]; reverse?: boolean }>;
  testimonial: { metric: string; quote: string; author: string; role: string; company: string };
}> = {
  "financial-services": {
    name: "Financial Services",
    eyebrow: "Solutions / Financial Services",
    description: "Revenue operations for banks, fintechs, and asset managers operating in complex, regulated environments.", /* TODO: copy */
    features: [
      {
        title: "Compliance-first deal management", /* TODO: copy */
        description: "Audit trails, data residency controls, and FINRA-friendly workflows built in from day one.", /* TODO: copy */
        bullets: ["Immutable audit log", "Data residency in EU/US/APAC", "Role-based approval workflows"],
      },
      {
        title: "Manage complex, multi-stakeholder deals", /* TODO: copy */
        description: "Financial services deals involve procurement, legal, compliance, and IT. Track every stakeholder and every approval.", /* TODO: copy */
        bullets: ["Stakeholder mapping", "Multi-threaded deal views", "Automated legal review triggers"],
        reverse: true,
      },
    ],
    testimonial: {
      metric: "$4.2M",
      quote: "We finally have pipeline visibility that our CFO actually trusts.", /* TODO: copy */
      author: "TODO: Author",
      role: "CRO",
      company: "TODO: FinServ Company",
    },
  },
  "healthcare": {
    name: "Healthcare",
    eyebrow: "Solutions / Healthcare",
    description: "HIPAA-ready revenue operations for health systems, life sciences, and health tech companies.", /* TODO: copy */
    features: [
      {
        title: "HIPAA-compliant from day one", /* TODO: copy */
        description: "Business Associate Agreements, data encryption, access controls, and breach notification procedures are all handled.", /* TODO: copy */
        bullets: ["BAA available for all plans", "PHI data handling controls", "HIPAA audit logs"],
      },
      {
        title: "Manage long enterprise sales cycles", /* TODO: copy */
        description: "Healthcare deals can span 18+ months. Track clinical champions, procurement, and C-suite all in one place.", /* TODO: copy */
        bullets: ["Long-cycle deal tracking", "Clinical stakeholder mapping", "Committee approval workflows"],
        reverse: true,
      },
    ],
    testimonial: {
      metric: "8 mo",
      quote: "We cut our average sales cycle from 14 months to 8 without adding headcount.", /* TODO: copy */
      author: "TODO: Author",
      role: "VP Sales",
      company: "TODO: Healthcare Company",
    },
  },
  "retail": {
    name: "Retail",
    eyebrow: "Solutions / Retail",
    description: "Manage B2B retail accounts, channel partners, and trade promotions in one unified platform.", /* TODO: copy */
    features: [
      {
        title: "Account-based selling for retail", /* TODO: copy */
        description: "Track every buyer at every retailer, their open POs, promotional calendars, and renewal dates.", /* TODO: copy */
        bullets: ["Account hierarchy management", "Buyer contact tracking", "Trade promotion workflows"],
      },
      {
        title: "Channel partner management", /* TODO: copy */
        description: "Give your distributors and channel partners visibility into their pipeline without giving them access to everything.", /* TODO: copy */
        bullets: ["Partner portal access", "Co-selling workflows", "Channel deal registration"],
        reverse: true,
      },
    ],
    testimonial: {
      metric: "35%",
      quote: "We grew channel revenue by 35% in one year after getting visibility into partner pipelines.", /* TODO: copy */
      author: "TODO: Author",
      role: "VP Channel Sales",
      company: "TODO: Retail Company",
    },
  },
  "technology": {
    name: "Technology",
    eyebrow: "Solutions / Technology",
    description: "Built for SaaS and technology companies that sell fast, scale fast, and iterate fast.", /* TODO: copy */
    features: [
      {
        title: "PLG + sales-assist in one platform", /* TODO: copy */
        description: "Connect your product usage data to your sales pipeline and let your reps know exactly when to reach out.", /* TODO: copy */
        bullets: ["Product usage signal triggers", "PQL scoring and routing", "Usage-based expansion alerts"],
      },
      {
        title: "Land and expand at scale", /* TODO: copy */
        description: "Track expansion ARR, NRR, and seat growth across your entire customer base — not just new logos.", /* TODO: copy */
        bullets: ["Expansion pipeline tracking", "NRR and GRR dashboards", "Churn risk alerts"],
        reverse: true,
      },
    ],
    testimonial: {
      metric: "140%",
      quote: "Our NRR went from 108% to 140% in 18 months. The expansion playbooks made the difference.", /* TODO: copy */
      author: "TODO: Author",
      role: "CEO",
      company: "TODO: Tech Company",
    },
  },
  "for-revenue-ops": {
    name: "For Revenue Ops",
    eyebrow: "Solutions / Revenue Ops",
    description: "The RevOps platform that gives you ownership of the entire funnel — from lead to renewal.", /* TODO: copy */
    features: [
      {
        title: "One system of record for revenue", /* TODO: copy */
        description: "Align marketing, sales, and CS on the same data, the same metrics, and the same workflows.", /* TODO: copy */
        bullets: ["Unified funnel reporting", "Cross-functional automation", "Revenue attribution modeling"],
      },
      {
        title: "Governance without the bottlenecks", /* TODO: copy */
        description: "Field validation, data hygiene rules, and duplicate prevention run automatically so you don't have to police the CRM.", /* TODO: copy */
        bullets: ["Automated data hygiene", "Field-level validation rules", "Duplicate detection and merge"],
        reverse: true,
      },
    ],
    testimonial: {
      metric: "20 hrs",
      quote: "My team gets back 20 hours a week they used to spend on manual data cleanup and reporting.", /* TODO: copy */
      author: "TODO: Author",
      role: "Head of RevOps",
      company: "TODO: Company",
    },
  },
  "for-it-ops": {
    name: "For IT Ops",
    eyebrow: "Solutions / IT Ops",
    description: "Enterprise security, single sign-on, and seamless integrations — all managed from one console.", /* TODO: copy */
    features: [
      {
        title: "Enterprise SSO and SCIM provisioning", /* TODO: copy */
        description: "Connect to Okta, Azure AD, or any SAML 2.0 provider. Provision and deprovision users automatically.", /* TODO: copy */
        bullets: ["SAML 2.0 + OIDC SSO", "SCIM auto-provisioning", "Just-in-time user creation"],
      },
      {
        title: "Your security team will approve it", /* TODO: copy */
        description: "SOC 2 Type II, ISO 27001, GDPR, and HIPAA. Plus a dedicated security portal with penetration test results on request.", /* TODO: copy */
        bullets: ["Security portal access", "Annual pen test reports", "Vendor security questionnaire support"],
        reverse: true,
      },
    ],
    testimonial: {
      metric: "1 day",
      quote: "Our security review usually takes 3 months. CompanyName passed in a single day.", /* TODO: copy */
      author: "TODO: Author",
      role: "CISO",
      company: "TODO: Company",
    },
  },
  "for-finance": {
    name: "For Finance",
    eyebrow: "Solutions / Finance",
    description: "Forecast accuracy, contract lifecycle management, and revenue recognition data your finance team can rely on.", /* TODO: copy */
    features: [
      {
        title: "Forecasts the CFO can commit to", /* TODO: copy */
        description: "AI-powered forecast models with historical accuracy metrics. Know exactly how confident to be in your number.", /* TODO: copy */
        bullets: ["Board-ready forecast reports", "Scenario planning (base/bull/bear)", "Forecast accuracy tracking"],
      },
      {
        title: "Contract and renewal visibility", /* TODO: copy */
        description: "Never miss a renewal. Track every contract, auto-renewal date, and upsell opportunity across your entire book.", /* TODO: copy */
        bullets: ["Contract lifecycle tracking", "Auto-renewal alerts", "ARR waterfall reporting"],
        reverse: true,
      },
    ],
    testimonial: {
      metric: "±3%",
      quote: "Our forecast variance dropped from ±18% to ±3%. Our board meetings are completely different now.", /* TODO: copy */
      author: "TODO: Author",
      role: "CFO",
      company: "TODO: Company",
    },
  },
};

export function generateStaticParams() {
  return Object.keys(solutionData).map((slug) => ({ slug }));
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = solutionData[slug];
  if (!data) notFound();

  return (
    <>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h1>{data.name}</h1>
          <p>{data.description}</p>
        </div>

        {data.features.map((f, i) => (
          <FeatureSection
            key={i}
            title={f.title}
            description={f.description}
            bullets={f.bullets}
            reverse={f.reverse}
            mediaLabel={`${data.name} screenshot`}
          />
        ))}

        <section className="section">
          <div className="testimonial-grid">
            <TestimonialCard {...data.testimonial} />
            <TestimonialCard
              metric="TODO"
              quote="TODO: add second testimonial for this persona." /* TODO: copy */
              author="TODO: Author"
              role="TODO: Role"
              company="TODO: Company"
            />
          </div>
        </section>
      </div>

      <CTASection
        headline={`Ready to see it work for ${data.name}?`} /* TODO: copy */
        subhead="Book a demo tailored to your industry and role." /* TODO: copy */
        primaryLabel="Book a demo"
        primaryHref="/demo"
        secondaryLabel="See customer stories"
        secondaryHref="/customers"
      />
    </>
  );
}
