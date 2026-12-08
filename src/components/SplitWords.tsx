"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

interface SplitWordsProps {
  text: string;
  className?: string;
  wordClassName?: string;
  /** Optional: wrap each word in a span with data-word for GSAP */
  asWords?: boolean;
}

/**
 * Renders text with each word in a span (for GSAP word-by-word animation).
 * Use asWords to get .word elements for timeline stagger.
 */
export function SplitWords({
  text,
  className,
  wordClassName,
  asWords = true,
}: SplitWordsProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  if (!asWords) {
    return <span ref={containerRef} className={cn(className)}>{text}</span>;
  }

  const words = text.trim().split(/\s+/);

  return (
    <span ref={containerRef} className={cn("inline", className)}>
      {words.map((word, i) => (
        <span
          key={i}
          className={cn("inline-block", wordClassName)}
          data-word
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </span>
  );
}
