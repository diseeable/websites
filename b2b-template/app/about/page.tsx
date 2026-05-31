import CTASection from "@/app/components/CTASection";
import Link from "next/link";

const values = [
  {
    title: "Customer obsession",
    description: "Every decision starts with the customer. We measure our success by our customers' outcomes, not our features shipped.", /* TODO: copy */
  },
  {
    title: "Radical transparency",
    description: "We share metrics, setbacks, and learnings openly — with each other, our customers, and our investors.", /* TODO: copy */
  },
  {
    title: "Move with urgency",
    description: "Speed matters. We default to action, ship fast, and learn from real-world feedback rather than endless planning.", /* TODO: copy */
  },
];

const team = [
  { name: "TODO: Name", title: "CEO & Co-founder" },
  { name: "TODO: Name", title: "CTO & Co-founder" },
  { name: "TODO: Name", title: "VP Sales" },
  { name: "TODO: Name", title: "VP Engineering" },
  { name: "TODO: Name", title: "VP Customer Success" },
  { name: "TODO: Name", title: "Head of Marketing" },
];

const investors = ["Investor 1", "Investor 2", "Investor 3", "Investor 4"];

export default function AboutPage() {
  return (
    <>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">About</span>
          <h1>We exist to fix revenue operations</h1> {/* TODO: copy */}
          <p>
            {/* TODO: copy */}
            CompanyName was founded in [TODO: year] by operators who were tired of watching great teams lose deals to broken processes. We&apos;re building the platform we always wished existed.
          </p>
        </div>

        {/* Mission */}
        <section style={{ padding: "64px 0", borderTop: "1px solid #e4e4e4", borderBottom: "1px solid #e4e4e4", marginBottom: "80px" }}>
          <div style={{ maxWidth: "72ch" }}>
            <span className="section-label">Mission</span>
            <h2 className="section-title">
              {/* TODO: copy */}
              Make every revenue team unstoppable
            </h2>
            <p style={{ fontSize: "18px", color: "#666", lineHeight: 1.75 }}>
              {/* TODO: copy */}
              We believe that the best products lose to better processes. Our mission is to give every revenue team the platform, intelligence, and automation they need to compete and win — regardless of budget or headcount.
            </p>
          </div>
        </section>

        {/* Values */}
        <section style={{ marginBottom: "80px" }}>
          <span className="section-label" style={{ marginBottom: "40px" }}>Values</span>
          <div className="value-props">
            {values.map((v) => (
              <div key={v.title} className="value-prop">
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section style={{ marginBottom: "80px" }}>
          <span className="section-label" style={{ marginBottom: "40px" }}>Team</span>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "32px" }}>
            {team.map((member, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ width: "100%", aspectRatio: "1", background: "#f5f5f5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#cccccc" }}>
                  {/* TODO: replace with real team photo */}
                  photo
                </div>
                <p style={{ fontSize: "16px", fontWeight: 700, color: "#0a0a0a" }}>{member.name}</p>
                <p style={{ fontSize: "13px", color: "#888" }}>{member.title}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Investors */}
        <section style={{ marginBottom: "80px", borderTop: "1px solid #e4e4e4", paddingTop: "64px" }}>
          <span className="section-label" style={{ marginBottom: "40px" }}>Backed by</span>
          <div style={{ display: "flex", gap: "32px", flexWrap: "wrap" }}>
            {investors.map((inv) => (
              <div key={inv} style={{ width: "120px", height: "40px", background: "#f0f0f0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#ccc" }}>
                {/* TODO: replace with real investor logos */}
                {inv}
              </div>
            ))}
          </div>
        </section>

        <div style={{ marginBottom: "80px" }}>
          <Link href="/careers" className="btn-secondary">
            Join the team — view open roles →
          </Link>
        </div>
      </div>

      <CTASection
        headline="Join us on our mission" /* TODO: copy */
        subhead="We&apos;re hiring across engineering, sales, and marketing. Come build with us." /* TODO: copy */
        primaryLabel="View open roles"
        primaryHref="/careers"
        secondaryLabel="Book a demo"
        secondaryHref="/demo"
      />
    </>
  );
}
