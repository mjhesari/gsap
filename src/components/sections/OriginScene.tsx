"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChapterTitle } from "@/components/ChapterTitle";
import { SplitWords } from "@/components/SplitWords";

gsap.registerPlugin(ScrollTrigger);

const PARAGRAPHS = [
  "It started with a curiosity: what happens when you type a command and press Enter?",
  "That curiosity led to late nights learning HTML, then JavaScript, then systems that scale.",
  "Today I build software that solves real problems — and I never stopped being curious.",
];

const SCROLL_HEIGHT = 4; // 400vh of scroll for this section

export function OriginScene() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const p1Ref = useRef<HTMLParagraphElement>(null);
  const p2Ref = useRef<HTMLParagraphElement>(null);
  const p3Ref = useRef<HTMLParagraphElement>(null);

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

    // 0 → 0.2: Chapter title zoom in
    tl.fromTo(
      headerRef.current,
      { scale: 0.7, opacity: 0, y: 40 },
      { scale: 1, opacity: 1, y: 0, duration: 0.2, ease: "power3.out" },
      0
    );

    // 0.2 → 0.4: Paragraph 1 zoom in + word stagger; title zoom out
    tl.fromTo(
      p1Ref.current,
      { scale: 0.85, opacity: 0, y: 30 },
      { scale: 1, opacity: 1, y: 0, duration: 0.2, ease: "power3.out" },
      0.2
    );
    tl.fromTo(
      p1Ref.current?.querySelectorAll("[data-word]") ?? [],
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.18, stagger: 0.018, ease: "power3.out" },
      0.22
    );
    tl.to(
      headerRef.current,
      { scale: 0.9, opacity: 0.6, duration: 0.2, ease: "power2.inOut" },
      0.2
    );

    // 0.4 → 0.6: Paragraph 2 zoom in + word stagger; p1 zoom out
    tl.fromTo(
      p2Ref.current,
      { scale: 0.85, opacity: 0, y: 30 },
      { scale: 1, opacity: 1, y: 0, duration: 0.2, ease: "power3.out" },
      0.4
    );
    tl.fromTo(
      p2Ref.current?.querySelectorAll("[data-word]") ?? [],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.16, stagger: 0.012, ease: "power3.out" },
      0.42
    );
    tl.to(p1Ref.current, { scale: 0.92, opacity: 0.5, duration: 0.2, ease: "power2.inOut" }, 0.4);

    // 0.6 → 0.8: Paragraph 3 zoom in + word stagger; p2 zoom out
    tl.fromTo(
      p3Ref.current,
      { scale: 0.85, opacity: 0, y: 30 },
      { scale: 1, opacity: 1, y: 0, duration: 0.2, ease: "power3.out" },
      0.6
    );
    tl.fromTo(
      p3Ref.current?.querySelectorAll("[data-word]") ?? [],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.16, stagger: 0.012, ease: "power3.out" },
      0.62
    );
    tl.to(p2Ref.current, { scale: 0.92, opacity: 0.5, duration: 0.2, ease: "power2.inOut" }, 0.6);

    // 0.8 → 1: Hold, slight fade on p1/p2
    tl.to(p1Ref.current, { opacity: 0.35, duration: 0.1 }, 0.8);
    tl.to(p2Ref.current, { opacity: 0.4, duration: 0.1 }, 0.8);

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
      id="origin"
      className="relative border-t border-border/50"
      style={{ height: `${SCROLL_HEIGHT * 100}vh` }}
    >
      <div
        ref={pinRef}
        className="h-screen w-full flex flex-col items-center justify-center px-6 md:px-12"
      >
        <div className="max-w-3xl mx-auto w-full">
          <div ref={headerRef}>
            <ChapterTitle
              number="01"
              title="The origin story"
              subtitle="Every journey has a beginning."
            />
          </div>
          <div className="mt-12 md:mt-16 space-y-8 md:space-y-10 text-muted-foreground text-lg md:text-xl lg:text-2xl leading-relaxed">
            <p ref={p1Ref} className="font-sans opacity-0">
              <SplitWords text={PARAGRAPHS[0]} />
            </p>
            <p ref={p2Ref} className="font-sans opacity-0">
              <SplitWords text={PARAGRAPHS[1]} />
            </p>
            <p ref={p3Ref} className="font-sans opacity-0">
              <SplitWords text={PARAGRAPHS[2]} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
