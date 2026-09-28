"use client";

import { createRef, useState } from "react";

import { StackedCardReveal } from "./motion/StackedCardReveal";
import SectionHeader from "./SectionHeader";
import SectionTitle from "./SectionTitle";

const SERVICES = [
  {
    index: "02.1",
    title: "Digital Product & UX/UI Design",
    description:
      "End-to-end digital design with no boundaries. We design digital experiences across any platform, medium, or industry—from complex software architectures, SaaS platforms, and mobile apps to premium e-commerce storefronts, high-converting landing pages, and comprehensive design systems. No matter the product, we translate user needs into intuitive, pixel-perfect, and highly scalable interfaces.",
    items: [
      "Web & Mobile Applications",
      "SaaS & Complex Software",
      "E-Commerce Storefronts",
      "High-Conversion Landing Pages",
      "Scalable Design Systems",
    ],
  },
  {
    index: "02.2",
    title: "Brand Identity & Visual Communication",
    description:
      "Holistic graphic design backed by over a decade of industry expertise. We build cohesive visual ecosystems that elevate companies across all touchpoints. From initial logo creation and full corporate branding to high-end investor pitch decks, corporate print materials, and high-performing social media ad creatives. We deliver a unified, premium aesthetic that commands attention.",
    items: [
      "Brand Strategy & Logos",
      "Corporate Identity (CI)",
      "Pitch Decks & Presentations",
      "Print & Marketing Materials",
      "Social Media & Ad Creatives",
    ],
  },
  {
    index: "02.3",
    title: "Design-to-Code & Low-Code Production",
    description:
      "Bringing custom designs to life as fully functional, production-ready products. We bridge the traditional gap between design and engineering by building web applications and MVPs from scratch. Utilizing advanced low-code environments, we implement custom database structures, logic workflows, and integrations, delivering a seamless, live product without compromising a single pixel of design.",
    items: [
      "Design-to-Code Workflows",
      "MVP & Web App Development",
      "Database Architecture & Logic",
      "Fully Responsive Deployment",
      "Custom Web Infrastructure",
    ],
  },
];

export default function Services() {
  const [cardRefs] = useState(() =>
    SERVICES.map(() => createRef<HTMLDivElement>()),
  );

  return (
    <section
      id="services"
      className="flex w-full flex-col items-start gap-stack-sm rounded-section-sm bg-charcoal p-4 lg:gap-stack-dt lg:rounded-section-dt lg:p-6"
    >
      <div className="flex w-full flex-col gap-10 lg:gap-20">
        <SectionHeader index="02" label="Services" />
        <SectionTitle start="Core" end="Capabilities" />
      </div>

      <div className="flex w-full flex-col gap-6">
        {SERVICES.map((service, index) => (
          <StackedCardReveal
            key={service.index}
            cardRef={cardRefs[index]}
            prevRef={index > 0 ? cardRefs[index - 1] : null}
            style={{ "--stack-i": index } as React.CSSProperties}
            className="service-card flex w-full flex-col gap-10 rounded-section-dt bg-black p-4 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:p-12"
          >
            <div className="flex flex-col gap-6 lg:max-w-[45%] lg:flex-row lg:gap-10">
              <span className="shrink-0 font-mono text-2xl tracking-mono text-primary">
                / {service.index}
              </span>
              <div className="flex flex-col gap-20 lg:gap-32">
                <p className="text-body-l text-white">{service.title}</p>
                <p className="text-body-m text-white/40">
                  {service.description}
                </p>
              </div>
            </div>

            <ul className="flex w-full flex-col lg:w-[23%] lg:shrink-0">
              {service.items.map((item) => (
                <li
                  key={item}
                  className="border-b border-dashed border-white/[0.16] py-2.5 text-body-m text-white"
                >
                  {item}
                </li>
              ))}
            </ul>
          </StackedCardReveal>
        ))}
      </div>
    </section>
  );
}
