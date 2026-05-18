import { CheckCircle2 } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

const values = ['Elegance', 'Attention to detail', 'Natural beauty', 'Confidence', 'Refinement'];

export default function About() {
  return (
    <section className="section page-section">
      <div className="container split-layout">
        <div className="portrait-frame">
          <img
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1100&q=90"
            alt="Make-up artist portrait"
            loading="lazy"
          />
        </div>
        <div>
          <SectionTitle
            align="left"
            eyebrow="About the artist"
            title="A calm, editorial approach to beauty"
            text="Bia creates refined make-up for women who want to look polished without feeling disguised. Her work is rooted in luminous skin, tailored color, and details that stay beautiful in real life and on camera."
          />
          <p className="lead">
            Every appointment begins with listening: the event, the outfit, the light, the skin, and the feeling you want
            to carry. The result is make-up that supports your presence rather than overpowering it.
          </p>
          <div className="philosophy-card">
            <h3>Brand philosophy</h3>
            <p>
              Luxury is not excess. It is precision, comfort, trust, and the quiet confidence of knowing every detail has
              been considered.
            </p>
          </div>
          <div className="value-grid">
            {values.map((value) => (
              <span key={value}><CheckCircle2 size={18} /> {value}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
