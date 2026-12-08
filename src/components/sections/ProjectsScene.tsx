"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChapterTitle } from "@/components/ChapterTitle";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: "Platform X",
    problem: "Teams spent hours on manual reporting.",
    solution: "Built an automated dashboard with real-time metrics and exports.",
    result: "80%",
    resultLabel: "time saved per week",
    href: "#",
  },
  {
    title: "API Gateway",
    problem: "Legacy services couldn't handle modern traffic patterns.",
    solution: "Designed a gateway with caching, rate limits, and observability.",
    result: "3x",
    resultLabel: "throughput improvement",
    href: "#",
  },
  {
    title: "Design System",
    problem: "Inconsistent UI and long release cycles.",
    solution: "Shipped a component library and docs used by 5 product teams.",
    result: "50%",
    resultLabel: "faster feature delivery",
    href: "#",
  },
];

export function ProjectsScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const horizontalWrapRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!horizontalWrapRef.current || !horizontalTrackRef.current) return;

    const wrap = horizontalWrapRef.current;
    const track = horizontalTrackRef.current;
    const scrollDistance = 280; // vh to scroll through horizontal strip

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

      const scrollAmount = track.scrollWidth - window.innerWidth;

      ScrollTrigger.create({
        trigger: wrap,
        start: "top top",
        end: `+=${scrollDistance}vh`,
        pin: true,
        scrub: 1,
      });

      gsap.to(track, {
        x: -scrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: `+=${scrollDistance}vh`,
          scrub: 1,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-t border-border/50 overflow-hidden"
      id="projects"
    >
      <div className="section-padding pt-24 pb-16">
        <div ref={headerRef}>
          <ChapterTitle
            number="03"
            title="Quests completed"
            subtitle="Scroll to move through the journey."
          />
        </div>
      </div>

      <div ref={horizontalWrapRef} className="relative" style={{ height: "280vh" }}>
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <div
            ref={horizontalTrackRef}
            className="absolute left-0 top-0 h-full flex items-center gap-8 pl-6 md:pl-12 lg:pl-20 pr-6 md:pr-12 lg:pr-20"
            style={{ willChange: "transform" }}
          >
            {PROJECTS.map((project, i) => (
              <Card
                key={project.title}
                ref={(el) => {
                  if (el) cardsRef.current[i] = el;
                }}
                className={cn(
                  "flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[55vw] lg:w-[42rem] overflow-hidden",
                  "group hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2"
                )}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <h3 className="font-display text-2xl font-normal">
                      {project.title}
                    </h3>
                    <Button asChild variant="ghost" size="sm" className="gap-2">
                      <Link href={project.href}>
                        View
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-3 gap-6 text-sm">
                    <div>
                      <p className="text-muted-foreground uppercase tracking-wider text-xs mb-1">
                        Problem
                      </p>
                      <p className="text-foreground">{project.problem}</p>
                    </div>
                    <div className="flex items-center justify-center text-muted-foreground">
                      <ArrowRight className="h-5 w-5 hidden md:block" />
                    </div>
                    <div>
                      <p className="text-muted-foreground uppercase tracking-wider text-xs mb-1">
                        Solution
                      </p>
                      <p className="text-foreground">{project.solution}</p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <span className="font-display text-3xl text-primary">
                      {project.result}
                    </span>
                    <span className="text-muted-foreground ml-2">
                      {project.resultLabel}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
            <div className="flex-shrink-0 w-[20vw] min-w-[200px]" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
