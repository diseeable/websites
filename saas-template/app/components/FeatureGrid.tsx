const features = [
  {
    title: "Instant collaboration", /* TODO: copy */
    description:
      "Work alongside your team in real time. Comments, assignments, and activity feed keep everyone aligned without extra meetings.", /* TODO: copy */
  },
  {
    title: "Automated workflows", /* TODO: copy */
    description:
      "Set up powerful automations in minutes, not days. Trigger actions based on events and let the platform handle the busywork.", /* TODO: copy */
  },
  {
    title: "Deep analytics", /* TODO: copy */
    description:
      "Understand what matters with dashboards built for decision-makers. Track KPIs, spot trends, and act on data — not gut feel.", /* TODO: copy */
  },
  {
    title: "Enterprise-grade security", /* TODO: copy */
    description:
      "SOC 2 Type II certified, end-to-end encrypted, and auditable. Your data stays yours, full stop.", /* TODO: copy */
  },
];

function IconPlaceholder() {
  return (
    <svg
      className="feature-card-icon"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* TODO: replace with real icon */}
      <rect x="4" y="4" width="32" height="32" rx="4" fill="#e4e4e4" />
      <rect x="12" y="12" width="16" height="16" rx="2" fill="#cccccc" />
    </svg>
  );
}

export default function FeatureGrid() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header-centered">
          <span className="section-label">Features</span>
          <h2 className="section-title">
            {/* TODO: copy */}
            Everything your team needs to move fast
          </h2>
          <p className="section-sub">
            {/* TODO: copy */}
            Stop duct-taping tools together. ProductName gives you a single
            platform that scales from startup to enterprise.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((f) => (
            <div key={f.title} className="feature-card">
              <IconPlaceholder />
              <h3>{f.title}</h3>
              <p>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
