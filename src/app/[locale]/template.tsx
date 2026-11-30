import type { ReactNode } from "react";

/**
 * Gives every top-level route a brief, subtle enter animation on navigation
 * (fade + 6px rise, ~320ms) instead of an abrupt hard-cut between pages.
 * `template.tsx` remounts on each navigation (unlike layout.tsx, which
 * persists), so this is the standard, dependency-free way to add a page
 * transition in the App Router. `motion-safe:` defers to the reduced-motion
 * media query already defined in globals.css.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="motion-safe:animate-page-enter">{children}</div>;
}
