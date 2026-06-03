import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coaching — Craft School",
  description: "One-on-one coaching sessions with Maya Chen. Get personalised feedback on your work, career direction, and skill development.",
};

const sessions = [
  {
    type: "Free",
    title: "Discovery Call",
    duration: "30 minutes",
    price: "Free",
    includes: [
      "Overview of your current situation",
      "What you are trying to achieve",
      "Which Craft School resources fit best",
      "No obligation, no pitch",
    ],
    cta: "Book a discovery call",
  },
  {
    type: "Single Session",
    title: "Strategy Session",
    duration: "60 minutes",
    price: "$149",
    includes: [
      "Deep-dive portfolio review",
      "Career path mapping",
      "Specific skill gap analysis",
      "Action plan for the next 90 days",
      "Recording of the session",
      "Follow-up notes and resources",
    ],
    cta: "Book a strategy session",
  },
  {
    type: "Ongoing",
    title: "Full Coaching Package",
    duration: "3 months · 2 sessions/mo",
    price: "$349/mo",
    includes: [
      "Two 60-minute sessions per month",
      "Async feedback between sessions",
      "Portfolio and project reviews",
      "Job search and client acquisition support",
      "Community introductions and referrals",
      "30-day satisfaction guarantee",
    ],
    cta: "Apply for coaching",
  },
];

export default function CoachingPage() {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <span className="section-label">1-on-1 Coaching</span>
          <h1>
            {/* TODO: copy */}
            Work directly with Maya.
          </h1>
          <p>
            {/* TODO: copy */}
            Sometimes you need more than a course. Direct coaching with Maya gives you personalised guidance on your specific situation — your portfolio, your career, your work.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="session-grid">
            {sessions.map((session) => (
              <div key={session.title} className="session-card">
                <span className="session-card-type">{session.type}</span>
                <h2 className="session-card-title">{session.title}</h2>
                <span className="session-card-duration">{session.duration}</span>
                <div className="session-card-price">{session.price}</div>
                <ul className="session-card-includes">
                  {session.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a
                  href="#"
                  className="btn-primary"
                  style={{ marginTop: "auto", textAlign: "center" }}
                >
                  {session.cta} {/* TODO: connect Calendly/cal.com */}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="section" style={{ borderTop: "1px solid #e4e4e4" }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <span className="section-label">Process</span>
          <h2 className="section-title" style={{ marginBottom: "48px" }}>
            {/* TODO: copy */}
            How coaching works
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0", borderTop: "1px solid #e4e4e4" }}>
            {[
              { num: "01", title: "Book your call", body: "Choose the session type that fits your needs. All sessions happen via video call — you will get a calendar link after booking." },
              { num: "02", title: "Come prepared", body: "Bring your work, your questions, and a specific challenge you want to work through. The more concrete your input, the more valuable the session." },
              { num: "03", title: "Leave with a plan", body: "Every session ends with a clear set of actions for you to take before the next one. No vague advice — specific next steps." },
              { num: "04", title: "Keep making progress", body: "Between sessions, you have async access to Maya for quick questions and feedback on work in progress." },
            ].map((step) => (
              <div key={step.num} style={{ display: "grid", gridTemplateColumns: "72px 1fr", gap: "32px", padding: "40px 0", borderBottom: "1px solid #e4e4e4" }}>
                <span style={{ fontSize: "48px", fontWeight: 800, color: "#e4e4e4", letterSpacing: "-0.04em", lineHeight: 1 }}>{step.num}</span>
                <div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#0a0a0a", marginBottom: "8px", marginTop: "8px", letterSpacing: "-0.01em" }}>{step.title}</h3>
                  <p style={{ fontSize: "14px", color: "#888888", lineHeight: 1.75 }}>{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
