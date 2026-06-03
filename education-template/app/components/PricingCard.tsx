import Link from "next/link";

interface Props {
  tier: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;
}

export default function PricingCard({
  tier,
  price,
  period,
  description,
  features,
  ctaLabel,
  ctaHref,
  featured,
}: Props) {
  return (
    <div className={`pricing-card${featured ? " featured" : ""}`}>
      <div className="pricing-tier">{tier}</div>
      <div className="pricing-price">
        {price}
        {period && <span className="pricing-price-period">/{period}</span>}
      </div>
      <p className="pricing-desc">{description}</p>
      <ul className="pricing-features">
        {features.map((f) => (
          <li key={f} className="pricing-feature">
            {f}
          </li>
        ))}
      </ul>
      <Link href={ctaHref} className={featured ? "btn-primary" : "btn-secondary"}>
        {ctaLabel}
      </Link>
    </div>
  );
}
