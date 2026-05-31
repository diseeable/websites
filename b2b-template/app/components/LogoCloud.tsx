export default function LogoCloud() {
  const logos = ["Logo 1", "Logo 2", "Logo 3", "Logo 4", "Logo 5", "Logo 6"];

  return (
    <div className="logo-cloud">
      <div className="container">
        <span className="logo-cloud-label">Trusted by leading teams at</span>
        <div className="logo-cloud-logos">
          {logos.map((label) => (
            <div key={label} className="logo-placeholder">
              {/* TODO: replace with real logo */}
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
