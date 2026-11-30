"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { galleryCategories, galleryImages } from "@/content/gallery";
import { restaurant } from "@/content/media";
import type { GalleryImage } from "@/content/types";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { useDictionary, useLocale } from "@/i18n/DictionaryProvider";

// A repeating six-tile rhythm — wide, tall, three mediums, a panorama — so the
// wall reads like a hung exhibition rather than a uniform grid.
const layout = [
  { span: "col-span-2 md:col-span-7", aspect: "aspect-[4/3]" },
  { span: "col-span-1 md:col-span-5 md:mt-16", aspect: "aspect-[4/5]" },
  { span: "col-span-1 md:col-span-4", aspect: "aspect-square" },
  { span: "col-span-1 md:col-span-4 md:mt-12", aspect: "aspect-[4/5]" },
  { span: "col-span-2 md:col-span-4 md:mt-4", aspect: "aspect-[4/3] md:aspect-square" },
  { span: "col-span-2 md:col-span-12", aspect: "aspect-[16/9] md:aspect-[21/9]" },
];

export function GalleryClient() {
  const dict = useDictionary();
  const locale = useLocale();
  const [filter, setFilter] = useState<(typeof galleryCategories)[number]>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  // Portaled to <body> (rather than rendered in place) so it's always a
  // direct sibling of Header/main/Footer — required for useFocusTrap's
  // "inert everything else at the body level" approach to actually reach the
  // gallery grid sitting behind it, not just its more distant ancestors.
  useFocusTrap(dialogRef, openIndex !== null, { restoreFocus: false });

  const filtered: GalleryImage[] = useMemo(
    () => (filter === "All" ? galleryImages : galleryImages.filter((img) => img.category === filter)),
    [filter]
  );

  const close = () => {
    const index = openIndex;
    setOpenIndex(null);
    // Restore focus only once the rest of the page is no longer inert —
    // useFocusTrap lifts that when the dialog unmounts, and focus() on an
    // inert element silently does nothing.
    if (index !== null) requestAnimationFrame(() => triggerRefs.current[index]?.focus());
  };
  const next = () => setOpenIndex((i) => (i === null ? null : (i + 1) % filtered.length));
  const prev = () => setOpenIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));

  useEffect(() => {
    if (openIndex === null) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      // Arrow keys track the mirrored button positions, not fixed semantics:
      // in RTL the "previous" control sits on the physical right, so the
      // physical-right key should trigger it too.
      const forwardKey = locale === "ar" ? "ArrowLeft" : "ArrowRight";
      const backKey = locale === "ar" ? "ArrowRight" : "ArrowLeft";
      if (e.key === forwardKey) next();
      if (e.key === backKey) prev();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openIndex, locale]);

  const active = openIndex !== null ? filtered[openIndex] : null;
  const activePhoto = active ? restaurant.gallery[active.id] : undefined;
  // Same rule as the grid: no alt for a decorative placeholder tile.
  const activeAlt = active && activePhoto?.src ? active.alt[locale] : "";

  return (
    <div>
      <div role="group" aria-label={dict.gallery.filterLabel} className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto">
        {galleryCategories.map((cat) => {
          const current = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={current}
              onClick={() => setFilter(cat)}
              className={`relative shrink-0 px-4 py-3 text-sm transition-colors ${
                current ? "text-text-primary" : "text-text-muted hover:text-text-primary"
              }`}
            >
              {dict.gallery.categories[cat]}
              <span
                aria-hidden="true"
                className={`absolute inset-x-4 bottom-1.5 h-px bg-accent transition-transform duration-500 ease-out ${
                  current ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div
        key={filter}
        className="mt-10 grid grid-cols-2 items-start gap-x-3 gap-y-8 animate-fade-in md:mt-14 md:grid-cols-12 md:gap-x-6 md:gap-y-14"
      >
        {filtered.map((img, i) => {
          const photo = restaurant.gallery[img.id];
          const caption = img.caption[locale];
          // TODO(content): real gallery photography is pending. Until a slot
          // has a photo in src/content/media.ts it renders a decorative tile,
          // so it gets no alt text (describing a picture that isn't there
          // would mislead screen-reader users) and is labeled by its caption.
          const alt = photo?.src ? img.alt[locale] : "";
          return (
            <Reveal key={img.id} variant="fade-up" delay={(i % 3) * 70} className={layout[i % layout.length].span}>
              <button
                ref={(el) => {
                  triggerRefs.current[i] = el;
                }}
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={dict.gallery.openInFullView(alt || caption)}
                className="group block w-full text-start"
              >
                <div className="overflow-hidden">
                  <Media
                    aspect={layout[i % layout.length].aspect}
                    src={photo?.src}
                    objectPosition={photo?.position}
                    alt={alt}
                    tone={img.tone}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <span className="mt-4 flex items-baseline justify-between gap-4 text-sm text-text-secondary">
                  <span>{caption}</span>
                  <span aria-hidden="true" className="text-xs tabular-nums text-text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>

      {active &&
        createPortal(
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={activeAlt || active.caption[locale]}
            className="on-dark fixed inset-0 z-50 flex flex-col bg-background animate-fade-in"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (dx > 50) prev();
              if (dx < -50) next();
              touchStartX.current = null;
            }}
          >
            <div className="grain-overlay" />
            <div className="relative flex items-center justify-between p-4 md:p-8">
              <span className="text-sm tabular-nums text-text-secondary">
                {dict.gallery.imageCounter((openIndex ?? 0) + 1, filtered.length)}
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label={dict.common.close}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-border text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center px-4 pb-8 md:px-28">
              {/* Visible (not swipe-only) on every breakpoint — a translucent
                  backdrop keeps the touch target legible over the picture on
                  mobile, where there's less surrounding space than on
                  desktop. Swipe still works alongside these. Positioned with
                  logical start/end (not left/right) and the glyph mirrored
                  via rtl:scale-x so "previous" reads correctly in RTL. */}
              <button
                type="button"
                onClick={prev}
                aria-label={dict.gallery.previousImage}
                className="absolute start-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/70 text-text-primary backdrop-blur-sm transition-colors hover:border-accent hover:text-accent md:start-8 md:bg-transparent md:backdrop-blur-none"
              >
                <span className="inline-block text-xl rtl:-scale-x-100" aria-hidden="true">
                  ‹
                </span>
              </button>

              <figure
                key={active.id}
                className="animate-fade-in flex max-h-full min-h-0 flex-col items-center"
              >
                <div
                  className="relative"
                  style={{ height: "min(68svh, 720px)", aspectRatio: "4 / 5", maxWidth: "100%" }}
                >
                  <Media
                    fill
                    src={activePhoto?.src}
                    objectPosition={activePhoto?.position}
                    alt={activeAlt}
                    tone={active.tone}
                    sizes="(min-width: 768px) 60vw, 100vw"
                  />
                </div>
                <figcaption className="mt-5 text-center text-sm text-text-secondary">
                  {active.caption[locale]}
                  <span className="mx-3 opacity-40" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-text-muted">{dict.gallery.categories[active.category]}</span>
                </figcaption>
              </figure>

              <button
                type="button"
                onClick={next}
                aria-label={dict.gallery.nextImage}
                className="absolute end-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/70 text-text-primary backdrop-blur-sm transition-colors hover:border-accent hover:text-accent md:end-8 md:bg-transparent md:backdrop-blur-none"
              >
                <span className="inline-block text-xl rtl:-scale-x-100" aria-hidden="true">
                  ›
                </span>
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
