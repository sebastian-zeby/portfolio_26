"use client";

import { motion, useTransform } from "framer-motion";
import { useCallback } from "react";
import type { CSSProperties, ReactNode } from "react";

import { useShineSweep } from "./useShineSweep";

interface ShinyTextProps {
  text?: string;
  children?: ReactNode;
  disabled?: boolean;
  speed?: number;
  className?: string;
  color?: string;
  shineColor?: string;
  spread?: number;
  yoyo?: boolean;
  pauseOnHover?: boolean;
  direction?: "left" | "right";
  delay?: number;
}

/**
 * Diagonal shine sweep across text via an animated background-clip
 * gradient. Respects prefers-reduced-motion through useShineSweep (freezes
 * the sweep off-screen, leaving static `color` text) rather than unmounting
 * anything — there's no WebGL/rAF cost here worth avoiding, just a
 * per-frame branch.
 */
export default function ShinyText({
  text,
  children,
  disabled = false,
  speed = 2,
  className = "",
  color = "#b5b5b5",
  shineColor = "#ffffff",
  spread = 120,
  yoyo = false,
  pauseOnHover = false,
  direction = "left",
  delay = 0,
}: ShinyTextProps) {
  const { progress, setIsPaused } = useShineSweep({
    speed,
    delay,
    direction,
    yoyo,
    disabled,
  });

  const backgroundPosition = useTransform(progress, (p) => `${150 - p * 2}% center`);

  const handleMouseEnter = useCallback(() => {
    if (pauseOnHover) setIsPaused(true);
  }, [pauseOnHover, setIsPaused]);

  const handleMouseLeave = useCallback(() => {
    if (pauseOnHover) setIsPaused(false);
  }, [pauseOnHover, setIsPaused]);

  const gradientStyle: CSSProperties = {
    backgroundImage: `linear-gradient(${spread}deg, ${color} 0%, ${color} 35%, ${shineColor} 50%, ${color} 65%, ${color} 100%)`,
    backgroundSize: "200% auto",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  return (
    <motion.span
      className={`inline-block ${className}`.trim()}
      style={{ ...gradientStyle, backgroundPosition }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children ?? text}
    </motion.span>
  );
}
