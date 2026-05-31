import CTASection from "@/app/components/CTASection";

export default function ApexSolutionsPage() {
  return (
    <>
      <div className="container">
        {/* Hero */}
        <div className="page-header">
          <div style={{ width: "120px", height: "40px", background: "#e8e8e8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#aaa", marginBottom: "32px" }}>
            {/* TODO: replace with real Apex logo */}
            apex
          </div>
          <h1 style={{ fontStyle: "italic", lineHeight: 1.2 }}>
            {/* TODO: copy */}
            &ldquo;We attribute $4.2M in additional ARR directly to the pipeline visibility and forecasting accuracy we gained.&rdquo;
          </h1>
          <p style={{ fontSize: "14px", color: "#888", marginTop: "16px" }}>
            Priya Nair, Chief Revenue Officer at Apex Solutions
          </p>
        </div>

        {/* 4 metrics */}
        <div className="metrics-bar" style={{ marginBottom: "80px" }}>
          <div className="metric-item">
            <span className="metric-number">$4.2M</span>
            <span className="metric-label">Additional ARR</span>
          </div>
          <div className="metric-item">
            <span className="metric-number">±3%</span>
            <span className="metric-label">Forecast variance</span>
          </div>
          <div className="metric-item">
            <span className="metric-number">31%</span>
            <span className="metric-label">Increase in win rate</span>
          </div>
          <div className="metric-item">
            <span className="metric-number">12 mo</span>
            <span className="metric-label">Payback period</span>
          </div>
        </div>

        {/* Challenge */}
        <section style={{ maxWidth: "72ch", marginBottom: "64px" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "24px" }}>The challenge</h2> {/* TODO: copy */}
          <p style={{ fontSize: "16px", color: "#444", lineHeight: 1.8, marginBottom: "16px" }}>
            {/* TODO: copy */}
            Apex Solutions had an $80M ARR business and was growing, but their forecasting was notoriously unreliable. The board had lost confidence in the CRO&apos;s quarterly forecasts, and the CFO was manually adjusting numbers before presenting them to investors.
          </p>
          <p style={{ fontSize: "16px", color: "#444", lineHeight: 1.8, marginBottom: "16px" }}>
            {/* TODO: copy */}
            Win rates had also plateaued. Analysis showed that deals were stalling in the middle of the funnel with no clear next steps, and reps couldn&apos;t see which deals to prioritize.
          </p>
          <ul style={{ paddingLeft: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              Forecast variance of ±18% — board had lost confidence
            </li>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              Win rate stagnant at 22% for 3 consecutive quarters
            </li>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              No visibility into why deals were stalling mid-funnel
            </li>
          </ul>
        </section>

        {/* Solution */}
        <section style={{ maxWidth: "72ch", marginBottom: "64px" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "24px" }}>The solution</h2> {/* TODO: copy */}
          <p style={{ fontSize: "16px", color: "#444", lineHeight: 1.8, marginBottom: "16px" }}>
            {/* TODO: copy */}
            Apex deployed CompanyName&apos;s Analytics and Automation modules together. The Analytics module gave their CRO a real-time forecast she could defend. The Automation module built deal-acceleration playbooks that triggered whenever a deal showed signs of stalling.
          </p>
          <p style={{ fontSize: "16px", color: "#444", lineHeight: 1.8, marginBottom: "16px" }}>
            {/* TODO: copy */}
            Within 60 days, their forecast accuracy improved from ±18% to ±3%, and reps were acting on data-driven next-step recommendations for the first time.
          </p>
        </section>

        {/* Pull quote */}
        <blockquote style={{ borderLeft: "4px solid #0a0a0a", paddingLeft: "32px", margin: "64px 0", fontStyle: "italic", fontSize: "clamp(20px, 2.5vw, 28px)", lineHeight: 1.4, color: "#0a0a0a", maxWidth: "60ch" }}>
          {/* TODO: copy */}
          &ldquo;My board meetings are completely different now. I present the forecast and they accept it. No adjustments, no skepticism.&rdquo;
          <footer style={{ fontSize: "14px", color: "#888", fontStyle: "normal", marginTop: "16px", fontWeight: 600 }}>
            — Priya Nair, CRO, Apex Solutions
          </footer>
        </blockquote>

        {/* Results */}
        <section style={{ maxWidth: "72ch", marginBottom: "80px" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "24px" }}>The results</h2> {/* TODO: copy */}
          <p style={{ fontSize: "16px", color: "#444", lineHeight: 1.8, marginBottom: "16px" }}>
            {/* TODO: copy */}
            In the 12 months following deployment, Apex closed $4.2M in ARR they attribute directly to better pipeline hygiene and deal-acceleration automation. Their win rate jumped from 22% to 29%, and forecast variance dropped to ±3%.
          </p>
          <ul style={{ paddingLeft: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              $4.2M additional ARR in 12 months
            </li>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              Forecast variance: ±18% → ±3%
            </li>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              Win rate: 22% → 29%
            </li>
          </ul>
        </section>
      </div>

      <CTASection
        headline="Add $4M to your ARR" /* TODO: copy */
        subhead="Book a demo and we&apos;ll show you exactly how CompanyName can impact your revenue." /* TODO: copy */
        primaryLabel="Book a demo"
        primaryHref="/demo"
        secondaryLabel="See more stories"
        secondaryHref="/customers"
      />
    </>
  );
}
