"use client";

import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface LenisProviderProps {
  children: ReactNode;
}

export function LenisProvider({ children }: LenisProviderProps) {
  const rafRef = useRef<(time: number) => void>(() => {});
  const lenisRef = useRef<{ destroy: () => void; scrollTo: (target: string, opts?: { offset?: number; duration?: number; easing?: (t: number) => number }) => void; on: (e: string, fn: () => void) => void; raf: (time: number) => void } | null>(null);

  useEffect(() => {
    const init = async () => {
      const Lenis = (await import("lenis")).default;
      const lenis = new Lenis({
        duration: 1.4,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });

      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      rafRef.current = (time: number) => {
        lenisRef.current?.raf(time * 1000);
      };
      gsap.ticker.add(rafRef.current);
      gsap.ticker.lagSmoothing(0);
    };

    init();

    return () => {
      gsap.ticker.remove(rafRef.current);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Smooth scroll to anchor on click (Lenis-compatible)
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor?.hash || anchor.hash === "#") return;
      const el = document.querySelector(anchor.hash);
      if (!el) return;
      if (lenisRef.current) {
        e.preventDefault();
        lenisRef.current.scrollTo(anchor.hash, { offset: 0, duration: 1.6, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      }
    };
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return <>{children}</>;
}
