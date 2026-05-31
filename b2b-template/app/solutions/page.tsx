import Link from "next/link";
import CTASection from "@/app/components/CTASection";

const industrySlug = [
  { slug: "financial-services", name: "Financial Services", description: "Close complex deals faster in regulated environments." /* TODO: copy */ },
  { slug: "healthcare", name: "Healthcare", description: "HIPAA-ready revenue operations for health companies." /* TODO: copy */ },
  { slug: "retail", name: "Retail", description: "Manage B2B retail accounts and channel sales in one place." /* TODO: copy */ },
  { slug: "technology", name: "Technology", description: "Built for SaaS and technology companies that move fast." /* TODO: copy */ },
];

const roleSlugs = [
  { slug: "for-revenue-ops", name: "For Revenue Ops", description: "The RevOps platform that gives you control of the entire funnel." /* TODO: copy */ },
  { slug: "for-it-ops", name: "For IT Ops", description: "Enterprise security, integrations, and SSO done right." /* TODO: copy */ },
  { slug: "for-finance", name: "For Finance", description: "Forecast accuracy and contract lifecycle management." /* TODO: copy */ },
];

export default function SolutionsPage() {
  return (
    <>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">Solutions</span>
          <h1>Find your solution</h1> {/* TODO: copy */}
          <p>
            {/* TODO: copy */}
            CompanyName adapts to the way your industry and team work — not the other way around.
          </p>
        </div>

        {/* By industry */}
        <section style={{ marginBottom: "80px" }}>
          <span className="section-label" style={{ marginBottom: "32px" }}>By Industry</span>
          <div className="case-study-grid">
            {industrySlug.map((item) => (
              <Link key={item.slug} href={`/solutions/${item.slug}`} className="case-study-card">
                <div className="case-study-image">
                  <span style={{ fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#cccccc" }}>
                    {/* TODO: industry image */}
                    {item.name}
                  </span>
                </div>
                <div className="case-study-body">
                  <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>{item.name}</h3>
                  <p className="case-study-excerpt">{item.description}</p>
                  <span style={{ fontSize: "12px", fontWeight: 600, color: "#0a0a0a" }}>Explore →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* By role */}
        <section style={{ marginBottom: "80px" }}>
          <span className="section-label" style={{ marginBottom: "32px" }}>By Role</span>
          <div className="value-props">
            {roleSlugs.map((item) => (
              <div key={item.slug} className="value-prop">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <Link href={`/solutions/${item.slug}`} style={{ fontSize: "13px", fontWeight: 600, color: "#0a0a0a", marginTop: "16px", display: "inline-block" }}>
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>

      <CTASection
        headline="Not sure where to start?" /* TODO: copy */
        subhead="Talk to our team and we'll map out the right solution for your organization." /* TODO: copy */
        primaryLabel="Book a demo"
        primaryHref="/demo"
        secondaryLabel="View all integrations"
        secondaryHref="/integrations"
      />
    </>
  );
}
