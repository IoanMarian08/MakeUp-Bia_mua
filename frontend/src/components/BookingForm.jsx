import { Calendar, Clock, Mail, MessageSquare, Phone, User } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { useSearchParams } from 'react-router-dom';
import { createAppointment, getBookedSlots } from '../firebase/appointments';
import { timeSlots } from '../data/services';
import Button from './Button';

const today = new Date().toISOString().split('T')[0];

export default function BookingForm({ services }) {
  const [params] = useSearchParams();
  const preselectedService = params.get('service') || services[0]?.id || '';
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    serviceId: preselectedService,
    date: '',
    time: '',
    message: '',
  });
  const [bookedSlots, setBookedSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!form.date) return;
    setLoadingSlots(true);
    getBookedSlots(form.date)
      .then(setBookedSlots)
      .catch(() => toast.error('Could not load availability.'))
      .finally(() => setLoadingSlots(false));
  }, [form.date]);

  const selectedService = useMemo(
    () => services.find((service) => service.id === form.serviceId),
    [form.serviceId, services],
  );

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value, ...(field === 'date' ? { time: '' } : {}) }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setSuccess(false);

    if (!form.fullName || !form.email || !form.phone || !form.serviceId || !form.date || !form.time) {
      toast.error('Please complete all required fields.');
      return;
    }

    if (form.date < today) {
      toast.error('Please choose a future date.');
      return;
    }

    try {
      setSubmitting(true);
      await createAppointment({
        ...form,
        serviceName: selectedService?.name || 'Selected service',
      });
      setSuccess(true);
      toast.success('Your appointment request has been sent.');
      setForm({ fullName: '', email: '', phone: '', serviceId: services[0]?.id || '', date: '', time: '', message: '' });
    } catch (error) {
      toast.error(error.message || 'Could not send appointment request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="booking-form glass-panel" onSubmit={submit}>
      <div className="form-grid">
        <label>
          <span><User size={16} /> Full name</span>
          <input value={form.fullName} onChange={(e) => updateField('fullName', e.target.value)} required />
        </label>
        <label>
          <span><Mail size={16} /> Email</span>
          <input type="email" value={form.email} onChange={(e) => updateField('email', e.target.value)} required />
        </label>
        <label>
          <span><Phone size={16} /> Phone</span>
          <input value={form.phone} onChange={(e) => updateField('phone', e.target.value)} required />
        </label>
        <label>
          <span>Service</span>
          <select value={form.serviceId} onChange={(e) => updateField('serviceId', e.target.value)} required>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span><Calendar size={16} /> Desired date</span>
          <input type="date" min={today} value={form.date} onChange={(e) => updateField('date', e.target.value)} required />
        </label>
      </div>

      <div className="slot-section">
        <span className="field-title"><Clock size={16} /> Available time</span>
        {loadingSlots ? (
          <p className="muted">Loading available time slots...</p>
        ) : (
          <div className="slot-grid">
            {timeSlots.map((slot) => {
              const unavailable = bookedSlots.includes(slot);
              return (
                <button
                  key={slot}
                  type="button"
                  className={`slot ${form.time === slot ? 'selected' : ''}`}
                  disabled={!form.date || unavailable}
                  onClick={() => updateField('time', slot)}
                >
                  {slot}
                  {unavailable && <small>Booked</small>}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <label>
        <span><MessageSquare size={16} /> Optional message</span>
        <textarea value={form.message} onChange={(e) => updateField('message', e.target.value)} rows="4" />
      </label>

      <Button type="submit" disabled={submitting}>
        {submitting ? 'Sending request...' : 'Send Appointment Request'}
      </Button>

      {success && (
        <div className="success-message">Your appointment request has been sent. You will receive a confirmation soon.</div>
      )}
    </form>
  );
}
