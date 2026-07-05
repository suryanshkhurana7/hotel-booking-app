import { formatRating } from '../utils/format';
import './StarRating.css';

export default function StarRating({ rating }) {
  const numeric = Number(rating) || 0;
  const fullStars = Math.round(numeric);

  return (
    <div className="star-rating" title={`${formatRating(numeric)} out of 5`}>
      <span className="star-rating__stars" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={i < fullStars ? 'is-filled' : ''}>
            ★
          </span>
        ))}
      </span>
      <span className="star-rating__value">{formatRating(numeric)}</span>
    </div>
  );
}
