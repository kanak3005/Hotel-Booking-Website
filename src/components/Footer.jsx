import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="text-xl font-serif font-semibold text-gold">
            Stay<span className="text-white">Nest</span>
          </span>
          <p className="text-muted text-sm mt-2 max-w-sm">
            Curated stays across India. Search, compare, and book the hotel
            that matches your trip, powered by live hotel data.
          </p>
        </div>

        <div className="flex gap-8 text-sm">
          <Link to="/" className="text-muted hover:text-gold transition-colors">
            Home
          </Link>
          <Link to="/hotels" className="text-muted hover:text-gold transition-colors">
            Hotels
          </Link>
          <Link to="/about" className="text-muted hover:text-gold transition-colors">
            About
          </Link>
        </div>
      </div>

      <div className="text-center text-muted text-xs pb-6">
        © 2026 StayNest. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
