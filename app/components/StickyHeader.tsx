"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { index: "01", label: "About", href: "#about" },
  { index: "02", label: "Services", href: "#services" },
  // { index: "03", label: "Work", href: "#work" }, — hidden for now
  { index: "03", label: "Testimonials", href: "#testimonials" },
  { index: "04", label: "Contact", href: "#contact" },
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
      className={`fixed inset-x-0 top-6 z-50 hidden justify-center transition-all duration-300 md:flex ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-4 opacity-0"
      }`}
    >
      <nav className="flex items-center gap-4 rounded-pill bg-charcoal px-4 py-2.5 drop-shadow-[0_0_8px_rgba(75,36,248,0.15)] lg:gap-8 lg:px-8 lg:py-4">
        {NAV_LINKS.map((link) => (
          <a
            key={link.index}
            href={link.href}
            className="flex items-center gap-1.5 text-white lg:gap-2"
          >
            <span className="font-mono text-[10px] tracking-mono text-primary lg:text-xs">
              / {link.index}
            </span>
            <span className="font-sans text-sm tracking-body lg:text-lg">
              {link.label}
            </span>
          </a>
        ))}
      </nav>
    </div>
  );
}
