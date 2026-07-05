import { Link } from 'react-router-dom';
import StarRating from './StarRating.jsx';
import { formatPrice } from '../utils/format';
import './HotelCard.css';

export default function HotelCard({ hotel }) {
  const { id, name, price, thumbnail, rating, location } = hotel;

  return (
    <Link to={`/hotels/${id}`} className="hotel-card" aria-label={`View details for ${name}`}>
      <div className="hotel-card__photo-wrap">
        <img src={thumbnail} alt={name} loading="lazy" className="hotel-card__photo" />
        <span className="hotel-card__badge">{formatPrice(price)}<small>/night</small></span>
      </div>

      <div className="hotel-card__stub">
        <div className="hotel-card__stub-notch hotel-card__stub-notch--left" aria-hidden="true" />
        <div className="hotel-card__stub-notch hotel-card__stub-notch--right" aria-hidden="true" />

        <div className="hotel-card__body">
          <p className="hotel-card__location">{location}</p>
          <h3 className="hotel-card__name">{name}</h3>
          <StarRating rating={rating} />
        </div>

        <div className="hotel-card__perforation" aria-hidden="true" />

        <div className="hotel-card__stub-end">
          <span className="hotel-card__stub-label">Gate</span>
          <span className="hotel-card__stub-code">#{String(id).padStart(3, '0')}</span>
        </div>
      </div>
    </Link>
  );
}
