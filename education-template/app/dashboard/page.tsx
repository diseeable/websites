import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dashboard — Craft School",
  description: "Your Craft School student dashboard.",
};

// TODO: connect auth — NextAuth / Clerk / Supabase

export default function DashboardPage() {
  // TODO: replace with real auth check
  const isLoggedIn = false;

  if (!isLoggedIn) {
    return (
      <main>
        <section style={{ padding: "120px 0", textAlign: "center", borderBottom: "1px solid #e4e4e4" }}>
          <div className="container">
            <span className="section-label">Dashboard</span>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "16px" }}>
              Sign in to view your dashboard
            </h1>
            <p style={{ fontSize: "16px", color: "#888888", marginBottom: "32px" }}>
              Track your progress, access your courses, and view your certificates.
            </p>
            <div className="hero-actions">
              <Link href="/login" className="btn-primary">Sign in</Link>
              <Link href="/signup" className="btn-secondary">Create account</Link>
            </div>
          </div>
        </section>

        {/* Visual skeleton of what the dashboard would look like */}
        <section className="section">
          <div className="container">
            <div style={{ marginBottom: "32px" }}>
              <span className="section-label">Preview</span>
              <h2 style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "-0.02em", color: "#0a0a0a" }}>
                What your dashboard will look like
              </h2>
            </div>

            {/* Enrolled courses skeleton */}
            <div className="dashboard-skeleton">
              <div className="dashboard-card">
                <span className="dashboard-card-label">In Progress</span>
                <div className="dashboard-card-title">Design Fundamentals</div>
                <div style={{ fontSize: "13px", color: "#888888" }}>Module 3 of 5 · Colour Theory</div>
                <div className="progress-bar-track">
                  <div className="progress-bar-fill" style={{ width: "60%" }} />
                </div>
                <span style={{ fontSize: "12px", color: "#aaaaaa" }}>60% complete</span>
              </div>

              <div className="dashboard-card">
                <span className="dashboard-card-label">Completed</span>
                <div className="dashboard-card-title">Typography Mastery</div>
                <div style={{ fontSize: "13px", color: "#888888" }}>5 of 5 modules complete</div>
                <div className="progress-bar-track">
                  <div className="progress-bar-fill" style={{ width: "100%" }} />
                </div>
                <span style={{ fontSize: "12px", color: "#aaaaaa" }}>Certificate earned</span>
              </div>

              <div className="dashboard-card">
                <span className="dashboard-card-label">Not Started</span>
                <div className="dashboard-card-title">Brand Strategy</div>
                <div style={{ fontSize: "13px", color: "#888888" }}>8 weeks · 10 hours</div>
                <div className="progress-bar-track">
                  <div className="progress-bar-fill" style={{ width: "0%" }} />
                </div>
                <span style={{ fontSize: "12px", color: "#aaaaaa" }}>0% complete</span>
              </div>
            </div>

            {/* Stats skeleton */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px", background: "#e4e4e4", border: "1px solid #e4e4e4", marginTop: "1px", opacity: 0.4 }}>
              {[
                { label: "Courses enrolled", value: "3" },
                { label: "Hours completed", value: "14.5" },
                { label: "Certificates earned", value: "1" },
                { label: "Community posts", value: "12" },
              ].map((stat) => (
                <div key={stat.label} style={{ background: "#ffffff", padding: "32px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "-0.04em", color: "#0a0a0a" }}>{stat.value}</span>
                  <span style={{ fontSize: "12px", color: "#888888", letterSpacing: "0.04em", textTransform: "uppercase" }}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    );
  }

  // TODO: render real dashboard when auth is connected
  return (
    <main>
      <div className="container" style={{ padding: "80px 40px" }}>
        <h1>Welcome back</h1>
      </div>
    </main>
  );
}
