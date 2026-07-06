import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import SearchBar from "../components/SearchBar.jsx";
import HotelCard from "../components/HotelCard.jsx";
import Loader from "../components/Loader.jsx";
import { getHotels } from "../api/hotelApi.js";

function Home() {
  const navigate = useNavigate();

  const [featuredHotels, setFeaturedHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeatured() {
      try {
        const data = await getHotels({ order_by: "-rating", limit: 8 });
        setFeaturedHotels(data);
      } catch (error) {
        console.log("Error loading featured hotels:", error);
      } finally {
        setLoading(false);
      }
    }

    loadFeatured();
  }, []);

  function handleSearch(searchText, location) {
    const params = new URLSearchParams();
    if (searchText) params.set("search", searchText);
    if (location && location !== "All") params.set("location", location);
    navigate("/hotels?" + params.toString());
  }

  return (
    <div>
      {/* Hero section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&w=1600&q=80"
            alt="Luxury hotel"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink to-ink"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-5 md:px-8 pt-24 pb-20 text-center">
          <p className="text-gold tracking-[0.3em] text-xs uppercase mb-4">
            India's Curated Stay Finder
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-white leading-tight">
            Rest easy, <span className="italic text-gold">wherever</span>{" "}
            you're headed
          </h1>
          <p className="text-muted mt-5 max-w-xl mx-auto">
            Search hundreds of hotels across India by name, city, or price
            and find the stay that fits your trip.
          </p>

          <div className="mt-10 max-w-3xl mx-auto">
            <SearchBar onSearch={handleSearch} />
          </div>

          <Link
            to="/book"
            className="inline-block bg-gold text-ink font-semibold px-8 py-3 rounded-full mt-6 hover:bg-goldlight transition-colors"
          >
            Book Now
          </Link>
        </div>
      </section>

      {/* Featured hotels section */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-gold text-xs uppercase tracking-[0.2em] mb-2">
              Top Rated
            </p>
            <h2 className="font-serif text-2xl md:text-3xl text-white">
              Featured Stays
            </h2>
          </div>
          <button
            onClick={() => navigate("/hotels")}
            className="hidden sm:inline-block text-sm text-gold hover:text-goldlight transition-colors"
          >
            View all hotels →
          </button>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        )}
      </section>

    
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="text-gold font-serif text-3xl mb-2">500+</p>
            <p className="text-muted text-sm">
              Hotels listed across major Indian cities.
            </p>
          </div>
          <div>
            <p className="text-gold font-serif text-3xl mb-2">Live</p>
            <p className="text-muted text-sm">
              Prices and availability pulled straight from our hotel API.
            </p>
          </div>
          <div>
            <p className="text-gold font-serif text-3xl mb-2">Simple</p>
            <p className="text-muted text-sm">
              Search, compare, and view details in just a few clicks.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
