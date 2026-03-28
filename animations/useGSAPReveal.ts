'use client';

import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useEffect, useRef } from 'react';

interface RevealOptions {
  y?: number;
  x?: number;
  opacity?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  ease?: string;
  start?: string;
  markers?: boolean;
}

export function useGSAPReveal(
  containerRef: React.RefObject<HTMLElement | null>,
  selector: string = '[data-reveal]',
  options: RevealOptions = {}
) {
  useEffect(() => {
    if (!containerRef.current) return;

    const {
      y = 60,
      x = 0,
      opacity = 0,
      duration = 0.9,
      stagger = 0.12,
      delay = 0,
      ease = 'power3.out',
      start = 'top 85%',
    } = options;

    const elements = containerRef.current.querySelectorAll(selector);
    if (!elements.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      gsap.set(elements, { opacity: 1, y: 0, x: 0 });
      return;
    }

    gsap.set(elements, { opacity, y, x });

    const tween = gsap.to(elements, {
      opacity: 1,
      y: 0,
      x: 0,
      duration,
      stagger,
      delay,
      ease,
      scrollTrigger: {
        trigger: containerRef.current,
        start,
        toggleActions: 'play none none none',
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === containerRef.current) st.kill();
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export function useHeroTextReveal(containerRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!containerRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const allWords = containerRef.current.querySelectorAll('.word');
    if (!allWords.length) return;

    if (prefersReducedMotion) {
      gsap.set(allWords, { y: 0, opacity: 1 });
      return;
    }

    gsap.set(allWords, { y: '110%', opacity: 0 });

    const tl = gsap.timeline({ delay: 0.15 });
    tl.to(allWords, {
      y: '0%',
      opacity: 1,
      duration: 1.1,
      stagger: 0.055,
      ease: 'power4.out',
    });

    return () => {
      tl.kill();
    };
  }, []);
}
