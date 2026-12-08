"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitWords } from "@/components/SplitWords";

gsap.registerPlugin(ScrollTrigger);

const STORY_LINES = [
  "Every journey starts with a single step.",
  "Mine began with a question: What happens when you press Enter?",
  "That question led to code. Code led to products.",
  "And that led me here — building things that matter.",
];

const SCROLL_HEIGHT = 3.5; // 350vh so each line has room to breathe

export function ScrollQuoteScene() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    if (!wrapperRef.current || !pinRef.current) return;
    const wrapper = wrapperRef.current;
    const pin = pinRef.current;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapper,
        start: "top top",
        end: `+=${SCROLL_HEIGHT * 100}vh`,
        scrub: 1.2,
        pin: pin,
        pinSpacing: true,
      },
    });

    // Each line appears with zoom; previous line scales down slightly
    STORY_LINES.forEach((_, i) => {
      const el = lineRefs.current[i];
      if (!el) return;
      const words = el.querySelectorAll("[data-word]");

      const start = i * 0.22; // 0, 0.22, 0.44, 0.66
      const duration = 0.2;

      tl.fromTo(
        el,
        { opacity: 0, scale: 0.82, y: 36 },
        { opacity: 1, scale: 1, y: 0, duration, ease: "power3.out" },
        start
      );
      // Word stagger inside this line
      tl.fromTo(
        words,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: duration * 0.9, stagger: 0.015, ease: "power3.out" },
        start + 0.02
      );
      // Previous line: zoom out and fade a bit
      if (i > 0) {
        const prev = lineRefs.current[i - 1];
        if (prev) tl.to(prev, { scale: 0.88, opacity: 0.5, duration: 0.12, ease: "power2.inOut" }, start);
      }
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === wrapper) t.kill();
      });
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative border-t border-border/50"
      style={{ height: `${SCROLL_HEIGHT * 100}vh` }}
    >
      <div
        ref={pinRef}
        className="h-screen w-full flex flex-col items-center justify-center gap-6 md:gap-8 px-6"
      >
        <div className="max-w-3xl mx-auto w-full space-y-6 md:space-y-8">
          {STORY_LINES.map((line, i) => (
            <p
              key={i}
              ref={(el) => { lineRefs.current[i] = el; }}
              className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-center text-foreground/95 leading-snug opacity-0"
            >
              <SplitWords text={line} />
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
