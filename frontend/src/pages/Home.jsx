import { ArrowRight, CalendarCheck, Gem, Palette, ShieldCheck, Sparkles } from 'lucide-react';
import Button from '../components/Button';
import PortfolioCard from '../components/PortfolioCard';
import SectionTitle from '../components/SectionTitle';
import TestimonialCard from '../components/TestimonialCard';
import { portfolioSeed } from '../data/portfolio';
import { testimonialsSeed } from '../data/testimonials';

const advantages = [
  { icon: Palette, title: 'Professional make-up', text: 'Editorial precision with a soft, wearable finish.' },
  { icon: Gem, title: 'Premium products', text: 'Long-wearing formulas chosen for skin, light, and occasion.' },
  { icon: ShieldCheck, title: 'Personalized experience', text: 'Every look is tailored to your face, mood, and moment.' },
  { icon: CalendarCheck, title: 'Easy booking', text: 'Request your preferred date and time in minutes.' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <span className="eyebrow">Luxury beauty artistry</span>
          <h1>Beauty that feels personal</h1>
          <p>
            Premium make-up for unforgettable moments, created with luminous skin, refined detail, and a calm, elegant
            experience from first message to final touch.
          </p>
          <div className="hero-actions">
            <Button to="/booking">Book an Appointment <ArrowRight size={18} /></Button>
            <Button to="/portfolio" variant="ghost">View Portfolio</Button>
          </div>
        </div>
        <div className="hero-media">
          <img
            src="https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=1300&q=90"
            alt="Editorial make-up look"
            loading="eager"
          />
          <div className="hero-note">
            <Sparkles size={18} />
            Bridal, event, glam, and natural beauty looks
          </div>
        </div>
      </section>

      <section className="section advantage-section">
        <div className="container advantage-grid">
          {advantages.map((item) => (
            <article key={item.title} className="advantage-card">
              <item.icon size={24} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Featured looks" title="Signature finishes for every occasion" />
          <div className="portfolio-grid compact">
            {portfolioSeed.slice(0, 4).map((item) => (
              <PortfolioCard key={item.id} item={item} onClick={() => {}} />
            ))}
          </div>
        </div>
      </section>

      <section className="section blush-band">
        <div className="container">
          <SectionTitle eyebrow="Kind words" title="Clients remember the feeling" />
          <div className="testimonial-grid">
            {testimonialsSeed.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="section final-cta">
        <div className="container final-cta-inner">
          <span className="eyebrow">Your moment, refined</span>
          <h2>Reserve a make-up experience designed around you.</h2>
          <Button to="/booking">Book an Appointment</Button>
        </div>
      </section>
    </>
  );
}
