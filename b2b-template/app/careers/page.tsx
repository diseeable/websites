const openRoles = [
  { title: "Senior Software Engineer, Platform", team: "Engineering", location: "Remote (US)", type: "Full-time" },
  { title: "Account Executive, Mid-Market", team: "Sales", location: "San Francisco, CA", type: "Full-time" },
  { title: "Customer Success Manager", team: "Customer Success", location: "Remote (US/EU)", type: "Full-time" },
];

const values = [
  "Work on hard problems that matter",
  "Build alongside world-class teammates",
  "Competitive compensation + meaningful equity",
  "Flexible remote-first culture",
];

export default function CareersPage() {
  return (
    <div className="container">
      <div className="page-header">
        <span className="eyebrow">Careers</span>
        <h1>Help us build the future of revenue operations</h1> {/* TODO: copy */}
        <p>
          {/* TODO: copy */}
          We&apos;re a small team doing big things. Come build with us.
        </p>
      </div>

      {/* Why us */}
      <section style={{ marginBottom: "80px" }}>
        <h2 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "32px" }}>
          Why CompanyName? {/* TODO: copy */}
        </h2>
        <div className="value-props">
          {values.map((v) => (
            <div key={v} className="value-prop">
              <p style={{ fontSize: "16px", fontWeight: 600, color: "#0a0a0a" }}>{v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Open roles */}
      <section style={{ marginBottom: "80px" }}>
        <h2 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "32px" }}>
          Open roles {/* TODO: copy */}
        </h2>
        {/* TODO: connect to Greenhouse/Lever/Ashby */}
        <div style={{ borderTop: "1px solid #e4e4e4" }}>
          {openRoles.map((role) => (
            <div key={role.title} style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "24px", alignItems: "center", padding: "24px 0", borderBottom: "1px solid #e4e4e4" }}>
              <div>
                <p style={{ fontSize: "17px", fontWeight: 700, color: "#0a0a0a", marginBottom: "8px" }}>{role.title}</p>
                <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "12px", color: "#888" }}>{role.team}</span>
                  <span style={{ fontSize: "12px", color: "#888" }}>·</span>
                  <span style={{ fontSize: "12px", color: "#888" }}>{role.location}</span>
                  <span style={{ fontSize: "12px", color: "#888" }}>·</span>
                  <span style={{ fontSize: "12px", color: "#888" }}>{role.type}</span>
                </div>
              </div>
              <a href="#" className="btn-secondary" style={{ fontSize: "12px" }}>
                Apply {/* TODO: link to ATS */}
              </a>
            </div>
          ))}
        </div>
      </section>

      <p style={{ fontSize: "14px", color: "#888", marginBottom: "80px" }}>
        {/* TODO: copy */}
        Don&apos;t see a role that fits? Send your resume to{" "}
        <a href="mailto:jobs@company.com" style={{ color: "#0a0a0a", fontWeight: 600 }}>
          jobs@company.com {/* TODO: real email */}
        </a>
      </p>
    </div>
  );
}
