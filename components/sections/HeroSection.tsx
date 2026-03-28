'use client';

import { useGSAPReveal, useHeroTextReveal } from '@/animations/useGSAPReveal';
import MagneticButton from '@/components/ui/MagneticButton';
import { gsap } from '@/lib/gsap';
import type { Profile } from '@/types/portfolio';
import { useEffect, useRef } from 'react';

interface HeroSectionProps {
  profile: Profile;
}

export default function HeroSection({ profile }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  useHeroTextReveal(sectionRef);
  useGSAPReveal(subRef as React.RefObject<HTMLElement>, '[data-reveal]', {
    y: 30,
    delay: 0.8,
    stagger: 0.1,
  });

  // Floating grid parallax on mouse
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId: number;
    let mouseX = 0,
      mouseY = 0;
    let currentX = 0,
      currentY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
    };

    const animate = () => {
      currentX += (mouseX - currentX) * 0.05;
      currentY += (mouseY - currentY) * 0.05;
      grid.style.transform = `translate(${currentX}px, ${currentY}px)`;
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Countdown ticker — ambient number animation
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const counters = document.querySelectorAll('[data-count]');
    counters.forEach((el) => {
      const target = parseInt((el as HTMLElement).dataset.count ?? '0', 10);
      gsap.fromTo(
        el,
        { textContent: 0 },
        {
          textContent: target,
          duration: 2,
          delay: 1.2,
          ease: 'power2.out',
          snap: { textContent: 1 },
          onUpdate() {
            el.textContent = Math.round(Number(el.textContent)).toString();
          },
        }
      );
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero section"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
        paddingTop: '6rem',
      }}
    >
      {/* Grid background */}
      <div
        ref={gridRef}
        className="grid-bg"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-10%',
          opacity: 0.4,
          zIndex: 0,
        }}
      />

      {/* Amber radial accent */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '30%',
          right: '-15%',
          width: '50vw',
          height: '50vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Status badge */}
        <div
          data-reveal
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '1.5rem',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#22C55E',
              display: 'inline-block',
              animation: 'pulse 2s infinite',
            }}
          />
          <span className="text-label">
            {profile.availableForWork ? 'Available for work' : 'Currently employed'}
          </span>
        </div>

        {/* Main headline — pre-split into words for GSAP */}
        <h1
          data-hero-text
          className="text-hero wrap-break-word"
          style={{
            color: 'var(--color-white)',
            maxWidth: '1100px',
            marginBottom: '0.1em',
          }}
          aria-label={profile.firstName}
        >
          {profile.firstName.split(' ').map((word, i) => (
            <span key={i} className="word-wrapper" style={{ display: 'inline-block', overflow: 'hidden' }}>
              <span className="word" style={{ display: 'inline-block' }}>{word}&nbsp;</span>
            </span>
          ))}
        </h1>
        <h1
          data-hero-text
          className="text-hero wrap-break-word"
          style={{
            color: 'transparent',
            WebkitTextStroke: '1px var(--color-mist)',
            marginBottom: '0.3em',
          }}
          aria-label={profile.lastName}
        >
          {profile.lastName.split(' ').map((word, i) => (
            <span key={i} className="word-wrapper" style={{ display: 'inline-block', overflow: 'hidden' }}>
              <span className="word" style={{ display: 'inline-block' }}>{word}&nbsp;</span>
            </span>
          ))}
        </h1>

        {/* Role */}
        <p
          data-hero-text
          style={{
            fontFamily: 'var(--font-geist-mono), monospace',
            fontSize: 'clamp(0.8rem, 1.2vw, 1rem)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--color-amber)',
            marginBottom: '1rem',
          }}
        >
          {profile.role.split(' ').map((word, i) => (
            <span key={i} className="word-wrapper" style={{ display: 'inline-block', overflow: 'hidden' }}>
              <span className="word" style={{ display: 'inline-block' }}>{word}&nbsp;</span>
            </span>
          ))}
        </p>

        {/* Description + CTAs */}
        <div ref={subRef} style={{ maxWidth: '520px' }}>
          <p
            data-reveal
            style={{
              fontSize: '1.05rem',
              color: 'var(--color-silver)',
              lineHeight: 1.75,
              marginBottom: '1.5rem',
            }}
          >
            {profile.description}
          </p>

          <div
            data-reveal
            style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}
          >
            <MagneticButton strength={0.3}>
              <a href="#projects" className="btn-primary">
                View Work
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </MagneticButton>
            <MagneticButton strength={0.3}>
              <a href={`mailto:${profile.email}`} className="btn-outline">
                Let&apos;s Talk
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Stats row */}
        <div
          ref={subRef}
          data-reveal
          className="flex flex-wrap gap-8 lg:gap-16 mt-8 md:mt-12 pt-4 border-t border-(--color-smoke)"
        >
          {[
            { count: '5', label: 'Years Experience' },
            { count: '40', label: 'Projects Shipped' },
            { count: '8', label: 'Open Source Repos' },
          ].map(({ count, label }) => (
            <div key={label}>
              <div
                style={{
                  fontFamily: 'var(--font-clash), sans-serif',
                  fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.04em',
                  color: 'var(--color-white)',
                  lineHeight: 1,
                }}
              >
                <span data-count={count}>0</span>
                <span style={{ color: 'var(--color-amber)' }}>+</span>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-geist-mono), monospace',
                  fontSize: '0.65rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--color-steel)',
                  marginTop: '0.4rem',
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          right: 'clamp(1.5rem, 5vw, 4rem)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.75rem',
          zIndex: 1,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-geist-mono), monospace',
            fontSize: '0.6rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--color-steel)',
            writingMode: 'vertical-rl',
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: 1,
            height: 60,
            background: 'linear-gradient(to bottom, var(--color-amber), transparent)',
            animation: 'scrollPulse 2s ease-in-out infinite',
          }}
        />
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes scrollPulse {
          0%, 100% { transform: scaleY(1); opacity: 1; }
          50% { transform: scaleY(0.6); opacity: 0.5; }
        }
      `}</style>
    </section>
  );
}
