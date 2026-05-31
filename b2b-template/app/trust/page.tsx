import SecurityBadgeRow from "@/app/components/SecurityBadgeRow";
import CTASection from "@/app/components/CTASection";

const certifications = [
  {
    name: "SOC 2 Type II",
    description: "Our SOC 2 Type II report covers Security, Availability, Confidentiality, and Privacy trust service criteria. Annual audit conducted by a Big 4 accounting firm. Report available on request under NDA.", /* TODO: copy */
  },
  {
    name: "ISO 27001",
    description: "We are certified under ISO/IEC 27001:2022, the international standard for information security management. Certification audited annually by an accredited certification body.", /* TODO: copy */
  },
  {
    name: "GDPR",
    description: "CompanyName is fully GDPR compliant. We offer data processing agreements (DPAs) for all customers, support data subject access requests, and maintain records of processing activities as required.", /* TODO: copy */
  },
  {
    name: "HIPAA Ready",
    description: "We offer HIPAA Business Associate Agreements for customers handling PHI. Our platform includes the technical safeguards required under HIPAA, including audit logs, access controls, and breach notification procedures.", /* TODO: copy */
  },
];

export default function TrustPage() {
  return (
    <>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">Trust & Compliance</span>
          <h1>Built for enterprise compliance</h1> {/* TODO: copy */}
          <p>
            {/* TODO: copy */}
            Our compliance program is designed to meet the requirements of the world&apos;s most security-conscious organizations.
          </p>
        </div>

        {/* Certifications */}
        <section style={{ marginBottom: "80px" }}>
          <span className="section-label" style={{ marginBottom: "32px" }}>Certifications</span>
          <div className="trust-grid">
            {certifications.map((c) => (
              <div key={c.name} className="trust-item">
                <h3>{c.name}</h3>
                <p>{c.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Uptime SLA */}
        <section style={{ marginBottom: "80px", padding: "64px 0", borderTop: "1px solid #e4e4e4", borderBottom: "1px solid #e4e4e4" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
            <div>
              <span className="section-label">Uptime & Reliability</span>
              <h2 className="section-title">99.9% uptime SLA</h2> {/* TODO: copy */}
              <p style={{ fontSize: "15px", color: "#666", lineHeight: 1.75, marginBottom: "24px" }}>
                {/* TODO: copy */}
                Our infrastructure is designed for maximum availability with multi-region failover and zero-downtime deployments. Enterprise plans include a 99.99% SLA.
              </p>
              <a href="#" style={{ fontSize: "13px", fontWeight: 600, color: "#0a0a0a" }}>
                {/* TODO: link to status page */}
                View status page →
              </a>
            </div>
            <div>
              <div style={{ background: "#f5f5f5", padding: "48px", textAlign: "center" }}>
                <span style={{ fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 800, letterSpacing: "-0.04em", color: "#0a0a0a", display: "block" }}>99.9%</span>
                <span style={{ fontSize: "14px", color: "#888", marginTop: "8px", display: "block" }}>
                  {/* TODO: copy */}
                  30-day rolling uptime
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Pen testing */}
        <section style={{ marginBottom: "80px" }}>
          <span className="section-label">Penetration Testing</span>
          <h2 className="section-title" style={{ maxWidth: "20ch" }}>Annual third-party pen tests</h2> {/* TODO: copy */}
          <p style={{ fontSize: "15px", color: "#666", lineHeight: 1.75, maxWidth: "60ch", marginBottom: "32px" }}>
            {/* TODO: copy */}
            We engage a leading security firm for annual penetration testing of our infrastructure and application layer. Results are available to Enterprise customers under NDA.
          </p>
        </section>

        <div style={{ marginBottom: "80px" }}>
          <SecurityBadgeRow />
        </div>
      </div>

      <CTASection
        headline="Request our security documentation" /* TODO: copy */
        subhead="Enterprise customers can access our full compliance package, pen test reports, and security questionnaire support." /* TODO: copy */
        primaryLabel="Contact security team"
        primaryHref="/contact"
        secondaryLabel="View security page"
        secondaryHref="/security"
      />
    </>
  );
}
