import Link from "next/link";

interface CTASectionProps {
  headline: string;
  subhead: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CTASection({
  headline,
  subhead,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CTASectionProps) {
  return (
    <div className="cta-banner">
      <div className="container">
        <h2>{headline}</h2>
        <p>{subhead}</p>
        <div className="cta-actions">
          <Link href={primaryHref} className="btn-primary">{primaryLabel}</Link>
          {secondaryLabel && secondaryHref && (
            <Link href={secondaryHref} className="btn-secondary">{secondaryLabel}</Link>
          )}
        </div>
      </div>
    </div>
  );
}
