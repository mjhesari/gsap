"use client";

import { cn } from "@/lib/utils";

interface ChapterTitleProps {
  number: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function ChapterTitle({ number, title, subtitle, className }: ChapterTitleProps) {
  return (
    <header className={cn("text-center mb-12 md:mb-20", className)}>
      <p className="text-primary text-sm font-medium tracking-[0.3em] uppercase mb-2 opacity-90">
        Chapter {number}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </header>
  );
}
