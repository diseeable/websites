export default function AboutPage() {
  return (
    <div className="page">
      <div className="container">
        <div className="about-grid">
          {/* ── Left: sticky image ── */}
          <div>
            <div className="about-image">
              <span className="about-image-placeholder">Your portrait here</span>
            </div>
          </div>

          {/* ── Right: content ── */}
          <div className="about-content fade-up-1">
            <h1 className="about-title">Tati</h1>

            <p className="about-bio">
              Tati is a creative practitioner working across design, art direction,
              and visual storytelling. Her practice is built around a deep curiosity
              for the way things look, feel, and communicate — and what happens when
              those three things align.
            </p>

            <p className="about-bio">
              She has worked with studios, independent brands, and cultural institutions
              across — <strong style={{ color: "#0a0a0a", fontWeight: 600 }}>your industries here</strong> —
              bringing rigour and sensibility to every project she touches.
            </p>

            <p className="about-bio">
              Her work is guided by a belief that good design is rarely accidental.
              It is the result of careful observation, honest decisions, and a
              willingness to stay with a problem long enough to find something true.
            </p>

            <div className="about-divider" />

            {/* Facts grid */}
            <div className="about-facts">
              {[
                ["Based in",      "— Your city —"],
                ["Discipline",    "— Your field —"],
                ["Available for", "Freelance & collab"],
                ["Languages",     "— Yours —"],
              ].map(([label, value]) => (
                <div key={label}>
                  <div className="about-fact-label">{label}</div>
                  <div className="about-fact-value">{value}</div>
                </div>
              ))}
            </div>

            <div className="about-divider" />

            {/* Skills */}
            <div>
              <div
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#bbbbbb",
                  marginBottom: "16px",
                }}
              >
                Disciplines
              </div>
              <div className="skills-list">
                {[
                  "Creative Direction",
                  "Visual Design",
                  "Brand Identity",
                  "Art Direction",
                  "Motion",
                  "Editorial",
                  "Typography",
                  "UI / UX",
                ].map((s) => (
                  <span key={s} className="project-tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="about-divider" />

            {/* Contact */}
            <div>
              <div
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#bbbbbb",
                  marginBottom: "16px",
                }}
              >
                Get in touch
              </div>
              <a
                href="mailto:your@email.com"
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#0a0a0a",
                  borderBottom: "1px solid #0a0a0a",
                  paddingBottom: "2px",
                }}
              >
                your@email.com
              </a>
            </div>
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
