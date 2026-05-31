import Link from "next/link";
import CTASection from "@/app/components/CTASection";
import FeatureSection from "@/app/components/FeatureSection";

const modules = [
  { slug: "analytics", name: "Analytics", description: "AI-powered pipeline intelligence and revenue forecasting." /* TODO: copy */ },
  { slug: "automation", name: "Automation", description: "No-code workflow builder for every revenue process." /* TODO: copy */ },
  { slug: "integrations", name: "Integrations", description: "Native bidirectional sync with 100+ tools." /* TODO: copy */ },
  { slug: "security", name: "Security", description: "Enterprise-grade security, compliance, and access controls." /* TODO: copy */ },
];

export default function ProductPage() {
  return (
    <>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">Product {/* TODO: copy */}</span>
          <h1>The CompanyName Platform</h1> {/* TODO: copy */}
          <p>
            {/* TODO: copy */}
            One unified platform to manage your entire revenue process — from first touch to renewal.
          </p>
        </div>

        {/* Module overview cards */}
        <section style={{ marginBottom: "80px" }}>
          <div className="value-props">
            {modules.map((mod) => (
              <div key={mod.slug} className="value-prop">
                <div className="value-prop-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <rect width="20" height="20" fill="#e4e4e4" />
                  </svg>
                </div>
                <h3>{mod.name}</h3>
                <p>{mod.description}</p>
                <Link href={`/product/${mod.slug}`} style={{ fontSize: "13px", fontWeight: 600, color: "#0a0a0a", marginTop: "16px", display: "inline-block" }}>
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Feature overview */}
        <FeatureSection
          title="Built for enterprise revenue teams" /* TODO: copy */
          description="CompanyName was designed from the ground up for complex B2B sales cycles — not retrofitted from a SMB tool." /* TODO: copy */
          bullets={[
            "Multi-product, multi-territory pipeline management",
            "Enterprise SSO, RBAC, and audit logs",
            "Custom objects and data model flexibility",
          ]}
          mediaLabel="Platform overview"
        />
        <FeatureSection
          title="Scales from startup to Fortune 500" /* TODO: copy */
          description="Start small and grow without migrating. Our architecture handles millions of records and hundreds of concurrent users without breaking a sweat." /* TODO: copy */
          bullets={[
            "99.9% uptime SLA (99.99% for Enterprise)",
            "Multi-region data residency",
            "Horizontal auto-scaling",
          ]}
          reverse
          mediaLabel="Scale diagram"
        />
      </div>

      <CTASection
        headline="See the full platform in action" /* TODO: copy */
        subhead="Book a personalized demo and we'll show you exactly how CompanyName fits your workflow." /* TODO: copy */
        primaryLabel="Book a demo"
        primaryHref="/demo"
        secondaryLabel="View pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
