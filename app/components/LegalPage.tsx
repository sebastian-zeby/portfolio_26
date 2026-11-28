import Image from "next/image";
import Link from "next/link";

import Footer from "./Footer";

/**
 * Shared shell for the legal pages (legal notice, privacy, cookies, terms).
 * Reuses the homepage's section card, type tokens and footer so the pages
 * read as part of the same site, just calmer: one column, body-sized text.
 */
export default function LegalPage({
  label,
  title,
  titleAlt,
  updated,
  children,
}: {
  label: string;
  title: string;
  titleAlt: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex w-full flex-1 flex-col gap-2 bg-white p-gutter-sm md:p-gutter-dt">
      <section className="relative flex w-full flex-col gap-16 overflow-hidden rounded-section-sm bg-charcoal p-4 lg:gap-24 lg:rounded-section-dt lg:p-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(180,141,255,0.16),transparent_55%)]" />

        <div className="relative flex w-full items-center justify-between gap-4 py-2 lg:p-4">
          <Link href="/" className="flex items-start pt-[3px]">
            <Image
              src="/images/NTB_Logo.png"
              alt="NTB — back to homepage"
              width={358}
              height={64}
              className="h-6 w-auto md:h-8"
              priority
            />
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1.5 text-white transition-colors hover:text-primary lg:gap-2"
          >
            <span className="font-mono text-[10px] tracking-mono text-primary lg:text-xs">
              ←
            </span>
            <span className="font-sans text-sm tracking-body lg:text-lg">
              Back to home
            </span>
          </Link>
        </div>

        <div className="relative flex w-full flex-col gap-2">
          <div className="flex w-full items-start rounded-[3px] opacity-20">
            <div className="h-4 w-px shrink-0 rounded-b-[5px] bg-white lg:h-6" />
            <div className="h-px min-w-px flex-1 bg-white" />
            <div className="h-4 w-px shrink-0 rounded-b-[5px] bg-white lg:h-6" />
          </div>
          <div className="flex w-full items-center justify-between gap-4">
            <span className="font-mono text-xs tracking-mono text-primary lg:text-base">
              / Legal
            </span>
            <span className="font-sans text-[15px] tracking-body text-white lg:text-lg">
              {label}
            </span>
          </div>
        </div>

        <h1 className="relative flex flex-col text-white">
          <span className="text-h2 font-sans font-light">{title}</span>
          <span className="text-h2-alt font-serif font-light italic lg:pl-[12vw]">
            {titleAlt}
          </span>
        </h1>

        <div className="legal-prose relative w-full max-w-[760px] self-end pb-8 lg:pb-16">
          <p className="legal-updated">Last updated: {updated}</p>
          {children}
        </div>
      </section>

      <Footer />
    </div>
  );
}
