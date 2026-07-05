import { Link } from 'react-router-dom';
import { useState } from 'react';
import RatingStars from './RatingStars';
import { formatPrice, truncate } from '../utils/format';
import './HotelCard.css';

export default function HotelCard({ hotel, style }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <Link to={`/hotels/${hotel.id}`} className="hotel-card" style={style}>
      <div className="hotel-card__image-wrap">
        {!imgLoaded && !imgError && <div className="hotel-card__skeleton" />}
        {!imgError ? (
          <img
            src={hotel.thumbnail}
            alt={hotel.name}
            loading="lazy"
            className={`hotel-card__image ${imgLoaded ? 'is-loaded' : ''}`}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="hotel-card__image-fallback">🏨</div>
        )}
        <div className="hotel-card__overlay" />
        <span className="hotel-card__location-chip">📍 {hotel.location}</span>
        <span className="hotel-card__rating-chip">
          <RatingStars rating={hotel.rating} size="sm" />
        </span>
      </div>

      <div className="hotel-card__body">
        <h3 className="hotel-card__name">{hotel.name}</h3>
        <p className="hotel-card__description">{truncate(hotel.description, 100)}</p>

        <div className="hotel-card__footer">
          <div className="hotel-card__price">
            <span className="hotel-card__price-amount">{formatPrice(hotel.price)}</span>
            <span className="hotel-card__price-unit">/ night</span>
          </div>
          <span className="hotel-card__cta">View Details →</span>
        </div>
      </div>
    </Link>
  );
}
