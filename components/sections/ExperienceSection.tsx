"use client";

import { useRef, useEffect } from "react";
import type { Experience } from "@/types/portfolio";
import { useGSAPReveal } from "@/animations/useGSAPReveal";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface ExperienceSectionProps {
  experience: Experience[];
}

const TYPE_LABEL: Record<string, string> = {
  "full-time": "Full-time",
  "contract": "Contract",
  "freelance": "Freelance",
  "internship": "Internship",
};

export default function ExperienceSection({ experience }: ExperienceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAPReveal(sectionRef as React.RefObject<HTMLElement>, "[data-reveal]", {
    y: 40,
    stagger: 0.1,
    start: "top 80%",
  });

  // Animate timeline line drawing
  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      line.style.transform = "scaleY(1)";
      return;
    }

    gsap.set(line, { scaleY: 0, transformOrigin: "top" });

    const tween = gsap.to(line, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: timelineRef.current,
        start: "top 70%",
        end: "bottom 80%",
        scrub: 1,
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === timelineRef.current) st.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="section"
      aria-label="Experience section"
    >
      <div className="container">
        {/* Header */}
        <div
          data-reveal
          style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "4rem" }}
        >
          <span className="text-label">04 — Experience</span>
          <div className="line-amber" style={{ maxWidth: 80 }} />
        </div>

        <h2
          data-reveal
          className="text-section-title"
          style={{ color: "var(--color-white)", marginBottom: "5rem" }}
        >
          Where I&apos;ve{" "}
          <span
            style={{
              color: "transparent",
              WebkitTextStroke: "1.5px var(--color-amber)",
            }}
          >
            worked
          </span>
          .
        </h2>

        {/* Timeline */}
        <div
          ref={timelineRef}
          style={{ position: "relative", paddingLeft: "2rem" }}
          role="list"
          aria-label="Work history"
        >
          {/* Vertical line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: 1,
              background: "linear-gradient(to bottom, var(--color-amber), var(--color-smoke) 80%)",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "5rem" }}>
            {experience.map((exp, i) => (
              <article
                key={exp.id}
                data-reveal
                role="listitem"
                style={{ position: "relative" }}
              >
                {/* Dot on timeline */}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "-2.35rem",
                    top: "0.4rem",
                    width: 9,
                    height: 9,
                    background: i === 0 ? "var(--color-amber)" : "var(--color-smoke)",
                    border: `2px solid ${i === 0 ? "var(--color-amber)" : "var(--color-steel)"}`,
                  }}
                />

                <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 md:gap-12 items-start">
                  {/* Left: meta */}
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "0.65rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "var(--color-amber)",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {exp.startDate} — {exp.endDate ?? "Present"}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "0.65rem",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "var(--color-steel)",
                        marginBottom: "1rem",
                      }}
                    >
                      {TYPE_LABEL[exp.type]} · {exp.duration}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                      {exp.tech.slice(0, 3).map((t) => (
                        <span key={t} className="tech-badge">{t}</span>
                      ))}
                    </div>
                  </div>

                  {/* Right: content */}
                  <div>
                    <h3
                      style={{
                        fontFamily: "var(--font-clash), sans-serif",
                        fontSize: "clamp(1.2rem, 2vw, 1.6rem)",
                        fontWeight: 700,
                        letterSpacing: "-0.03em",
                        color: "var(--color-white)",
                        marginBottom: "0.3rem",
                        lineHeight: 1.2,
                      }}
                    >
                      {exp.role}
                    </h3>
                    <div
                      style={{
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "0.75rem",
                        color: "var(--color-amber)",
                        letterSpacing: "0.08em",
                        marginBottom: "1.25rem",
                      }}
                    >
                      {exp.companyUrl ? (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "inherit", textDecoration: "none" }}
                          className="hover-underline"
                        >
                          {exp.company}
                        </a>
                      ) : (
                        exp.company
                      )}
                    </div>
                    <p
                      style={{
                        fontSize: "0.9rem",
                        lineHeight: 1.75,
                        color: "var(--color-silver)",
                        marginBottom: "1.25rem",
                      }}
                    >
                      {exp.description}
                    </p>
                    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                      {exp.highlights.map((h) => (
                        <li
                          key={h}
                          style={{
                            fontSize: "0.875rem",
                            color: "var(--color-ash)",
                            paddingLeft: "1.25rem",
                            position: "relative",
                          }}
                        >
                          <span
                            style={{
                              position: "absolute",
                              left: 0,
                              color: "var(--color-amber)",
                              fontWeight: 700,
                            }}
                          >
                            →
                          </span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
