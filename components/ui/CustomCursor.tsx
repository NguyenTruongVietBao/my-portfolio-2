"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      dotX = e.clientX;
      dotY = e.clientY;
      if (!visible) setVisible(true);
    };

    const onEnterLink = () => setExpanded(true);
    const onLeaveLink = () => setExpanded(false);

    function animate() {
      ringX += (dotX - ringX) * 0.12;
      ringY += (dotY - ringY) * 0.12;

      if (dot) dot.style.transform = `translate(${dotX - 6}px, ${dotY - 6}px)`;
      if (ring) ring.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`;

      rafId = requestAnimationFrame(animate);
    }

    rafId = requestAnimationFrame(animate);
    window.addEventListener("mousemove", onMove);

    const links = document.querySelectorAll("a, button, [data-cursor-expand]");
    links.forEach((el) => {
      el.addEventListener("mouseenter", onEnterLink);
      el.addEventListener("mouseleave", onLeaveLink);
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      links.forEach((el) => {
        el.removeEventListener("mouseenter", onEnterLink);
        el.removeEventListener("mouseleave", onLeaveLink);
      });
    };
  }, [visible]);

  return (
    <>
      <div
        ref={dotRef}
        className={`custom-cursor ${expanded ? "expanded" : ""}`}
        style={{ opacity: visible ? 1 : 0 }}
      />
      <div ref={ringRef} className="custom-cursor-ring" style={{ opacity: visible ? 1 : 0 }} />
    </>
  );
}
