import { useState } from "react";

// Replace this with your own Formspree endpoint after signing up at formspree.io
// (Settings below the form field explains how to get one)
const FORMSPREE_ENDPOINT = "https://formspree.io/f/meaqopbr";

export default function Booking() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="book" className="bg-charcoal py-24 px-6">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-brass mb-3">
          Claim Your Chair
        </p>
        <h2 className="font-display text-4xl font-semibold text-ivory">
          Book your slot
        </h2>
      </div>

      <div className="max-w-md mx-auto flex rounded-sm overflow-hidden shadow-2xl">
        <div className="flex-1 bg-ivory text-charcoal p-8">
          {status === "success" ? (
            <div className="h-full flex flex-col justify-center text-center py-10">
              <p className="font-display text-2xl font-semibold mb-2">
                You're on the books.
              </p>
              <p className="text-charcoal/60 text-sm">
                We'll text you a confirmation shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="font-mono text-xs uppercase tracking-widest text-charcoal/60">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  type="text"
                  className="w-full mt-1 bg-transparent border-b-2 border-charcoal/20 py-2 focus:outline-none focus:border-oxblood transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="phone" className="font-mono text-xs uppercase tracking-widest text-charcoal/60">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  required
                  type="tel"
                  className="w-full mt-1 bg-transparent border-b-2 border-charcoal/20 py-2 focus:outline-none focus:border-oxblood transition-colors"
                  placeholder="(555) 000-0000"
                />
              </div>
              <div>
                <label htmlFor="service" className="font-mono text-xs uppercase tracking-widest text-charcoal/60">
                  Service
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full mt-1 bg-transparent border-b-2 border-charcoal/20 py-2 focus:outline-none focus:border-oxblood transition-colors"
                >
                  <option>Classic Cut</option>
                  <option>Skin Fade</option>
                  <option>Cut + Beard</option>
                  <option>Hot Towel Shave</option>
                  <option>Kids Cut</option>
                </select>
              </div>

              {status === "error" && (
                <p className="text-oxblood text-sm">
                  Something went wrong sending that — please try again.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full bg-oxblood text-ivory font-mono text-xs uppercase tracking-widest py-4 rounded-sm hover:bg-oxblood/90 transition-colors focus-ring mt-2 disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Reserve My Chair"}
              </button>
            </form>
          )}
        </div>

        <div className="perforated-edge bg-charcoal" aria-hidden="true" />

        <div className="w-20 bg-charcoal flex items-center justify-center">
          <span
            className="font-mono text-xs uppercase tracking-widest text-brass"
            style={{ writingMode: "vertical-rl" }}
          >
            Admit One
          </span>
        </div>
      </div>
    </section>
  );
}
