"use client";

import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

const steps = [
  {
    num: "01",
    badge: "bg-coral text-cream",
    title: "It learns you",
    body: "Answer a few quick questions. Vela reads your pace, your taste, your budget, and what makes you light up, then builds your travel DNA.",
  },
  {
    num: "02",
    badge: "bg-teal text-cream",
    title: "It plans everything",
    body: "Visas, flights, money, packing, and a day by day plan in three hour chunks. Every slot gives you options matched to you, not a generic checklist.",
  },
  {
    num: "03",
    badge: "bg-gold text-ink",
    title: "It travels with you",
    body: "On the ground, Vela knows where you are and what you love. It tells you what to do next, what to order, and how to blend in like a local.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: EASE }}
          className="eyebrow text-teal"
        >
          How it works
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.06 }}
          className="mt-3 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-tight tracking-tight text-ink"
        >
          Three steps. Zero guesswork.
        </motion.h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: EASE, delay: i * 0.12 }}
              whileHover={{ y: -4 }}
              className="group rounded-3xl border border-line bg-card p-7 card-shadow transition-shadow hover:shadow-[0_18px_40px_rgba(27,23,20,0.12)]"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full font-mono text-sm font-bold ${step.badge}`}
              >
                {step.num}
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-2.5 font-body text-[0.98rem] text-ink-soft">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
