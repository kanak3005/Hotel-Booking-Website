import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  // Controls whether the mobile menu is open or closed
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ink/90 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-serif font-semibold text-gold">
            Stay<span className="text-white">Nest</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-8 text-sm tracking-wide">
          <Link to="/" className="text-muted hover:text-white transition-colors">
            Home
          </Link>
          <Link to="/hotels" className="text-muted hover:text-white transition-colors">
            Hotels
          </Link>
          <Link to="/about" className="text-muted hover:text-white transition-colors">
            About
          </Link>
        </nav>

        <Link
          to="/book"
          className="hidden md:inline-block border border-gold text-gold px-5 py-2 rounded-full text-sm hover:bg-gold hover:text-ink transition-colors"
        >
          Book Now
        </Link>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 px-5 pb-6 border-t border-border">
          <Link to="/" className="text-muted pt-4" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link to="/hotels" className="text-muted" onClick={() => setMenuOpen(false)}>
            Hotels
          </Link>
          <Link to="/about" className="text-muted" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link
            to="/book"
            className="text-gold"
            onClick={() => setMenuOpen(false)}
          >
            Book Now
          </Link>
        </div>
      )}
    </header>
  );
}

export default Navbar;
