import Image from "next/image";

const NAV_LINKS = [
  { index: "01", label: "About", href: "#about" },
  { index: "02", label: "Services", href: "#services" },
  // { index: "03", label: "Work", href: "#work" }, — hidden for now
  { index: "03", label: "Testimonials", href: "#testimonials" },
  { index: "04", label: "Contact", href: "#contact" },
];

export default function Header() {
  return (
    <div className="relative z-20 flex w-full items-center justify-between gap-4 rounded-2xl py-2 drop-shadow-[0_0_8px_rgba(75,36,248,0.15)] lg:p-4">
      <a href="#top" className="flex items-start pt-[3px]">
        <Image
          src="/images/NTB_Logo.png"
          alt="NTB"
          width={358}
          height={64}
          className="h-6 w-auto md:h-8"
          priority
        />
      </a>

      <nav className="hidden items-start gap-4 md:flex lg:gap-8">
        {NAV_LINKS.map((link) => (
          <a
            key={link.index}
            href={link.href}
            className="mix-blend-difference flex items-center gap-1.5 text-white lg:gap-2"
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
