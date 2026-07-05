import './Hero.css';

export default function Hero({ resultCount, isLoading }) {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <p className="hero__eyebrow">Boarding pass to your next trip</p>
        <h1 className="hero__title">
          Find a stay that
          <br />
          feels like <em>yours</em>.
        </h1>
        <p className="hero__subtitle">
          Search real listings across 12 Indian cities — filter by price, rating and
          location, then lock in the one that fits.
        </p>
        <p className="hero__count" aria-live="polite">
          {isLoading ? 'Searching…' : `${resultCount.toLocaleString('en-IN')} stays match your search`}
        </p>
      </div>
    </section>
  );
}
