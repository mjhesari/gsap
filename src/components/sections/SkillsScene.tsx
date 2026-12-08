"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Code2,
  Database,
  Cloud,
  GitBranch,
  Layout,
  Terminal,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ChapterTitle } from "@/components/ChapterTitle";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  {
    title: "Frontend",
    description: "React, Next.js, TypeScript — interfaces that feel alive.",
    icon: Layout,
  },
  {
    title: "Backend & APIs",
    description: "Node, Python, REST & GraphQL — systems that talk.",
    icon: Code2,
  },
  {
    title: "Data & Storage",
    description: "PostgreSQL, Redis — data that stays reliable.",
    icon: Database,
  },
  {
    title: "Cloud & DevOps",
    description: "AWS, Docker, CI/CD — ship fast and stable.",
    icon: Cloud,
  },
  {
    title: "Tooling & Workflow",
    description: "Git, monorepos, design systems — less friction.",
    icon: GitBranch,
  },
  {
    title: "CLI & Automation",
    description: "Scripts and tools that save hours.",
    icon: Terminal,
  },
];

export function SkillsScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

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
      cardsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: i * 0.1,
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
      id="skills"
    >
      <div ref={headerRef}>
        <ChapterTitle
          number="02"
          title="Tools for the journey"
          subtitle="The stack that turns ideas into products."
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {SKILLS.map((skill, i) => {
          const Icon = skill.icon;
          return (
            <Card
              key={skill.title}
              ref={(el) => {
                if (el) cardsRef.current[i] = el;
              }}
              className={cn(
                "overflow-hidden hover:border-primary/30 hover:shadow-primary/5 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              )}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-normal">
                    {skill.title}
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {skill.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
