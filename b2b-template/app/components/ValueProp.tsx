const valueProps = [
  {
    headline: "Cut onboarding by 60%", /* TODO: copy */
    description: "Automated workflows eliminate manual handoffs so new customers go live in days, not weeks. Your team focuses on relationships, not repetitive tasks.", /* TODO: copy */
  },
  {
    headline: "2× faster deal cycles", /* TODO: copy */
    description: "Real-time pipeline visibility and AI-powered recommendations help your reps move deals forward with confidence and close in half the time.", /* TODO: copy */
  },
  {
    headline: "One source of truth", /* TODO: copy */
    description: "Native integrations with Salesforce, HubSpot, and your existing stack ensure every team works from the same data — no more spreadsheet chaos.", /* TODO: copy */
  },
];

export default function ValueProp() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header-centered">
          <span className="section-label">Why CompanyName {/* TODO: copy */}</span>
          <h2 className="section-title">Built for teams that can&apos;t afford to slow down</h2> {/* TODO: copy */}
        </div>
        <div className="value-props">
          {valueProps.map((vp) => (
            <div key={vp.headline} className="value-prop">
              <div className="value-prop-icon" aria-hidden="true">
                {/* TODO: replace with real icon SVG */}
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect width="20" height="20" fill="#e4e4e4" />
                </svg>
              </div>
              <h3>{vp.headline}</h3>
              <p>{vp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
