import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Craft School",
  description: "Get in touch with the Craft School team.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <span className="section-label">Contact</span>
          <h1>
            {/* TODO: copy */}
            Get in touch.
          </h1>
          <p>
            {/* TODO: copy */}
            For course questions, partnership inquiries, or anything else — we read every message and reply within one business day.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: "640px" }}>
          {/* TODO: connect form to Resend / Formspree / email service */}
          <form action="#" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div className="form-group">
                <label htmlFor="first-name">First name</label>
                <input
                  id="first-name"
                  className="form-input"
                  type="text"
                  placeholder="Maya"
                  autoComplete="given-name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="last-name">Last name</label>
                <input
                  id="last-name"
                  className="form-input"
                  type="text"
                  placeholder="Chen"
                  autoComplete="family-name"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                className="form-input"
                type="email"
                placeholder="maya@example.com"
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                className="form-input"
                type="text"
                placeholder="Course question, partnership, etc."
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                className="form-input"
                placeholder="Tell us what you need..."
                rows={6}
                style={{ resize: "vertical" }}
              />
            </div>

            <button type="submit" className="btn-primary">
              Send message
            </button>
          </form>

          <div style={{ marginTop: "64px", paddingTop: "40px", borderTop: "1px solid #e4e4e4" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0a0a0a", marginBottom: "20px", letterSpacing: "-0.01em" }}>
              Other ways to reach us
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ fontSize: "14px", color: "#888888" }}>
                Email: {/* TODO: copy */}
                <a href="mailto:hello@craftschool.com" style={{ color: "#0a0a0a", textDecoration: "underline", textUnderlineOffset: "3px", marginLeft: "8px" }}>
                  hello@craftschool.com
                </a>
              </div>
              <div style={{ fontSize: "14px", color: "#888888" }}>
                Twitter: {/* TODO: copy */}
                <a href="#" style={{ color: "#0a0a0a", textDecoration: "underline", textUnderlineOffset: "3px", marginLeft: "8px" }}>
                  @craftschool
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
