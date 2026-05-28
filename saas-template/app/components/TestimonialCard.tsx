interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export function TestimonialCard({ quote, author, role, company }: TestimonialCardProps) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-quote-mark" aria-hidden="true">&ldquo;</div>
      <p className="testimonial-text">{quote}</p>
      <div className="testimonial-author">
        <span className="testimonial-name">{author}</span>
        <span className="testimonial-role">
          {role}, {company}
        </span>
      </div>
    </div>
  );
}

const testimonials = [
  {
    quote:
      "ProductName cut our deployment cycle in half. We went from shipping once a sprint to multiple times a day. The team couldn't imagine going back.", /* TODO: copy */
    author: "Alex Rivera", /* TODO: copy */
    role: "VP of Engineering", /* TODO: copy */
    company: "Acme Corp", /* TODO: copy */
  },
  {
    quote:
      "The analytics alone are worth it. We finally have a single source of truth for how our product is performing, and the whole company can see it.", /* TODO: copy */
    author: "Jordan Kim", /* TODO: copy */
    role: "Head of Product", /* TODO: copy */
    company: "Stackhouse", /* TODO: copy */
  },
];

export default function TestimonialSection() {
  return (
    <section className="section" style={{ borderTop: "1px solid #e4e4e4" }}>
      <div className="container">
        <div className="section-header-centered">
          <span className="section-label">What customers say</span>
          <h2 className="section-title">
            {/* TODO: copy */}
            Loved by teams who ship
          </h2>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((t) => (
            <TestimonialCard key={t.author} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
