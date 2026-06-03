import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Craft School",
  description: "Craft School privacy policy.",
};

export default function PrivacyPage() {
  return (
    <main>
      <div className="container">
        <div className="prose-page">
          <h1>Privacy Policy</h1>

          <p>Last updated: June 1, 2026 {/* TODO: update date */}</p>

          <h2>1. Information we collect</h2>
          <p>
            We collect information you provide directly to us, such as your name, email address, and payment information when you create an account or make a purchase. We also collect information automatically when you use our services, including usage data and device information.
            {/* TODO: copy — complete this section with real legal text */}
          </p>

          <h2>2. How we use your information</h2>
          <p>
            We use the information we collect to provide and improve our services, send you updates and marketing communications (with your consent), process transactions, and comply with legal obligations.
            {/* TODO: copy */}
          </p>

          <h2>3. Information sharing</h2>
          <p>
            We do not sell, trade, or rent your personal information to third parties. We may share your information with service providers who assist us in operating our platform, subject to confidentiality agreements.
            {/* TODO: copy */}
          </p>

          <h2>4. Cookies</h2>
          <p>
            We use cookies and similar tracking technologies to enhance your experience on our platform. You can control cookie settings through your browser preferences.
            {/* TODO: copy */}
          </p>

          <h2>5. Data retention</h2>
          <p>
            We retain your personal information for as long as your account is active or as needed to provide you with our services. You may request deletion of your account and associated data at any time.
            {/* TODO: copy */}
          </p>

          <h2>6. Your rights</h2>
          <p>
            Depending on your location, you may have rights including the right to access, correct, or delete your personal information; the right to data portability; and the right to opt out of certain data processing activities.
            {/* TODO: copy */}
          </p>

          <h2>7. Contact</h2>
          <p>
            For privacy-related questions, contact us at{" "}
            <a href="mailto:privacy@craftschool.com">privacy@craftschool.com</a>.
            {/* TODO: copy */}
          </p>
        </div>
      </div>
    </main>
  );
}
