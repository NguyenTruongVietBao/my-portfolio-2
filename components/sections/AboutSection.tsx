"use client";

import { useRef } from "react";
import type { Profile } from "@/types/portfolio";
import { useGSAPReveal } from "@/animations/useGSAPReveal";
import { useParallax } from "@/animations/useParallax";

interface AboutSectionProps {
  profile: Profile;
}

export default function AboutSection({ profile }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const accentRef = useRef<HTMLDivElement>(null);

  useGSAPReveal(sectionRef as React.RefObject<HTMLElement>, "[data-reveal]", {
    y: 50,
    stagger: 0.1,
    start: "top 80%",
  });
  useParallax(accentRef as React.RefObject<HTMLElement>, { speed: 0.15 });

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section"
      aria-label="About section"
    >
      <div className="container">
        {/* Section label */}
        <div
          data-reveal
          style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "4rem" }}
        >
          <span className="text-label">01 — About</span>
          <div className="line-amber" style={{ maxWidth: 80 }} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-10 lg:gap-[clamp(3rem,8vw,8rem)]">
          {/* Left: Big statement */}
          <div>
            <h2
              data-reveal
              className="text-section-title"
              style={{ color: "var(--color-white)", marginBottom: "1.5rem" }}
            >
              Crafting digital{" "}
              <span
                style={{
                  color: "transparent",
                  WebkitTextStroke: "1.5px var(--color-amber)",
                }}
              >
                precision
              </span>
              <br />
              since {new Date().getFullYear() - 5}.
            </h2>

            {/* Abstract visual block */}
            <div
              ref={accentRef}
              data-reveal
              aria-hidden="true"
              style={{
                marginTop: "3rem",
                position: "relative",
                height: "280px",
                overflow: "hidden",
                border: "1px solid var(--color-smoke)",
              }}
            >
              {/* ASCII grid pattern */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: "0.6rem",
                  lineHeight: 1.4,
                  color: "var(--color-charcoal)",
                  padding: "1.5rem",
                  userSelect: "none",
                  overflowY: "hidden",
                }}
              >
                {Array.from({ length: 20 }, (_, i) => (
                  <div key={i}>
                    {"▓░░▒▓░▒░░▓▒░▓░░▒▓░▒░░▓▒░▓░░▒▓░▒░░▓▒░▓░░▒▓░▒░░▓▒░▓░░▒"}
                  </div>
                ))}
              </div>
              {/* Amber overlay with text */}
              <div
                style={{
                  position: "absolute",
                  bottom: "2rem",
                  left: "2rem",
                  right: "2rem",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-clash), sans-serif",
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    fontWeight: 700,
                    letterSpacing: "-0.04em",
                    color: "var(--color-amber)",
                    lineHeight: 1,
                  }}
                >
                  {profile.location}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Bio + details */}
          <div style={{ paddingTop: "1rem" }}>
            <p
              data-reveal
              style={{
                fontSize: "1.15rem",
                lineHeight: 1.8,
                color: "var(--color-ash)",
                marginBottom: "2rem",
              }}
            >
              {profile.description}
            </p>

            <p
              data-reveal
              style={{
                fontSize: "1rem",
                lineHeight: 1.8,
                color: "var(--color-silver)",
                marginBottom: "3rem",
              }}
            >
              I specialize in React ecosystem architecture — from component design systems
              to high-scale production apps. I care deeply about performance, accessibility,
              and the craft of building products users love.
            </p>

            {/* Quick facts */}
            <div
              data-reveal
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-(--color-smoke)"
            >
              {[
                { label: "Location", value: profile.location },
                { label: "Availability", value: profile.availableForWork ? "Open to work" : "Not looking" },
                { label: "Focus", value: "Frontend / Fullstack" },
                { label: "Preferred Stack", value: "Next.js + TypeScript" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div className="text-label" style={{ marginBottom: "0.3rem" }}>
                    {label}
                  </div>
                  <div
                    style={{
                      fontWeight: 600,
                      color: "var(--color-white)",
                      fontSize: "0.9rem",
                    }}
                  >
                    {value}
                  </div>
                </div>
              ))}
            </div>

            <div data-reveal style={{ marginTop: "2.5rem" }}>
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  Download CV
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
