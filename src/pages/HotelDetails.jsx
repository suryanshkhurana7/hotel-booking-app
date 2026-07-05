import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchHotelById } from '../api/hotelApi.js';
import StarRating from '../components/StarRating.jsx';
import StateMessage from '../components/StateMessage.jsx';
import { formatPrice } from '../utils/format.js';
import './HotelDetails.css';

export default function HotelDetails() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    setError(null);
    setActivePhoto(0);

    fetchHotelById(id)
      .then((data) => {
        if (isMounted) setHotel(data);
      })
      .catch((err) => {
        if (isMounted) setError(err.message);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="container details-loading" aria-busy="true">
        Loading hotel details…
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="container">
        <StateMessage
          icon="🗺️"
          title="We couldn't find that stay"
          description={error || `Hotel #${id} doesn't exist in our listings.`}
          action={
            <Link to="/" className="btn-primary">
              Back to search
            </Link>
          }
        />
      </div>
    );
  }

  const photos = hotel.photos?.length ? hotel.photos : [hotel.thumbnail];

  return (
    <article className="details">
      <div className="container">
        <Link to="/" className="details__back">
          ← Back to all stays
        </Link>

        <div className="details__layout">
          <div className="details__gallery">
            <div className="details__hero-photo">
              <img src={photos[activePhoto]} alt={`${hotel.name} — view ${activePhoto + 1}`} />
            </div>
            {photos.length > 1 && (
              <div className="details__thumbs" role="list">
                {photos.map((photo, index) => (
                  <button
                    type="button"
                    role="listitem"
                    key={photo + index}
                    className={index === activePhoto ? 'is-active' : ''}
                    onClick={() => setActivePhoto(index)}
                    aria-label={`Show photo ${index + 1} of ${photos.length}`}
                  >
                    <img src={photo} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <aside className="details__panel">
            <p className="details__location">{hotel.location}</p>
            <h1 className="details__name">{hotel.name}</h1>
            <StarRating rating={hotel.rating} />

            <div className="details__price">
              <span className="details__price-amount">{formatPrice(hotel.price)}</span>
              <span className="details__price-unit">/ night</span>
            </div>

            <button type="button" className="btn-primary details__cta">
              Reserve this stay
            </button>
            <p className="details__cta-note">
              Demo project — reservations aren't processed.
            </p>

            <div className="details__ticket">
              <span>Confirmation</span>
              <strong>#{String(hotel.id).padStart(3, '0')}</strong>
            </div>
          </aside>
        </div>

        <section className="details__description">
          <h2>About this stay</h2>
          <p>{hotel.description}</p>
        </section>
      </div>
    </article>
  );
}
