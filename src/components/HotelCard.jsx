import { Link } from "react-router-dom";
import RatingBadge from "./RatingBadge.jsx";

// Displays a single hotel in a card. Receives the hotel object as a prop.
function HotelCard(props) {
  const hotel = props.hotel;

  return (
    <div className="bg-surface border border-border rounded-2xl overflow-hidden hover:border-gold/60 transition-colors group">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3">
          <RatingBadge rating={hotel.rating} />
        </div>
      </div>

      {/* Details */}
      <div className="p-5">
        <h3 className="font-serif text-lg text-white truncate">{hotel.name}</h3>
        <p className="text-muted text-sm mt-1 flex items-center gap-1">
          📍 {hotel.location}
        </p>

        <div className="flex items-center justify-between mt-4">
          <p className="text-gold font-semibold">
            ₹{Number(hotel.price).toFixed(0)}{" "}
            <span className="text-muted text-xs font-normal">/ night</span>
          </p>
          <Link
            to={"/hotel/" + hotel.id}
            className="text-sm border border-gold text-gold px-4 py-1.5 rounded-full hover:bg-gold hover:text-ink transition-colors"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HotelCard;
