export default function PortfolioCard({ item, onClick }) {
  return (
    <button className="portfolio-card" onClick={() => onClick(item)} type="button">
      <img src={item.imageUrl} alt={item.title} loading="lazy" />
      <span>{item.category}</span>
      <div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </button>
  );
}
