const coverage = [
  {
    publication: "TechCrunch",
    headline: "CompanyName raises $TODO to tackle revenue operations chaos",
    date: "2024-01-15",
    url: "#",
  },
  {
    publication: "Forbes",
    headline: "The RevOps platforms reshaping how B2B companies sell in 2024",
    date: "2024-03-22",
    url: "#",
  },
  {
    publication: "Business Insider",
    headline: "Why enterprise software buyers are turning to CompanyName",
    date: "2024-06-10",
    url: "#",
  },
];

export default function PressPage() {
  return (
    <div className="container">
      <div className="page-header">
        <span className="eyebrow">Press</span>
        <h1>CompanyName in the news</h1> {/* TODO: copy */}
        <p>
          {/* TODO: copy */}
          Press coverage, announcements, and media resources.
        </p>
      </div>

      {/* Press kit */}
      <section style={{ marginBottom: "64px", borderTop: "1px solid #e4e4e4", paddingTop: "48px" }}>
        <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "16px" }}>Press kit</h2>
        <p style={{ fontSize: "15px", color: "#666", lineHeight: 1.7, marginBottom: "24px" }}>
          {/* TODO: copy */}
          Download our press kit for logos, screenshots, executive bios, and company fact sheet.
        </p>
        <a href="#" className="btn-secondary">
          {/* TODO: link to press kit */}
          Download press kit
        </a>
      </section>

      {/* Coverage */}
      <section style={{ marginBottom: "80px" }}>
        <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "40px" }}>Recent coverage</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "0", borderTop: "1px solid #e4e4e4" }}>
          {coverage.map((item) => (
            <a
              key={item.headline}
              href={item.url}
              style={{ display: "grid", gridTemplateColumns: "160px 1fr auto", gap: "32px", alignItems: "center", padding: "32px 0", borderBottom: "1px solid #e4e4e4", textDecoration: "none" }}
            >
              <div style={{ height: "40px", background: "#f0f0f0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#aaa" }}>
                {/* TODO: replace with real logo */}
                {item.publication}
              </div>
              <p style={{ fontSize: "16px", fontWeight: 600, color: "#0a0a0a" }}>{item.headline}</p>
              <span style={{ fontSize: "12px", color: "#888", whiteSpace: "nowrap" }}>{item.date}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Media contact */}
      <section style={{ borderTop: "1px solid #e4e4e4", paddingTop: "48px", marginBottom: "80px" }}>
        <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "16px" }}>Media contact</h2>
        <p style={{ fontSize: "15px", color: "#666", lineHeight: 1.7 }}>
          {/* TODO: copy */}
          For press enquiries, interview requests, or media partnerships:<br />
          <a href="mailto:press@company.com" style={{ color: "#0a0a0a", fontWeight: 600 }}>
            press@company.com {/* TODO: real email */}
          </a>
        </p>
      </section>
    </div>
  );
}
