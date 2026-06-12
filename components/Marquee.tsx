"use client";

const destinations = [
  "Paris",
  "Tokyo",
  "Bali",
  "Dubai",
  "Singapore",
  "Bangkok",
  "London",
  "Istanbul",
  "Vietnam",
  "Switzerland",
  "Bhutan",
  "Georgia",
];

export default function Marquee() {
  const items = [...destinations, ...destinations];
  return (
    <div className="marquee-pause overflow-hidden border-y border-line bg-sky py-5">
      <div className="marquee-track">
        {items.map((place, i) => (
          <div key={`${place}-${i}`} className="flex items-center">
            <span className="px-6 font-display text-xl font-semibold text-ink sm:text-2xl">
              {place}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-coral" />
          </div>
        ))}
      </div>
    </div>
  );
}
