import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar.jsx";
import HotelCard from "../components/HotelCard.jsx";
import Loader from "../components/Loader.jsx";
import { getHotels } from "../api/hotelApi.js";

function Hotels() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortOption, setSortOption] = useState("");

  const currentSearch = searchParams.get("search") || "";
  const currentLocation = searchParams.get("location") || "";

  useEffect(() => {
    async function loadHotels() {
      setLoading(true);
      try {
        const params = {};
        if (currentSearch) params.search = currentSearch;
        if (currentLocation) params.location = currentLocation;
        if (sortOption) params.order_by = sortOption;

        const data = await getHotels(params);
        setHotels(data);
      } catch (error) {
        console.log("Error loading hotels:", error);
        setHotels([]);
      } finally {
        setLoading(false);
      }
    }

    loadHotels();
  }, [currentSearch, currentLocation, sortOption]);

  function handleSearch(searchText, location) {
    const params = {};
    if (searchText) params.search = searchText;
    if (location && location !== "All") params.location = location;
    setSearchParams(params);
  }

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-14">
      <div className="mb-10">
        <p className="text-gold text-xs uppercase tracking-[0.2em] mb-2">
          Browse
        </p>
        <h1 className="font-serif text-3xl md:text-4xl text-white mb-6">
          All Hotels
        </h1>
        <SearchBar onSearch={handleSearch} />
      </div>

      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <p className="text-muted text-sm">
          {loading ? "Searching..." : hotels.length + " hotels found"}
        </p>

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="bg-surface border border-border rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-gold"
        >
          <option value="">Sort by</option>
          <option value="price">Price: Low to High</option>
          <option value="-price">Price: High to Low</option>
          <option value="-rating">Rating: High to Low</option>
        </select>
      </div>

     
      {loading ? (
        <Loader />
      ) : hotels.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-muted">
            No hotels matched your search. Try a different name or city.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {hotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Hotels;
