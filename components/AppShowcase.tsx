"use client";

import { useState } from "react";
import { motion } from "motion/react";
import PhoneFrame, { type PhoneScreen } from "./PhoneFrame";

const EASE = [0.22, 1, 0.36, 1] as const;

const rows: { screen: PhoneScreen; label: string; desc: string }[] = [
  {
    screen: "A",
    label: "Onboarding",
    desc: "A few warm questions build your travel DNA.",
  },
  {
    screen: "B",
    label: "Your plan",
    desc: "A day by day itinerary, personalized for each traveler.",
  },
  {
    screen: "C",
    label: "Live guide",
    desc: "Quiet nudges on the ground, right when you need them.",
  },
];

export default function AppShowcase() {
  const [active, setActive] = useState<PhoneScreen>("A");

  return (
    <section className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Phone (alternated to the left of text vs hero) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="order-1 flex justify-center lg:order-none"
        >
          <PhoneFrame autoCycle onScreenChange={setActive} cycleMs={2800} />
        </motion.div>

        {/* Copy + labels */}
        <div className="order-2 lg:order-none">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="eyebrow text-coral"
          >
            The app
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.06 }}
            className="mt-3 font-display text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-tight tracking-tight text-ink"
          >
            The whole journey, in one place.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.12 }}
            className="mt-3 max-w-md font-body text-lg text-ink-soft"
          >
            From the first question to your last evening abroad, Vela is with you.
          </motion.p>

          <div className="mt-8 flex flex-col gap-3">
            {rows.map((row) => {
              const isActive = row.screen === active;
              return (
                <div
                  key={row.screen}
                  className={`flex items-start gap-3 rounded-2xl border p-4 transition-colors ${
                    isActive
                      ? "border-coral/40 bg-blush/40"
                      : "border-line bg-card"
                  }`}
                >
                  <span
                    className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                      isActive ? "bg-coral" : "bg-line"
                    }`}
                  />
                  <div>
                    <p
                      className={`font-display text-base font-semibold ${
                        isActive ? "text-ink" : "text-ink-soft"
                      }`}
                    >
                      {row.label}
                    </p>
                    <p className="font-body text-sm text-ink-soft">{row.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
