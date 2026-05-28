import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — ProductName", /* TODO: copy */
};

export default function TermsPage() {
  return (
    <main>
      <div className="container">
        <div className="prose-page">
          <h1>Terms of Service</h1>

          {/* TODO: legal copy */}
          <p>
            Last updated: January 1, 2024 {/* TODO */}
          </p>

          <h2>Agreement to terms</h2>
          <p>
            {/* TODO: legal copy */}
            By accessing or using ProductName you agree to be bound by these
            Terms. If you disagree with any part of these terms, you may not
            access the service.
          </p>

          <h2>Use of service</h2>
          <p>
            {/* TODO: legal copy */}
            You may use the service only in compliance with these Terms and all
            applicable laws and regulations. You are responsible for all
            activity that occurs under your account.
          </p>

          <h2>Intellectual property</h2>
          <p>
            {/* TODO: legal copy */}
            The service and its original content, features, and functionality
            are owned by [ProductName, Inc.] and are protected by international
            copyright, trademark, and other intellectual property laws.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            {/* TODO: legal copy */}
            In no event shall [ProductName, Inc.] be liable for any indirect,
            incidental, special, consequential, or punitive damages arising out
            of or related to your use of the service.
          </p>

          <h2>Termination</h2>
          <p>
            {/* TODO: legal copy */}
            We may terminate or suspend your account at any time if you breach
            these Terms. You may terminate your account at any time by
            contacting us.
          </p>

          <h2>Contact us</h2>
          <p>
            {/* TODO: legal copy */}
            For questions about these Terms, please contact us at{" "}
            <a href="mailto:legal@productname.com" style={{ textDecoration: "underline" }}>
              legal@productname.com {/* TODO */}
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
