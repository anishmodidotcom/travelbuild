"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { demoData, type Vibe, type Who, type Where } from "@/lib/demoData";

const EASE = [0.22, 1, 0.36, 1] as const;

const WHERE: Where[] = ["Paris", "Tokyo", "Bali", "Dubai"];
const WHO: Who[] = ["Solo", "Couple", "Family", "With parents"];
const VIBE: Vibe[] = ["Foodie", "Culture", "Chill", "Packed"];

const THINKING = [
  "Reading your travel DNA",
  "Matching your vibe",
  "Pacing your day",
  "Choosing your spots",
];

type Stage = "picking" | "thinking" | "result";

function Chip({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2, ease: EASE }}
      className={`rounded-full border px-4 py-2 font-body text-sm font-semibold transition-colors ${
        selected
          ? "border-coral bg-coral text-cream"
          : "border-teal/40 bg-card text-teal hover:border-teal"
      }`}
    >
      {label}
    </motion.button>
  );
}

function Row({
  label,
  options,
  value,
  onSelect,
}: {
  label: string;
  options: string[];
  value: string | null;
  onSelect: (v: string) => void;
}) {
  return (
    <div>
      <p className="font-mono text-[0.66rem] font-bold uppercase tracking-[0.2em] text-ink-soft">
        {label}
      </p>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {options.map((opt) => (
          <Chip
            key={opt}
            label={opt}
            selected={value === opt}
            onClick={() => onSelect(opt)}
          />
        ))}
      </div>
    </div>
  );
}

export default function InteractiveDemo() {
  const [stage, setStage] = useState<Stage>("picking");
  const [where, setWhere] = useState<Where | null>(null);
  const [who, setWho] = useState<Who | null>(null);
  const [vibe, setVibe] = useState<Vibe | null>(null);
  const [thinkingStep, setThinkingStep] = useState(0);

  const ready = where && who && vibe;

  useEffect(() => {
    if (stage !== "thinking") return;
    setThinkingStep(0);
    const cycle = setInterval(() => {
      setThinkingStep((s) => (s + 1) % THINKING.length);
    }, 450);
    const done = setTimeout(() => {
      setStage("result");
    }, 1800);
    return () => {
      clearInterval(cycle);
      clearTimeout(done);
    };
  }, [stage]);

  const reset = () => {
    setStage("picking");
  };

  return (
    <section id="demo" className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <p className="eyebrow text-coral">Live demo</p>
        <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-tight tracking-tight text-ink">
          Watch Vela build your day.
        </h2>
        <p className="mt-3 max-w-xl font-body text-lg text-ink-soft">
          Pick a few things. See what a real Vela plan feels like.
        </p>

        <div className="mt-10 overflow-hidden rounded-[24px] border border-line bg-card p-6 card-shadow sm:p-9">
          <AnimatePresence mode="wait">
            {stage === "picking" && (
              <motion.div
                key="picking"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="flex flex-col gap-7"
              >
                <Row
                  label="Where"
                  options={WHERE}
                  value={where}
                  onSelect={(v) => setWhere(v as Where)}
                />
                <Row
                  label="Who"
                  options={WHO}
                  value={who}
                  onSelect={(v) => setWho(v as Who)}
                />
                <Row
                  label="Your vibe"
                  options={VIBE}
                  value={vibe}
                  onSelect={(v) => setVibe(v as Vibe)}
                />

                <motion.button
                  type="button"
                  disabled={!ready}
                  onClick={() => setStage("thinking")}
                  whileHover={ready ? { y: -2 } : undefined}
                  whileTap={ready ? { scale: 0.97 } : undefined}
                  transition={{ duration: 0.2, ease: EASE }}
                  className={`mt-1 w-full rounded-full px-7 py-3.5 font-body font-semibold sm:w-auto sm:self-start sm:px-10 ${
                    ready
                      ? "bg-coral text-cream shadow-sm"
                      : "cursor-not-allowed bg-line text-ink-soft"
                  }`}
                >
                  Build my day
                </motion.button>
              </motion.div>
            )}

            {stage === "thinking" && (
              <motion.div
                key="thinking"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="flex flex-col items-center justify-center gap-6 py-20"
              >
                <div className="flex gap-2.5">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      className="h-3 w-3 rounded-full bg-coral"
                      animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1, 0.85] }}
                      transition={{
                        duration: 0.9,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: d * 0.18,
                      }}
                    />
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={thinkingStep}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="font-mono text-sm uppercase tracking-[0.16em] text-ink-soft"
                  >
                    {THINKING[thinkingStep]}
                  </motion.p>
                </AnimatePresence>
              </motion.div>
            )}

            {stage === "result" && where && who && vibe && (
              <Result
                key="result"
                where={where}
                who={who}
                vibe={vibe}
                onRetry={reset}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Result({
  where,
  who,
  vibe,
  onRetry,
}: {
  where: Where;
  who: Who;
  vibe: Vibe;
  onRetry: () => void;
}) {
  const plan = demoData[vibe];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
        Your day in {where}
      </h3>
      <p className="mt-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-teal">
        Tuned for: {who} who love {vibe}
      </p>

      {/* Timeline */}
      <div className="relative mt-8 pl-7">
        <motion.span
          className="absolute left-[7px] top-1 w-px bg-teal"
          initial={{ height: 0 }}
          animate={{ height: "calc(100% - 0.5rem)" }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
        />
        <div className="flex flex-col gap-7">
          {plan.blocks.map((block, i) => {
            const whoTag = block.whoTag?.[who];
            return (
              <motion.div
                key={block.time}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  ease: EASE,
                  delay: 0.25 + i * 0.16,
                }}
                className="relative"
              >
                <span className="absolute -left-7 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-cream bg-teal" />
                <span className="inline-block rounded-full bg-sky px-3 py-1 font-mono text-[0.66rem] font-bold text-ink">
                  {block.time}
                </span>
                <h4 className="mt-2 font-display text-lg font-semibold text-ink">
                  {block.title}
                </h4>
                <p className="mt-1 font-body text-[0.96rem] text-ink-soft">
                  {block.desc}
                </p>
                <p className="mt-1.5 font-body text-[0.9rem] italic text-teal">
                  Why this is you: {block.why}
                </p>
                {whoTag && (
                  <span className="mt-2 inline-block rounded-full border border-gold/50 bg-gold/15 px-3 py-1 font-body text-xs font-semibold text-ink">
                    {whoTag}
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Buddy nudge */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.25 + plan.blocks.length * 0.16 }}
        className="mt-8 rounded-2xl bg-blush p-5"
      >
        <span className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.22em] text-coral">
          Vela
        </span>
        <p className="mt-1.5 font-body text-[0.96rem] text-ink">{plan.buddy}</p>
      </motion.div>

      {/* Actions */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <motion.button
          type="button"
          onClick={onRetry}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2, ease: EASE }}
          className="rounded-full border border-teal/50 px-6 py-3 font-body font-semibold text-teal"
        >
          Try another vibe
        </motion.button>
        <motion.a
          href="#start"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2, ease: EASE }}
          className="rounded-full bg-coral px-6 py-3 text-center font-body font-semibold text-cream shadow-sm"
        >
          Build my real trip
        </motion.a>
      </div>
    </motion.div>
  );
}
