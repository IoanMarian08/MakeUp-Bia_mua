import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-toastify';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import { contactApi } from '../api/contactApi';
import { contactDetails } from '../data/contact';

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      setSubmitting(true);
      await contactApi.send({
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message'),
      });
      form.reset();
      toast.success('Your message has been sent.');
    } catch (_error) {
      toast.info('Start the backend to enable API delivery for contact messages.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section page-section">
      <div className="container contact-layout">
        <div>
          <SectionTitle
            align="left"
            eyebrow="Contact"
            title="Let's plan your beauty moment"
            text="For weddings, events, photoshoots, and private appointments, send a message or reserve a time directly."
          />
          <div className="contact-list">
            <span><Phone size={18} /> {contactDetails.phone}</span>
            <span><Mail size={18} /> {contactDetails.email}</span>
            <span><Instagram size={18} /> {contactDetails.instagram}</span>
            <span><MapPin size={18} /> {contactDetails.location}</span>
          </div>
          <div className="map-placeholder">
            <MapPin size={26} />
            <strong>Bucharest studio and mobile appointments</strong>
            <p>Exact studio details are shared after booking confirmation.</p>
          </div>
        </div>
        <form className="glass-panel contact-form" onSubmit={submit}>
          <label>
            <span>Name</span>
            <input name="name" required />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" required />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" rows="6" required />
          </label>
          <Button type="submit" disabled={submitting}>{submitting ? 'Sending...' : 'Send Message'}</Button>
          <Button to="/booking" variant="ghost">Go to Booking</Button>
        </form>
      </div>
    </section>
  );
}
