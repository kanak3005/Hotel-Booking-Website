function About() {
  return (
    <div className="max-w-4xl mx-auto px-5 md:px-8 py-20">
      <p className="text-gold text-xs uppercase tracking-[0.2em] mb-3">
        About Us
      </p>
      <h1 className="font-serif text-3xl md:text-4xl text-white mb-6">
        About Us
      </h1>
      <p className="text-muted leading-relaxed mb-6">
        Hotel booking websites are online platforms that allow users to
        search, compare, and book accommodations for their travel needs.
      </p>
      <p className="text-muted leading-relaxed mb-6">
        These websites provide a wide range of options including hotels,
        guesthouses, hostels, and vacation rentals in various locations
        across the world.
      </p>
      <p className="text-muted leading-relaxed mb-6">
        Users can easily input their desired destination, travel dates, and
        preferences to find available accommodations that suit their needs
        and budget.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
        <div className="bg-surface border border-border rounded-2xl p-6">
          <p className="text-gold font-serif text-2xl mb-2">Search</p>
          <p className="text-muted text-sm">
            Find hotels by name, city, or price range in just a few clicks.
          </p>
        </div>
        <div className="bg-surface border border-border rounded-2xl p-6">
          <p className="text-gold font-serif text-2xl mb-2">Compare</p>
          <p className="text-muted text-sm">
            View ratings, photos, and pricing side by side before you decide.
          </p>
        </div>
        <div className="bg-surface border border-border rounded-2xl p-6">
          <p className="text-gold font-serif text-2xl mb-2">Book</p>
          <p className="text-muted text-sm">
            Reserve your stay quickly with a simple, guided booking form.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
