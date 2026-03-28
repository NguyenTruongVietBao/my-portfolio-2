"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface ParallaxOptions {
  speed?: number;
  direction?: "vertical" | "horizontal";
  start?: string;
  end?: string;
}

export function useParallax(
  ref: React.RefObject<HTMLElement | null>,
  options: ParallaxOptions = {}
) {
  useEffect(() => {
    if (!ref.current) return;

    const {
      speed = 0.3,
      direction = "vertical",
      start = "top bottom",
      end = "bottom top",
    } = options;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const yPercent = direction === "vertical" ? speed * 100 : 0;
    const xPercent = direction === "horizontal" ? speed * 100 : 0;

    const tween = gsap.fromTo(
      ref.current,
      { yPercent: -yPercent, xPercent: -xPercent },
      {
        yPercent,
        xPercent,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start,
          end,
          scrub: true,
        },
      }
    );

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === ref.current) st.kill();
      });
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** Parallax for child elements at different speeds — creates depth layers */
export function useLayeredParallax(
  containerRef: React.RefObject<HTMLElement | null>,
  layers: { selector: string; speed: number }[]
) {
  useEffect(() => {
    if (!containerRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const tweens = layers.map(({ selector, speed }) => {
      const els = containerRef.current!.querySelectorAll(selector);
      if (!els.length) return null;

      return gsap.fromTo(
        els,
        { yPercent: -speed * 100 },
        {
          yPercent: speed * 100,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    return () => {
      tweens.forEach((t) => t?.kill());
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
