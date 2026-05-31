"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: connect to auth provider
    console.log("Login submitted", form);
  }

  return (
    <div style={{ minHeight: "calc(100vh - 56px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
      <div className="auth-card">
        <span className="auth-logo">
          {/* TODO: copy */}
          CompanyName
        </span>
        <h1 className="auth-title">Sign in to CompanyName</h1> {/* TODO: copy */}
        <p className="auth-sub">
          {/* TODO: copy */}
          Welcome back. Enter your credentials to continue.
        </p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="loginEmail">Email</label>
            <input
              id="loginEmail"
              name="email"
              type="email"
              className="form-input"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
              placeholder="you@company.com"
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="loginPassword">Password</label>
            <input
              id="loginPassword"
              name="password"
              type="password"
              className="form-input"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: "100%" }}>
            Sign in
          </button>
        </form>
        <p className="auth-switch">
          Don&apos;t have an account?{" "}
          <Link href="/demo">Book a demo</Link>
        </p>
      </div>
    </div>
  );
}
