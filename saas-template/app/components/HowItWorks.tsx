const steps = [
  {
    number: "01",
    title: "Connect your tools", /* TODO: copy */
    description:
      "Link your existing stack in seconds with our library of pre-built integrations. No engineering required.", /* TODO: copy */
  },
  {
    number: "02",
    title: "Configure your workflow", /* TODO: copy */
    description:
      "Use our visual editor to define how data flows through your team. Set rules, triggers, and approvals that match how you actually work.", /* TODO: copy */
  },
  {
    number: "03",
    title: "Ship and iterate", /* TODO: copy */
    description:
      "Go live in hours, not months. Monitor performance, gather feedback, and refine — all without leaving the platform.", /* TODO: copy */
  },
];

export default function HowItWorks() {
  return (
    <section className="section" style={{ borderTop: "1px solid #e4e4e4" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "80px", alignItems: "start" }}>
          <div>
            <span className="section-label">How it works</span>
            <h2 className="section-title">
              {/* TODO: copy */}
              Up and running in three steps
            </h2>
            <p className="section-sub">
              {/* TODO: copy */}
              We designed ProductName to be the fastest way to go from idea to
              impact. Here&rsquo;s how it works.
            </p>
          </div>

          <ol className="step-list">
            {steps.map((step) => (
              <li key={step.number} className="step-item">
                <span className="step-number" aria-hidden="true">
                  {step.number}
                </span>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
