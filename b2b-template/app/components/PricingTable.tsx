import Link from "next/link";

const tiers = [
  {
    name: "Starter",
    price: "$0",
    period: "Free forever",
    description: "For small teams getting started with revenue operations.", /* TODO: copy */
    features: [
      "Up to 5 users",
      "Basic pipeline management",
      "Email integrations",
      "Standard reporting",
      "Community support",
    ],
    cta: "Get started free",
    ctaHref: "/demo",
    featured: false,
  },
  {
    name: "Growth",
    price: "$TODO/mo", /* TODO: pricing */
    period: "per seat, billed annually",
    description: "For growing revenue teams that need automation and deeper insights.", /* TODO: copy */
    features: [
      "Unlimited users",
      "Advanced automation workflows",
      "All native integrations",
      "AI-powered forecasting",
      "Priority support + onboarding",
    ],
    cta: "Book a demo",
    ctaHref: "/demo",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Contact sales",
    period: "Custom pricing",
    description: "For large organizations that need enterprise-grade security, compliance, and SLAs.", /* TODO: copy */
    features: [
      "Everything in Growth",
      "SSO / SAML",
      "Advanced permissions & roles",
      "Dedicated CSM",
      "99.99% uptime SLA",
    ],
    cta: "Contact sales",
    ctaHref: "/demo",
    featured: false,
  },
];

export default function PricingTable() {
  return (
    <div className="pricing-grid">
      {tiers.map((tier) => (
        <div key={tier.name} className={`pricing-card${tier.featured ? " featured" : ""}`}>
          <span className="pricing-name">{tier.name}</span>
          <span className="pricing-price">{tier.price}</span>
          <span className="pricing-period">{tier.period}</span>
          <p className="pricing-desc">{tier.description}</p>
          <ul className="pricing-features">
            {tier.features.map((f) => (
              <li key={f} className="pricing-feature">{f}</li>
            ))}
          </ul>
          <Link href={tier.ctaHref} className={tier.featured ? "btn-secondary" : "btn-primary"} style={tier.featured ? { border: "1px solid rgba(255,255,255,0.3)", color: "#fff" } : undefined}>
            {tier.cta}
          </Link>
        </div>
      ))}
    </div>
  );
}
