"use client";

import { useState } from "react";

const partnerTypes = [
  {
    type: "Reseller",
    description: "Earn recurring revenue by reselling CompanyName to your customers. Ideal for consulting firms and MSPs that serve B2B companies.",
    benefits: ["20-30% recurring revenue share", "Co-marketing support", "Partner portal access", "Dedicated partner manager"],
  },
  {
    type: "Technology",
    description: "Build a native integration with CompanyName and list it in our integration marketplace. Reach our 500+ customer base.",
    benefits: ["Marketplace listing", "Joint GTM opportunities", "Technical integration support", "Co-sell referrals"],
  },
  {
    type: "Implementation",
    description: "Become a certified CompanyName implementation partner and deliver deployments for our enterprise customers.",
    benefits: ["CompanyName certified badge", "Implementation referrals", "Training and certification program", "Partner community access"],
  },
];

export default function PartnersPage() {
  const [form, setForm] = useState({ name: "", email: "", company: "", type: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: wire form
    console.log("Partner application submitted", form);
  }

  return (
    <div className="container">
      <div className="page-header">
        <span className="eyebrow">Partners</span>
        <h1>Partner with CompanyName</h1> {/* TODO: copy */}
        <p>
          {/* TODO: copy */}
          Grow your business and help your customers succeed with CompanyName&apos;s partner program.
        </p>
      </div>

      {/* Partner types */}
      <section style={{ marginBottom: "80px" }}>
        <div className="value-props">
          {partnerTypes.map((p) => (
            <div key={p.type} className="value-prop">
              <h3>{p.type}</h3>
              <p style={{ marginBottom: "24px" }}>{p.description}</p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
                {p.benefits.map((b) => (
                  <li key={b} style={{ fontSize: "13px", color: "#444", paddingLeft: "16px", position: "relative" }}>
                    <span style={{ position: "absolute", left: 0, color: "#0a0a0a" }}>✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Partner application form */}
      <section style={{ marginBottom: "80px", borderTop: "1px solid #e4e4e4", paddingTop: "64px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px" }}>
          <div>
            <h2 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "16px" }}>Apply to become a partner</h2> {/* TODO: copy */}
            <p style={{ fontSize: "15px", color: "#666", lineHeight: 1.75 }}>
              {/* TODO: copy */}
              Tell us about your company and how you&apos;d like to partner. We&apos;ll follow up within 5 business days.
            </p>
          </div>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div className="form-group">
              <label className="form-label" htmlFor="partnerName">Name</label>
              <input id="partnerName" name="name" type="text" className="form-input" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="partnerEmail">Work email</label>
              <input id="partnerEmail" name="email" type="email" className="form-input" value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="partnerCompany">Company</label>
              <input id="partnerCompany" name="company" type="text" className="form-input" value={form.company} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="partnerType">Partner type</label>
              <select id="partnerType" name="type" className="form-input form-select" value={form.type} onChange={handleChange} required>
                <option value="">Select partner type</option>
                <option value="reseller">Reseller</option>
                <option value="technology">Technology</option>
                <option value="implementation">Implementation</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="partnerMessage">Tell us more</label>
              <textarea id="partnerMessage" name="message" className="form-input" value={form.message} onChange={handleChange} rows={4} />
            </div>
            <button type="submit" className="btn-primary">Submit application</button>
          </form>
        </div>
      </section>
    </div>
  );
}
