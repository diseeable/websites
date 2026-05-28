import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — ProductName", /* TODO: copy */
};

export default function PrivacyPage() {
  return (
    <main>
      <div className="container">
        <div className="prose-page">
          <h1>Privacy Policy</h1>

          {/* TODO: legal copy */}
          <p>
            Last updated: January 1, 2024 {/* TODO */}
          </p>

          <h2>Introduction</h2>
          <p>
            {/* TODO: legal copy */}
            [ProductName] (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) is committed to protecting your personal
            information and your right to privacy. This Privacy Policy explains
            how we collect, use, disclose, and safeguard your information when
            you use our platform.
          </p>

          <h2>Information we collect</h2>
          <p>
            {/* TODO: legal copy */}
            We collect information you provide directly to us, such as when you
            create an account, use our services, or contact us for support.
          </p>

          <h2>How we use your information</h2>
          <p>
            {/* TODO: legal copy */}
            We use the information we collect to provide, maintain, and improve
            our services, process transactions, and communicate with you.
          </p>

          <h2>Data retention</h2>
          <p>
            {/* TODO: legal copy */}
            We retain your information for as long as your account is active or
            as needed to provide you services. You may request deletion of your
            data at any time.
          </p>

          <h2>Contact us</h2>
          <p>
            {/* TODO: legal copy */}
            If you have questions about this Privacy Policy, please contact us
            at{" "}
            <a href="mailto:privacy@productname.com" style={{ textDecoration: "underline" }}>
              privacy@productname.com {/* TODO */}
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
