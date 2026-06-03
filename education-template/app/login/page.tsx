import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Login — Craft School",
  description: "Sign in to your Craft School account.",
};

export default function LoginPage() {
  return (
    <main>
      <section style={{ padding: "80px 0", minHeight: "calc(100vh - 56px)", display: "flex", alignItems: "center" }}>
        <div className="container">
          <div className="auth-card">
            <span className="auth-logo">Craft School</span> {/* TODO: copy */}
            <h1 className="auth-title">Welcome back</h1> {/* TODO: copy */}
            <p className="auth-sub">
              {/* TODO: copy */}
              Sign in to access your courses and dashboard.
            </p>

            {/* TODO: connect auth — NextAuth / Clerk / Supabase */}
            <form action="#" className="auth-form">
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  className="form-input"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  className="form-input"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
              </div>
              <button type="submit" className="btn-primary" style={{ width: "100%" }}>
                Sign in
              </button>
            </form>

            <div style={{ textAlign: "center", marginTop: "16px" }}>
              <a href="#" style={{ fontSize: "13px", color: "#888888", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                Forgot password?
              </a>
            </div>

            <p className="auth-switch">
              Don&apos;t have an account?{" "}
              <Link href="/signup">Create one free</Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
