import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contactDetails } from '../data/contact';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">Bia MUA</div>
          <p>
            Refined make-up artistry for weddings, events, editorial moments, and women who want beauty to feel deeply
            personal.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/services">Services</Link>
          <Link to="/booking">Book an Appointment</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <span><Phone size={16} /> {contactDetails.phone}</span>
          <span><Mail size={16} /> {contactDetails.email}</span>
          <span><Instagram size={16} /> {contactDetails.instagram}</span>
          <span><MapPin size={16} /> {contactDetails.location}</span>
        </div>
      </div>
      <div className="container footer-bottom">(c) {new Date().getFullYear()} Bia MUA. Crafted for a premium beauty experience.</div>
    </footer>
  );
}
