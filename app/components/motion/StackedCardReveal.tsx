"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { useEffect } from "react";
import type { CSSProperties, ReactNode, RefObject } from "react";

import {
  STACK_BLUR_PX,
  STACK_DIM_OPACITY,
  STACK_HOLD_PX,
  STACK_TRANSITION_PX,
} from "@/app/lib/motion";

/**
 * Wraps a card in a sticky stacking-card layout (see .service-card in
 * globals.css). Measures the real pixel overlap with the previous card —
 * not the scroll-linked CSS `animation-timeline: view()` used for the first
 * card, which can only read the card's own entry into the viewport, not its
 * position relative to the sibling behind it. Stays fully blurred until the
 * overlap crosses STACK_HOLD_PX, then sharpens over the following
 * STACK_TRANSITION_PX of overlap growth. Recomputed on scroll/resize and
 * every animation frame (belt and braces — either alone is enough in a real
 * browser, but rAF keeps it correct if a scroll event is ever missed). The
 * first card in a stack has nothing to overlap, so it keeps the plain CSS
 * entry reveal instead (pass prevRef={null}).
 */
export function StackedCardReveal({
  cardRef,
  prevRef,
  children,
  className,
  style,
}: {
  cardRef: RefObject<HTMLDivElement | null>;
  prevRef: RefObject<HTMLDivElement | null> | null;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const shouldReduceMotion = useReducedMotion();
  const overlap = useMotionValue(0);
  const blur = useTransform(
    overlap,
    [STACK_HOLD_PX, STACK_HOLD_PX + STACK_TRANSITION_PX],
    [STACK_BLUR_PX, 0],
  );
  const opacity = useTransform(
    overlap,
    [STACK_HOLD_PX, STACK_HOLD_PX + STACK_TRANSITION_PX],
    [STACK_DIM_OPACITY, 1],
  );
  const filter = useTransform(blur, (b) => `blur(${b}px)`);

  function measure() {
    if (!prevRef || shouldReduceMotion) return;
    if (!prevRef.current || !cardRef.current) return;
    const prevBottom = prevRef.current.getBoundingClientRect().bottom;
    const top = cardRef.current.getBoundingClientRect().top;
    overlap.set(Math.max(0, prevBottom - top));
  }

  // rAF keeps it smooth during momentum scroll; the scroll/resize listeners
  // make sure it's also correct immediately, without waiting for a frame.
  useAnimationFrame(measure);
  useEffect(() => {
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prevRef, shouldReduceMotion]);

  if (!prevRef || shouldReduceMotion) {
    return (
      <div ref={cardRef} className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={cardRef}
      className={className}
      style={{ ...style, filter, opacity }}
    >
      {children}
    </motion.div>
  );
}
