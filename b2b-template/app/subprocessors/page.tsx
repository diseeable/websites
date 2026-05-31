const subprocessors = [
  { name: "Amazon Web Services", purpose: "Cloud infrastructure and hosting", location: "US / EU", dataTypes: "All customer data" },
  { name: "Stripe", purpose: "Payment processing", location: "US", dataTypes: "Billing and payment data" },
  { name: "Sendgrid", purpose: "Transactional email delivery", location: "US", dataTypes: "Email addresses, email content" },
  { name: "Datadog", purpose: "Application monitoring and logging", location: "US", dataTypes: "System logs, performance metrics" },
  { name: "Intercom", purpose: "Customer support", location: "US", dataTypes: "Customer contact data, support messages" },
];

export default function SubprocessorsPage() {
  return (
    <div className="container">
      <div className="prose-page" style={{ maxWidth: "none" }}>
        <h1>Subprocessors</h1>
        <p style={{ color: "#888", fontSize: "13px", marginBottom: "40px" }}>
          Last updated: [TODO: date]
        </p>
        <p style={{ fontSize: "15px", color: "#444", lineHeight: 1.8, marginBottom: "40px" }}>
          {/* TODO: legal copy */}
          CompanyName uses the following subprocessors to provide its services. We maintain contracts with all subprocessors that require them to protect your data in accordance with our DPA and applicable data protection laws.
        </p>

        <div style={{ overflowX: "auto" }}>
          <table className="comparison-table" style={{ marginBottom: "40px" }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Purpose</th>
                <th>Location</th>
                <th>Data types</th>
              </tr>
            </thead>
            <tbody>
              {subprocessors.map((sp) => (
                <tr key={sp.name}>
                  <td>{sp.name}</td>
                  <td style={{ color: "#666" }}>{sp.purpose}</td>
                  <td style={{ color: "#666" }}>{sp.location}</td>
                  <td style={{ color: "#666" }}>{sp.dataTypes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p style={{ fontSize: "14px", color: "#888", lineHeight: 1.8 }}>
          {/* TODO: legal copy */}
          To receive notifications when we update this list, subscribe below or contact{" "}
          <a href="mailto:privacy@company.com" style={{ color: "#0a0a0a", fontWeight: 600 }}>
            privacy@company.com
          </a>
          . {/* TODO: real email */}
        </p>
      </div>
    </div>
  );
}
