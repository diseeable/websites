import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Craft School",
  description: "Craft School terms of service.",
};

export default function TermsPage() {
  return (
    <main>
      <div className="container">
        <div className="prose-page">
          <h1>Terms of Service</h1>

          <p>Last updated: June 1, 2026 {/* TODO: update date */}</p>

          <h2>1. Acceptance of terms</h2>
          <p>
            By accessing or using Craft School&apos;s platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
            {/* TODO: copy — complete with real legal text */}
          </p>

          <h2>2. Description of service</h2>
          <p>
            Craft School provides online educational courses and community access. Content is made available for personal, non-commercial educational purposes only.
            {/* TODO: copy */}
          </p>

          <h2>3. User accounts</h2>
          <p>
            You are responsible for maintaining the security of your account and for all activities that occur under your account. You must notify us immediately of any unauthorised use of your account.
            {/* TODO: copy */}
          </p>

          <h2>4. Payments and refunds</h2>
          <p>
            Course purchases are subject to our 14-day refund policy. Membership subscriptions may be cancelled at any time; cancellation takes effect at the end of the current billing period. No partial refunds are provided for unused subscription time.
            {/* TODO: copy */}
          </p>

          <h2>5. Intellectual property</h2>
          <p>
            All course content, including video, text, and downloadable materials, is owned by Craft School or its instructors and is protected by copyright law. You may not reproduce, distribute, or create derivative works without explicit written permission.
            {/* TODO: copy */}
          </p>

          <h2>6. Prohibited conduct</h2>
          <p>
            You agree not to share account credentials, distribute course content, engage in any behaviour that disrupts the community, or use the platform for any unlawful purpose.
            {/* TODO: copy */}
          </p>

          <h2>7. Limitation of liability</h2>
          <p>
            Craft School shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services.
            {/* TODO: copy */}
          </p>

          <h2>8. Contact</h2>
          <p>
            For questions about these terms, contact{" "}
            <a href="mailto:legal@craftschool.com">legal@craftschool.com</a>.
            {/* TODO: copy */}
          </p>
        </div>
      </div>
    </main>
  );
}
