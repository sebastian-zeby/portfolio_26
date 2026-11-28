import Image from "next/image";
import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Legal notice", href: "/legal-notice" },
  { label: "Privacy policy", href: "/privacy" },
  { label: "Cookies policy", href: "/cookies" },
  { label: "Terms of use", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="flex w-full flex-col items-start gap-20 rounded-section-sm bg-primary p-4 lg:rounded-section-dt lg:p-6">
      <div className="flex w-full flex-col items-start gap-2">
        <div className="flex w-full items-start rounded-[3px] opacity-20">
          <div className="h-4 w-px shrink-0 rounded-b-[5px] bg-charcoal lg:h-6" />
          <div className="h-px min-w-px flex-1 bg-charcoal" />
          <div className="h-4 w-px shrink-0 rounded-b-[5px] bg-charcoal lg:h-6" />
        </div>

        <div className="flex w-full flex-wrap items-center justify-between gap-4 whitespace-nowrap">
          <span className="font-mono text-xs tracking-mono text-charcoal lg:text-base">
            ©2026 All Rights Reserved - NotTooBad OÜ
          </span>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-sans text-[15px] tracking-body text-charcoal underline underline-offset-4 lg:text-lg"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="relative aspect-[3264/1666] w-full">
        <Image
          src="/images/NTB_Logo_Footer.png"
          alt="NTB"
          fill
          className="object-contain brightness-0"
        />
      </div>
    </footer>
  );
}
