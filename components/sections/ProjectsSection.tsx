"use client";

import { useRef, useEffect, useState } from "react";
import type { Project } from "@/types/portfolio";
import { useGSAPReveal } from "@/animations/useGSAPReveal";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface ProjectsSectionProps {
  projects: Project[];
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const x = ((e.clientY - cy) / rect.height) * 12;
    const y = -((e.clientX - cx) / rect.width) * 12;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full lg:w-[420px] lg:flex-none h-auto min-h-[580px]"
      style={{
        background: "var(--color-coal)",
        border: "1px solid var(--color-smoke)",
        padding: "2.5rem",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        cursor: "pointer",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transformStyle: "preserve-3d",
        willChange: "transform",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--color-amber)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 20px 60px rgba(245,158,11,0.08)";
      }}
      onBlur={() => {}}
      aria-label={`Project: ${project.title}`}
    >
      {/* Number */}
      <div
        style={{
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: "0.65rem",
          letterSpacing: "0.15em",
          color: "var(--color-amber)",
          marginBottom: "1rem",
        }}
      >
        {String(index + 1).padStart(2, "0")} /
      </div>

      {/* Top: Title + Description */}
      <div style={{ flex: 1 }}>
        <h3
          style={{
            fontFamily: "var(--font-clash), sans-serif",
            fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: "var(--color-white)",
            lineHeight: 1.1,
            marginBottom: "1.25rem",
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            fontSize: "0.9rem",
            lineHeight: 1.7,
            color: "var(--color-silver)",
          }}
        >
          {project.description}
        </p>
      </div>

      {/* Bottom: Tech + Links */}
      <div>
        {/* Tech badges */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            marginBottom: "2rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid var(--color-smoke)",
          }}
        >
          {project.tech.slice(0, 4).map((t) => (
            <span key={t.name} className="tech-badge">
              {t.name}
            </span>
          ))}
        </div>

        {/* Links */}
        <div style={{ display: "flex", gap: "1.25rem" }}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--color-amber)",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
              }}
            >
              Live
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
              </svg>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--color-steel)",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--color-white)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--color-steel)")}
            >
              GitHub
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
              </svg>
            </a>
          )}
        </div>
      </div>

      {/* Hover shine effect */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, rgba(245,158,11,0.03) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />
    </article>
  );
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useGSAPReveal(headerRef as React.RefObject<HTMLElement>, "[data-reveal]", {
    y: 40,
    stagger: 0.1,
    start: "top 85%",
  });

  // Horizontal scroll via GSAP + ScrollTrigger
  useEffect(() => {
    const track = trackRef.current;
    const section = sectionRef.current;
    if (!track || !section) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 80);

      gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.abs(getScrollAmount())}`,
          scrub: 1.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-label="Projects section"
      style={{ overflow: "hidden", background: "var(--color-void)" }}
    >
      {/* Header — outside scroll area */}
      <div ref={headerRef} className="container" style={{ paddingTop: "5rem", paddingBottom: "3rem" }}>
        <div
          data-reveal
          style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}
        >
          <span className="text-label">02 — Selected Work</span>
          <div className="line-amber" style={{ maxWidth: 80 }} />
        </div>
        <h2 data-reveal className="text-section-title" style={{ color: "var(--color-white)" }}>
          Things I&apos;ve{" "}
          <span
            style={{
              color: "transparent",
              WebkitTextStroke: "1.5px var(--color-amber)",
            }}
          >
            built
          </span>
          .
        </h2>
      </div>

      {/* Horizontal scroll track */}
      <div
        ref={trackRef}
        className="horizontal-scroll-container"
        style={{
          paddingLeft: "clamp(1.5rem, 5vw, 4rem)",
          paddingRight: "clamp(1.5rem, 5vw, 4rem)",
          paddingBottom: "1.5rem",
          alignItems: "center",
          gap: "1.5rem",
        }}
        role="list"
        aria-label="Project cards"
      >
        {projects.map((project, i) => (
          <div key={project.id} role="listitem">
            <ProjectCard project={project} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
