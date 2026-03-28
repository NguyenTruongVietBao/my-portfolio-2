"use client";

import { useRef, useState } from "react";
import type { Profile } from "@/types/portfolio";
import { useGSAPReveal } from "@/animations/useGSAPReveal";

interface ContactSectionProps {
  profile: Profile;
}

export default function ContactSection({ profile }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);

  useGSAPReveal(sectionRef as React.RefObject<HTMLElement>, "[data-reveal]", {
    y: 50,
    stagger: 0.1,
    start: "top 80%",
  });

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact section"
      style={{
        position: "relative",
        paddingTop: "clamp(5rem, 12vw, 12rem)",
        paddingBottom: "clamp(5rem, 12vw, 12rem)",
        background: "var(--color-coal)",
        overflow: "hidden",
      }}
    >
      {/* Noise texture overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Big background text */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-0.1em",
          right: "-0.05em",
          fontFamily: "var(--font-clash), sans-serif",
          fontSize: "clamp(8rem, 18vw, 22rem)",
          fontWeight: 700,
          letterSpacing: "-0.06em",
          color: "transparent",
          WebkitTextStroke: "1px var(--color-charcoal)",
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        SAY HI.
      </div>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div
          data-reveal
          style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "4rem" }}
        >
          <span className="text-label">05 — Contact</span>
          <div className="line-amber" style={{ maxWidth: 80 }} />
        </div>

        <h2
          data-reveal
          style={{
            fontFamily: "var(--font-clash), sans-serif",
            fontSize: "clamp(3rem, 8vw, 9rem)",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 0.9,
            color: "var(--color-white)",
            marginBottom: "2rem",
            maxWidth: "900px",
          }}
        >
          Got an idea?
          <br />
          <span
            style={{
              color: "transparent",
              WebkitTextStroke: "1.5px var(--color-amber)",
            }}
          >
            Let&apos;s build it.
          </span>
        </h2>

        <p
          data-reveal
          style={{
            fontSize: "1.05rem",
            color: "var(--color-silver)",
            lineHeight: 1.75,
            maxWidth: "480px",
            marginBottom: "4rem",
          }}
        >
          Open to freelance projects, full-time roles, and interesting collaborations.
          Reach out — I respond within 24 hours.
        </p>

        {/* Email CTA — big magnetic */}
        <div data-reveal style={{ marginBottom: "4rem" }}>
          <a
            href={`mailto:${profile.email}`}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
              display: "inline-block",
              fontFamily: "var(--font-clash), sans-serif",
              fontSize: "clamp(1.4rem, 3vw, 2.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: hovered ? "var(--color-amber)" : "var(--color-white)",
              textDecoration: "none",
              transition: "color 0.3s ease",
              borderBottom: `1px solid ${hovered ? "var(--color-amber)" : "var(--color-smoke)"}`,
              paddingBottom: "0.25rem",
            }}
            aria-label={`Send email to ${profile.email}`}
          >
            {profile.email}
            <span
              style={{
                marginLeft: "0.75rem",
                display: "inline-block",
                transform: hovered ? "translate(4px, -4px)" : "translate(0,0)",
                transition: "transform 0.3s ease",
              }}
            >
              ↗
            </span>
          </a>
        </div>

        {/* Social links */}
        <div
          data-reveal
          style={{
            display: "flex",
            gap: "2rem",
            alignItems: "center",
            borderTop: "1px solid var(--color-smoke)",
            paddingTop: "2rem",
            flexWrap: "wrap",
          }}
        >
          {profile.social.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target={link.icon !== "email" ? "_blank" : undefined}
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--color-steel)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--color-amber)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--color-steel)")}
              aria-label={`Visit ${link.label}`}
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>

      {/* Footer strip */}
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "clamp(1.5rem, 5vw, 4rem)",
          right: "clamp(1.5rem, 5vw, 4rem)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 1,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "0.6rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--color-smoke)",
          }}
        >
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span
          style={{
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "0.6rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--color-smoke)",
          }}
        >
          Designed & Built with ♥
        </span>
      </div>
    </section>
  );
}
