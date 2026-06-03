import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — Craft School",
  description: "Learn about Craft School — who we are, why we built it, and the educators behind the courses.", /* TODO: copy */
};

export default function AboutPage() {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <span className="section-label">About</span>
          <h1>
            {/* TODO: copy */}
            We teach what we practice.
          </h1>
          <p>
            {/* TODO: copy */}
            Craft School was built by designers who got tired of education that was always one step behind the actual work. Every course is taught by someone actively doing the thing they teach.
          </p>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <span className="section-label">Our Mission</span>
          <h2 className="section-title">
            {/* TODO: copy */}
            Close the gap between education and practice.
          </h2>
          <p className="section-sub" style={{ maxWidth: "none", fontSize: "17px", lineHeight: 1.8 }}>
            {/* TODO: copy */}
            Most design education teaches you to think like a student. We teach you to think like a practitioner. That means learning from people still doing the work, studying real problems with real constraints, and building a portfolio that reflects what the industry actually values.
          </p>
        </div>
      </section>

      {/* ── Instructor ── */}
      <section className="section" style={{ borderTop: "1px solid #e4e4e4" }}>
        <div className="container">
          <span className="section-label">Lead Instructor</span>
          <div className="instructor-strip" style={{ border: "none", padding: "48px 0 0" }}>
            <div className="instructor-photo">
              {/* TODO: instructor photo */}
              Photo
            </div>
            <div>
              <h2 className="instructor-name">Maya Chen</h2> {/* TODO: copy */}
              <p className="instructor-credentials">
                {/* TODO: copy */}
                Design Director · Former Google, Figma · 12 years industry experience
              </p>
              <p className="instructor-bio">
                {/* TODO: copy */}
                Maya spent a decade leading design teams at companies including Google and Figma before founding Craft School in 2023. She has worked with clients ranging from early-stage startups to Fortune 500 companies, and has taught design workshops at RISD, SVA, and through her own online programs.
              </p>
              <p className="instructor-bio" style={{ marginTop: "16px" }}>
                {/* TODO: copy */}
                Her belief is simple: the best design education comes from people still doing the work. That is why every Craft School course is built and taught by practitioners, not career academics.
              </p>
              <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
                <a href="#" className="btn-secondary">Twitter</a> {/* TODO: social link */}
                <a href="#" className="btn-secondary">LinkedIn</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="section" style={{ borderTop: "1px solid #e4e4e4" }}>
        <div className="container">
          <div className="section-header-centered">
            <span className="section-label">What We Stand For</span>
            <h2 className="section-title">
              {/* TODO: copy */}
              Our values
            </h2>
          </div>
          <div className="value-grid">
            <div className="value-card">
              <h3>Practitioners only</h3>
              <p>
                {/* TODO: copy */}
                Every instructor is actively working in the field. We do not hire career educators who stopped doing the work years ago.
              </p>
            </div>
            <div className="value-card">
              <h3>No fluff</h3>
              <p>
                {/* TODO: copy */}
                Our courses are dense by design. No filler, no padding. Every lesson earns its place in the curriculum.
              </p>
            </div>
            <div className="value-card">
              <h3>Outcomes over completion</h3>
              <p>
                {/* TODO: copy */}
                We measure success by what students do after the course — the clients they land, the jobs they get, the work they make.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="newsletter-section">
        <div className="container">
          <h2>
            {/* TODO: copy */}
            Ready to start learning?
          </h2>
          <p>
            {/* TODO: copy */}
            Browse our courses and find the one that matches where you are in your journey.
          </p>
          <div className="hero-actions">
            <Link href="/courses" className="btn-primary">Browse Courses</Link>
            <Link href="/pricing" className="btn-secondary">See Pricing</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
