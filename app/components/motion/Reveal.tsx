"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import { revealGroupVariants, revealItemVariants } from "@/app/lib/motion";

/**
 * Staggered slide-up + fade-in reveal, played once on mount. Wrap a group of
 * text elements in <RevealGroup>, each element in <RevealItem> — reusable
 * for any section's entrance animation, not just the Hero.
 */
export function RevealGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? "visible" : "hidden"}
      animate="visible"
      variants={revealGroupVariants}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={shouldReduceMotion ? undefined : revealItemVariants}
    >
      {children}
    </motion.div>
  );
}
