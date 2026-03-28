"use client";

import { useRef, type ReactNode } from "react";
import { useMagneticEffect } from "@/animations/useMagneticEffect";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  strength?: number;
  as?: "button" | "a" | "div";
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  target,
  rel,
  strength = 0.35,
  as: Tag = "div",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  useMagneticEffect(ref as React.RefObject<HTMLElement>, { strength });

  if (Tag === "a") {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={className}
        style={{ display: "inline-block" }}
        ref={ref as unknown as React.RefObject<HTMLAnchorElement>}
      >
        {children}
      </a>
    );
  }

  return (
    <div ref={ref} className={className} onClick={onClick} style={{ display: "inline-block" }}>
      {children}
    </div>
  );
}
