"use client";

import { useEffect, useRef } from "react";

interface MagneticOptions {
  strength?: number;
  ease?: number;
}

export function useMagneticEffect(
  ref: React.RefObject<HTMLElement | null>,
  options: MagneticOptions = {}
) {
  const pos = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const { strength = 0.4, ease = 0.12 } = options;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }

    function onMouseMove(e: MouseEvent) {
      const rect = el!.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      pos.current.x = (e.clientX - cx) * strength;
      pos.current.y = (e.clientY - cy) * strength;
    }

    function onMouseLeave() {
      pos.current.x = 0;
      pos.current.y = 0;
    }

    function animate() {
      current.current.x = lerp(current.current.x, pos.current.x, ease);
      current.current.y = lerp(current.current.y, pos.current.y, ease);
      el!.style.transform = `translate(${current.current.x}px, ${current.current.y}px)`;
      rafId.current = requestAnimationFrame(animate);
    }

    el.addEventListener("mousemove", onMouseMove);
    el.addEventListener("mouseleave", onMouseLeave);
    rafId.current = requestAnimationFrame(animate);

    return () => {
      el.removeEventListener("mousemove", onMouseMove);
      el.removeEventListener("mouseleave", onMouseLeave);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
