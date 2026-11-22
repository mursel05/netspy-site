"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/** Staggered entrance for the hero. Elements opt in with data-hero. */
export function HeroIntro({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero]", {
        y: 24,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.09,
      });
      gsap.from("[data-hero-panel]", {
        y: 48,
        opacity: 0,
        scale: 0.98,
        duration: 1.1,
        delay: 0.35,
        ease: "power3.out",
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
