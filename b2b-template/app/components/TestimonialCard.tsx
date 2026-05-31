interface TestimonialCardProps {
  metric: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export default function TestimonialCard({
  metric,
  quote,
  author,
  role,
  company,
}: TestimonialCardProps) {
  return (
    <div className="testimonial-card">
      <span className="testimonial-metric">{metric}</span>
      <p className="testimonial-quote">&ldquo;{quote}&rdquo;</p>
      <div className="testimonial-author">
        <div className="testimonial-avatar" aria-hidden="true" />
        <div>
          <p className="testimonial-name">{author}</p>
          <p className="testimonial-role">{role}, {company}</p>
        </div>
      </div>
    </div>
  );
}
