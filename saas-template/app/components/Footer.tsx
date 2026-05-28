export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand col */}
          <div className="footer-brand">
            <span className="footer-logo">ProductName {/* TODO: copy */}</span>
            <p className="footer-tagline">
              {/* TODO: copy */}
              The platform that helps modern teams ship faster and scale smarter.
            </p>
            {/* Newsletter */}
            {/* TODO: wire newsletter — extract to a "use client" component */}
            <form className="footer-newsletter" action="#" method="post">
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                aria-label="Email for newsletter"
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>

          {/* Product col */}
          <div>
            <span className="footer-col-title">Product</span>
            <ul className="footer-links">
              <li><a href="/features">Features</a></li>
              <li><a href="/pricing">Pricing</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/changelog">Changelog {/* TODO */}</a></li>
              <li><a href="/roadmap">Roadmap {/* TODO */}</a></li>
            </ul>
          </div>

          {/* Company col */}
          <div>
            <span className="footer-col-title">Company</span>
            <ul className="footer-links">
              <li><a href="/about">About</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/careers">Careers {/* TODO */}</a></li>
              <li><a href="/press">Press {/* TODO */}</a></li>
            </ul>
          </div>

          {/* Legal col */}
          <div>
            <span className="footer-col-title">Legal</span>
            <ul className="footer-links">
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms of Service</a></li>
              <li><a href="/security">Security {/* TODO */}</a></li>
              <li><a href="/cookies">Cookies {/* TODO */}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copy">
            &copy; {new Date().getFullYear()} ProductName, Inc. All rights reserved. {/* TODO: copy */}
          </span>
          <ul className="footer-socials">
            <li><a href="#" aria-label="Twitter">Twitter {/* TODO */}</a></li>
            <li><a href="#" aria-label="LinkedIn">LinkedIn {/* TODO */}</a></li>
            <li><a href="#" aria-label="GitHub">GitHub {/* TODO */}</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
