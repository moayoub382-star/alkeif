"use client";

import { useEffect, type RefObject } from "react";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function isVisible(el: HTMLElement): boolean {
  return el.offsetParent !== null || el === document.activeElement;
}

/**
 * Marks every other direct child of <body> `inert` while a dialog is open —
 * removes main/Footer/the sticky bar from the accessibility tree and from
 * hit-testing, regardless of where in the tree the dialog itself lives (both
 * MobileNav, hoisted to body-level, and the gallery lightbox, rendered via a
 * portal into document.body — see GalleryClient) so `role="dialog"
 * aria-modal="true"` is actually true, not just declared.
 *
 * An element can opt out via `data-focus-trap-exempt` — Header uses this,
 * since it needs to keep its own open/close toggle button reachable while
 * inerting the rest of its own content itself (see Header.tsx).
 */
function setBackgroundInert(dialogTopLevelEl: Element, inert: boolean) {
  for (const child of Array.from(document.body.children)) {
    if (child === dialogTopLevelEl) continue;
    if (child.hasAttribute("data-focus-trap-exempt")) continue;
    if (inert) child.setAttribute("inert", "");
    else child.removeAttribute("inert");
  }
}

/**
 * Traps Tab/Shift+Tab inside `containerRef` while `active`, restores focus
 * to whatever was focused before opening (unless the caller already handles
 * that itself — pass `restoreFocus: false`), and inerts everything else on
 * the page for the duration. `containerRef` must point to a direct child of
 * <body> (MobileNav already is one; portal anything else there first).
 */
export function useFocusTrap(
  containerRef: RefObject<HTMLElement | null>,
  active: boolean,
  options?: { restoreFocus?: boolean }
) {
  const restoreFocus = options?.restoreFocus ?? true;

  useEffect(() => {
    if (!active) return;
    const container = containerRef.current;
    if (!container) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    setBackgroundInert(container, true);

    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Tab" || !container) return;
      const focusable = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        isVisible
      );
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;
      const withinContainer = current instanceof Node && container.contains(current);

      if (e.shiftKey) {
        if (!withinContainer || current === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (!withinContainer || current === last) {
        e.preventDefault();
        first.focus();
      }
    }

    // Capture phase so this runs even if focus has already escaped to a
    // (now-inert, but pre-existing-focus can still receive key events in
    // some browsers) background element.
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      setBackgroundInert(container, false);
      if (restoreFocus) previouslyFocused?.focus();
    };
  }, [active, containerRef, restoreFocus]);
}
