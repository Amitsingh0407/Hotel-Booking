import PageTransition from '../components/PageTransition';
import './StaticPage.css';

export default function About() {
  return (
    <PageTransition>
      <section className="static-hero">
        <div className="container">
          <span className="section-heading__eyebrow">About Us</span>
          <h1>We make finding your next stay effortless</h1>
          <p>
            StayNest is a hotel discovery experience built on top of the Hotel
            Search API — bringing together real listings, transparent
            pricing, and a premium browsing experience in one place.
          </p>
        </div>
      </section>

      <section className="section container">
        <div className="static-grid">
          <div className="static-card">
            <div className="static-card__icon">🌍</div>
            <h3>Nationwide Coverage</h3>
            <p>Hundreds of hotels across major Indian cities, from Goa's beaches to Delhi's business districts.</p>
          </div>
          <div className="static-card">
            <div className="static-card__icon">📊</div>
            <h3>Live, Real Data</h3>
            <p>Every hotel, price, and rating you see is fetched directly from our partner API — nothing is fabricated.</p>
          </div>
          <div className="static-card">
            <div className="static-card__icon">💎</div>
            <h3>Premium Experience</h3>
            <p>A fast, elegant interface designed to make browsing and comparing hotels genuinely enjoyable.</p>
          </div>
        </div>
      </section>

      <section className="section container about-story">
        <div className="section-heading">
          <span className="section-heading__eyebrow">Our Story</span>
          <h2>Built for travelers who want clarity</h2>
        </div>
        <p>
          Booking a hotel online often means wading through cluttered pages,
          inconsistent pricing, and stock photography that never matches
          reality. StayNest was built to fix that — a clean interface that
          surfaces exactly what matters: where the hotel is, what it costs,
          how it's rated, and what it actually looks like.
        </p>
        <p>
          We don't store bookings or process payments; we're a discovery
          layer that helps you decide where to look next, powered entirely by
          live inventory pulled from the Hotel Search API.
        </p>
      </section>
    </PageTransition>
  );
}
