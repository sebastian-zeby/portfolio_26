import Image from "next/image";
import SectionHeader from "./SectionHeader";
import SectionTitle from "./SectionTitle";

export default function About() {
  return (
    <section
      id="about"
      className="relative flex w-full flex-col items-start gap-stack-sm overflow-hidden rounded-section-sm bg-charcoal p-4 lg:gap-stack-dt lg:rounded-section-dt lg:p-6"
    >
      <Image
        src="/images/about-bg-image.png"
        alt=""
        width={3360}
        height={350}
        unoptimized
        className="pointer-events-none absolute left-0 top-0 h-auto w-full"
      />

      <div className="relative flex w-full flex-col gap-10 lg:gap-20">
        <SectionHeader index="01" label="About" />
        <SectionTitle start="About" end="Me" />
      </div>

      <p className="relative w-full text-body-l text-white md:ml-auto md:w-[70%] lg:ml-auto lg:w-auto lg:max-w-[803px]">
        <span>
          I design digital experiences that bridge the gap between{" "}
        </span>
        <span className="font-serif text-body-l-alt italic text-primary">
          premium aesthetics
        </span>
        <span> and measurable </span>
        <span className="font-serif text-body-l-alt italic text-primary">
          business growth
        </span>
        <span>
          . With over a decade of design leadership, I don’t just shape
          visuals—I bring deep strategic intuition to the table. I actively
          collaborate on your core product mechanics, leveraging my
          experience to challenge assumptions and elevate the product itself.
        </span>
      </p>
    </section>
  );
}
