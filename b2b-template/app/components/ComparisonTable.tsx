const rows = [
  { feature: "Users", starter: "Up to 5", growth: "Unlimited", enterprise: "Unlimited" },
  { feature: "Pipeline management", starter: "✓", growth: "✓", enterprise: "✓" },
  { feature: "Automation workflows", starter: "—", growth: "✓", enterprise: "✓" },
  { feature: "Native integrations", starter: "3", growth: "All", enterprise: "All + custom" },
  { feature: "AI forecasting", starter: "—", growth: "✓", enterprise: "✓" },
  { feature: "SSO / SAML", starter: "—", growth: "Coming soon", enterprise: "✓" },
  { feature: "Dedicated CSM", starter: "—", growth: "—", enterprise: "✓" },
  { feature: "SLA guarantee", starter: "—", growth: "99.9%", enterprise: "99.99%" },
];

export default function ComparisonTable() {
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="comparison-table">
        <thead>
          <tr>
            <th>Feature</th>
            <th>Starter</th>
            <th>Growth</th>
            <th>Enterprise</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.feature}>
              <td>{row.feature}</td>
              <td>{row.starter}</td>
              <td>{row.growth}</td>
              <td>{row.enterprise}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
