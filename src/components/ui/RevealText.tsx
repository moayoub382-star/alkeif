"use client";

import { type CSSProperties, type ElementType, type Ref } from "react";
import { useReveal } from "@/lib/useReveal";

/**
 * Headline that resolves word by word (rise + blur-to-sharp). Splits on
 * words, never letters, so Arabic's joined letterforms are never broken;
 * "\n" in `text` forces a line break (both languages).
 *
 * `trigger="load"` is pure CSS (plays on first paint, no hydration wait — use
 * it for the above-the-fold headline); `trigger="view"` waits until the
 * headline scrolls into view.
 */
export function RevealText({
  text,
  as: Tag = "span",
  trigger = "view",
  delay = 0,
  className = "",
  id,
}: {
  text: string;
  as?: ElementType;
  trigger?: "load" | "view";
  /** Extra ms before the first word starts. */
  delay?: number;
  className?: string;
  id?: string;
}) {
  const { ref, inView } = useReveal<HTMLElement>({ rootMargin: "0px 0px -8% 0px" });
  const lines = text.split("\n");
  const totalWords = text.split(/\s+/).filter(Boolean).length;
  // Per-word stagger shrinks for long text so a whole paragraph still
  // resolves in roughly 1.4s instead of dragging on word by word.
  const step = Math.max(14, Math.min(65, Math.floor(1400 / Math.max(totalWords, 1))));
  let wordIndex = 0;

  return (
    <Tag
      ref={ref as Ref<never>}
      id={id}
      data-words={trigger}
      data-in={inView ? "true" : "false"}
      className={className}
      style={{ "--d": `${delay}ms`, "--step": `${step}ms` } as CSSProperties}
    >
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(/\s+/).filter(Boolean).map((word, wi, arr) => {
            const i = wordIndex++;
            return (
              <span key={wi}>
                <span data-word="true" style={{ "--i": i } as CSSProperties}>
                  {word}
                </span>
                {wi < arr.length - 1 ? " " : null}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
