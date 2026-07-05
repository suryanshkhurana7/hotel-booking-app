import { useState, useEffect } from 'react';
import { LOCATIONS } from '../api/hotelApi';
import './SearchFilters.css';

const SORT_OPTIONS = [
  { value: '-rating', label: 'Rating: High to low' },
  { value: 'rating', label: 'Rating: Low to high' },
  { value: 'price', label: 'Price: Low to high' },
  { value: '-price', label: 'Price: High to low' },
  { value: 'name', label: 'Name: A to Z' },
];

export default function SearchFilters({ filters, onChange, onReset }) {
  // Local text state so we can debounce the free-text search input
  // without hammering the API on every keystroke.
  const [searchTerm, setSearchTerm] = useState(filters.search);

  useEffect(() => {
    setSearchTerm(filters.search);
  }, [filters.search]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (searchTerm !== filters.search) {
        onChange({ search: searchTerm });
      }
    }, 400);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  const hasActiveFilters =
    filters.search || filters.location || filters.minPrice || filters.maxPrice || filters.minRating;

  return (
    <section className="filters" aria-label="Search and filter hotels">
      <div className="container filters__inner">
        <div className="filters__row">
          <label className="filters__search">
            <span className="sr-only">Search hotels by name or city</span>
            <input
              type="search"
              placeholder="Search by hotel name or city…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </label>

          <label className="filters__field">
            <span>City</span>
            <select
              value={filters.location}
              onChange={(e) => onChange({ location: e.target.value })}
            >
              <option value="">All cities</option>
              {LOCATIONS.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </label>

          <label className="filters__field">
            <span>Sort by</span>
            <select
              value={filters.sortBy}
              onChange={(e) => onChange({ sortBy: e.target.value })}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="filters__row">
          <label className="filters__field filters__field--number">
            <span>Min price (₹)</span>
            <input
              type="number"
              min="0"
              placeholder="1000"
              value={filters.minPrice}
              onChange={(e) => onChange({ minPrice: e.target.value })}
            />
          </label>

          <label className="filters__field filters__field--number">
            <span>Max price (₹)</span>
            <input
              type="number"
              min="0"
              placeholder="10000"
              value={filters.maxPrice}
              onChange={(e) => onChange({ maxPrice: e.target.value })}
            />
          </label>

          <label className="filters__field filters__field--number">
            <span>Min rating</span>
            <select
              value={filters.minRating}
              onChange={(e) => onChange({ minRating: e.target.value })}
            >
              <option value="">Any rating</option>
              {[4.5, 4, 3.5, 3, 2.5, 2].map((r) => (
                <option key={r} value={r}>
                  {r}+ stars
                </option>
              ))}
            </select>
          </label>

          {hasActiveFilters && (
            <button type="button" className="filters__reset" onClick={onReset}>
              Clear filters
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
