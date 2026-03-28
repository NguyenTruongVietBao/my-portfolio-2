"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface HorizontalScrollOptions {
  speed?: number;
}

export function useHorizontalScroll(
  containerRef: React.RefObject<HTMLElement | null>,
  options: HorizontalScrollOptions = {}
) {
  useEffect(() => {
    if (!containerRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const container = containerRef.current;
    const scrollWidth = container.scrollWidth - container.offsetWidth;

    const tween = gsap.to(container, {
      x: -scrollWidth,
      ease: "none",
      scrollTrigger: {
        trigger: container.parentElement,
        start: "top top",
        end: () => `+=${scrollWidth}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === container.parentElement) st.kill();
      });
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
