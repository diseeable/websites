import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign Up — Craft School",
  description: "Create your free Craft School account and start learning today.",
};

export default function SignupPage() {
  return (
    <main>
      <section style={{ padding: "80px 0", minHeight: "calc(100vh - 56px)", display: "flex", alignItems: "center" }}>
        <div className="container">
          <div className="auth-card">
            <span className="auth-logo">Craft School</span> {/* TODO: copy */}
            <h1 className="auth-title">Create your account</h1> {/* TODO: copy */}
            <p className="auth-sub">
              {/* TODO: copy */}
              Free to start. No credit card required.
            </p>

            {/* TODO: connect auth — NextAuth / Clerk / Supabase */}
            <form action="#" className="auth-form">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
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
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                />
              </div>
              <button type="submit" className="btn-primary" style={{ width: "100%" }}>
                Create free account
              </button>
            </form>

            <p style={{ fontSize: "11px", color: "#aaaaaa", textAlign: "center", marginTop: "16px", lineHeight: 1.6 }}>
              By creating an account you agree to our{" "}
              <Link href="/terms" style={{ textDecoration: "underline" }}>Terms</Link> and{" "}
              <Link href="/privacy" style={{ textDecoration: "underline" }}>Privacy Policy</Link>.
            </p>

            <p className="auth-switch">
              Already have an account?{" "}
              <Link href="/login">Sign in</Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
