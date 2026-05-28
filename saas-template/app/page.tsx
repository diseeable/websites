import Link from "next/link";
import Hero from "./components/Hero";
import LogoCloud from "./components/LogoCloud";
import FeatureGrid from "./components/FeatureGrid";
import HowItWorks from "./components/HowItWorks";
import TestimonialSection from "./components/TestimonialCard";
import CTASection from "./components/CTASection";

export default function HomePage() {
  return (
    <main>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Logo cloud */}
      <LogoCloud />

      {/* 3. Feature highlights */}
      <FeatureGrid />

      {/* 4. How it works */}
      <HowItWorks />

      {/* 5. Testimonials */}
      <TestimonialSection />

      {/* 6. Pricing teaser */}
      <section className="pricing-teaser">
        <div className="container">
          <span className="section-label">Pricing</span>
          <h2 className="section-title">
            {/* TODO: copy */}
            Simple, transparent pricing
          </h2>
          <p className="section-sub" style={{ margin: "0 auto 40px" }}>
            {/* TODO: copy */}
            No hidden fees, no surprise overages. Start free and scale as your
            team grows.
          </p>
          <Link href="/pricing" className="btn-secondary">
            View all plans
          </Link>
        </div>
      </section>

      {/* 7. CTA */}
      <CTASection />
    </main>
  );
}
