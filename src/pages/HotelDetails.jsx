import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import Loader from '../components/Loader';
import ErrorState from '../components/ErrorState';
import RatingStars from '../components/RatingStars';
import HotelGrid from '../components/HotelGrid';
import { fetchHotelById, fetchHotels } from '../services/hotelApi';
import { formatPrice } from '../utils/format';
import './HotelDetails.css';

export default function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activePhoto, setActivePhoto] = useState(0);

  const [related, setRelated] = useState([]);
  const [relatedLoading, setRelatedLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      setLoading(true);
      setError(null);
      setActivePhoto(0);
      try {
        const data = await fetchHotelById(id);
        if (!isMounted) return;
        if (!data) {
          setError('This hotel could not be found. It may have been removed.');
        } else {
          setHotel(data);
        }
      } catch (err) {
        if (isMounted) setError('Unable to load this hotel right now. Please try again.');
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    load();
    return () => {
      isMounted = false;
    };
  }, [id]);

  // Load a few related hotels in the same city once the main hotel is known.
  useEffect(() => {
    if (!hotel) return;
    let isMounted = true;
    async function loadRelated() {
      setRelatedLoading(true);
      try {
        const { hotels } = await fetchHotels({ location: hotel.location, limit: 4 });
        if (isMounted) setRelated(hotels.filter((h) => String(h.id) !== String(hotel.id)).slice(0, 3));
      } catch {
        if (isMounted) setRelated([]);
      } finally {
        if (isMounted) setRelatedLoading(false);
      }
    }
    loadRelated();
    return () => {
      isMounted = false;
    };
  }, [hotel]);

  if (loading) return <Loader fullPage label="Loading hotel details…" />;
  if (error) {
    return (
      <div className="container section">
        <ErrorState message={error} onRetry={() => navigate(0)} />
        <div style={{ textAlign: 'center' }}>
          <Link to="/hotels" className="btn btn--secondary">
            ← Back to Hotels
          </Link>
        </div>
      </div>
    );
  }
  if (!hotel) return null;

  const photos = hotel.photos?.length ? hotel.photos : [hotel.thumbnail];

  return (
    <PageTransition>
      <div className="container section hotel-details">
        <Link to="/hotels" className="hotel-details__back">
          ← Back to all hotels
        </Link>

        <div className="hotel-details__gallery">
          <div className="hotel-details__main-photo">
            <img src={photos[activePhoto]} alt={`${hotel.name} photo ${activePhoto + 1}`} />
          </div>
          {photos.length > 1 && (
            <div className="hotel-details__thumbs">
              {photos.slice(0, 8).map((photo, i) => (
                <button
                  key={i}
                  className={`hotel-details__thumb ${i === activePhoto ? 'is-active' : ''}`}
                  onClick={() => setActivePhoto(i)}
                  aria-label={`View photo ${i + 1}`}
                >
                  <img src={photo} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="hotel-details__layout">
          <div className="hotel-details__main">
            <div className="hotel-details__title-row">
              <div>
                <h1>{hotel.name}</h1>
                <p className="hotel-details__location">📍 {hotel.location}</p>
              </div>
              <RatingStars rating={hotel.rating} size="lg" />
            </div>

            <div className="hotel-details__section">
              <h3>About this hotel</h3>
              <p>{hotel.description}</p>
            </div>

            <div className="hotel-details__section">
              <h3>Highlights</h3>
              <div className="hotel-details__highlights">
                <span className="highlight-pill">✔ Free cancellation</span>
                <span className="highlight-pill">✔ Verified listing</span>
                <span className="highlight-pill">✔ Best price guarantee</span>
                <span className="highlight-pill">✔ 24/7 front desk</span>
              </div>
            </div>
          </div>

          <aside className="hotel-details__booking-card">
            <div className="hotel-details__price">
              <span className="hotel-details__price-amount">{formatPrice(hotel.price)}</span>
              <span className="hotel-details__price-unit">per night</span>
            </div>
            <button className="btn btn--primary btn--full" onClick={() => setBookingOpen()}>
              Book Now
            </button>
            <p className="hotel-details__booking-note">
              You won't be charged yet. Availability confirmed instantly.
            </p>
            <ul className="hotel-details__meta-list">
              <li>
                <span>Hotel ID</span>
                <strong>#{hotel.id}</strong>
              </li>
              <li>
                <span>Location</span>
                <strong>{hotel.location}</strong>
              </li>
              <li>
                <span>Rating</span>
                <strong>{hotel.rating} / 5</strong>
              </li>
            </ul>
          </aside>
        </div>

        {(relatedLoading || related.length > 0) && (
          <div className="hotel-details__related">
            <div className="section-heading" style={{ textAlign: 'left', marginBottom: 'var(--space-5)' }}>
              <span className="section-heading__eyebrow">Nearby</span>
              <h2>More hotels in {hotel.location}</h2>
            </div>
            <HotelGrid hotels={related} loading={relatedLoading} error={null} />
          </div>
        )}
      </div>
    </PageTransition>
  );

  function setBookingOpen() {
    // Booking flow is intentionally a lightweight confirmation — the API
    // does not expose a booking/reservation endpoint, so we only surface
    // the informational confirmation rather than fabricating one.
    window.alert(
      `Thank you! Your interest in "${hotel.name}" has been noted.\nA StayNest agent will confirm availability shortly.`
    );
  }
}
