import { useEffect, useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import { getServices } from '../firebase/servicesApi';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getServices().then(setServices).finally(() => setLoading(false));
  }, []);

  return (
    <section className="section page-section">
      <div className="container">
        <SectionTitle
          eyebrow="Services"
          title="Premium artistry for meaningful moments"
          text="Choose the experience that fits your event, desired finish, and timing. Every service includes skin preparation and a tailored consultation."
        />
        {loading ? <p className="empty-state">Loading services...</p> : null}
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
