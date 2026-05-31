import IntegrationCard from "@/app/components/IntegrationCard";
import CTASection from "@/app/components/CTASection";
import Link from "next/link";

const integrations = [
  { slug: "salesforce", name: "Salesforce", category: "CRM", description: "Bidirectional real-time sync with Salesforce Sales Cloud and Service Cloud." /* TODO: copy */ },
  { slug: "slack", name: "Slack", category: "Messaging", description: "Get pipeline alerts, deal updates, and team notifications directly in Slack." /* TODO: copy */ },
  { slug: "hubspot", name: "HubSpot", category: "CRM", description: "Sync contacts, deals, and activities with HubSpot CRM automatically." /* TODO: copy */ },
  { slug: "microsoft-teams", name: "Microsoft Teams", category: "Messaging", description: "Bring revenue insights and deal alerts into your Teams channels." /* TODO: copy */ },
  { slug: "zapier", name: "Zapier", category: "Automation", description: "Connect CompanyName to 5,000+ apps via Zapier with no code." /* TODO: copy */ },
];

export default function IntegrationsPage() {
  return (
    <>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">Integrations</span>
          <h1>Connect your entire stack</h1> {/* TODO: copy */}
          <p>
            {/* TODO: copy */}
            Native integrations with the tools your revenue team already uses — no middleware, no manual imports.
          </p>
        </div>

        {/* TODO: add search/filter */}
        <section style={{ marginBottom: "80px" }}>
          <div className="integration-grid">
            {integrations.map((integration) => (
              <IntegrationCard key={integration.slug} {...integration} />
            ))}
          </div>
        </section>

        <p style={{ fontSize: "14px", color: "#888", textAlign: "center", marginBottom: "80px" }}>
          Can&apos;t find your tool?{" "}
          <Link href="/contact" style={{ color: "#0a0a0a", fontWeight: 600 }}>
            Contact us
          </Link>{" "}
          — we may already have it in our roadmap, or we can build a custom integration.
        </p>
      </div>

      <CTASection
        headline="Need a custom integration?" /* TODO: copy */
        subhead="Our open API and developer documentation make it easy to build anything." /* TODO: copy */
        primaryLabel="View API docs"
        primaryHref="#" /* TODO: link to API docs */
        secondaryLabel="Contact us"
        secondaryHref="/contact"
      />
    </>
  );
}
