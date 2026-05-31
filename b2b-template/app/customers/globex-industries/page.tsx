import CTASection from "@/app/components/CTASection";

export default function GlobexIndustriesPage() {
  return (
    <>
      <div className="container">
        {/* Hero */}
        <div className="page-header">
          <div style={{ width: "120px", height: "40px", background: "#e8e8e8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#aaa", marginBottom: "32px" }}>
            {/* TODO: replace with real Globex logo */}
            globex
          </div>
          <h1 style={{ fontStyle: "italic", lineHeight: 1.2 }}>
            {/* TODO: copy */}
            &ldquo;Onboarding used to take 6 weeks. Now we&apos;re live with new customers in under 2. That&apos;s a game changer for NRR.&rdquo;
          </h1>
          <p style={{ fontSize: "14px", color: "#888", marginTop: "16px" }}>
            Marcus Webb, Director of Operations at Globex Industries
          </p>
        </div>

        {/* 3 metrics */}
        <div className="metrics-bar" style={{ marginBottom: "80px" }}>
          <div className="metric-item">
            <span className="metric-number">60%</span>
            <span className="metric-label">Reduction in onboarding time</span>
          </div>
          <div className="metric-item">
            <span className="metric-number">6→2</span>
            <span className="metric-label">Weeks to go live</span>
          </div>
          <div className="metric-item">
            <span className="metric-number">118%</span>
            <span className="metric-label">Net Revenue Retention</span>
          </div>
          <div className="metric-item">
            <span className="metric-number">4.8/5</span>
            <span className="metric-label">Customer satisfaction score</span>
          </div>
        </div>

        {/* Challenge */}
        <section style={{ maxWidth: "72ch", marginBottom: "64px" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "24px" }}>The challenge</h2> {/* TODO: copy */}
          <p style={{ fontSize: "16px", color: "#444", lineHeight: 1.8, marginBottom: "16px" }}>
            {/* TODO: copy */}
            Globex Industries operates in the manufacturing sector with a complex B2B customer base. Every new customer onboarding required weeks of manual configuration, data migrations, and cross-team coordination that consistently delayed time-to-value.
          </p>
          <p style={{ fontSize: "16px", color: "#444", lineHeight: 1.8, marginBottom: "16px" }}>
            {/* TODO: copy */}
            Customer satisfaction scores were declining, and churn in the first 90 days was running at 18% — directly tied to a painful onboarding experience.
          </p>
          <ul style={{ paddingLeft: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              6-week average onboarding timeline
            </li>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              18% first-90-day churn rate
            </li>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              No visibility into onboarding task completion across teams
            </li>
          </ul>
        </section>

        {/* Solution */}
        <section style={{ maxWidth: "72ch", marginBottom: "64px" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "24px" }}>The solution</h2> {/* TODO: copy */}
          <p style={{ fontSize: "16px", color: "#444", lineHeight: 1.8, marginBottom: "16px" }}>
            {/* TODO: copy */}
            Globex used CompanyName&apos;s automation module to build a fully automated onboarding playbook. Every new customer triggers a workflow that assigns tasks to the right teams, sends welcome sequences, and tracks completion in real time.
          </p>
        </section>

        {/* Pull quote */}
        <blockquote style={{ borderLeft: "4px solid #0a0a0a", paddingLeft: "32px", margin: "64px 0", fontStyle: "italic", fontSize: "clamp(20px, 2.5vw, 28px)", lineHeight: 1.4, color: "#0a0a0a", maxWidth: "60ch" }}>
          {/* TODO: copy */}
          &ldquo;Our CS team used to dread onboarding calls. Now they&apos;re excited about them because everything just works.&rdquo;
          <footer style={{ fontSize: "14px", color: "#888", fontStyle: "normal", marginTop: "16px", fontWeight: 600 }}>
            — Marcus Webb, Director of Operations, Globex Industries
          </footer>
        </blockquote>

        {/* Results */}
        <section style={{ maxWidth: "72ch", marginBottom: "80px" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "24px" }}>The results</h2> {/* TODO: copy */}
          <p style={{ fontSize: "16px", color: "#444", lineHeight: 1.8, marginBottom: "16px" }}>
            {/* TODO: copy */}
            After deploying CompanyName, Globex cut their average onboarding time from 6 weeks to under 2. First-90-day churn dropped from 18% to 3%, and NRR climbed from 94% to 118%.
          </p>
          <ul style={{ paddingLeft: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              Onboarding: 6 weeks → &lt;2 weeks
            </li>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              First-90-day churn: 18% → 3%
            </li>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              NRR: 94% → 118%
            </li>
          </ul>
        </section>
      </div>

      <CTASection
        headline="Cut your onboarding time in half" /* TODO: copy */
        subhead="Book a demo and see exactly how to automate your customer onboarding." /* TODO: copy */
        primaryLabel="Book a demo"
        primaryHref="/demo"
        secondaryLabel="See more stories"
        secondaryHref="/customers"
      />
    </>
  );
}
