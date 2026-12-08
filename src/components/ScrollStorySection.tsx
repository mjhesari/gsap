"use client";

import { useRef, useEffect, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollStorySectionProps {
  /** Total scroll height in viewport units (e.g. 4 = 400vh) */
  scrollHeight?: number;
  children: ReactNode;
  className?: string;
  id?: string;
}

/**
 * Pinned section: content stays fixed while user scrolls through scrollHeight.
 * Use refs inside children and drive a timeline with scroll (see OriginScene).
 */
export function ScrollStorySection({
  scrollHeight = 4,
  children,
  className = "",
  id,
}: ScrollStorySectionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrapperRef.current || !pinRef.current) return;
    const wrapper = wrapperRef.current;
    const pin = pinRef.current;

    ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: `+=${scrollHeight * 100}vh`,
      pin: pin,
      pinSpacing: true,
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === wrapper) t.kill();
      });
    };
  }, [scrollHeight]);

  return (
    <div
      ref={wrapperRef}
      id={id}
      className={className}
      style={{ height: `${scrollHeight * 100}vh` }}
    >
      <div
        ref={pinRef}
        className="h-screen w-full flex flex-col items-center justify-center"
      >
        {children}
      </div>
    </div>
  );
}
