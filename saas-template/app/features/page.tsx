import type { Metadata } from "next";
import CTASection from "../components/CTASection";

export const metadata: Metadata = {
  title: "Features — ProductName", /* TODO: copy */
  description: "Explore all the features that help your team ship faster and scale smarter.", /* TODO: copy */
};

const featureSections = [
  {
    label: "Collaboration", /* TODO: copy */
    title: "Built for teams who move fast", /* TODO: copy */
    description:
      "Real-time collaboration without the chaos. Everyone sees the latest state, comments land in context, and nothing gets lost in a thread.", /* TODO: copy */
    bullets: [
      "Live cursors and presence indicators", /* TODO: copy */
      "Threaded comments on any element", /* TODO: copy */
      "Notification digest — not spam", /* TODO: copy */
      "Guest access with granular permissions", /* TODO: copy */
    ],
    reverse: false,
  },
  {
    label: "Automation", /* TODO: copy */
    title: "Automate the work that doesn't need you", /* TODO: copy */
    description:
      "Drag-and-drop workflow builder lets any teammate create powerful automations. No code. No ops ticket. No waiting.", /* TODO: copy */
    bullets: [
      "Visual workflow editor", /* TODO: copy */
      "200+ trigger events and actions", /* TODO: copy */
      "Conditional branching and loops", /* TODO: copy */
      "Run history and error replay", /* TODO: copy */
    ],
    reverse: true,
  },
  {
    label: "Analytics", /* TODO: copy */
    title: "Metrics that tell you what to do next", /* TODO: copy */
    description:
      "Ditch the spreadsheet. Our dashboards pull data from every part of your product and surface the insights that actually move the needle.", /* TODO: copy */
    bullets: [
      "Pre-built and custom dashboards", /* TODO: copy */
      "Funnel analysis and cohort tracking", /* TODO: copy */
      "Anomaly detection and alerts", /* TODO: copy */
      "CSV and API export", /* TODO: copy */
    ],
    reverse: false,
  },
  {
    label: "Security", /* TODO: copy */
    title: "Enterprise-grade security, out of the box", /* TODO: copy */
    description:
      "We built security in from day one — not bolted on after the fact. Your data is encrypted, auditable, and always under your control.", /* TODO: copy */
    bullets: [
      "SOC 2 Type II certified", /* TODO: copy */
      "End-to-end encryption", /* TODO: copy */
      "SSO / SAML for Enterprise", /* TODO: copy */
      "Full audit log", /* TODO: copy */
    ],
    reverse: true,
  },
];

export default function FeaturesPage() {
  return (
    <main>
      {/* Page header */}
      <section className="page-header">
        <div className="container">
          <span className="section-label">Features</span>
          <h1>
            {/* TODO: copy */}
            Everything you need, nothing you don&rsquo;t
          </h1>
          <p>
            {/* TODO: copy */}
            ProductName is a single platform that replaces the patchwork of
            tools slowing your team down.
          </p>
        </div>
      </section>

      {/* Feature sections */}
      {featureSections.map((section) => (
        <section key={section.label} className={`feature-section${section.reverse ? " reverse" : ""}`}>
          <div className="container" style={{ display: "contents" }}>
            <div className="feature-section-image">
              {/* TODO: replace with screenshot or illustration */}
              <span className="feature-section-image-placeholder">
                {section.label} visual
              </span>
            </div>
            <div className="feature-section-body">
              <span className="section-label">{section.label}</span>
              <h2>{section.title}</h2>
              <p>{section.description}</p>
              <ul>
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <CTASection />
    </main>
  );
}
