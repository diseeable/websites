"use client";

import Link from "next/link";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: connect to email/form provider
    console.log("Contact form submitted", form);
  }

  return (
    <div className="container">
      <div className="page-header">
        <span className="eyebrow">Contact</span>
        <h1>Get in touch</h1> {/* TODO: copy */}
        <p>
          {/* TODO: copy */}
          Whether you want to talk to sales, need technical support, or have a general question — we&apos;re here to help.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", marginBottom: "80px" }}>
        {/* Sales */}
        <div style={{ borderTop: "2px solid #0a0a0a", paddingTop: "32px" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "16px" }}>Talk to sales</h2> {/* TODO: copy */}
          <p style={{ fontSize: "15px", color: "#666", lineHeight: 1.75, marginBottom: "24px" }}>
            {/* TODO: copy */}
            Ready to see CompanyName in action? Book a personalized demo and we&apos;ll show you exactly how it works for your team.
          </p>
          <Link href="/demo" className="btn-primary">Book a demo</Link>
        </div>

        {/* General contact */}
        <div style={{ borderTop: "2px solid #0a0a0a", paddingTop: "32px" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "16px" }}>General enquiries</h2> {/* TODO: copy */}
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div className="form-group">
              <label className="form-label" htmlFor="contactName">Name</label>
              <input
                id="contactName"
                name="name"
                type="text"
                className="form-input"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="contactEmail">Email</label>
              <input
                id="contactEmail"
                name="email"
                type="email"
                className="form-input"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="contactMessage">Message</label>
              <textarea
                id="contactMessage"
                name="message"
                className="form-input"
                value={form.message}
                onChange={handleChange}
                rows={5}
                required
              />
            </div>
            <button type="submit" className="btn-primary">Send message</button>
          </form>
        </div>
      </div>

      {/* Office address */}
      <div style={{ borderTop: "1px solid #e4e4e4", paddingTop: "48px", marginBottom: "80px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px" }}>Office</h3>
        <p style={{ fontSize: "14px", color: "#666", lineHeight: 1.8 }}>
          {/* TODO: copy */}
          [TODO: Company Name]<br />
          [TODO: Street Address]<br />
          [TODO: City, State ZIP]<br />
          [TODO: Country]
        </p>
        <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
          <a href="#" style={{ fontSize: "13px", color: "#888", fontWeight: 500 }}>Twitter</a>
          <a href="#" style={{ fontSize: "13px", color: "#888", fontWeight: 500 }}>LinkedIn</a>
        </div>
      </div>
    </div>
  );
}
