const badges = [
  { label: "SOC 2 Type II", icon: "✓" },
  { label: "GDPR", icon: "✓" },
  { label: "ISO 27001", icon: "✓" },
  { label: "HIPAA Ready", icon: "✓" },
  { label: "99.9% Uptime", icon: "↑" },
];

export default function SecurityBadgeRow() {
  return (
    <div className="security-badge-row">
      {badges.map((badge) => (
        <div key={badge.label} className="security-badge">
          <div className="security-badge-icon" aria-hidden="true">{badge.icon}</div>
          <span>{badge.label}</span>
        </div>
      ))}
    </div>
  );
}
