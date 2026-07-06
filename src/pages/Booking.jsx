import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Loader from "../components/Loader.jsx";
import { getHotels } from "../api/hotelApi.js";

function Booking() {
  const [searchParams] = useSearchParams();

  // List of hotels to choose from in the dropdown
  const [hotelList, setHotelList] = useState([]);
  const [loadingHotels, setLoadingHotels] = useState(true);

  // Booking form state
  const [selectedHotelId, setSelectedHotelId] = useState("");
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [guestCount, setGuestCount] = useState(1);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Load all hotels so the user can pick one from a dropdown
  useEffect(() => {
    async function loadHotels() {
      setLoadingHotels(true);
      try {
        const data = await getHotels();
        setHotelList(data);

        // If a hotel id was passed in the URL (?hotel=123), pre-select it
        const hotelIdFromUrl = searchParams.get("hotel");
        if (hotelIdFromUrl) {
          setSelectedHotelId(hotelIdFromUrl);
        } else if (data.length > 0) {
          setSelectedHotelId(String(data[0].id));
        }
      } catch (error) {
        console.log("Error loading hotels:", error);
      } finally {
        setLoadingHotels(false);
      }
    }

    loadHotels();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
   
    setBookingConfirmed(true);
  }

  const selectedHotel = hotelList.find(
    (hotel) => String(hotel.id) === String(selectedHotelId)
  );

  return (
    <div className="max-w-3xl mx-auto px-5 md:px-8 py-16">
      {/* Header */}
      <p className="text-gold text-xs uppercase tracking-[0.2em] mb-3">
        Book Your Stay
      </p>
      <h1 className="font-serif text-3xl md:text-4xl text-white mb-3">
        Reserve Your Stay
      </h1>
      <p className="text-muted mb-10">
        Pick a hotel and your dates, and we'll take care of the rest.
      </p>

      {loadingHotels ? (
        <Loader />
      ) : (
        <div className="bg-surface border border-border rounded-2xl p-6 md:p-8">
          {bookingConfirmed ? (
            <div>
              <p className="text-teal text-lg mb-2">✅ Booking confirmed!</p>
              <p className="text-muted">
                Thanks, {guestName || "Guest"}. Your stay at{" "}
                <span className="text-white">
                  {selectedHotel ? selectedHotel.name : "your chosen hotel"}
                </span>{" "}
                from {checkInDate || "your check-in date"} to{" "}
                {checkOutDate || "your check-out date"} is booked.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Hotel selection */}
              <div>
                <label className="text-muted text-sm block mb-1">
                  Choose a Hotel
                </label>
                <select
                  required
                  value={selectedHotelId}
                  onChange={(e) => setSelectedHotelId(e.target.value)}
                  className="w-full bg-ink border border-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold"
                >
                  {hotelList.map((hotel) => (
                    <option key={hotel.id} value={hotel.id}>
                      {hotel.name} — {hotel.location}
                    </option>
                  ))}
                </select>
              </div>

              {/* Hotel preview */}
              {selectedHotel && (
                <div className="flex items-center gap-4 bg-ink border border-border rounded-xl p-3">
                  <img
                    src={selectedHotel.thumbnail}
                    alt={selectedHotel.name}
                    className="w-20 h-16 object-cover rounded-lg"
                  />
                  <div>
                    <p className="text-white font-serif">
                      {selectedHotel.name}
                    </p>
                    <p className="text-muted text-sm">
                      📍 {selectedHotel.location} · ₹
                      {Number(selectedHotel.price).toFixed(0)} / night
                    </p>
                  </div>
                </div>
              )}

              {/* Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full bg-ink border border-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              {/* Check-in + Check-out */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                <div>
                  <label className="text-muted text-sm block mb-1">
                    Check-out Date
                  </label>
                  <input
                    type="date"
                    required
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    className="w-full bg-ink border border-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              {/* Guests */}
              <div>
                <label className="text-muted text-sm block mb-1">
                  Number of Guests
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  required
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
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
      )}
    </div>
  );
}

export default Booking;
