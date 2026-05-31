import Link from "next/link";

interface CaseStudyCardProps {
  slug: string;
  company: string;
  metric: string;
  excerpt: string;
  industry: string;
}

export default function CaseStudyCard({
  slug,
  company,
  metric,
  excerpt,
  industry,
}: CaseStudyCardProps) {
  return (
    <Link href={`/customers/${slug}`} className="case-study-card">
      <div className="case-study-image">
        <span style={{ fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#cccccc" }}>
          {/* TODO: replace with real image */}
          {company}
        </span>
      </div>
      <div className="case-study-body">
        <div className="case-study-logo-area">
          {/* TODO: replace with real logo */}
          logo
        </div>
        <p className="case-study-metric">{metric}</p>
        <p className="case-study-excerpt">{excerpt}</p>
        <span className="case-study-tag">{industry}</span>
      </div>
    </Link>
  );
}
