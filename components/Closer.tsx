"use client";

import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Closer() {
  const reduce = useReducedMotion();

  return (
    <section id="start" className="px-5 py-24 sm:px-8 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-[24px] bg-blush px-6 py-16 text-center sm:px-12 sm:py-20"
      >
        {/* Drifting blob accent */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className={`absolute -right-16 -top-16 h-72 w-72 rounded-full bg-coral blur-[80px] ${
              reduce ? "" : "blob-a"
            }`}
            style={{ opacity: 0.2 }}
          />
          <div
            className={`absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-gold blur-[80px] ${
              reduce ? "" : "blob-c"
            }`}
            style={{ opacity: 0.18 }}
          />
        </div>

        <div className="relative z-10">
          <h2 className="mx-auto max-w-2xl font-display text-[clamp(2rem,4.8vw,3.4rem)] font-extrabold leading-tight tracking-tight text-ink">
            Your first trip should feel like your tenth.
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] font-body text-lg text-ink-soft">
            Most first time travelers spend the whole trip worried about getting
            it wrong. Vela takes the fear out and puts the wonder back. Tell it
            who you are. It handles the rest.
          </p>

          <motion.a
            href="#top"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="mt-8 inline-block rounded-full bg-coral px-9 py-4 font-body text-lg font-semibold text-cream shadow-sm"
          >
            Start your trip with Vela
          </motion.a>

          <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-soft">
            Free to start. No travel experience required.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
