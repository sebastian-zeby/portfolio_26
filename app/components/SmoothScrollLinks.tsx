"use client";

import { useEffect } from "react";

const HEADER_OFFSET = 96; // matches globals.css scroll-padding-top (6rem)
const MIN_DURATION = 500;
const MAX_DURATION = 1400;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function SmoothScrollLinks() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    function handleClick(event: MouseEvent) {
      const anchor = (event.target as HTMLElement)?.closest?.(
        'a[href^="#"]',
      );
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash.length < 2) return;

      const destination = document.querySelector(hash);
      if (!destination) return;

      event.preventDefault();

      const startY = window.scrollY;
      const targetY = Math.max(
        0,
        destination.getBoundingClientRect().top + startY - HEADER_OFFSET,
      );
      const distance = targetY - startY;
      const duration = Math.min(
        MAX_DURATION,
        Math.max(MIN_DURATION, Math.abs(distance) * 0.4),
      );
      let startTime: number | null = null;

      function step(timestamp: number) {
        if (startTime === null) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        window.scrollTo(0, startY + distance * easeInOutCubic(progress));
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          history.pushState(null, "", hash);
        }
      }

      requestAnimationFrame(step);
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
