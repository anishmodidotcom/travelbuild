const columns = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how" },
      { label: "Demo", href: "#demo" },
      { label: "Features", href: "#features" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-cream px-5 py-14 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-10 md:flex-row">
        <div className="max-w-xs">
          <span className="font-display text-2xl font-extrabold lowercase tracking-tight text-ink">
            vela<span className="text-coral">.</span>
          </span>
          <p className="mt-3 font-body italic text-ink-soft">
            Tell us who you are. We will hand you the world.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[0.66rem] font-bold uppercase tracking-[0.18em] text-ink">
                {col.title}
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-body text-sm text-ink-soft transition-colors hover:text-coral"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-line pt-6">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ink-soft">
          Made for travelers. Vela 2026.
        </p>
      </div>
    </footer>
  );
}
