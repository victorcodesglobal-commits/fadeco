export default function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal/95 backdrop-blur border-b border-brass/20">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#top" className="font-display text-xl font-semibold text-ivory tracking-tight focus-ring">
          Fade <span className="text-brass">&</span> Co.
        </a>
        <nav className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-ivory/70">
          <a href="#services" className="hover:text-brass transition-colors focus-ring">Services</a>
          <a href="#process" className="hover:text-brass transition-colors focus-ring">Process</a>
          <a href="#reviews" className="hover:text-brass transition-colors focus-ring">Reviews</a>
        </nav>
        <a
          href="#book"
          className="font-mono text-xs uppercase tracking-widest bg-brass text-charcoal px-4 py-2 rounded-sm hover:bg-brass-light transition-colors focus-ring"
        >
          Book Now
        </a>
      </div>
    </header>
  );
}
