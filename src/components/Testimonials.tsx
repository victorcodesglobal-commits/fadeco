const reviews = [
  { name: "D. Osei", quote: "Best fade I've had in this city, hands down.", stub: "NO. 0182" },
  { name: "M. Reyes", quote: "Booked in seconds, out in 35 minutes, looked great.", stub: "NO. 0183" },
  { name: "T. Adeyemi", quote: "Finally a barber who actually listens to what I want.", stub: "NO. 0184" },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-paper py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-widest text-oxblood mb-3">
          From the Chair
        </p>
        <h2 className="font-display text-4xl font-semibold mb-14">
          Regulars say it best
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r) => (
            <div
              key={r.stub}
              className="ticket-cut bg-charcoal text-ivory rounded-sm px-6 py-8 border border-brass/30"
            >
              <p className="font-display text-lg italic leading-snug mb-6">
                "{r.quote}"
              </p>
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-ivory/50 border-t border-ivory/10 pt-4">
                <span>{r.name}</span>
                <span>{r.stub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
