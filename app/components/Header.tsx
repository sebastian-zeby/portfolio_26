"use client";

import Image from "next/image";
import { useState } from "react";

const NAV_LINKS = [
  { index: "01", label: "About", href: "#about" },
  { index: "02", label: "Services", href: "#services" },
  { index: "03", label: "Work", href: "#work" },
  { index: "04", label: "Testimonials", href: "#testimonials" },
  { index: "05", label: "Contact", href: "#contact" },
];

export default function Header() {
  const [language, setLanguage] = useState<"EN" | "DE">("EN");

  return (
    <div className="relative flex w-full items-center justify-between rounded-2xl py-2 drop-shadow-[0_0_8px_rgba(75,36,248,0.15)] lg:p-4">
      <a href="#top" className="flex items-start pt-[3px]">
        <Image
          src="/images/logo-zebyio.svg"
          alt="zebyio"
          width={83}
          height={40}
          className="h-8 w-auto lg:h-10"
          priority
        />
      </a>

      <nav className="hidden items-start gap-8 lg:flex">
        {NAV_LINKS.map((link) => (
          <a
            key={link.index}
            href={link.href}
            className="mix-blend-difference flex items-center gap-2 text-white"
          >
            <span className="font-mono text-xs tracking-mono text-primary">
              / {link.index}
            </span>
            <span className="font-sans text-lg tracking-body">{link.label}</span>
          </a>
        ))}
      </nav>

      <div className="mix-blend-difference flex items-center gap-3 text-white">
        <span className="font-mono text-[10px] tracking-mono text-primary lg:text-xs">
          / Language
        </span>
        <button
          type="button"
          onClick={() => setLanguage("EN")}
          className={`font-sans text-[15px] tracking-body transition-opacity lg:text-lg ${
            language === "EN" ? "opacity-100" : "opacity-40"
          }`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={() => setLanguage("DE")}
          className={`font-sans text-[15px] tracking-body transition-opacity lg:text-lg ${
            language === "DE" ? "opacity-100" : "opacity-40"
          }`}
        >
          DE
        </button>
      </div>
    </div>
  );
}
