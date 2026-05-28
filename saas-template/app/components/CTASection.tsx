import Link from "next/link";

export default function CTASection() {
  return (
    <section className="cta-section">
      <div className="container">
        <h2>
          {/* TODO: copy */}
          Ready to move faster?
        </h2>
        <p>
          {/* TODO: copy */}
          Join thousands of teams who use ProductName to ship better products,
          faster. Start your free trial today — no credit card required.
        </p>
        <div className="hero-actions">
          <Link href="/signup" className="btn-primary">
            Start free trial
          </Link>
          <Link href="/contact" className="btn-secondary">
            Book a demo
          </Link>
        </div>
      </div>
    </section>
  );
}
