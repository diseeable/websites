import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in — ProductName", /* TODO: copy */
};

export default function LoginPage() {
  return (
    <main style={{ minHeight: "calc(100vh - 56px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
      <div className="auth-card">
        <span className="auth-logo">ProductName {/* TODO: copy */}</span>
        <h1 className="auth-title">Welcome back</h1>
        <p className="auth-sub">
          {/* TODO: copy */}
          Log in to your account to continue.
        </p>

        <form className="auth-form">
          {/* TODO: connect to auth provider */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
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
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: "100%" }}>
            Log in
          </button>
        </form>

        <p className="auth-switch">
          Don&rsquo;t have an account?{" "}
          <Link href="/signup">Sign up free</Link>
        </p>
      </div>
    </main>
  );
}
