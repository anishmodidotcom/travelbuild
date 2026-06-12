"use client";

import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

const features = [
  {
    accent: "bg-coral",
    title: "Made for Indian travelers",
    body: "Veg and Jain food sorted abroad. Visa and money worries handled. Local customs taught gently, so you travel with confidence and grace, not confusion.",
  },
  {
    accent: "bg-teal",
    title: "One trip, planned for each of you",
    body: "The whole family shares one itinerary, but everyone gets their own version. The right pace for your parents. The right nights out for you.",
  },
  {
    accent: "bg-gold",
    title: "A buddy in your pocket",
    body: "Vela guides you in the moment. What is this place, what should I order, is this price fair, what do locals do here. Quiet nudges, right when you need them.",
  },
  {
    accent: "bg-ink",
    title: "It grows you, not just sightsees",
    body: "Vela nudges you toward experiences you would love but would never find alone. You come home having actually met the place.",
  },
];

export default function Features() {
  return (
    <section id="features" className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: EASE }}
          className="eyebrow text-teal"
        >
          Why Vela
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.06 }}
          className="mt-3 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-tight tracking-tight text-ink"
        >
          Not another itinerary app.
        </motion.h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: EASE, delay: (i % 2) * 0.1 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-line bg-card p-7 card-shadow transition-shadow hover:shadow-[0_18px_40px_rgba(27,23,20,0.12)]"
            >
              <span className={`block h-9 w-9 rounded-lg ${f.accent}`} />
              <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                {f.title}
              </h3>
              <p className="mt-2.5 font-body text-[0.98rem] text-ink-soft">
                {f.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
