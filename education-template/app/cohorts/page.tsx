import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Live Cohorts — Craft School",
  description: "Join a live cohort and go through your course with a small group of peers. Weekly calls, real feedback, and real accountability.",
};

const cohorts = [
  {
    course: "Design Fundamentals",
    slug: "design-fundamentals",
    startDate: "July 7, 2026",
    duration: "6 weeks",
    seatsTotal: 20,
    seatsLeft: 8,
    price: 349,
    instructor: "Maya Chen",
  },
  {
    course: "Brand Strategy",
    slug: "brand-strategy",
    startDate: "July 14, 2026",
    duration: "8 weeks",
    seatsTotal: 15,
    seatsLeft: 3,
    price: 449,
    instructor: "James Okafor",
  },
  {
    course: "Content Creation",
    slug: "content-creation",
    startDate: "August 4, 2026",
    duration: "6 weeks",
    seatsTotal: 20,
    seatsLeft: 14,
    price: 299,
    instructor: "Sofia Reyes",
  },
  {
    course: "Typography Mastery",
    slug: "typography-mastery",
    startDate: "August 18, 2026",
    duration: "10 weeks",
    seatsTotal: 12,
    seatsLeft: 12,
    price: 549,
    instructor: "Maya Chen",
  },
];

export default function CohortsPage() {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <span className="section-label">Live Cohorts</span>
          <h1>
            {/* TODO: copy */}
            Learn with a group.
          </h1>
          <p>
            {/* TODO: copy */}
            Cohorts give you the structure, accountability, and peer feedback that self-paced learning can't replicate. Small groups. Weekly live sessions. Real deadlines.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <table className="cohort-table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Instructor</th>
                <th>Start Date</th>
                <th>Duration</th>
                <th>Seats</th>
                <th>Price</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cohorts.map((c) => (
                <tr key={c.course}>
                  <td>
                    <Link href={`/courses/${c.slug}`} style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      {c.course}
                    </Link>
                  </td>
                  <td style={{ color: "#888888", fontSize: "13px" }}>{c.instructor}</td>
                  <td style={{ color: "#888888", fontSize: "13px" }}>{c.startDate}</td>
                  <td style={{ color: "#888888", fontSize: "13px" }}>{c.duration}</td>
                  <td>
                    {c.seatsLeft <= 5 ? (
                      <span className="cohort-seats-low">{c.seatsLeft} left</span>
                    ) : (
                      <span className="cohort-seats">{c.seatsLeft} of {c.seatsTotal}</span>
                    )}
                  </td>
                  <td style={{ color: "#0a0a0a", fontWeight: 600 }}>${c.price}</td>
                  <td>
                    <Link href="/signup" className="btn-primary" style={{ fontSize: "12px", padding: "8px 16px" }}>
                      Enroll {/* TODO: connect to Stripe */}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* ── What's included ── */}
          <div style={{ marginTop: "80px", borderTop: "1px solid #e4e4e4", paddingTop: "64px" }}>
            <div className="section-header-centered">
              <span className="section-label">What's Included</span>
              <h2 className="section-title">
                {/* TODO: copy */}
                More than a course
              </h2>
            </div>
            <div className="value-grid">
              <div className="value-card">
                <h3>Weekly live sessions</h3>
                <p>
                  {/* TODO: copy */}
                  Two hours per week with your instructor and cohort. Part lesson, part critique, part Q&A. Recorded for playback.
                </p>
              </div>
              <div className="value-card">
                <h3>Peer feedback</h3>
                <p>
                  {/* TODO: copy */}
                  You will give and receive feedback on real work every week. This is how professionals improve — and it is the hardest thing to replicate on your own.
                </p>
              </div>
              <div className="value-card">
                <h3>Accountability</h3>
                <p>
                  {/* TODO: copy */}
                  Deadlines, check-ins, and a cohort of people at the same stage as you. The structure that self-paced learning can't offer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
