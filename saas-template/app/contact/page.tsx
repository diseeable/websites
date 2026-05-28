"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    /* TODO: wire up form submission */
    console.log("Form submitted", form);
  }

  return (
    <main>
      <section className="page-header">
        <div className="container">
          <span className="section-label">Contact</span>
          <h1>
            {/* TODO: copy */}
            Get in touch
          </h1>
          <p>
            {/* TODO: copy */}
            Have a question or want to see ProductName in action? Fill out the
            form and a member of our team will get back to you within one
            business day.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }}>
            {/* Form */}
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "24px" }}
            >
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="form-input"
                  placeholder="Jane Smith" /* TODO: copy */
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder="jane@company.com" /* TODO: copy */
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  className="form-input"
                  placeholder="Acme Corp" /* TODO: copy */
                  value={form.company}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input"
                  placeholder="Tell us about your team and what you are trying to achieve..." /* TODO: copy */
                  value={form.message}
                  onChange={handleChange}
                  rows={6}
                  required
                  style={{ resize: "vertical" }}
                />
              </div>

              <button type="submit" className="btn-primary">
                Send message
              </button>
            </form>

            {/* Info sidebar */}
            <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
              <div>
                <span className="section-label" style={{ marginBottom: "8px" }}>Sales</span>
                <p style={{ fontSize: "14px", color: "#888888", lineHeight: 1.75 }}>
                  {/* TODO: copy */}
                  Want a custom demo or a quote for your team?{" "}
                  <a href="mailto:sales@productname.com" style={{ color: "#0a0a0a", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                    sales@productname.com {/* TODO */}
                  </a>
                </p>
              </div>
              <div>
                <span className="section-label" style={{ marginBottom: "8px" }}>Support</span>
                <p style={{ fontSize: "14px", color: "#888888", lineHeight: 1.75 }}>
                  {/* TODO: copy */}
                  Already a customer? Check the{" "}
                  <a href="#" style={{ color: "#0a0a0a", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                    help centre {/* TODO */}
                  </a>{" "}
                  or email{" "}
                  <a href="mailto:support@productname.com" style={{ color: "#0a0a0a", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                    support@productname.com {/* TODO */}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
