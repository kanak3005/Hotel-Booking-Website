import { useState } from "react";

// List of cities available in the API (used for the location dropdown)
const cities = [
  "All",
  "Ahmedabad",
  "Bengaluru",
  "Chennai",
  "Delhi",
  "Goa",
  "Gurgaon",
  "Hyderabad",
  "Jaipur",
  "Kolkata",
  "Mumbai",
  "Noida",
  "Pune",
];

// This component takes one prop: onSearch(searchText, location)
// It calls that function whenever the user submits the search form.
function SearchBar(props) {
  const [searchText, setSearchText] = useState("");
  const [location, setLocation] = useState("All");

  function handleSubmit(e) {
    e.preventDefault();
    props.onSearch(searchText, location);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 bg-surface border border-border rounded-2xl p-3 shadow-xl"
    >
      <input
        type="text"
        placeholder="Search hotels by name or city..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="flex-1 bg-transparent border border-border rounded-xl px-4 py-3 text-white placeholder-muted focus:outline-none focus:border-gold"
      />

      <select
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="bg-ink border border-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold"
      >
        {cities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="bg-gold text-ink font-semibold px-6 py-3 rounded-xl hover:bg-goldlight transition-colors"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
