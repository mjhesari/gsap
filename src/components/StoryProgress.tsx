"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { id: "hero", label: "Prologue", number: "00" },
  { id: "origin", label: "The Origin", number: "01" },
  { id: "skills", label: "Tools", number: "02" },
  { id: "projects", label: "Quests", number: "03" },
  { id: "proof", label: "Proof", number: "04" },
  { id: "contact", label: "The End", number: "05" },
];

export function StoryProgress() {
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      CHAPTERS.forEach((ch, i) => {
        const el = document.getElementById(ch.id);
        if (!el || !fillRef.current) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 40%",
          onEnter: () => setActiveChapter(i),
          onEnterBack: () => setActiveChapter(i),
        });
      });

      if (trackRef.current && fillRef.current) {
        gsap.to(fillRef.current, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3,
          },
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:block">
      <div
        ref={trackRef}
        className="w-px h-48 bg-border rounded-full overflow-hidden"
        aria-hidden
      >
        <div
          ref={fillRef}
          className="w-full h-full bg-primary origin-top scale-y-0"
        />
      </div>
      <div className="mt-4 flex flex-col gap-3">
        {CHAPTERS.map((ch, i) => (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            className={`text-xs font-medium tracking-widest uppercase transition-colors ${
              activeChapter === i ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {ch.number}
          </a>
        ))}
      </div>
    </div>
  );
}
