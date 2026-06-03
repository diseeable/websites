interface Props {
  quote: string;
  name: string;
  course: string;
  role?: string;
}

export default function TestimonialCard({ quote, name, course, role }: Props) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-quote-mark">&ldquo;</div>
      <p className="testimonial-text">{quote}</p>
      <div className="testimonial-author">
        <span className="testimonial-name">{name}</span>
        <span className="testimonial-role">
          {role ? `${role} · ` : ""}{course}
        </span>
      </div>
    </div>
  );
}
