"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { index: "01", label: "About", href: "#about" },
  { index: "02", label: "Services", href: "#services" },
  { index: "03", label: "Work", href: "#work" },
  { index: "04", label: "Testimonials", href: "#testimonials" },
  { index: "05", label: "Contact", href: "#contact" },
];

export default function StickyHeader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 top-6 z-50 hidden justify-center transition-all duration-300 lg:flex ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-4 opacity-0"
      }`}
    >
      <nav className="flex items-center gap-8 rounded-pill bg-charcoal px-8 py-4 drop-shadow-[0_0_8px_rgba(75,36,248,0.15)]">
        {NAV_LINKS.map((link) => (
          <a
            key={link.index}
            href={link.href}
            className="flex items-center gap-2 text-white"
          >
            <span className="font-mono text-xs tracking-mono text-primary">
              / {link.index}
            </span>
            <span className="font-sans text-lg tracking-body">{link.label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
