import { Clock, Sparkle } from 'lucide-react';
import Button from './Button';

export default function ServiceCard({ service, onChoose }) {
  return (
    <article className="service-card">
      <div className="service-icon"><Sparkle size={20} /></div>
      <h3>{service.name}</h3>
      <p>{service.description}</p>
      <div className="service-meta">
        <span><Clock size={16} /> {service.duration}</span>
        <strong>{service.price}</strong>
      </div>
      <Button to={onChoose ? undefined : `/booking?service=${service.id}`} onClick={onChoose} variant="secondary">
        Choose Service
      </Button>
    </article>
  );
}
