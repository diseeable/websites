import SecurityBadgeRow from "@/app/components/SecurityBadgeRow";
import CTASection from "@/app/components/CTASection";
import Link from "next/link";

const sections = [
  {
    title: "Data encryption",
    description: "All data is encrypted in transit using TLS 1.3 and at rest using AES-256. Encryption keys are managed by AWS KMS with automatic rotation. No employee has access to unencrypted customer data.", /* TODO: copy */
  },
  {
    title: "Access controls",
    description: "Role-based access control (RBAC) and attribute-based access control (ABAC) give you granular control over who can see and do what. SSO via SAML 2.0 and SCIM provisioning for automated user lifecycle management.", /* TODO: copy */
  },
  {
    title: "Compliance",
    description: "We maintain SOC 2 Type II, ISO 27001, GDPR, and HIPAA compliance. Our compliance reports are available on request. We complete annual third-party penetration tests and publish results in our security portal.", /* TODO: copy */
  },
  {
    title: "Incident response",
    description: "Our incident response process follows NIST SP 800-61. We maintain a 24/7 security operations team, have a documented breach notification process (notifies you within 72 hours), and conduct post-mortems for every incident.", /* TODO: copy */
  },
];

export default function SecurityPage() {
  return (
    <>
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">Security</span>
          <h1>Security you can count on</h1> {/* TODO: copy */}
          <p>
            {/* TODO: copy */}
            Enterprise-grade security and compliance built into every layer of the CompanyName platform.
          </p>
        </div>

        <div style={{ marginBottom: "64px" }}>
          <SecurityBadgeRow />
        </div>

        <div className="trust-grid" style={{ marginBottom: "80px" }}>
          {sections.map((s) => (
            <div key={s.title} className="trust-item">
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          ))}
        </div>

        <p style={{ fontSize: "14px", color: "#666", marginBottom: "80px" }}>
          For details on our subprocessors, see our{" "}
          <Link href="/subprocessors" style={{ color: "#0a0a0a", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "3px" }}>
            Subprocessors page
          </Link>
          .
        </p>
      </div>

      <CTASection
        headline="Questions about our security posture?" /* TODO: copy */
        subhead="Contact our security team directly. We typically respond within 1 business day." /* TODO: copy */
        primaryLabel="Contact security team"
        primaryHref="/contact"
        secondaryLabel="View compliance docs"
        secondaryHref="/trust"
      />
    </>
  );
}
