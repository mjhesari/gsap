"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ChapterTitle } from "@/components/ChapterTitle";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 8, suffix: "+", label: "Years shipping software" },
  { value: 50, suffix: "+", label: "Projects delivered" },
  { value: 99, suffix: "%", label: "Client satisfaction" },
];

const TESTIMONIALS = [
  {
    quote:
      "Exceptional problem-solver. Delivered ahead of schedule and the codebase was a pleasure to maintain.",
    author: "Sarah Chen",
    role: "Engineering Lead, TechCo",
  },
  {
    quote:
      "From zero to production in weeks. Clear communication and solid architecture.",
    author: "Marcus Webb",
    role: "Founder, StartupXYZ",
  },
];

function StatItem({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const [started, setStarted] = useState(false);
  const elRef = useRef<HTMLDivElement>(null);
  const countRef = useRef(0);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      onEnter: () => setStarted(true),
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    if (!started) return;
    gsap.to(
      { val: 0 },
      {
        val: value,
        duration: 2,
        ease: "power2.out",
        onUpdate: function () {
          countRef.current = Math.round((this.targets()[0] as { val: number }).val);
          const span = elRef.current?.querySelector("[data-count]");
          if (span) span.textContent = String(countRef.current);
        },
      }
    );
  }, [started, value]);

  return (
    <div ref={elRef} className="text-center">
      <p className="font-display text-4xl md:text-5xl text-primary">
        <span data-count>0</span>
        {suffix}
      </p>
      <p className="text-muted-foreground mt-1 text-sm">{label}</p>
    </div>
  );
}

export function ProofScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const testimonialRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 78%",
            toggleActions: "play none none none",
          },
        }
      );
      testimonialRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: i * 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-padding border-t border-border/50 min-h-screen flex flex-col justify-center"
      id="proof"
    >
      <div ref={headerRef}>
        <ChapterTitle
          number="04"
          title="Proof & trust"
          subtitle="Numbers and voices from the journey."
        />
      </div>

      <div className="max-w-4xl mx-auto space-y-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {STATS.map((stat) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Card
              key={t.author}
              ref={(el) => {
                if (el) testimonialRefs.current[i] = el;
              }}
              className="border-border/80"
            >
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary/40 mb-4" />
                <p className="text-muted-foreground italic mb-4">&ldquo;{t.quote}&rdquo;</p>
                <p className="font-medium">{t.author}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
