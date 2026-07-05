import { formatRating } from '../utils/format';
import './RatingStars.css';

/** Renders a compact rating badge with a filled star icon, e.g. ★ 4.5 */
export default function RatingStars({ rating, size = 'md' }) {
  const num = Number(rating) || 0;
  const tier = num >= 4.5 ? 'excellent' : num >= 3.5 ? 'good' : num >= 2.5 ? 'average' : 'low';

  return (
    <span className={`rating-badge rating-badge--${size} rating-badge--${tier}`}>
      <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
        />
      </svg>
      {formatRating(num)}
    </span>
  );
}
