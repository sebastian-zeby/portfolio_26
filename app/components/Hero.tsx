"use client";

import Image from "next/image";
import { useRef } from "react";

import LightRays from "./motion/LightRays";
import { ParallaxLayer } from "./motion/ParallaxLayer";
import { RevealGroup, RevealItem } from "./motion/Reveal";
import ShinyText from "./motion/ShinyText";
import Header from "./Header";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex h-[clamp(560px,88svh,880px)] w-full flex-col items-center rounded-section-sm bg-charcoal px-4 pt-4 pb-8 lg:h-[clamp(640px,92svh,960px)] lg:rounded-section-dt lg:px-6 lg:pt-6 lg:pb-20"
    >
      <div className="absolute inset-0 z-0 overflow-hidden rounded-[inherit]">
        <ParallaxLayer targetRef={sectionRef} className="absolute inset-0">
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
        </ParallaxLayer>
      </div>

      <div className="absolute inset-0 z-10 overflow-hidden rounded-[inherit]">
        <LightRays
          raysOrigin="top-center"
          raysColor="#b48dff"
          raysSpeed={0.9}
          lightSpread={0.55}
          rayLength={1.2}
          followMouse={false}
          noiseAmount={0.1}
          distortion={0.02}
          pulsating={false}
        />
      </div>

      <Header />

      <div className="relative z-20 flex min-h-0 w-full flex-1 flex-col justify-end text-white">
        <RevealGroup className="flex w-full flex-col lg:hidden">
          <RevealItem>
            <p className="text-h1 text-right font-sans font-light">
              Product Design is
            </p>
          </RevealItem>
          <RevealItem>
            <p className="text-h1 font-sans font-light">not just a job,</p>
          </RevealItem>
          <RevealItem>
            <p className="text-h1-alt text-right font-serif font-light italic">
              <ShinyText
                color="#ffffff"
                shineColor="#b48dff"
                speed={3}
                delay={2.5}
                spread={120}
              >
                it&apos;s a way
                <br />
                of life.
              </ShinyText>
            </p>
          </RevealItem>
        </RevealGroup>

        <RevealGroup className="hidden w-full flex-col lg:flex">
          <RevealItem>
            <p className="text-h1 text-center font-sans font-light">
              Product Design is
            </p>
          </RevealItem>
          <RevealItem>
            <p className="text-h1 font-sans font-light whitespace-pre">
              {"      not just a job,"}
            </p>
          </RevealItem>
          <RevealItem>
            <p className="text-h1-alt text-right font-serif font-light italic">
              <ShinyText
                color="#ffffff"
                shineColor="#b48dff"
                speed={3}
                delay={2.5}
                spread={120}
              >
                it&apos;s a way of life.
              </ShinyText>
            </p>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
