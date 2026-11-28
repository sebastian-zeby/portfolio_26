import SectionHeader from "./SectionHeader";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative flex w-full flex-col items-start gap-stack-sm overflow-hidden rounded-section-sm bg-charcoal p-4 lg:gap-stack-dt lg:rounded-section-dt lg:p-6"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_15%,rgba(180,141,255,0.2),transparent_55%)]" />

      <SectionHeader index="04" label="Contact" />

      <div className="relative flex w-full flex-col items-center text-white">
        <p className="w-full text-h1 font-sans font-light">Let&apos;s create</p>
        <p className="w-full text-h1 text-center font-sans font-light">
          something great
        </p>
        <p className="w-full text-h1-alt text-right font-serif font-light italic">
          together!
        </p>
      </div>

      <div className="relative flex w-full items-center justify-end gap-8 whitespace-nowrap lg:gap-16">
        <span className="font-mono text-lg tracking-mono text-primary lg:text-2xl">
          E-mail
        </span>
        <a
          href="mailto:hello@n2bad.com"
          className="text-h2 text-right font-sans font-light text-white transition-colors hover:text-primary"
        >
          hello@n2bad.com
        </a>
      </div>
    </section>
  );
}
