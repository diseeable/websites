const metrics = [
  { number: "500+", label: "Enterprise customers" }, /* TODO: copy */
  { number: "2×", label: "Faster deal cycles" }, /* TODO: copy */
  { number: "60%", label: "Reduction in onboarding time" }, /* TODO: copy */
  { number: "99.9%", label: "Uptime SLA" }, /* TODO: copy */
];

export default function MetricsBar() {
  return (
    <div className="metrics-bar">
      {metrics.map((m) => (
        <div key={m.label} className="metric-item">
          <span className="metric-number">{m.number}</span>
          <span className="metric-label">{m.label}</span>
        </div>
      ))}
    </div>
  );
}
