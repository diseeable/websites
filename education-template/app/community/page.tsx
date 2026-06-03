import type { Metadata } from "next";
import Link from "next/link";
import TestimonialCard from "@/app/components/TestimonialCard";

export const metadata: Metadata = {
  title: "Community — Craft School",
  description: "Join the Craft School community. 4,200+ designers, strategists, and creators sharing work and growing together.",
};

const testimonials = [
  {
    quote: "The community is the most underrated part of Craft School. I get more actionable feedback here in a week than I got in an entire semester at art school.",
    name: "Rachel Oduya",
    course: "Design Fundamentals",
    role: "Junior Designer",
  },
  {
    quote: "I found my first two freelance clients through the community. People here are genuinely interested in helping each other succeed.",
    name: "Finn Larsen",
    course: "Brand Strategy",
    role: "Brand Consultant",
  },
];

export default function CommunityPage() {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <span className="section-label">Community</span>
          <h1>
            {/* TODO: copy */}
            4,200+ creatives building in public.
          </h1>
          <p>
            {/* TODO: copy */}
            The Craft School community is where students share work, get feedback, find collaborators, and support each other&apos;s growth. It is the part of the platform no course can replace.
          </p>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="community-benefits">
            <div className="community-benefit">
              <h3>Weekly work shares</h3>
              <p>
                {/* TODO: copy */}
                Post your work-in-progress every week. Get structured feedback from peers and instructors. Build a habit of making and sharing publicly.
              </p>
            </div>
            <div className="community-benefit">
              <h3>Live critique sessions</h3>
              <p>
                {/* TODO: copy */}
                Monthly live critiques where Maya and guest instructors review member work in real time. Watching other people&apos;s work get critiqued teaches you as much as having your own reviewed.
              </p>
            </div>
            <div className="community-benefit">
              <h3>Study groups</h3>
              <p>
                {/* TODO: copy */}
                Self-organised groups of 4–6 students going through the same course at the same time. Accountability without the formality of a cohort.
              </p>
            </div>
            <div className="community-benefit">
              <h3>Job board and referrals</h3>
              <p>
                {/* TODO: copy */}
                Members-only job and project board. Instructors actively refer strong students to relevant opportunities. The network effect is real.
              </p>
            </div>
            <div className="community-benefit">
              <h3>Resource library</h3>
              <p>
                {/* TODO: copy */}
                Templates, swipe files, reading lists, and tool recommendations — curated by the community and updated regularly. No more searching for good resources.
              </p>
            </div>
            <div className="community-benefit">
              <h3>Ask an instructor</h3>
              <p>
                {/* TODO: copy */}
                A dedicated channel where you can ask instructors questions directly. Most questions are answered within 48 hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Discord CTA ── */}
      <section className="newsletter-section" style={{ borderTop: "1px solid #e4e4e4" }}>
        <div className="container">
          <h2>
            {/* TODO: copy */}
            Join the community.
          </h2>
          <p>
            {/* TODO: copy */}
            Community access is included with Pro membership and above. Free plan members get read-only access to selected channels.
          </p>
          <div className="hero-actions">
            <Link href="/signup" className="btn-primary">
              Join Craft School {/* TODO: connect Discord/Circle */}
            </Link>
            <Link href="/pricing" className="btn-secondary">
              See pricing
            </Link>
          </div>
        </div>
      </section>

      {/* ── Member testimonials ── */}
      <section className="section">
        <div className="container">
          <div style={{ marginBottom: "48px" }}>
            <span className="section-label">Members Say</span>
            <h2 className="section-title">
              {/* TODO: copy */}
              The community speaks
            </h2>
          </div>
          <div className="testimonial-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
