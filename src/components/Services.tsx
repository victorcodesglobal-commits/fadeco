const services = [
  { name: "Classic Cut", desc: "Scissor & clipper, styled to finish", price: "$38" },
  { name: "Skin Fade", desc: "Precision blend, razor edge-up", price: "$45" },
  { name: "Cut + Beard", desc: "Full cut with beard shape & line-up", price: "$58" },
  { name: "Hot Towel Shave", desc: "Straight razor, hot towel, balm", price: "$40" },
  { name: "Kids Cut", desc: "Under 12, same sharp standard", price: "$28" },
];

export default function Services() {
  return (
    <section id="services" className="bg-paper py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-widest text-oxblood mb-3">
          The Board
        </p>
        <h2 className="font-display text-4xl font-semibold mb-12">
          Services & Pricing
        </h2>

        <ul>
          {services.map((s, i) => (
            <li
              key={s.name}
              className={`flex items-baseline py-5 ${
                i !== services.length - 1 ? "border-b border-charcoal/10" : ""
              }`}
            >
              <div>
                <span className="font-display text-xl font-medium">{s.name}</span>
                <p className="font-body text-sm text-charcoal/60 mt-1">{s.desc}</p>
              </div>
              <span className="dot-leader" aria-hidden="true" />
              <span className="font-mono text-lg text-oxblood">{s.price}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
