import CTASection from "@/app/components/CTASection";
import LogoCloud from "@/app/components/LogoCloud";

export default function AcmeCorpPage() {
  return (
    <>
      <div className="container">
        {/* Hero section */}
        <div className="page-header">
          <div style={{ width: "120px", height: "40px", background: "#e8e8e8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#aaa", marginBottom: "32px" }}>
            {/* TODO: replace with real Acme Corp logo */}
            acme corp
          </div>
          <h1 style={{ fontStyle: "italic", lineHeight: 1.2 }}>
            {/* TODO: copy */}
            &ldquo;We closed deals twice as fast after switching. The automation workflows alone saved our RevOps team 20 hours a week.&rdquo;
          </h1>
          <p style={{ fontSize: "14px", color: "#888", marginTop: "16px" }}>
            Sarah Chen, VP Revenue Operations at Acme Corp
          </p>
        </div>

        {/* 3 metrics */}
        <div className="metrics-bar" style={{ marginBottom: "80px" }}>
          <div className="metric-item">
            <span className="metric-number">2.4×</span>
            <span className="metric-label">Faster deal cycles</span>
          </div>
          <div className="metric-item">
            <span className="metric-number">20 hrs</span>
            <span className="metric-label">Saved per week by RevOps</span>
          </div>
          <div className="metric-item">
            <span className="metric-number">90</span>
            <span className="metric-label">Days to full deployment</span>
          </div>
          <div className="metric-item">
            <span className="metric-number">98%</span>
            <span className="metric-label">User adoption rate</span>
          </div>
        </div>

        {/* Challenge */}
        <section style={{ maxWidth: "72ch", marginBottom: "64px" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "24px" }}>The challenge</h2> {/* TODO: copy */}
          <p style={{ fontSize: "16px", color: "#444", lineHeight: 1.8, marginBottom: "16px" }}>
            {/* TODO: copy */}
            Acme Corp had grown rapidly to 200 employees and $40M ARR, but their revenue operations were still running on a patchwork of spreadsheets, a legacy CRM, and a dozen disconnected tools. Deal handoffs were manual, forecast accuracy was poor, and the RevOps team spent most of their time cleaning data instead of building strategy.
          </p>
          <p style={{ fontSize: "16px", color: "#444", lineHeight: 1.8, marginBottom: "16px" }}>
            {/* TODO: copy */}
            Quota attainment had stagnated at 72%, and the CEO was asking hard questions about pipeline predictability at every board meeting.
          </p>
          <ul style={{ paddingLeft: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              Manual deal handoffs causing 48-hour delays
            </li>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              Forecast variance of ±22%, unreliable for board reporting
            </li>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              RevOps spending 60% of time on manual data work
            </li>
          </ul>
        </section>

        {/* Solution */}
        <section style={{ maxWidth: "72ch", marginBottom: "64px" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "24px" }}>The solution</h2> {/* TODO: copy */}
          <p style={{ fontSize: "16px", color: "#444", lineHeight: 1.8, marginBottom: "16px" }}>
            {/* TODO: copy */}
            Acme Corp deployed CompanyName across their entire revenue organization in 90 days. The implementation team configured bidirectional Salesforce sync, built automated deal handoff workflows, and set up AI-powered forecasting within the first month.
          </p>
          <p style={{ fontSize: "16px", color: "#444", lineHeight: 1.8, marginBottom: "16px" }}>
            {/* TODO: copy */}
            The RevOps team used the no-code workflow builder to automate 14 previously manual processes, including SDR-to-AE handoffs, renewal alerts, and weekly pipeline digest emails.
          </p>
        </section>

        {/* Pull quote */}
        <blockquote style={{ borderLeft: "4px solid #0a0a0a", paddingLeft: "32px", margin: "64px 0", fontStyle: "italic", fontSize: "clamp(20px, 2.5vw, 28px)", lineHeight: 1.4, color: "#0a0a0a", maxWidth: "60ch" }}>
          {/* TODO: copy */}
          &ldquo;Before CompanyName, I dreaded forecast calls. Now I walk into them with a number I actually believe in.&rdquo;
          <footer style={{ fontSize: "14px", color: "#888", fontStyle: "normal", marginTop: "16px", fontWeight: 600 }}>
            — Sarah Chen, VP Revenue Operations, Acme Corp
          </footer>
        </blockquote>

        {/* Results */}
        <section style={{ maxWidth: "72ch", marginBottom: "80px" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "24px" }}>The results</h2> {/* TODO: copy */}
          <p style={{ fontSize: "16px", color: "#444", lineHeight: 1.8, marginBottom: "16px" }}>
            {/* TODO: copy */}
            Within 90 days of full deployment, Acme Corp saw measurable improvements across every key metric. Deal cycles dropped from an average of 68 days to 28 days. Forecast accuracy improved from ±22% to ±4%. And the RevOps team reclaimed 20 hours per week that they now invest in strategic initiatives.
          </p>
          <ul style={{ paddingLeft: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              Deal cycle: 68 days → 28 days (2.4× faster)
            </li>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              Forecast variance: ±22% → ±4%
            </li>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              Quota attainment: 72% → 94%
            </li>
            <li style={{ fontSize: "14px", color: "#444", paddingLeft: "20px", position: "relative" }}>
              <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>→</span>
              RevOps manual work: 60% → 15% of time
            </li>
          </ul>
        </section>
      </div>

      <LogoCloud />

      <CTASection
        headline="Get results like Acme Corp" /* TODO: copy */
        subhead="Book a demo and we'll show you exactly how to replicate these results for your team." /* TODO: copy */
        primaryLabel="Book a demo"
        primaryHref="/demo"
        secondaryLabel="See more customer stories"
        secondaryHref="/customers"
      />
    </>
  );
}
