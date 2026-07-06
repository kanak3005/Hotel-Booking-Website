import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Loader from "../components/Loader.jsx";
import RatingBadge from "../components/RatingBadge.jsx";
import { getHotelById } from "../api/hotelApi.js";

function HotelDetails() {
  const params = useParams();
  const hotelId = params.id;

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");

  // Simple booking form state
  const [guestName, setGuestName] = useState("");
  const [checkInDate, setCheckInDate] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  useEffect(() => {
    async function loadHotel() {
      setLoading(true);
      try {
        const data = await getHotelById(hotelId);
        setHotel(data);
        setActiveImage(data.thumbnail);
      } catch (error) {
        console.log("Error loading hotel details:", error);
      } finally {
        setLoading(false);
      }
    }

    loadHotel();
  }, [hotelId]);

  function handleBookingSubmit(e) {
    e.preventDefault();
    setBookingConfirmed(true);
  }

  if (loading) {
    return <Loader />;
  }

  if (!hotel) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-24 text-center">
        <p className="text-muted">Hotel not found.</p>
        <Link to="/hotels" className="text-gold mt-4 inline-block">
          ← Back to all hotels
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 py-12">
      <Link to="/hotels" className="text-muted text-sm hover:text-gold">
        ← Back to all hotels
      </Link>

      {/* Main image */}
      <div className="relative rounded-2xl overflow-hidden mt-6 h-72 md:h-[420px]">
        <img
          src={activeImage}
          alt={hotel.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4">
          <RatingBadge rating={hotel.rating} />
        </div>
      </div>

      {/* Title + price row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-8">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl text-white">
            {hotel.name}
          </h1>
          <p className="text-muted mt-2">📍 {hotel.location}</p>
        </div>
        <p className="text-gold font-serif text-3xl">
          ₹{Number(hotel.price).toFixed(0)}
          <span className="text-muted text-sm font-sans"> / night</span>
        </p>
      </div>

      <p className="text-muted mt-6 leading-relaxed max-w-3xl">
        {hotel.description}
      </p>

      {/* Gallery */}
      {hotel.photos && hotel.photos.length > 0 && (
        <div className="mt-10">
          <h2 className="font-serif text-xl text-white mb-4">Gallery</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {hotel.photos.map((photo, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(photo)}
                className="h-28 rounded-xl overflow-hidden border border-border hover:border-gold transition-colors"
              >
                <img
                  src={photo}
                  alt={hotel.name + " photo " + (index + 1)}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Booking form */}
      <div className="mt-14 bg-surface border border-border rounded-2xl p-6 md:p-8 max-w-xl">
        <h2 className="font-serif text-xl text-white mb-5">
          Reserve Your Stay
        </h2>

        {bookingConfirmed ? (
          <div className="text-teal">
            ✅ Booking confirmed for {guestName || "Guest"}! We can't wait to
            host you at {hotel.name}.
          </div>
        ) : (
          <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-muted text-sm block mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full bg-ink border border-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="text-muted text-sm block mb-1">
                Check-in Date
              </label>
              <input
                type="date"
                required
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                className="w-full bg-ink border border-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold"
              />
            </div>

            <button
              type="submit"
              className="bg-gold text-ink font-semibold py-3 rounded-xl hover:bg-goldlight transition-colors mt-2"
            >
              Confirm Booking
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default HotelDetails;
