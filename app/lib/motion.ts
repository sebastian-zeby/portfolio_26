import type { Transition, Variants } from "framer-motion";

/**
 * Mirrors the CSS custom properties in app/globals.css
 * (--ease-premium, --duration-reveal, --stagger-reveal). Kept in sync
 * manually since framer-motion needs JS values, not CSS vars.
 */
export const EASE_PREMIUM: NonNullable<Transition["ease"]> = [0.19, 1, 0.22, 1];
export const DURATION_REVEAL = 1.1;
export const STAGGER_REVEAL = 0.16;

export const revealGroupVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER_REVEAL,
    },
  },
};

export const revealItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 36,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION_REVEAL,
      ease: EASE_PREMIUM,
    },
  },
};

/**
 * Stacked service cards: matches the blur/opacity values of the
 * service-card-reveal keyframes in globals.css (used for the first card).
 * Cards 2+ hold this fully-blurred state until they start overlapping the
 * card behind them (STACK_HOLD_PX), then sharpen over the following
 * STACK_TRANSITION_PX of overlap growth — see
 * app/components/motion/StackedCardReveal.tsx.
 */
export const STACK_BLUR_PX = 16;
export const STACK_DIM_OPACITY = 0.4;
export const STACK_HOLD_PX = 0;
export const STACK_TRANSITION_PX = 400;
