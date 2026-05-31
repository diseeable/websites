"use client";

import { useState } from "react";

export default function DemoForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    companySize: "",
    role: "",
    useCase: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: connect to HubSpot/Salesforce/Marketo
    console.log("Demo form submitted", form);
  }

  return (
    <form className="demo-form-wrap" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="firstName">First name</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            className="form-input"
            value={form.firstName}
            onChange={handleChange}
            required
            autoComplete="given-name"
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="lastName">Last name</label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            className="form-input"
            value={form.lastName}
            onChange={handleChange}
            required
            autoComplete="family-name"
          />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="email">Work email</label>
        <input
          id="email"
          name="email"
          type="email"
          className="form-input"
          value={form.email}
          onChange={handleChange}
          required
          autoComplete="work email"
          placeholder="you@company.com"
        />
        <span className="form-hint">Please use your work email</span>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="company">Company name</label>
        <input
          id="company"
          name="company"
          type="text"
          className="form-input"
          value={form.company}
          onChange={handleChange}
          required
          autoComplete="organization"
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="companySize">Company size</label>
        <select
          id="companySize"
          name="companySize"
          className="form-input form-select"
          value={form.companySize}
          onChange={handleChange}
          required
        >
          <option value="">Select company size</option>
          <option value="1-50">1–50 employees</option>
          <option value="51-200">51–200 employees</option>
          <option value="201-1000">201–1,000 employees</option>
          <option value="1000+">1,000+ employees</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="role">Your role</label>
        <select
          id="role"
          name="role"
          className="form-input form-select"
          value={form.role}
          onChange={handleChange}
          required
        >
          <option value="">Select your role</option>
          <option value="revops">RevOps</option>
          <option value="it">IT</option>
          <option value="finance">Finance</option>
          <option value="operations">Operations</option>
          <option value="c-suite">C-Suite</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="useCase">Use case</label>
        <textarea
          id="useCase"
          name="useCase"
          className="form-input"
          value={form.useCase}
          onChange={handleChange}
          rows={4}
          placeholder="Tell us about your use case and what you're hoping to achieve..." /* TODO: copy */
        />
      </div>

      <button type="submit" className="btn-primary" style={{ width: "100%" }}>
        Book your demo
      </button>
    </form>
  );
}
