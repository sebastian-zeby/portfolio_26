import Image from "next/image";
import Header from "./Header";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex h-[clamp(560px,88svh,880px)] w-full flex-col items-center rounded-section-sm bg-charcoal px-4 pt-4 pb-8 lg:h-[clamp(640px,92svh,960px)] lg:rounded-section-dt lg:px-6 lg:pt-6 lg:pb-20"
    >
      <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
        <Image
          src="/images/hero-bg-mobile.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-105 object-cover lg:hidden"
        />
        <Image
          src="/images/hero-bg-desktop.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden scale-105 object-cover lg:block"
        />
      </div>

      <Header />

      <div className="relative flex min-h-0 w-full flex-1 flex-col justify-end text-white">
        <div className="flex w-full flex-col lg:hidden">
          <p className="text-h1 text-right font-sans font-light">
            Product Design is
          </p>
          <p className="text-h1 font-sans font-light">not just a job,</p>
          <p className="text-h1-alt text-right font-serif font-light italic">
            it&apos;s a way
            <br />
            of life.
          </p>
        </div>

        <div className="hidden w-full flex-col lg:flex">
          <p className="text-h1 text-center font-sans font-light">
            Product Design is
          </p>
          <p className="text-h1 font-sans font-light whitespace-pre">
            {"      not just a job,"}
          </p>
          <p className="text-h1-alt text-right font-serif font-light italic">
            it&apos;s a way of life.
          </p>
        </div>
      </div>
    </section>
  );
}
