import DemoForm from "@/app/components/DemoForm";

const bullets = [
  "A live walkthrough of the features most relevant to your team",
  "How CompanyName fits into your existing stack",
  "A realistic forecast of your ROI based on your team size",
];

export default function DemoPage() {
  return (
    <div className="container">
      <div style={{ padding: "80px 0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }}>
        {/* Left: value prop */}
        <div>
          <span className="badge" style={{ marginBottom: "32px", display: "inline-block" }}>Book a demo</span>
          <h1 style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: "24px" }}>
            {/* TODO: copy */}
            See CompanyName in action
          </h1>
          <p style={{ fontSize: "16px", color: "#666", lineHeight: 1.75, marginBottom: "32px" }}>
            {/* TODO: copy */}
            In 30 minutes, we&apos;ll show you exactly how CompanyName will accelerate your pipeline — tailored to your team&apos;s specific challenges.
          </p>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "16px", marginBottom: "48px" }}>
            {bullets.map((b) => (
              <li key={b} style={{ display: "flex", gap: "12px", fontSize: "15px", color: "#444" }}>
                <span style={{ color: "#0a0a0a", fontWeight: 700, flexShrink: 0 }}>✓</span>
                {b}
              </li>
            ))}
          </ul>

          {/* Testimonial snippet */}
          <div style={{ borderLeft: "3px solid #e4e4e4", paddingLeft: "24px" }}>
            <p style={{ fontStyle: "italic", fontSize: "15px", color: "#444", lineHeight: 1.7, marginBottom: "12px" }}>
              {/* TODO: copy */}
              &ldquo;The demo convinced our entire leadership team in one call. We signed within a week.&rdquo;
            </p>
            <p style={{ fontSize: "13px", color: "#888", fontWeight: 600 }}>
              {/* TODO: copy */}
              — Head of RevOps, Fortune 500 Company
            </p>
          </div>
        </div>

        {/* Right: form */}
        <div style={{ background: "#f9f9f9", padding: "48px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>
            {/* TODO: copy */}
            Request a personalized demo
          </h2>
          <p style={{ fontSize: "14px", color: "#888", marginBottom: "32px" }}>
            {/* TODO: copy */}
            We typically respond within 1 business day.
          </p>
          <DemoForm />
        </div>
      </div>
    </div>
  );
}
