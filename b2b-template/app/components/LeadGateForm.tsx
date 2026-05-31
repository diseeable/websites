"use client";

import { useState } from "react";

export default function LeadGateForm() {
  const [form, setForm] = useState({ firstName: "", email: "", company: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: connect to marketing automation
    console.log("Lead gate form submitted", form);
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div className="form-group">
        <label className="form-label" htmlFor="lgFirstName">First name</label>
        <input
          id="lgFirstName"
          name="firstName"
          type="text"
          className="form-input"
          value={form.firstName}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="lgEmail">Work email</label>
        <input
          id="lgEmail"
          name="email"
          type="email"
          className="form-input"
          value={form.email}
          onChange={handleChange}
          required
          placeholder="you@company.com"
        />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="lgCompany">Company</label>
        <input
          id="lgCompany"
          name="company"
          type="text"
          className="form-input"
          value={form.company}
          onChange={handleChange}
          required
        />
      </div>
      <button type="submit" className="btn-primary">Download now</button>
    </form>
  );
}
