"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

const links = [
  { label: "How it works", href: "#how" },
  { label: "Demo", href: "#demo" },
  { label: "Features", href: "#features" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-cream/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-extrabold lowercase tracking-tight text-ink">
            vela<span className="text-coral">.</span>
          </span>
          <span className="hidden font-mono text-[0.6rem] font-bold uppercase tracking-[0.2em] text-teal sm:inline">
            Travel brain
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-[0.95rem] font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <motion.a
          href="#start"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2, ease: EASE }}
          className="rounded-full bg-coral px-5 py-2.5 font-body text-sm font-semibold text-cream shadow-sm"
        >
          Start free
        </motion.a>
      </nav>
    </motion.header>
  );
}
