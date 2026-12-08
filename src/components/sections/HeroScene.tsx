"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowDown, Mail } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitChars } from "@/components/SplitChars";

gsap.registerPlugin(ScrollTrigger);

const HERO = {
  eyebrow: "The journey begins",
  headline: "I turn complex problems into elegant solutions.",
  subtext: "Full-stack developer who ships products that scale — from idea to production. This is my story.",
  ctaProjects: "View Projects",
  ctaContact: "Contact",
};

export function HeroScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Opening: fade out overlay
      if (overlayRef.current) {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 1.2,
          ease: "power2.inOut",
          delay: 0.2,
        });
      }

      gsap.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.5 }
      );

      // Headline: letter-by-letter reveal on load (first line only for impact)
      const chars = headlineRef.current?.querySelectorAll("[data-char]");
      if (chars?.length) {
        gsap.fromTo(
          chars,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.02,
            ease: "power3.out",
            delay: 0.7,
          }
        );
      }

      gsap.fromTo(
        subtextRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 1.4 }
      );
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 1.7 }
      );

      // Scroll-driven zoom: as user scrolls down, hero content zooms out and fades
      if (contentRef.current && sectionRef.current) {
        gsap.to(contentRef.current, {
          scale: 0.72,
          opacity: 0.15,
          y: -100,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }

      // Multi-layer parallax on background
      if (bgRef.current && sectionRef.current) {
        const layers = bgRef.current.children;
        gsap.to(layers[0], { yPercent: 15, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 2.5 } });
        gsap.to(layers[1], { yPercent: 35, xPercent: 10, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 2 } });
        gsap.to(layers[2], { yPercent: 25, xPercent: -8, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 2.2 } });
        gsap.to(layers[3], { yPercent: 40, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 1.8 } });
        gsap.to(layers[4], { yPercent: 50, scale: 1.2, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 2 } });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center section-padding overflow-hidden"
    >
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-background z-10 pointer-events-none"
        aria-hidden
      />

      <div ref={bgRef} className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/15 via-transparent to-background" />
        <div className="absolute top-1/4 left-1/4 w-[36rem] h-[36rem] rounded-full bg-primary/20 blur-[100px] animate-pulse" style={{ animationDuration: "5s" }} />
        <div className="absolute bottom-1/3 right-1/4 w-[28rem] h-[28rem] rounded-full bg-primary/10 blur-[80px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[48rem] h-[48rem] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute top-2/3 left-1/3 w-64 h-64 rounded-full bg-primary/25 blur-3xl" />
      </div>

      <div ref={contentRef} className="max-w-4xl mx-auto text-center relative z-0">
        <p
          ref={eyebrowRef}
          className="text-primary text-sm font-medium tracking-[0.25em] uppercase mb-6"
        >
          {HERO.eyebrow}
        </p>

        <h1
          ref={headlineRef}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-normal leading-[1.1] text-gradient-hero [filter:drop-shadow(0_0_40px_hsl(45_93%_58%_/_.15))]"
        >
          <SplitChars
            text={HERO.headline}
            className="block text-balance"
            charClassName="inline-block"
          />
        </h1>

        <p
          ref={subtextRef}
          className="mt-8 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          {HERO.subtext}
        </p>

        <div
          ref={ctaRef}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <Button asChild size="lg" className="min-w-[180px]">
            <Link href="#projects">{HERO.ctaProjects}</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="min-w-[180px]">
            <Link href="#contact">
              <Mail className="mr-2 h-4 w-4" />
              {HERO.ctaContact}
            </Link>
          </Button>
        </div>
      </div>

      <a
        href="#origin"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background rounded-full p-2 z-10"
        aria-label="Scroll to next chapter"
      >
        <span className="text-xs tracking-widest uppercase block mb-2">Scroll</span>
        <ArrowDown className="h-6 w-6 animate-bounce mx-auto" />
      </a>
    </section>
  );
}
