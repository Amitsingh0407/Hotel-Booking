import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import HotelGrid from '../components/HotelGrid';
import useHotels from '../hooks/useHotels';
import { FEATURED_CITIES } from '../utils/constants';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  // Pull a handful of top-rated hotels straight from the live API for the
  // "Featured Stays" section.
  const { hotels, loading, error, refetch } = useHotels({
    order_by: '-rating',
    limit: 6,
  });

  function handleSearch(e) {
    e.preventDefault();
    navigate(`/hotels${query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ''}`);
  }

  return (
    <PageTransition>
      <section className="hero">
        <div className="hero__bg" />
        <div className="container hero__content">
          <span className="hero__eyebrow">500+ verified stays across India</span>
          <h1 className="hero__title">
            Find your next <span>unforgettable stay</span>
          </h1>
          <p className="hero__subtitle">
            Real hotels, real prices, real ratings — search, filter and book
            with confidence.
          </p>

          <form className="hero__search" onSubmit={handleSearch}>
            <input
              type="search"
              placeholder="Try “Goa”, “Regal Crescent”, or a city name…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="btn btn--primary">
              Search Hotels
            </button>
          </form>

          <div className="hero__cities">
            {FEATURED_CITIES.slice(0, 8).map((city) => (
              <Link key={city} to={`/hotels?location=${encodeURIComponent(city)}`} className="hero__city-pill">
                {city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <span className="section-heading__eyebrow">Top Rated</span>
          <h2>Featured Stays</h2>
          <p>Hand-picked from the highest-rated hotels currently live on the API.</p>
        </div>
        <HotelGrid hotels={hotels} loading={loading} error={error} onRetry={refetch} />
        <div className="home__view-all">
          <Link to="/hotels" className="btn btn--secondary">
            View All Hotels →
          </Link>
        </div>
      </section>

      <section className="section container why-us">
        <div className="section-heading">
          <span className="section-heading__eyebrow">Why StayNest</span>
          <h2>Booking made effortless</h2>
        </div>
        <div className="why-us__grid">
          <div className="why-us__card">
            <div className="why-us__icon">⚡</div>
            <h3>Live Inventory</h3>
            <p>Every listing is pulled fresh from the Hotel Search API — no stale data, ever.</p>
          </div>
          <div className="why-us__card">
            <div className="why-us__icon">🎯</div>
            <h3>Smart Filters</h3>
            <p>Narrow down by city, price range, and rating to find exactly what fits.</p>
          </div>
          <div className="why-us__card">
            <div className="why-us__icon">🔒</div>
            <h3>Transparent Pricing</h3>
            <p>See the real nightly rate up front — no hidden fees or surprises.</p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
