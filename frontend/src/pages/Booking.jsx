import { useEffect, useState } from 'react';
import BookingForm from '../components/BookingForm';
import SectionTitle from '../components/SectionTitle';
import { getServices } from '../firebase/servicesApi';

export default function Booking() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getServices().then(setServices).finally(() => setLoading(false));
  }, []);

  return (
    <section className="section page-section booking-page">
      <div className="container booking-layout">
        <div>
          <SectionTitle
            align="left"
            eyebrow="Booking"
            title="Request your appointment"
            text="Choose your service, preferred date, and available time. Your request will be reviewed and confirmed as soon as possible."
          />
          <div className="booking-aside">
            <h3>What happens next?</h3>
            <p>Your appointment is saved as pending. Bia will confirm availability and send you the final details.</p>
          </div>
        </div>
        {loading ? <p className="empty-state">Preparing booking form...</p> : <BookingForm services={services} />}
      </div>
    </section>
  );
}
