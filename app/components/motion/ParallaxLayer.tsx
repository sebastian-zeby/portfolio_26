"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { ReactNode, RefObject } from "react";

/**
 * Ties a subtle vertical offset to the scroll progress of `targetRef`
 * (typically the enclosing section): 0 while the section is entering, a
 * small peak offset mid-scroll, back to 0 by the time the section has fully
 * scrolled past the viewport top — so the effect never bleeds into the next
 * section. transform-only, GPU-accelerated. Reusable for any section that
 * wants a background layer to lag behind its foreground content.
 */
export function ParallaxLayer({
  targetRef,
  children,
  className,
  offset = 60,
}: {
  targetRef: RefObject<HTMLElement | null>;
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 0.5, 1], [0, -offset, 0]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}
