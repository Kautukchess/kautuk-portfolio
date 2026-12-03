"use client";

import { useRef } from "react";

import { useScrollProgress } from "@/hooks/use-scroll-progress";

/**
 * A heading whose words light up one after another as it scrolls up the screen, like a
 * line being read out. Parts marked `em` keep the page's accent italic. The full text is
 * always in the markup, so screen readers and search engines read it whole.
 */
export function ScrollWords({ parts }: { parts: { text: string; em?: boolean }[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const words = parts.flatMap((part) =>
    part.text
      .split(" ")
      .filter(Boolean)
      .map((w) => ({ w, em: !!part.em })),
  );

  useScrollProgress(
    ref,
    (p) => {
      ref.current?.style.setProperty("--read", String(p * words.length));
    },
    { start: 0.92, end: 0.5 },
  );

  return (
    <span className="scroll-words" ref={ref}>
      {words.map(({ w, em }, i) => {
        const word = (
          <span className="scroll-word" style={{ "--i": i } as React.CSSProperties}>
            {w}
          </span>
        );
        return (
          <span key={i}>
            {i ? " " : null}
            {em ? <em>{word}</em> : word}
          </span>
        );
      })}
    </span>
  );
}
