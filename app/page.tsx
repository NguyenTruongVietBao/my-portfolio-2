"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { portfolioData } from "@/constants/portfolio";
import { useLenis } from "@/animations/useLenis";
import NavBar from "@/components/ui/NavBar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ContactSection from "@/components/sections/ContactSection";

// Heavy sections — dynamic import for code splitting
const ProjectsSection = dynamic(
  () => import("@/components/sections/ProjectsSection"),
  { ssr: false }
);

// UI chrome — dynamic to avoid SSR hydration issues
const CustomCursor = dynamic(() => import("@/components/ui/CustomCursor"), {
  ssr: false,
});
const ScrollProgress = dynamic(() => import("@/components/ui/ScrollProgress"), {
  ssr: false,
});

const { profile, projects, experience, skills } = portfolioData;

export default function HomePage() {
  // Initialize Lenis smooth scroll
  useLenis();

  // Load GSAP ScrollTrigger on client only
  useEffect(() => {
    import("@/lib/gsap");
  }, []);

  return (
    <>
      {/* Noise overlay — always visible */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* UI Chrome */}
      <CustomCursor />
      <ScrollProgress />
      <NavBar profile={profile} />

      {/* Main content */}
      <main id="main-content" role="main">
        <HeroSection profile={profile} />
        <AboutSection profile={profile} />
        <ProjectsSection projects={projects} />
        <SkillsSection skills={skills} />
        <ExperienceSection experience={experience} />
        <ContactSection profile={profile} />
      </main>
    </>
  );
}
