import Link from "next/link";

const selectedWorks = [
  { id: "01", title: "Project Title", category: "Brand Identity", year: "2024", href: "/portfolio" },
  { id: "02", title: "Project Title", category: "Art Direction", year: "2024", href: "/portfolio" },
  { id: "03", title: "Project Title", category: "Digital", year: "2023", href: "/portfolio" },
  { id: "04", title: "Project Title", category: "Editorial", year: "2023", href: "/portfolio" },
  { id: "05", title: "Project Title", category: "Campaign", year: "2022", href: "/portfolio" },
  { id: "06", title: "Project Title", category: "Identity", year: "2022", href: "/portfolio" },
];

export default function Home() {
  return (
    <div className="page">
      {/* ── Hero ── */}
      <section className="hero">
        {/* Background image placeholder */}
        <div className="hero-media">
          <span className="hero-media-placeholder">Your hero image here</span>
        </div>

        {/* Caption bar */}
        <div className="hero-caption">
          <h1 className="hero-name fade-up-1">Tati</h1>
          <p className="hero-meta fade-up-2">
            Designer &amp; Creative Director<br />
            Based in — Your city —
          </p>
        </div>
      </section>

      {/* ── Selected works ── */}
      <div className="container">
        <section className="section fade-up-3">
          <div className="section-header">
            <span className="section-title">Selected Works</span>
            <span className="section-count">{selectedWorks.length} Projects</span>
          </div>

          <div className="work-grid">
            {selectedWorks.map((work) => (
              <Link key={work.id} href={work.href} className="work-cell">
                <div className="work-cell-media">
                  <span className="work-cell-media-inner">Image</span>
                </div>
                <div className="work-cell-info">
                  <div className="work-cell-title">{work.title}</div>
                  <div className="work-cell-meta">
                    {work.category}&ensp;—&ensp;{work.year}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── About strip ── */}
        <section
          className="section fade-up-4"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
            borderTop: "1px solid #e4e4e4",
            paddingTop: "80px",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "clamp(22px, 3vw, 36px)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
                color: "#0a0a0a",
                maxWidth: "18ch",
              }}
            >
              Creative practitioner working at the edge of design and concept.
            </p>
          </div>
          <div>
            <p
              style={{
                fontSize: "15px",
                lineHeight: 1.8,
                color: "#666666",
                marginBottom: "28px",
                maxWidth: "52ch",
              }}
            >
              Tati is a designer and creative director with a focus on visual identity,
              editorial direction, and the spaces where craft meets ideas. Available for
              select freelance projects and collaborations.
            </p>
            <Link
              href="/about"
              style={{
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#0a0a0a",
                borderBottom: "1px solid #0a0a0a",
                paddingBottom: "2px",
              }}
            >
              Read more
            </Link>
          </div>
        </section>
      </div>

      {/* ── Footer ── */}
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
