import SectionHeader from "./SectionHeader";
import SectionTitle from "./SectionTitle";

const TESTIMONIALS = [
  {
    quote:
      "„Basti's creative Work perfectly complements our analytical and conceptual work. The simple ping pong of creative ideas and execution works very efficiently and creates even more value to our projects. Basti is incredibly fast, responsible and at the same time very accurate. It's a lot of fun working with him.“",
    author: "Johannes Altmann, CEO of Shoplupe & Pinops",
  },
  {
    quote:
      "„Dealing with digital business for more than 20 years on both sides – agency & industry – Becks has been the UX constant for many of these years in various projects. Always reliable, ahead of time and fun to work with.“",
    author: "Dr. Tina Severa, Head of Digital Health",
  },
  {
    quote:
      "„Outstanding design expertise, absolute reliability, and remarkable proactivity. Sebastian consistently delivers highest-quality results that regularly exceed expectations. His work has been to our complete and unreserved satisfaction.“",
    author: "Sebastian Hermans, CEO 120 Ventures GmbH",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="flex w-full flex-col items-start gap-stack-sm rounded-section-sm bg-charcoal p-4 lg:gap-stack-dt lg:rounded-section-dt lg:p-6"
    >
      <div className="flex w-full flex-col gap-10 lg:gap-20">
        <SectionHeader index="04" label="Testimonials" />
        <SectionTitle start="Client" end="Feedback" />
      </div>

      <div className="testimonials-scroll flex w-full gap-4 overflow-x-auto lg:gap-4">
        {TESTIMONIALS.map((testimonial) => (
          <div
            key={testimonial.author}
            className="flex w-[280px] shrink-0 flex-col gap-16 rounded-panel bg-white/[0.08] px-6 pt-10 pb-6 lg:w-auto lg:flex-1 lg:shrink"
          >
            <svg
              width="36"
              height="28"
              viewBox="0 0 36 28"
              fill="none"
              className="text-primary"
            >
              <path
                d="M15.2 0L9.6 12.6H15.2V28H0V13.4L6.4 0H15.2ZM36 0L30.4 12.6H36V28H20.8V13.4L27.2 0H36Z"
                fill="currentColor"
              />
            </svg>

            <div className="flex flex-col gap-6">
              <p className="text-body-m text-white">{testimonial.quote}</p>
              <p className="font-mono text-sm tracking-mono text-white/40">
                {testimonial.author}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
