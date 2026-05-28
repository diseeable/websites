import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero-saas">
      <div className="container">
        <span className="badge fade-up-1">
          {/* TODO: copy — e.g. "Now in public beta" */}
          Now in public beta
        </span>

        <h1 className="fade-up-2">
          {/* TODO: copy */}
          Ship faster.<br />Scale smarter.
        </h1>

        <p className="fade-up-3">
          {/* TODO: copy */}
          The platform that{" "}
          <span style={{ color: "#0a0a0a", fontWeight: 600 }}>
            {/* TODO: what it does */}
            [TODO: what it does]
          </span>
          . Built for teams who move fast and care about quality.
        </p>

        <div className="hero-actions fade-up-4">
          <Link href="/signup" className="btn-primary">
            Start free trial
          </Link>
          <Link href="/contact" className="btn-secondary">
            Book a demo
          </Link>
        </div>

        <p className="hero-proof">
          {/* TODO: copy */}
          No credit card required &middot;{" "}
          {/* TODO: X */}
          [TODO: X] teams already using ProductName
        </p>
      </div>
    </section>
  );
}
