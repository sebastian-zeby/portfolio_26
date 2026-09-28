"use client";

import { motion, useTransform } from "framer-motion";

import { useShineSweep } from "./motion/useShineSweep";

/**
 * The divider bar keeps its static purple fade as the resting layer, and
 * layers a second, animated gradient on top whose bright band sweeps
 * through it once per cycle — a shooting star crossing a static night-sky
 * glow. Same sweep math as ShinyText's shine (useShineSweep), just applied
 * to a second background-image layer instead of background-clip text.
 */
export default function SectionTitle({
  start,
  end,
}: {
  start: string;
  end: string;
}) {
  const { progress } = useShineSweep({ speed: 3, delay: 2.5, direction: "left" });

  const backgroundPosition = useTransform(
    progress,
    (p) => `0% 0%, ${150 - p * 2}% center`,
  );

  return (
    <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-0">
      <p className="text-h2 w-full whitespace-nowrap text-left font-sans font-light text-white lg:w-auto">
        {start}
      </p>
      <motion.div
        className="h-1.5 w-[120px] shrink-0 self-center rounded-full lg:h-4 lg:w-[320px]"
        style={{
          backgroundImage:
            "linear-gradient(257deg, #b48dff 0%, rgba(180,141,255,0) 100%), linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 35%, rgba(255,255,255,0.85) 50%, rgba(255,255,255,0) 65%, rgba(255,255,255,0) 100%)",
          backgroundSize: "100% 100%, 200% 100%",
          backgroundPosition,
        }}
      />
      <p className="text-h2-alt w-full whitespace-nowrap text-right font-serif font-light italic text-white lg:w-auto">
        {end}
      </p>
    </div>
  );
}
