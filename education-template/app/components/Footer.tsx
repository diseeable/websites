import Link from "next/link";
import Newsletter from "./Newsletter";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand col */}
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              Craft School {/* TODO: copy */}
            </Link>
            <p className="footer-tagline">
              {/* TODO: copy */}
              Expert-led courses in design, brand, and content. Learn from practitioners who work in the field.
            </p>
            <div className="footer-newsletter">
              {/* TODO: connect to ConvertKit/Beehiiv */}
              <Newsletter compact />
            </div>
          </div>

          {/* Courses col */}
          <div>
            <span className="footer-col-title">Courses</span>
            <ul className="footer-links">
              <li><Link href="/courses/design-fundamentals">Design Fundamentals</Link></li>
              <li><Link href="/courses/brand-strategy">Brand Strategy</Link></li>
              <li><Link href="/courses/content-creation">Content Creation</Link></li>
              <li><Link href="/courses/typography-mastery">Typography Mastery</Link></li>
              <li><Link href="/cohorts">Live Cohorts</Link></li>
            </ul>
          </div>

          {/* Company col */}
          <div>
            <span className="footer-col-title">Company</span>
            <ul className="footer-links">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/community">Community</Link></li>
              <li><Link href="/coaching">Coaching</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/privacy">Privacy</Link></li>
              <li><Link href="/terms">Terms</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copy">
            © {new Date().getFullYear()} Craft School. All rights reserved. {/* TODO: copy */}
          </span>
          <ul className="footer-socials">
            <li><a href="#" aria-label="Twitter">Twitter</a></li> {/* TODO: social links */}
            <li><a href="#" aria-label="Instagram">Instagram</a></li>
            <li><a href="#" aria-label="LinkedIn">LinkedIn</a></li>
            <li><a href="#" aria-label="YouTube">YouTube</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
