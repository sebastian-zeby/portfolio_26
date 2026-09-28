"use client";

import { useState } from "react";
import SectionHeader from "./SectionHeader";
import SectionTitle from "./SectionTitle";

type Project = {
  year: string;
  name: string;
};

type Tab = {
  id: string;
  label: string;
  descriptionTitle: string;
  descriptionBody: string;
  projects: Project[];
};

const TABS: Tab[] = [
  {
    id: "ventures",
    label: "Ventures",
    descriptionTitle:
      "Created over the past two years within a fast-paced Venture Studio ecosystem.",
    descriptionBody:
      "These projects showcase a data-driven, design-led validation workflow. Taking raw startup concepts, we conducted target audience research, established cohesive corporate identities (CI), and designed high-conversion performance landing pages to live-test market demand. By evaluating real user behavior and uncovering what the customer truly needs, we iterated rapidly to transform validated insights into polished, market-ready MVPs.",
    projects: [
      { year: "2026", name: "Junnto — The Voice AI Damage Claim Advisor" },
      { year: "2026", name: "Lumio — AI-Powered Energy Tariff Switching" },
      { year: "2025", name: "Pinlane — Smart Parking Marketplace for Cities" },
      { year: "2025", name: "Havelo — On-Demand Home Repair Concierge" },
      { year: "2025", name: "Kindra — Personalized Postnatal Care Platform" },
    ],
  },
  {
    id: "ecommerce",
    label: "E-Commerce",
    descriptionTitle:
      "Premium storefronts built to convert, not just look good.",
    descriptionBody:
      "Five e-commerce builds spanning DTC skincare, specialty coffee, and modular furniture. Each project combines a distinct brand aesthetic with conversion-focused UX — from PDP structure and checkout flow to post-purchase upsell — resulting in measurable lifts in add-to-cart rate and average order value.",
    projects: [
      { year: "2026", name: "Nordhaus — Modular Furniture Storefront" },
      { year: "2025", name: "Bloome — Clean Skincare Direct-to-Consumer Shop" },
      { year: "2025", name: "Rost & Co. — Specialty Coffee Subscription Store" },
      { year: "2025", name: "Veloura — Premium Activewear Flagship Store" },
      { year: "2024", name: "Kernpunkt — B2B Hardware Ordering Platform" },
    ],
  },
  {
    id: "branding",
    label: "Branding & Communication",
    descriptionTitle:
      "Visual identities that hold up across every touchpoint.",
    descriptionBody:
      "A collection of brand identity and communication projects — from ground-up logo and CI systems to investor pitch decks and campaign creative. Each engagement balances strategic positioning with a distinctive visual language that stays consistent from business card to billboard.",
    projects: [
      { year: "2026", name: "Amber & Oak — Corporate Identity for a Hospitality Group" },
      { year: "2025", name: "Solvent Capital — Investor Pitch Deck & Brand System" },
      { year: "2025", name: "Nordwind Energie — Rebrand & Campaign Creative" },
      { year: "2024", name: "Studio Fabrik — Logo & Print Collateral" },
      { year: "2024", name: "Reframe Health — Social Media Ad Campaign" },
    ],
  },
];

export default function Work() {
  const [activeTabId, setActiveTabId] = useState(TABS[0].id);
  const activeTab = TABS.find((tab) => tab.id === activeTabId) ?? TABS[0];

  return (
    <section
      id="work"
      className="flex w-full flex-col items-start gap-stack-sm rounded-section-sm bg-charcoal p-4 lg:gap-stack-dt lg:rounded-section-dt lg:p-6"
    >
      <div className="flex w-full flex-col gap-10 lg:gap-20">
        <SectionHeader index="03" label="Work" />
        <SectionTitle start="Featured" end="Work" />
      </div>

      <div className="flex w-full flex-col gap-20">
        <div className="flex w-full flex-col gap-10 border-b border-white/[0.16] pb-10 lg:gap-20 lg:pb-16">
          <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
            <div className="work-tabs-scroll flex flex-1 gap-2 overflow-x-auto lg:flex-wrap lg:gap-3">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`shrink-0 whitespace-nowrap rounded-pill px-4 py-2.5 text-left text-body-s tracking-body transition-colors lg:px-6 lg:py-4 lg:text-body-m ${
                    tab.id === activeTabId
                      ? "bg-white text-black"
                      : "bg-white/[0.08] text-white hover:bg-white/[0.14]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-6 lg:max-w-[45%] lg:shrink-0">
              <p className="text-body-l text-white">{activeTab.descriptionTitle}</p>
              <p className="text-body-m text-white/40">{activeTab.descriptionBody}</p>
            </div>
          </div>
        </div>

        <ProjectSlider
          key={activeTab.id}
          projects={activeTab.projects}
          isFirstTab={activeTab.id === TABS[0].id}
        />
      </div>
    </section>
  );
}

function ProjectSlider({
  projects,
  isFirstTab,
}: {
  projects: Project[];
  isFirstTab: boolean;
}) {
  return (
    <div className="work-slider-container w-full">
      <div className="work-slider">
        <div className="work-slider__viewport rounded-section-dt">
          <div className="work-slider__track flex gap-4 lg:gap-10">
            {projects.map((project, index) => (
              <div
                key={project.name}
                className="work-slider__card flex shrink-0 flex-col gap-4 rounded-section-dt bg-charcoal"
              >
                <div className="aspect-[1880/1200] w-full shrink-0 overflow-hidden rounded-section-dt bg-gradient-to-br from-white/[0.12] via-black to-black">
                  {isFirstTab && index === 0 ? (
                    <video
                      src="/videos/work-preview-test.mov"
                      className="h-full w-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <div className="h-full w-full bg-[radial-gradient(circle_at_30%_20%,rgba(180,141,255,0.25),transparent_60%)]" />
                  )}
                </div>
                <div className="flex items-center gap-4 lg:gap-10">
                  <span className="shrink-0 font-mono text-lg tracking-mono text-primary lg:text-2xl">
                    / {project.year}
                  </span>
                  <p className="text-body-m text-white lg:text-body-l">{project.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
