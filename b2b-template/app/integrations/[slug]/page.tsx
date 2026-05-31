import { notFound } from "next/navigation";
import CTASection from "@/app/components/CTASection";

const integrationData: Record<string, {
  name: string;
  category: string;
  description: string;
  features: string[];
  setupSteps: string[];
}> = {
  salesforce: {
    name: "Salesforce",
    category: "CRM",
    description: "Connect CompanyName to Salesforce for real-time bidirectional sync of contacts, accounts, opportunities, and activities.", /* TODO: copy */
    features: [
      "Real-time bidirectional sync",
      "Custom field mapping",
      "Opportunity stage syncing",
      "Activity logging back to SFDC",
      "Conflict resolution rules",
    ],
    setupSteps: [
      "Install the CompanyName package from Salesforce AppExchange",
      "Authenticate with your Salesforce admin credentials",
      "Map your Salesforce fields to CompanyName objects",
      "Configure sync frequency and conflict rules",
      "Run initial historical sync",
    ],
  },
  slack: {
    name: "Slack",
    category: "Messaging",
    description: "Bring pipeline intelligence into Slack. Get deal alerts, stage change notifications, and team digests where your team already works.", /* TODO: copy */
    features: [
      "Deal stage change notifications",
      "Weekly pipeline digest",
      "At-risk deal alerts",
      "Forecast summary posts",
      "Slash command pipeline lookups",
    ],
    setupSteps: [
      "Click 'Add to Slack' and authorize the CompanyName app",
      "Choose which Slack channels to post notifications to",
      "Configure which deal events trigger alerts",
      "Set up your weekly digest schedule",
      "Invite your team to try /deal commands",
    ],
  },
  hubspot: {
    name: "HubSpot",
    category: "CRM",
    description: "Sync contacts, companies, deals, and notes between HubSpot and CompanyName in real time — no duplicate data entry.", /* TODO: copy */
    features: [
      "Contact and company sync",
      "Deal and pipeline sync",
      "Email activity logging",
      "Custom property mapping",
      "HubSpot workflow triggers",
    ],
    setupSteps: [
      "Connect your HubSpot account via OAuth",
      "Map HubSpot properties to CompanyName fields",
      "Choose objects to sync (contacts, companies, deals)",
      "Set up conflict resolution preferences",
      "Trigger your first sync",
    ],
  },
  "microsoft-teams": {
    name: "Microsoft Teams",
    category: "Messaging",
    description: "Get revenue alerts, pipeline summaries, and deal notifications in Microsoft Teams channels.", /* TODO: copy */
    features: [
      "Channel notifications for deal events",
      "Daily pipeline digest",
      "At-risk deal alerts",
      "Forecast update posts",
      "Teams bot for pipeline queries",
    ],
    setupSteps: [
      "Install the CompanyName app from Microsoft AppSource",
      "Authorize the Teams integration",
      "Select channels for different notification types",
      "Configure notification thresholds",
      "Test with a sample deal event",
    ],
  },
  zapier: {
    name: "Zapier",
    category: "Automation",
    description: "Use Zapier to connect CompanyName to 5,000+ apps. Trigger Zaps on deal events, create deals from external sources, and more.", /* TODO: copy */
    features: [
      "Trigger Zaps on deal stage changes",
      "Create CompanyName deals from external apps",
      "Log activities from any Zapier-connected tool",
      "Send data to Google Sheets, Airtable, and more",
      "Multi-step Zap support",
    ],
    setupSteps: [
      "Create a Zapier account or log into your existing one",
      "Search for 'CompanyName' in the Zapier app directory",
      "Connect your CompanyName account via API key",
      "Choose a trigger event (e.g. Deal Stage Changed)",
      "Configure your action and turn on your Zap",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(integrationData).map((slug) => ({ slug }));
}

export default async function IntegrationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = integrationData[slug];
  if (!data) notFound();

  return (
    <>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">Integrations / {data.name}</span>
          <h1>{data.name}</h1>
          <p>{data.description}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", marginBottom: "80px" }}>
          <div>
            <div style={{ width: "80px", height: "80px", background: "#f0f0f0", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "32px", fontSize: "11px", color: "#aaa", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              {/* TODO: replace with real logo */}
              logo
            </div>
            <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "24px" }}>What&apos;s included</h2>
            <ul className="feature-list">
              {data.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "24px" }}>How to set up</h2>
            <ol style={{ paddingLeft: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "16px" }}>
              {data.setupSteps.map((step, i) => (
                <li key={i} style={{ display: "flex", gap: "16px", fontSize: "14px", color: "#444" }}>
                  <span style={{ fontWeight: 700, color: "#0a0a0a", minWidth: "24px" }}>{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <CTASection
        headline={`Connect ${data.name} today`} /* TODO: copy */
        subhead="Setup takes less than 10 minutes. No developer required." /* TODO: copy */
        primaryLabel="Book a demo"
        primaryHref="/demo"
        secondaryLabel="View all integrations"
        secondaryHref="/integrations"
      />
    </>
  );
}
