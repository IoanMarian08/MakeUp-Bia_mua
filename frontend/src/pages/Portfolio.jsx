import { X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import PortfolioCard from '../components/PortfolioCard';
import SectionTitle from '../components/SectionTitle';
import { portfolioCategories } from '../data/portfolio';
import { getPortfolioItems } from '../firebase/portfolioApi';

export default function Portfolio() {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState('All');
  const [activeItem, setActiveItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPortfolioItems().then(setItems).finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(
    () => (category === 'All' ? items : items.filter((item) => item.category === category)),
    [category, items],
  );

  return (
    <section className="section page-section">
      <div className="container">
        <SectionTitle
          eyebrow="Portfolio"
          title="A gallery of polished, personal beauty"
          text="Explore bridal, evening, glam, natural, and editorial looks created for different faces, lights, and moods."
        />
        <div className="filter-row">
          {portfolioCategories.map((item) => (
            <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>
        {loading ? <p className="empty-state">Loading portfolio...</p> : null}
        {!loading && !filtered.length ? <p className="empty-state">No looks found for this category yet.</p> : null}
        <div className="portfolio-grid">
          {filtered.map((item) => (
            <PortfolioCard key={item.id} item={item} onClick={setActiveItem} />
          ))}
        </div>
      </div>

      {activeItem && (
        <div className="lightbox" onClick={() => setActiveItem(null)}>
          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <button className="icon-button lightbox-close" onClick={() => setActiveItem(null)} aria-label="Close image">
              <X size={22} />
            </button>
            <img src={activeItem.imageUrl} alt={activeItem.title} />
            <div>
              <span className="eyebrow">{activeItem.category}</span>
              <h3>{activeItem.title}</h3>
              <p>{activeItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
