"use client";

import { useState } from "react";

interface Props {
  compact?: boolean;
}

export default function Newsletter({ compact }: Props) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: connect to ConvertKit/Beehiiv
    setSubmitted(true);
  }

  if (compact) {
    return (
      <form onSubmit={handleSubmit} className="footer-newsletter">
        {submitted ? (
          <p style={{ fontSize: "13px", color: "#888888" }}>You&apos;re in. Welcome!</p>
        ) : (
          <>
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Subscribe</button>
          </>
        )}
      </form>
    );
  }

  return (
    <section className="newsletter-section">
      <div className="container">
        <h2>
          {/* TODO: copy */}
          Get better at design, every week.
        </h2>
        <p>
          {/* TODO: copy */}
          Free lessons, case studies, and resources delivered to your inbox. No fluff, no spam — unsubscribe any time.
        </p>
        {submitted ? (
          <p style={{ fontSize: "16px", color: "#888888" }}>
            You&apos;re on the list. Talk soon.
          </p>
        ) : (
          <>
            <form onSubmit={handleSubmit} className="newsletter-form">
              <input
                className="newsletter-input"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="newsletter-btn">
                Subscribe
              </button>
            </form>
            <p className="newsletter-disclaimer">
              {/* TODO: copy */}
              Join 4,200+ students. Free forever. No spam.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
