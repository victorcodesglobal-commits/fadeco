import { motion } from "framer-motion";
import { Scissors } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative bg-charcoal text-ivory pt-16 overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 min-h-[88vh]">
        <div className="flex flex-col justify-center px-6 py-20 md:py-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-brass mb-6"
          >
            <Scissors size={14} />
            <span>Downtown &middot; Est. 2019</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl md:text-6xl leading-[1.05] font-semibold mb-6"
          >
            A sharp cut,
            <br />
            <span className="italic font-medium text-brass-light">every time.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-ivory/70 text-lg max-w-md mb-10"
          >
            No walk-in gambles, no rushed clippers. Book a chair with a barber
            who actually listens, and leave looking like you meant it.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex items-center gap-4"
          >
            <a
              href="#book"
              className="bg-brass text-charcoal font-mono text-xs uppercase tracking-widest px-6 py-4 rounded-sm hover:bg-brass-light transition-colors focus-ring"
            >
              Book Your Chair
            </a>
            <a
              href="#services"
              className="font-mono text-xs uppercase tracking-widest text-ivory/70 hover:text-ivory transition-colors focus-ring"
            >
              See Prices →
            </a>
          </motion.div>
        </div>

        <div className="hidden md:block barber-stripe" aria-hidden="true" />
      </div>
    </section>
  );
}
