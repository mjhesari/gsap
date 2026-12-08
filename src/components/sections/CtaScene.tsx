"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChapterTitle } from "@/components/ChapterTitle";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "hello@developer.com";

export function CtaScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 60, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        }
      );
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative section-padding border-t border-border/50 min-h-screen flex flex-col justify-center overflow-hidden"
    >
      <div
        ref={bgRef}
        className="absolute inset-0 -z-10 bg-gradient-to-t from-primary/10 via-transparent to-transparent opacity-0"
        aria-hidden
      />
      <div ref={contentRef} className="max-w-2xl mx-auto text-center">
        <ChapterTitle
          number="05"
          title="The next chapter"
          subtitle="Every story continues. Let's write yours together."
        />
        <div ref={ctaRef} className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button asChild size="xl" className="min-w-[220px]">
            <a href={`mailto:${EMAIL}`}>
              <Mail className="mr-2 h-5 w-5" />
              Get in touch
            </a>
          </Button>
          <p className="text-sm text-muted-foreground">
            or email{" "}
            <a
              href={`mailto:${EMAIL}`}
              className="text-primary hover:underline"
            >
              {EMAIL}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
