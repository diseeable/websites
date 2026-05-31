export default function DPAPage() {
  return (
    <div className="container">
      <div className="prose-page">
        <h1>Data Processing Agreement</h1>
        <p style={{ color: "#888", fontSize: "13px", marginBottom: "40px" }}>
          Last updated: [TODO: date]
        </p>
        {/* TODO: legal copy */}
        <p>This Data Processing Agreement (&ldquo;DPA&rdquo;) forms part of the agreement between CompanyName and the Customer for the use of CompanyName&apos;s services.</p>
        <h2>Definitions</h2>
        <p>{/* TODO: legal copy */}[TODO: Define key terms]</p>
        <h2>Data processing obligations</h2>
        <p>{/* TODO: legal copy */}[TODO: Describe processing obligations]</p>
        <h2>Technical and organisational measures</h2>
        <p>{/* TODO: legal copy */}[TODO: Describe security measures]</p>
        <h2>Subprocessors</h2>
        <p>
          {/* TODO: legal copy */}
          CompanyName uses subprocessors as listed on our{" "}
          <a href="/subprocessors" style={{ color: "#0a0a0a", textDecoration: "underline", textUnderlineOffset: "3px" }}>
            Subprocessors page
          </a>
          .
        </p>
        <h2>Data subject rights</h2>
        <p>{/* TODO: legal copy */}[TODO: Describe how data subject rights are handled]</p>
        <h2>Data transfers</h2>
        <p>{/* TODO: legal copy */}[TODO: Describe international transfer mechanisms]</p>
      </div>
    </div>
  );
}
