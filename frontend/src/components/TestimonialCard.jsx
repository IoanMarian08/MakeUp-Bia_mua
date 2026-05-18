import { Star } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  return (
    <article className="testimonial-card">
      <div className="stars">
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <Star key={index} size={16} fill="currentColor" />
        ))}
      </div>
      <p>"{testimonial.text}"</p>
      <strong>{testimonial.name}</strong>
    </article>
  );
}
