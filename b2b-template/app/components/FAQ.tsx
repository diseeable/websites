"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items?: FAQItem[];
}

const defaultFAQs: FAQItem[] = [
  {
    question: "Is my data secure?",
    answer: "Yes. We are SOC 2 Type II certified, GDPR compliant, and ISO 27001 certified. All data is encrypted in transit and at rest. We undergo annual third-party penetration testing and our infrastructure is hosted on AWS with multi-region redundancy.", /* TODO: copy */
  },
  {
    question: "Do you offer SLAs?",
    answer: "Growth plans come with a 99.9% uptime SLA. Enterprise plans include a 99.99% uptime SLA with dedicated infrastructure options and custom SLA terms available.", /* TODO: copy */
  },
  {
    question: "How does onboarding work?",
    answer: "After signing up, you'll be assigned a dedicated onboarding specialist who will guide your team through setup, data migration, and training. Most teams are fully live within 2 weeks.", /* TODO: copy */
  },
  {
    question: "What integrations do you support?",
    answer: "We offer native integrations with Salesforce, HubSpot, Slack, Microsoft Teams, and Zapier, plus 100+ additional integrations via our partner ecosystem. Our open API allows custom integrations with any system.", /* TODO: copy */
  },
  {
    question: "Do you offer enterprise contracts?",
    answer: "Yes. Enterprise contracts include custom pricing, annual billing, custom security reviews, DPA agreements, and dedicated legal support. Contact our sales team to start a conversation.", /* TODO: copy */
  },
  {
    question: "Can I try before I buy?",
    answer: "Absolutely. Our Starter plan is free forever. For Growth and Enterprise features, we offer a 14-day free trial with no credit card required. You can also book a personalized demo with our team.", /* TODO: copy */
  },
];

export default function FAQ({ items = defaultFAQs }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <div key={i} className="faq-item">
          <button
            className="faq-question"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            aria-expanded={openIndex === i}
          >
            <span className="faq-question-text">{item.question}</span>
            <svg
              className={`faq-chevron${openIndex === i ? " open" : ""}`}
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {openIndex === i && (
            <p className="faq-answer">{item.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
}
