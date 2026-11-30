import type { ReactNode } from "react";

/**
 * The small uppercase label that precedes almost every heading on the site
 * (page headers, section intros). Centralized so the little rule in front
 * of it — and any future refinement to this pattern — only has to change in
 * one place instead of ~20 duplicated `<p>` tags.
 */
export function Eyebrow({
  children,
  align = "left",
  className = "",
}: {
  children: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <p
      data-eyebrow="true"
      className={`mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent ${
        align === "center" ? "justify-center" : ""
      } ${className}`}
    >
      <span aria-hidden="true" className="h-px w-6 shrink-0 bg-accent/50" />
      {children}
    </p>
  );
}
