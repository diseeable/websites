import type { Metadata } from "next";
import CTASection from "../components/CTASection";

export const metadata: Metadata = {
  title: "About — ProductName", /* TODO: copy */
  description: "Learn about the mission, values, and team behind ProductName.", /* TODO: copy */
};

const values = [
  {
    title: "Transparency first", /* TODO: copy */
    description:
      "We share our roadmap, our mistakes, and our progress openly. You deserve to know what you are signing up for.", /* TODO: copy */
  },
  {
    title: "Relentless craft", /* TODO: copy */
    description:
      "Every interaction is an opportunity to delight. We sweat the details others skip because quality compounds.", /* TODO: copy */
  },
  {
    title: "Customer obsession", /* TODO: copy */
    description:
      "We measure our success by yours. Support tickets are read by founders. Roadmap votes actually move the roadmap.", /* TODO: copy */
  },
];

const team = [
  {
    name: "Jane Smith", /* TODO: copy */
    role: "Co-founder & CEO", /* TODO: copy */
  },
  {
    name: "Marcus Lee", /* TODO: copy */
    role: "Co-founder & CTO", /* TODO: copy */
  },
  {
    name: "Priya Patel", /* TODO: copy */
    role: "Head of Design", /* TODO: copy */
  },
];

const timeline = [
  {
    year: "2021", /* TODO */
    title: "The idea", /* TODO: copy */
    description:
      "Frustrated with the status quo, our founders quit their jobs and started building in a rented co-working space with one whiteboard and too much coffee.", /* TODO: copy */
  },
  {
    year: "2022", /* TODO */
    title: "First customers", /* TODO: copy */
    description:
      "We shipped a rough beta to 50 brave early adopters. Their feedback shaped everything that came next.", /* TODO: copy */
  },
  {
    year: "2023", /* TODO */
    title: "Series A", /* TODO: copy */
    description:
      "Raised $[TODO]M to accelerate product development and expand the team. Grew from 4 to [TODO] people in six months.", /* TODO: copy */
  },
  {
    year: "2024", /* TODO */
    title: "Going global", /* TODO: copy */
    description:
      "ProductName now serves customers in [TODO: X] countries, processing [TODO: Y] events per day.", /* TODO: copy */
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* Mission */}
      <section className="about-section">
        <div className="container">
          <span className="section-label">Mission</span>
          <h1 style={{ fontSize: "clamp(36px, 5vw, 72px)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.0, color: "#0a0a0a", maxWidth: "16ch", marginBottom: "24px" }}>
            {/* TODO: copy */}
            We exist to help teams do their best work.
          </h1>
          <p style={{ fontSize: "18px", color: "#888888", lineHeight: 1.75, maxWidth: "60ch" }}>
            {/* TODO: copy */}
            ProductName was born out of frustration with tools that slow teams
            down. We believe the best teams deserve software that matches their
            ambition — so we built it.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="about-section">
        <div className="container">
          <span className="section-label">Values</span>
          <h2 className="section-title">
            {/* TODO: copy */}
            What we believe
          </h2>
          <div className="values-grid">
            {values.map((v) => (
              <div key={v.title} className="value-card">
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="about-section">
        <div className="container">
          <span className="section-label">Team</span>
          <h2 className="section-title">
            {/* TODO: copy */}
            The people behind the product
          </h2>
          <p className="section-sub" style={{ marginBottom: "48px" }}>
            {/* TODO: copy */}
            We are a small, focused team on a big mission. Remote-first,
            async-friendly, and hiring. {/* TODO: link to careers */}
          </p>
          <div className="team-grid">
            {team.map((member) => (
              <div key={member.name} className="team-card">
                <div className="team-avatar">
                  {/* TODO: replace with photo */}
                  Photo
                </div>
                <div>
                  <div className="team-name">{member.name}</div>
                  <div className="team-role">{member.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story / Timeline */}
      <section className="about-section">
        <div className="container">
          <span className="section-label">Our story</span>
          <h2 className="section-title">
            {/* TODO: copy */}
            How we got here
          </h2>
          <div className="timeline">
            {timeline.map((item) => (
              <div key={item.year} className="timeline-item">
                <span className="timeline-year">{item.year}</span>
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
