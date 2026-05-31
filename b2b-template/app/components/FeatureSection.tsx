interface FeatureSectionProps {
  title: string;
  description: string;
  bullets: string[];
  reverse?: boolean;
  mediaLabel?: string;
}

export default function FeatureSection({
  title,
  description,
  bullets,
  reverse = false,
  mediaLabel = "Feature screenshot",
}: FeatureSectionProps) {
  return (
    <div className={`feature-section${reverse ? " reverse" : ""}`}>
      <div className="feature-media">
        <span style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#cccccc" }}>
          {/* TODO: replace with real screenshot/image */}
          {mediaLabel}
        </span>
      </div>
      <div className="feature-body">
        <h2>{title}</h2>
        <p>{description}</p>
        <ul className="feature-list">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
