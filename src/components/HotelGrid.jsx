import HotelCard from './HotelCard.jsx';
import './HotelGrid.css';

export default function HotelGrid({ hotels }) {
  return (
    <div className="hotel-grid" role="list">
      {hotels.map((hotel) => (
        <div role="listitem" key={hotel.id}>
          <HotelCard hotel={hotel} />
        </div>
      ))}
    </div>
  );
}
