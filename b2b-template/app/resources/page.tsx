import LeadGateForm from "@/app/components/LeadGateForm";

const resources = [
  {
    id: "state-of-revenue-ops",
    title: "The State of Revenue Operations 2024",
    description: "Survey data from 500+ RevOps leaders on top challenges, tools, and priorities for the year ahead.",
    type: "Report",
  },
  {
    id: "forecasting-playbook",
    title: "The Forecasting Accuracy Playbook",
    description: "A step-by-step guide to cutting your forecast variance to under 5% in 90 days.",
    type: "Ebook",
  },
  {
    id: "pipeline-velocity-webinar",
    title: "Accelerating Pipeline Velocity — On-demand Webinar",
    description: "Watch our 45-minute webinar with three RevOps leaders on the tactics they use to move deals faster.",
    type: "Webinar",
  },
];

export default function ResourcesPage() {
  return (
    <div className="container">
      <div className="page-header">
        <span className="eyebrow">Resources</span>
        <h1>Resources for revenue teams</h1> {/* TODO: copy */}
        <p>
          {/* TODO: copy */}
          Playbooks, reports, and webinars to help your team drive more revenue.
        </p>
      </div>

      <section style={{ marginBottom: "80px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          {resources.map((r) => (
            <div key={r.id} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", borderTop: "1px solid #e4e4e4", paddingTop: "48px", alignItems: "start" }}>
              <div>
                <span className="badge" style={{ marginBottom: "16px" }}>{r.type}</span>
                <h2 style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "-0.01em", marginBottom: "12px" }}>{r.title}</h2>
                <p style={{ fontSize: "15px", color: "#666", lineHeight: 1.75 }}>{r.description}</p>
              </div>
              <div style={{ background: "#f9f9f9", padding: "32px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "24px" }}>Download for free</h3>
                {/* TODO: modal gate */}
                <LeadGateForm />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
