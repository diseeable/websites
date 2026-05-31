import Link from "next/link";

interface IntegrationCardProps {
  name: string;
  slug: string;
  category: string;
  description: string;
}

export default function IntegrationCard({
  name,
  slug,
  category,
  description,
}: IntegrationCardProps) {
  return (
    <Link href={`/integrations/${slug}`} className="integration-card">
      <div className="integration-logo" aria-hidden="true">
        {/* TODO: replace with real logo */}
        logo
      </div>
      <p className="integration-name">{name}</p>
      <p className="integration-category">{category}</p>
      <p style={{ fontSize: "13px", color: "#666", lineHeight: 1.6, margin: "12px 0" }}>{description}</p>
      <span style={{ fontSize: "12px", color: "#0a0a0a", fontWeight: 600 }}>View integration →</span>
    </Link>
  );
}
