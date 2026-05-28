import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign up — ProductName", /* TODO: copy */
};

export default function SignupPage() {
  return (
    <main style={{ minHeight: "calc(100vh - 56px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
      <div className="auth-card">
        <span className="auth-logo">ProductName {/* TODO: copy */}</span>
        <h1 className="auth-title">Start for free</h1>
        <p className="auth-sub">
          {/* TODO: copy */}
          No credit card required. Up and running in minutes.
        </p>

        <form className="auth-form">
          {/* TODO: connect to auth provider */}
          <div className="form-group">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              className="form-input"
              placeholder="Jane Smith"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Work email</label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-input"
              placeholder="you@company.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-input"
              placeholder="At least 8 characters"
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: "100%" }}>
            Create free account
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <Link href="/login">Log in</Link>
        </p>
      </div>
    </main>
  );
}
