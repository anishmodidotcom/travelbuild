"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import PhoneFrame from "./PhoneFrame";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pt-36"
    >
      {/* Drifting blob mesh */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className={`absolute -left-20 top-10 h-[420px] w-[420px] rounded-full bg-coral blur-[90px] ${
            reduce ? "" : "blob-a"
          }`}
          style={{ opacity: 0.18 }}
        />
        <div
          className={`absolute right-0 top-40 h-[380px] w-[380px] rounded-full bg-gold blur-[90px] ${
            reduce ? "" : "blob-b"
          }`}
          style={{ opacity: 0.18 }}
        />
        <div
          className={`absolute left-1/3 top-72 h-[440px] w-[440px] rounded-full bg-teal blur-[100px] ${
            reduce ? "" : "blob-c"
          }`}
          style={{ opacity: 0.16 }}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="eyebrow text-teal"
          >
            Your personal travel brain
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.06 }}
            className="mt-4 font-display text-[clamp(2.6rem,7vw,5rem)] font-extrabold leading-[1.02] tracking-tight text-ink"
          >
            Travel like <span className="text-coral">you&apos;ve</span> been there
            before.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.14 }}
            className="mx-auto mt-5 max-w-[540px] font-body text-lg text-ink-soft lg:mx-0"
          >
            Vela learns who you are, then plans your whole trip and guides you
            through it in real time. Built for first time travelers who want to
            feel like locals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.22 }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <motion.a
              href="#demo"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="w-full rounded-full bg-coral px-7 py-3.5 text-center font-body font-semibold text-cream shadow-sm sm:w-auto"
            >
              Build my trip
            </motion.a>
            <motion.a
              href="#how"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="w-full rounded-full border border-teal/50 px-7 py-3.5 text-center font-body font-semibold text-teal sm:w-auto"
            >
              See how it works
            </motion.a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.32 }}
            className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-soft"
          >
            No travel experience needed. Just tell us who you are.
          </motion.p>
        </div>

        {/* Phone */}
        <motion.div
          style={{ y: phoneY }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
          className="flex justify-center lg:justify-end"
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -14, 0] }}
            transition={
              reduce
                ? undefined
                : { duration: 5, ease: "easeInOut", repeat: Infinity }
            }
          >
            <PhoneFrame screen="B" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
