'use client';

import type { Profile } from '@/types/portfolio';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

interface NavBarProps {
  profile: Profile;
}

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function NavBar({ profile }: NavBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      ref={navRef}
      role="banner"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '1.25rem clamp(1.5rem, 5vw, 4rem)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background 0.4s ease, border-color 0.4s ease',
        background: scrolled ? 'rgba(10, 10, 10, 0.92)' : 'transparent',
        borderBottom: scrolled ? '1px solid #1A1A1A' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      {/* Logo */}
      <Link
        href="/"
        style={{
          fontFamily: 'var(--font-clash), sans-serif',
          fontWeight: 700,
          fontSize: '1.1rem',
          letterSpacing: '-0.03em',
          color: 'var(--color-white)',
          textDecoration: 'none',
        }}
        aria-label={`${profile.firstName} ${profile.lastName} — Home`}
      >
        {profile.firstName}
        <span style={{ color: 'var(--color-amber)' }}>.</span>
      </Link>

      {/* Desktop Nav */}
      <nav aria-label="Main navigation" className="hidden md:flex" style={{ gap: '2.5rem' }}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={(e) => handleNavClick(e, item.href)}
            style={{
              fontFamily: 'var(--font-geist-mono), monospace',
              fontSize: '0.7rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-silver)',
              textDecoration: 'none',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = 'var(--color-white)')}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'var(--color-silver)')}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* CTA */}
      <a
        href={`mailto:${profile.email}`}
        className="btn-outline hidden md:inline-flex"
        style={{ fontSize: '0.7rem', padding: '0.5rem 1.25rem' }}
      >
        Hire Me
      </a>

      {/* Mobile Menu Toggle */}
      <button
        className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 z-[1001]"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span 
          style={{ width: '100%', height: '1px', background: 'var(--color-white)', transition: '0.3s', transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'none' }}
        />
        <span 
          style={{ width: '100%', height: '1px', background: 'var(--color-white)', transition: '0.3s', opacity: menuOpen ? 0 : 1 }}
        />
        <span 
          style={{ width: '100%', height: '1px', background: 'var(--color-white)', transition: '0.3s', transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none' }}
        />
      </button>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div
          className="md:hidden fixed inset-0 flex flex-col items-center justify-center gap-8 bg-[#0A0A0A]/95 backdrop-blur-md z-[1000]"
          style={{ transition: 'opacity 0.3s ease' }}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              style={{
                fontFamily: 'var(--font-clash), sans-serif',
                fontSize: '2rem',
                color: 'var(--color-white)',
                textDecoration: 'none',
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="btn-outline mt-4"
            style={{ fontSize: '1rem', padding: '0.75rem 2rem' }}
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}
