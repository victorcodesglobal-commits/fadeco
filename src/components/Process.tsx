const steps = [
  {
    n: "01",
    title: "Book your slot",
    desc: "Pick a barber and a time that works. Takes under a minute.",
  },
  {
    n: "02",
    title: "Walk in, sit down",
    desc: "No paperwork, no waiting room small talk you didn't ask for.",
  },
  {
    n: "03",
    title: "Walk out sharp",
    desc: "Clean lines, styled finish, and a look that holds for weeks.",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-charcoal text-ivory py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-widest text-brass mb-3">
          How It Works
        </p>
        <h2 className="font-display text-4xl font-semibold mb-14">
          Three steps to a better cut
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((step) => (
            <div key={step.n}>
              <span className="font-display text-5xl text-brass/40">{step.n}</span>
              <h3 className="font-display text-2xl font-medium mt-4 mb-2">
                {step.title}
              </h3>
              <p className="text-ivory/60 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
