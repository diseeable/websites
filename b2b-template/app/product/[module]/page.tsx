import { notFound } from "next/navigation";
import FeatureSection from "@/app/components/FeatureSection";
import MetricsBar from "@/app/components/MetricsBar";
import TestimonialCard from "@/app/components/TestimonialCard";
import CTASection from "@/app/components/CTASection";

const moduleData: Record<string, {
  name: string;
  description: string;
  features: Array<{ title: string; description: string; bullets: string[]; reverse?: boolean }>;
}> = {
  analytics: {
    name: "Analytics",
    description: "Turn your pipeline data into predictable revenue with AI-powered forecasting and deal intelligence.", /* TODO: copy */
    features: [
      {
        title: "Forecast with confidence", /* TODO: copy */
        description: "Our AI model analyzes hundreds of signals to give you a forecast you can actually commit to — not a gut-feel number.", /* TODO: copy */
        bullets: ["Rolling 12-month forecast", "Deal health scoring", "Rep-level performance analytics"],
      },
      {
        title: "Pipeline visibility from every angle", /* TODO: copy */
        description: "Slice your pipeline by product, segment, rep, or region. Spot patterns your CRM reports will never surface.", /* TODO: copy */
        bullets: ["Custom dashboard builder", "Multi-dimensional filtering", "Automated weekly digest emails"],
        reverse: true,
      },
    ],
  },
  automation: {
    name: "Automation",
    description: "Build powerful revenue workflows without writing a single line of code.", /* TODO: copy */
    features: [
      {
        title: "Visual workflow builder", /* TODO: copy */
        description: "Drag, drop, and connect. Build automations that span your CRM, inbox, calendar, and Slack in minutes.", /* TODO: copy */
        bullets: ["300+ pre-built templates", "Cross-system triggers", "Human-in-the-loop approval steps"],
      },
      {
        title: "Automate the handoffs that kill deals", /* TODO: copy */
        description: "SDR to AE, AE to CSM, CSM to renewal — automate every transition with contextual handoff packages.", /* TODO: copy */
        bullets: ["Auto-generated deal summaries", "Next-step recommendations", "SLA alerts and escalations"],
        reverse: true,
      },
    ],
  },
  integrations: {
    name: "Integrations",
    description: "Connect CompanyName to every tool in your revenue stack — no middleware required.", /* TODO: copy */
    features: [
      {
        title: "Native CRM sync", /* TODO: copy */
        description: "Bidirectional real-time sync with Salesforce and HubSpot. Data flows both ways, always in sync.", /* TODO: copy */
        bullets: ["Custom field mapping", "Conflict resolution rules", "Real-time sync logs"],
      },
      {
        title: "Connect your entire stack", /* TODO: copy */
        description: "Slack, Microsoft Teams, Zapier, and 100+ more out of the box. Or use our open API to build your own.", /* TODO: copy */
        bullets: ["Open REST API + webhooks", "OAuth 2.0 authentication", "Sandbox environment for testing"],
        reverse: true,
      },
    ],
  },
  security: {
    name: "Security",
    description: "Enterprise-grade security and compliance built into every layer of the platform.", /* TODO: copy */
    features: [
      {
        title: "Zero-trust security architecture", /* TODO: copy */
        description: "Every request is authenticated and authorized. Data is encrypted in transit and at rest using AES-256.", /* TODO: copy */
        bullets: ["SOC 2 Type II certified", "ISO 27001 certified", "GDPR and HIPAA compliant"],
      },
      {
        title: "Granular access controls", /* TODO: copy */
        description: "Role-based access, attribute-based permissions, and a full audit log give your security team exactly what they need.", /* TODO: copy */
        bullets: ["SSO / SAML 2.0", "Custom roles and permissions", "Immutable audit log"],
        reverse: true,
      },
    ],
  },
};

export function generateStaticParams() {
  return [
    { module: "analytics" },
    { module: "automation" },
    { module: "integrations" },
    { module: "security" },
  ];
}

export default async function ProductModulePage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module: moduleSlug } = await params;
  const data = moduleData[moduleSlug];
  if (!data) notFound();

  return (
    <>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">Product / {data.name}</span>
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
      </div>

      <MetricsBar />

      <div className="container">
        <section className="section">
          <div className="testimonial-grid">
            <TestimonialCard
              metric="2×"
              quote={`The ${data.name} module paid for itself in the first quarter.`} /* TODO: copy */
              author="TODO: Author" /* TODO: copy */
              role="TODO: Role" /* TODO: copy */
              company="TODO: Company" /* TODO: copy */
            />
            <TestimonialCard
              metric="40%"
              quote="We had no idea how much time we were wasting until we saw the before and after." /* TODO: copy */
              author="TODO: Author" /* TODO: copy */
              role="TODO: Role" /* TODO: copy */
              company="TODO: Company" /* TODO: copy */
            />
          </div>
        </section>
      </div>

      <CTASection
        headline={`Ready to see ${data.name} in action?`} /* TODO: copy */
        subhead="Book a 30-minute demo and we'll show you exactly how it works for your team." /* TODO: copy */
        primaryLabel="Book a demo"
        primaryHref="/demo"
        secondaryLabel="View pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
