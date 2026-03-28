"use client";

import { useRef, useEffect } from "react";
import type { SkillCategory } from "@/types/portfolio";
import { useGSAPReveal } from "@/animations/useGSAPReveal";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface SkillsSectionProps {
  skills: SkillCategory[];
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  useGSAPReveal(sectionRef as React.RefObject<HTMLElement>, "[data-reveal]", {
    y: 40,
    stagger: 0.08,
    start: "top 80%",
  });

  // Animate progress bars on scroll
  useEffect(() => {
    if (!barsRef.current) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bars = barsRef.current.querySelectorAll("[data-bar]");

    if (prefersReducedMotion) {
      bars.forEach((bar) => {
        const el = bar as HTMLElement;
        el.style.width = el.dataset.bar ?? "0%";
      });
      return;
    }

    const tween = gsap.fromTo(
      bars,
      { width: "0%" },
      {
        width: (i: number, el: HTMLElement) => el.dataset.bar ?? "0%",
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.06,
        scrollTrigger: {
          trigger: barsRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === barsRef.current) st.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="section"
      aria-label="Skills section"
      style={{ background: "var(--color-coal)" }}
    >
      <div className="container">
        {/* Header */}
        <div
          data-reveal
          style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "4rem" }}
        >
          <span className="text-label">03 — Expertise</span>
          <div className="line-amber" style={{ maxWidth: 80 }} />
        </div>

        <h2 data-reveal className="text-section-title" style={{ color: "var(--color-white)", marginBottom: "5rem" }}>
          My{" "}
          <span
            style={{
              color: "transparent",
              WebkitTextStroke: "1.5px var(--color-amber)",
            }}
          >
            arsenal
          </span>
          .
        </h2>

        <div ref={barsRef}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
            {skills.map((category) => (
              <div key={category.id} data-reveal>
                {/* Category header */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "1rem",
                    marginBottom: "2rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-clash), sans-serif",
                      fontSize: "1.75rem",
                      fontWeight: 700,
                      color: "var(--color-amber)",
                    }}
                  >
                    {category.icon}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-clash), sans-serif",
                      fontSize: "1.25rem",
                      fontWeight: 700,
                      letterSpacing: "-0.02em",
                      color: "var(--color-white)",
                    }}
                  >
                    {category.category}
                  </h3>
                </div>

                {/* Skill bars */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1.4rem" }}>
                  {category.items.map((skill) => (
                    <div key={skill.name}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          marginBottom: "0.5rem",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "0.875rem",
                            fontWeight: 500,
                            color: "var(--color-ash)",
                          }}
                        >
                          {skill.name}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-geist-mono), monospace",
                            fontSize: "0.65rem",
                            color: "var(--color-steel)",
                            letterSpacing: "0.08em",
                          }}
                        >
                          {skill.level}%
                        </span>
                      </div>
                      {/* Track */}
                      <div
                        style={{
                          height: 2,
                          background: "var(--color-smoke)",
                          position: "relative",
                          overflow: "hidden",
                        }}
                        role="progressbar"
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={skill.name}
                      >
                        <div
                          data-bar={`${skill.level}%`}
                          style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            height: "100%",
                            background: "var(--color-amber)",
                            width: "0%",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
