import Link from "next/link";

interface Tier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  ctaHref: string;
  featured?: boolean;
}

const tiers: Tier[] = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Everything you need to get started and validate your idea.", /* TODO: copy */
    features: [
      "Up to 3 projects", /* TODO: copy */
      "5 team members", /* TODO: copy */
      "Basic analytics", /* TODO: copy */
      "Community support", /* TODO: copy */
      "1 GB storage", /* TODO: copy */
    ],
    cta: "Get started free",
    ctaHref: "/signup",
  },
  {
    name: "Pro",
    price: "$TODO", /* TODO: price */
    period: "/ mo",
    description: "For growing teams who need more power and fewer limits.", /* TODO: copy */
    features: [
      "Unlimited projects", /* TODO: copy */
      "Unlimited team members", /* TODO: copy */
      "Advanced analytics", /* TODO: copy */
      "Priority support", /* TODO: copy */
      "50 GB storage", /* TODO: copy */
    ],
    cta: "Start Pro trial",
    ctaHref: "/signup?plan=pro",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Bespoke solutions for large organizations with custom needs.", /* TODO: copy */
    features: [
      "Everything in Pro", /* TODO: copy */
      "SSO / SAML", /* TODO: copy */
      "Custom contracts & SLA", /* TODO: copy */
      "Dedicated account manager", /* TODO: copy */
      "Unlimited storage", /* TODO: copy */
    ],
    cta: "Talk to sales",
    ctaHref: "/contact",
  },
];

export default function PricingTable() {
  return (
    <div className="pricing-grid">
      {tiers.map((tier) => (
        <div
          key={tier.name}
          className={`pricing-card${tier.featured ? " featured" : ""}`}
        >
          {tier.featured && (
            <span className="badge" style={{ alignSelf: "flex-start", marginBottom: "16px" }}>
              Most popular {/* TODO: copy */}
            </span>
          )}
          <div className="pricing-tier">{tier.name}</div>
          <div className="pricing-price">
            {tier.price}
            {tier.period && (
              <span className="pricing-price-period">{tier.period}</span>
            )}
          </div>
          <p className="pricing-desc">{tier.description}</p>
          <ul className="pricing-features">
            {tier.features.map((f) => (
              <li key={f} className="pricing-feature">{f}</li>
            ))}
          </ul>
          <Link
            href={tier.ctaHref}
            className={tier.featured ? "btn-primary" : "btn-secondary"}
          >
            {tier.cta}
          </Link>
        </div>
      ))}
    </div>
  );
}
