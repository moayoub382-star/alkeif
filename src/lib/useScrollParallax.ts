"use client";

import { useEffect, useRef } from "react";

/**
 * Ties a background element's scale/translate to how far its section has
 * scrolled past the top of the viewport — a subtle "image slowly breathing"
 * effect for full-bleed cinematic sections, not scroll-jacking: native
 * scroll is untouched, this only writes a transform on the element itself.
 *
 * rAF-throttled and transform-only (GPU compositing, no layout/paint
 * thrash). Disabled entirely under prefers-reduced-motion.
 */
export function useScrollParallax<T extends HTMLElement>(strength = 0.12) {
  const sectionRef = useRef<T | null>(null);
  const targetRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const target = targetRef.current;
    if (!section || !target) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Progress from -1 (section fully below viewport) to 1 (fully above).
      const progress = Math.min(1, Math.max(-1, (vh - rect.top) / (vh + rect.height) - 0.5)) * 2;
      const scale = 1 + Math.abs(progress) * strength * 0.5;
      const translate = progress * strength * 40;
      target.style.transform = `scale(${scale}) translateY(${translate}px)`;
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [strength]);

  return { sectionRef, targetRef };
}
