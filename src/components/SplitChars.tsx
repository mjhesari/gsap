"use client";

import { cn } from "@/lib/utils";

interface SplitCharsProps {
  text: string;
  className?: string;
  charClassName?: string;
}

/**
 * Renders text with each character in a span for GSAP letter-by-letter animation.
 */
export function SplitChars({ text, className, charClassName }: SplitCharsProps) {
  const chars = text.split("");

  return (
    <span className={cn("inline-block", className)} aria-label={text}>
      {chars.map((char, i) => (
        <span
          key={i}
          className={cn("inline-block", charClassName)}
          data-char
          style={{ whiteSpace: char === " " ? "pre" : "normal" }}
        >
          {char}
        </span>
      ))}
    </span>
  );
}
