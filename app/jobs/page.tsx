const jobs = [
  {
    period: "2023 — Present",
    role: "Job Title / Role",
    company: "Company Name · City, Country",
    description:
      "Describe what you did in this role — the kinds of projects, the responsibilities, the impact. Write it as a sentence or two, not as bullet points.",
    highlights: [
      "Key achievement or responsibility",
      "Another notable contribution",
      "A third thing worth noting",
    ],
  },
  {
    period: "2021 — 2023",
    role: "Job Title / Role",
    company: "Company Name · City, Country",
    description:
      "An earlier chapter. Describe what this role involved and what you built or shaped during your time here.",
    highlights: [
      "Key achievement or responsibility",
      "Another notable contribution",
      "A third thing worth noting",
    ],
  },
  {
    period: "2019 — 2021",
    role: "Job Title / Role",
    company: "Company Name · City, Country",
    description:
      "The role where things started to take shape. Describe what you were responsible for and what you learned.",
    highlights: [
      "Key achievement or responsibility",
      "Another notable contribution",
    ],
  },
  {
    period: "2017 — 2019",
    role: "Job Title / Role",
    company: "Company Name · City, Country",
    description:
      "The beginning. Replace this with your real first professional chapter.",
    highlights: [
      "Key achievement or responsibility",
      "Another notable contribution",
    ],
  },
];

export default function JobsPage() {
  return (
    <div className="page">
      <div className="container">
        <div className="jobs-layout">
          {/* ── Sidebar ── */}
          <aside className="jobs-sidebar fade-up-1">
            <h1 className="jobs-sidebar-title">Work &amp; Experience</h1>
            <p className="jobs-sidebar-meta">
              A record of professional chapters — the places worked, the
              things made, and the roles that shaped the practice.
            </p>
            <a href="#" className="jobs-sidebar-link">
              Download CV
            </a>

            {/* Summary facts */}
            <div
              style={{
                marginTop: "48px",
                display: "flex",
                flexDirection: "column",
                gap: "24px",
              }}
            >
              {[
                ["Experience",  "— X years —"],
                ["Industries",  "— Your fields —"],
                ["Roles",       "— Specialisms —"],
              ].map(([label, value]) => (
                <div key={label}>
                  <div
                    style={{
                      fontSize: "10px",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#bbbbbb",
                      marginBottom: "6px",
                    }}
                  >
                    {label}
                  </div>
                  <div style={{ fontSize: "14px", color: "#0a0a0a", fontWeight: 500 }}>
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* ── Job list ── */}
          <div className="job-list fade-up-2">
            {jobs.map((job, i) => (
              <div key={i} className="job-entry">
                {/* Left: period */}
                <div className="job-period">{job.period}</div>

                {/* Right: content */}
                <div>
                  <div className="job-role">{job.role}</div>
                  <div className="job-company">{job.company}</div>
                  <p className="job-desc">{job.description}</p>
                  <ul className="job-highlights">
                    {job.highlights.map((h, j) => (
                      <li key={j} className="job-highlight">{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="footer">
        <span className="footer-copy">© {new Date().getFullYear()} Tati</span>
        <ul className="footer-links">
          <li><a href="mailto:your@email.com">Email</a></li>
          <li><a href="#">Instagram</a></li>
          <li><a href="#">LinkedIn</a></li>
        </ul>
      </footer>
    </div>
  );
}
