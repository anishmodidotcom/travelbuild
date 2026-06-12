"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type Stat = {
  value: string;
  caption: string;
  count?: number;
};

const stats: Stat[] = [
  { value: "5", count: 5, caption: "Questions to start" },
  { value: "3 hr", caption: "Planned in precise chunks" },
  { value: "1", count: 1, caption: "Plan, personalized per person" },
  { value: "24/7", caption: "Real time guide on the ground" },
];

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1,
      ease: EASE,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, reduce]);

  return <span ref={ref}>{display}</span>;
}

export default function StatBar() {
  return (
    <section className="bg-teal px-5 py-16 sm:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 md:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.caption}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: EASE, delay: i * 0.08 }}
            className={`px-4 text-center md:text-left ${
              i !== 0 ? "md:border-l md:border-cream/25" : ""
            }`}
          >
            <p className="font-display text-4xl font-extrabold text-cream sm:text-5xl">
              {stat.count !== undefined ? <Counter to={stat.count} /> : stat.value}
            </p>
            <p className="mt-2 font-mono text-[0.66rem] font-bold uppercase tracking-[0.16em] text-cream/80">
              {stat.caption}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
