import { useState, useEffect } from 'react';
import {
  FEATURED_CITIES,
  SORT_OPTIONS,
  PRICE_MIN_BOUND,
  PRICE_MAX_BOUND,
  RATING_MIN_BOUND,
  RATING_MAX_BOUND,
} from '../utils/constants';
import { formatPrice } from '../utils/format';
import './FilterBar.css';

/**
 * Controlled filter bar. `filters` / `onChange` mirror the API's query
 * params directly: search, location, min_price, max_price, min_rating,
 * max_rating, order_by.
 */
export default function FilterBar({ filters, onChange, onReset, resultCount }) {
  const [searchInput, setSearchInput] = useState(filters.search || '');
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    setSearchInput(filters.search || '');
  }, [filters.search]);

  function handleSearchSubmit(e) {
    e.preventDefault();
    onChange({ search: searchInput.trim() });
  }

  function handleCityClick(city) {
    onChange({ location: filters.location === city ? '' : city });
  }

  return (
    <div className="filter-bar">
      <form className="filter-bar__search" onSubmit={handleSearchSubmit}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path
            fill="currentColor"
            d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z"
          />
        </svg>
        <input
          type="search"
          placeholder="Search by hotel name or location…"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button type="submit" className="btn btn--primary btn--sm">
          Search
        </button>
      </form>

      <div className="filter-bar__chips">
        {FEATURED_CITIES.map((city) => (
          <button
            key={city}
            className={`chip ${filters.location === city ? 'chip--active' : ''}`}
            onClick={() => handleCityClick(city)}
          >
            {city}
          </button>
        ))}
      </div>

      <button
        className="filter-bar__toggle"
        onClick={() => setIsExpanded((v) => !v)}
        aria-expanded={isExpanded}
      >
        {isExpanded ? 'Hide filters ▲' : 'Price, rating & sorting ▼'}
      </button>

      <div className={`filter-bar__panel ${isExpanded ? 'filter-bar__panel--open' : ''}`}>
        <div className="filter-bar__field">
          <label>
            Price range: {formatPrice(filters.min_price || PRICE_MIN_BOUND)} –{' '}
            {formatPrice(filters.max_price || PRICE_MAX_BOUND)}
          </label>
          <div className="filter-bar__range-row">
            <input
              type="range"
              min={PRICE_MIN_BOUND}
              max={PRICE_MAX_BOUND}
              step={100}
              value={filters.min_price || PRICE_MIN_BOUND}
              onChange={(e) => onChange({ min_price: Number(e.target.value) })}
            />
            <input
              type="range"
              min={PRICE_MIN_BOUND}
              max={PRICE_MAX_BOUND}
              step={100}
              value={filters.max_price || PRICE_MAX_BOUND}
              onChange={(e) => onChange({ max_price: Number(e.target.value) })}
            />
          </div>
        </div>

        <div className="filter-bar__field">
          <label>
            Rating: {filters.min_rating || RATING_MIN_BOUND} – {filters.max_rating || RATING_MAX_BOUND} ★
          </label>
          <div className="filter-bar__range-row">
            <input
              type="range"
              min={RATING_MIN_BOUND}
              max={RATING_MAX_BOUND}
              step={0.5}
              value={filters.min_rating || RATING_MIN_BOUND}
              onChange={(e) => onChange({ min_rating: Number(e.target.value) })}
            />
            <input
              type="range"
              min={RATING_MIN_BOUND}
              max={RATING_MAX_BOUND}
              step={0.5}
              value={filters.max_rating || RATING_MAX_BOUND}
              onChange={(e) => onChange({ max_rating: Number(e.target.value) })}
            />
          </div>
        </div>

        <div className="filter-bar__field">
          <label htmlFor="sort-select">Sort by</label>
          <select
            id="sort-select"
            value={filters.order_by || ''}
            onChange={(e) => onChange({ order_by: e.target.value })}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <button className="btn btn--secondary btn--sm filter-bar__reset" onClick={onReset}>
          Reset all filters
        </button>
      </div>

      {typeof resultCount === 'number' && (
        <p className="filter-bar__count">
          {resultCount} {resultCount === 1 ? 'hotel' : 'hotels'} found
        </p>
      )}
    </div>
  );
}
