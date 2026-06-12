"use client";

import { useEffect, useState } from "react";

export type PhoneScreen = "A" | "B" | "C";

type PhoneFrameProps = {
  screen?: PhoneScreen;
  autoCycle?: boolean;
  cycleMs?: number;
  onScreenChange?: (screen: PhoneScreen) => void;
};

const ORDER: PhoneScreen[] = ["A", "B", "C"];

export default function PhoneFrame({
  screen,
  autoCycle = false,
  cycleMs = 2800,
  onScreenChange,
}: PhoneFrameProps) {
  const [internal, setInternal] = useState<PhoneScreen>("A");
  const active = screen ?? internal;

  useEffect(() => {
    if (!autoCycle) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => {
      setInternal((prev) => {
        const next = ORDER[(ORDER.indexOf(prev) + 1) % ORDER.length];
        onScreenChange?.(next);
        return next;
      });
    }, cycleMs);
    return () => clearInterval(id);
  }, [autoCycle, cycleMs, onScreenChange]);

  return (
    <div className="relative mx-auto w-[270px] select-none sm:w-[300px]">
      {/* Bezel */}
      <div className="relative rounded-[40px] bg-ink p-3 card-shadow-strong">
        {/* Notch */}
        <div className="absolute left-1/2 top-3 z-20 h-6 w-28 -translate-x-1/2 rounded-b-2xl bg-ink" />
        {/* Screen */}
        <div className="relative h-[560px] overflow-hidden rounded-[30px] bg-cream">
          {active === "A" && <ScreenOnboarding />}
          {active === "B" && <ScreenPlan />}
          {active === "C" && <ScreenLive />}
        </div>
      </div>
    </div>
  );
}

function MonoTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.22em] text-teal">
      {children}
    </span>
  );
}

function ScreenOnboarding() {
  const options = [
    "Just me",
    "Me and my partner",
    "Family with kids",
    "With my parents",
  ];
  const selected = 2;
  return (
    <div className="flex h-full flex-col px-5 pb-5 pt-9">
      <div className="flex items-center justify-between">
        <MonoTag>Vela</MonoTag>
        <div className="flex gap-1.5">
          {[0, 1, 2, 3].map((d) => (
            <span
              key={d}
              className={`h-1.5 rounded-full transition-all ${
                d === 1 ? "w-4 bg-coral" : "w-1.5 bg-line"
              }`}
            />
          ))}
        </div>
      </div>

      <h3 className="mt-7 font-display text-[1.35rem] font-semibold leading-snug text-ink">
        Who is traveling?
      </h3>

      <div className="mt-5 flex flex-col gap-2.5">
        {options.map((opt, i) => (
          <div
            key={opt}
            className={`rounded-xl border px-4 py-3 font-body text-sm font-medium ${
              i === selected
                ? "border-coral bg-coral text-cream"
                : "border-line bg-card text-ink"
            }`}
          >
            {opt}
          </div>
        ))}
      </div>

      <div className="mt-auto">
        <div className="rounded-full bg-coral py-3 text-center font-body text-sm font-semibold text-cream">
          Next
        </div>
      </div>
    </div>
  );
}

function ScreenPlan() {
  const items = [
    { time: "8:30", title: "Tsukiji breakfast walk" },
    { time: "12:00", title: "Old town temples, slow pace" },
    { time: "7:00", title: "Izakaya dinner, veg friendly picks" },
  ];
  return (
    <div className="flex h-full flex-col px-5 pb-5 pt-9">
      <MonoTag>Vela</MonoTag>
      <h3 className="mt-3 font-display text-[1.35rem] font-semibold leading-tight text-ink">
        Tokyo, Day 2
      </h3>
      <span className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-soft">
        personalized for Aanya
      </span>

      <div className="relative mt-5 flex flex-col gap-4 pl-4">
        <span className="absolute left-[3px] top-2 bottom-2 w-px bg-teal/40" />
        {items.map((it) => (
          <div key={it.time} className="relative">
            <span className="absolute -left-4 top-1.5 h-2 w-2 rounded-full bg-teal" />
            <span className="inline-block rounded-full bg-sky px-2.5 py-0.5 font-mono text-[0.6rem] font-bold text-ink">
              {it.time}
            </span>
            <p className="mt-1.5 font-body text-[0.85rem] font-medium leading-snug text-ink">
              {it.title}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-auto">
        <span className="inline-block rounded-full border border-teal/40 bg-teal/10 px-3 py-1.5 font-body text-xs font-semibold text-teal">
          shared with 3 travelers
        </span>
      </div>
    </div>
  );
}

function ScreenLive() {
  return (
    <div className="relative flex h-full flex-col">
      {/* Faux map */}
      <div className="relative flex-1 bg-gradient-to-br from-teal/30 via-sky to-sky">
        <div className="absolute left-5 top-9 flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
          </span>
          <span className="font-mono text-[0.6rem] font-bold uppercase tracking-[0.2em] text-teal">
            Live
          </span>
        </div>

        {/* faint route lines */}
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          <path
            d="M20 120 Q 120 60 180 180 T 260 320"
            fill="none"
            stroke="#0F8B8D"
            strokeOpacity="0.25"
            strokeWidth="3"
            strokeDasharray="2 8"
            strokeLinecap="round"
          />
        </svg>

        {/* Location pin */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <svg width="34" height="44" viewBox="0 0 34 44" fill="none">
            <path
              d="M17 0C7.6 0 0 7.6 0 17c0 12 17 27 17 27s17-15 17-27C34 7.6 26.4 0 17 0Z"
              fill="#FF5A36"
            />
            <circle cx="17" cy="17" r="6" fill="#FDF6EC" />
          </svg>
        </div>
      </div>

      {/* Buddy bubble */}
      <div className="px-4 pb-5">
        <div className="rounded-2xl bg-blush p-4">
          <MonoTag>Vela</MonoTag>
          <p className="mt-1.5 font-body text-[0.82rem] leading-snug text-ink">
            You are 3 minutes from Senso-ji. It is calmest before 9 AM. Want the
            quiet route in.
          </p>
        </div>
      </div>
    </div>
  );
}
