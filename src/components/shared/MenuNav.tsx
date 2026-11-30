"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";

/**
 * Sticky category tabs for the menu. Scroll-spy: the tab for the section being
 * read is marked current (and centred in the tab strip), and clicking a tab
 * jumps to its section. Plain anchors — works without script, and the anchor
 * targets carry a scroll margin that clears the sticky header and this bar.
 *
 * The current section is the last one whose top edge has passed a line just
 * below this bar. That rule depends only on scroll position, so it is right
 * for sections of any height (a two-item category included) and after a jump
 * — unlike an IntersectionObserver band, which short sections can straddle.
 */
export function MenuNav({
  categories,
  label,
}: {
  categories: { slug: string; name: string }[];
  label: string;
}) {
  const [active, setActive] = useState(categories[0]?.slug);
  const navRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLUListElement>(null);
  const tabs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      // Just under the sticky bar, with room for a section's own top padding.
      const line = (navRef.current?.getBoundingClientRect().bottom ?? 0) + 64;
      let current = categories[0]?.slug;
      for (const c of categories) {
        const el = document.getElementById(c.slug);
        if (el && el.getBoundingClientRect().top <= line) current = c.slug;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    // Deferred into a frame callback so state never updates in the effect body.
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [categories]);

  useEffect(() => {
    // Centre the current tab by scrolling the strip itself. (scrollIntoView
    // could also move the page, which fights the jump that just happened.)
    const strip = stripRef.current;
    const tab = active ? tabs.current[active] : null;
    if (!strip || !tab) return;
    const s = strip.getBoundingClientRect();
    const t = tab.getBoundingClientRect();
    strip.scrollBy({ left: t.left + t.width / 2 - (s.left + s.width / 2), behavior: "smooth" });
  }, [active]);

  return (
    <nav
      ref={navRef}
      aria-label={label}
      className="sticky top-16 z-30 border-b border-border bg-background/92 backdrop-blur-md md:top-[88px]"
    >
      <Container>
        {/* 13 tabs overflow on every phone: the soft fade at both ends signals
            that the strip scrolls. `overscroll-x-contain` keeps a sideways
            swipe on the tabs from also dragging the page. */}
        <ul
          ref={stripRef}
          className="no-scrollbar flex gap-1 overflow-x-auto overscroll-x-contain py-2 [mask-image:linear-gradient(to_right,transparent,#000_20px,#000_calc(100%-20px),transparent)] md:gap-2"
        >
          {categories.map((c) => {
            const current = active === c.slug;
            return (
              <li key={c.slug} className="shrink-0">
                <a
                  ref={(el) => {
                    tabs.current[c.slug] = el;
                  }}
                  href={`#${c.slug}`}
                  aria-current={current ? "true" : undefined}
                  className={`relative block whitespace-nowrap px-4 py-3 text-sm transition-colors ${
                    current ? "text-text-primary" : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  {c.name}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-4 bottom-1.5 h-px bg-accent transition-transform duration-500 ease-out ${
                      current ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </nav>
  );
}
