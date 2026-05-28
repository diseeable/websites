"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const defaultFaqs: FAQItem[] = [
  {
    question: "How does the free trial work?", /* TODO: copy */
    answer:
      "Start immediately — no credit card required. You get full access to all Pro features for 14 days. After that, you can choose a plan or stay on the free tier with no disruption to your data.", /* TODO: copy */
  },
  {
    question: "Can I change my plan later?", /* TODO: copy */
    answer:
      "Yes. Upgrade, downgrade, or cancel any time from your account settings. Changes take effect at the start of your next billing cycle.", /* TODO: copy */
  },
  {
    question: "How do you handle data security?", /* TODO: copy */
    answer:
      "We are SOC 2 Type II certified and encrypt all data in transit and at rest. We never sell your data and you can export or delete it at any time.", /* TODO: copy */
  },
  {
    question: "Do you offer discounts for nonprofits or startups?", /* TODO: copy */
    answer:
      "Yes — we have special programs for qualifying startups and nonprofits. Reach out to our team at [TODO: email] and we will be happy to discuss options.", /* TODO: copy */
  },
  {
    question: "What integrations do you support?", /* TODO: copy */
    answer:
      "We offer native integrations with [TODO: list tools]. You can also connect anything via our REST API and webhooks. See the integrations page for the full list.", /* TODO: copy */
  },
];

interface FAQProps {
  items?: FAQItem[];
}

export default function FAQ({ items = defaultFaqs }: FAQProps) {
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
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M5 7.5L10 12.5L15 7.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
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
