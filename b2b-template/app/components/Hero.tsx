import Link from "next/link";
import LogoCloud from "@/app/components/LogoCloud";

export default function Hero() {
  return (
    <>
      <section className="hero-b2b">
        <div className="container">
          <span className="badge fade-up-1">{/* TODO: copy */}New — v2.0 now available</span>
          <h1 className="fade-up-2">
            {/* TODO: copy */}
            Stop losing deals to broken processes
          </h1>
          <p className="fade-up-3">
            {/* TODO: copy */}
            The enterprise revenue platform that unifies your sales, marketing, and ops teams — so you close more deals with less friction.
          </p>
          <div className="hero-actions fade-up-4">
            <Link href="/demo" className="btn-primary">Book a demo</Link>
            <Link href="/customers" className="btn-secondary">See customer stories</Link>
          </div>
          <p className="hero-proof">
            {/* TODO: copy */}
            Trusted by 500+ revenue teams · No credit card required · Setup in &lt;1 hour
          </p>
        </div>
      </section>
      <LogoCloud />
    </>
  );
}
