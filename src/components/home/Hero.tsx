"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { RevealText } from "@/components/ui/RevealText";
import { OpenStatus } from "@/components/shared/OpenStatus";
import { useDictionary } from "@/i18n/DictionaryProvider";

export function Hero() {
  const dict = useDictionary();
  const t = dict.hero;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // The <video> ships with no `src`, so nothing is downloaded until this
    // effect decides motion is welcome:
    //  - prefers-reduced-motion: keep the still frame (a complete-looking
    //    fallback), never start the video;
    //  - Data Saver / 2G-class connections (navigator.connection is
    //    Chromium-only, so this only ever narrows behavior): same;
    //  - otherwise pick the file by viewport — a 720p ~5MB encode on phones,
    //    the full 1080p ~16MB on larger screens — instead of sending every
    //    device the desktop file.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (connection?.saveData) return;
    if (connection?.effectiveType === "slow-2g" || connection?.effectiveType === "2g") return;

    const video = videoRef.current;
    if (!video) return;

    const compact = window.matchMedia("(max-width: 767px)").matches;
    video.muted = true;
    video.src = compact ? "/videos/hero-720.mp4" : "/videos/hero.mp4";
    const onPlaying = () => video.setAttribute("data-ready", "true");
    video.addEventListener("playing", onPlaying, { once: true });
    // Autoplay can still be blocked in rare cases (aggressive power-saving
    // modes) — the still frame stays, which is a complete-looking fallback.
    video.play().catch(() => {});
    return () => video.removeEventListener("playing", onPlaying);
  }, []);

  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative -mt-16 flex min-h-[100svh] flex-col overflow-hidden bg-background md:-mt-[88px]"
    >
      {/* Opens from black: the whole frame eases up over ~1.6s. */}
      <div className="absolute inset-0 motion-safe:animate-scale-in">
        <Image
          src="/videos/hero-poster.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          // Inset by 1px on every side (the poster behind it is identical, so
          // the seam is invisible): a video the exact size of the poster
          // would replace it as the page's Largest Contentful Paint when its
          // first frame lands seconds later on a slow connection, even though
          // the visible hero (the poster) was there all along.
          className="absolute inset-px h-[calc(100%-2px)] w-[calc(100%-2px)] object-cover object-center opacity-0 transition-opacity duration-[1600ms] ease-out data-[ready=true]:opacity-100"
        />
      </div>

      {/* Cinematic grade: a floor for the headline, a soft crown for the
          header, and a vignette so the eye settles on the centre. */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background via-background/40 to-background/5" />
      {/* Left-side shade behind the headline/subheading, so the longer copy
          stays readable over the bright skyline. */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-background/80 via-background/45 via-45% to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-background/70 to-transparent" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: "inset 0 0 min(20vw, 260px) rgba(10, 15, 30, 0.45)" }}
      />
      <div className="grain-overlay" />

      {/*
       * No separate logo mark here: the Header's own logo — visible above this
       * section because the Header stays transparent over the Hero — is the
       * brand mark and is rendered in white while it sits over the footage
       * (see Header.tsx). A second copy in the middle of the frame read as
       * redundant.
       */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-6 pb-8 pt-36 md:px-10 md:pb-10 lg:px-16">
        <p className="mb-6 flex items-center gap-4 text-xs font-medium uppercase tracking-[0.3em] text-accent motion-safe:animate-fade-up [animation-delay:150ms]">
          <span aria-hidden="true" className="h-px w-10 shrink-0 bg-accent/60" />
          {t.eyebrow}
        </p>

        {/* Longer headline than the original two-word lines, so it's set a
            little smaller than `text-mega` and balanced across two lines on
            desktop ("Discover the Best Hookah / Experience in Las Vegas"). */}
        <h1
          id="hero-title"
          className="max-w-[900px] font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.02] tracking-[-0.025em] text-balance text-text-primary"
        >
          <RevealText text={t.title} trigger="load" delay={350} />
        </h1>

        <p className="mt-7 max-w-[600px] text-base leading-relaxed text-text-secondary md:mt-9 md:max-w-[660px] md:text-subhead motion-safe:animate-fade-up [animation-delay:1100ms]">
          {t.description}
        </p>

        {/*
         * Reserve first, Menu second. Side by side from ~330px up (each
         * button grows to share the row); on narrower phones flex-wrap
         * stacks them full-width instead of squeezing the labels.
         */}
        <div className="mt-9 flex flex-wrap gap-3 motion-safe:animate-fade-up [animation-delay:1300ms] md:mt-11 md:gap-4">
          <ButtonLink
            href="/reservations"
            ariaLabel={dict.common.reserveATableAria}
            className="grow basis-36 whitespace-nowrap px-6 py-4 text-[15px] sm:grow-0 sm:px-10"
          >
            {dict.common.reserveATable}
          </ButtonLink>
          <ButtonLink
            href="/menu"
            variant="secondary"
            className="grow basis-36 whitespace-nowrap px-6 py-4 text-[15px] sm:grow-0 sm:px-10"
          >
            {dict.common.viewMenu}
          </ButtonLink>
        </div>

        {/* md:pr-20 keeps the open/closed status clear of the floating WhatsApp button. */}
        <div className="mt-14 grid grid-cols-3 items-end gap-4 border-t border-white/15 pt-5 text-xs text-text-secondary motion-safe:animate-fade-in [animation-delay:1800ms] md:mt-20 md:pr-20">
          <p className="hidden md:block">
            <bdi>
              {site.address.line1} · {site.address.city}, {site.address.state}
            </bdi>
          </p>
          <a
            href="#menu"
            aria-label={t.scroll}
            className="col-span-3 mx-auto flex flex-col items-center gap-3 text-[11px] uppercase tracking-[0.25em] md:col-span-1"
          >
            <span>{t.scroll}</span>
            <span aria-hidden="true" className="scroll-cue" />
          </a>
          <p className="hidden justify-self-end md:block">
            <OpenStatus showHours={false} />
          </p>
        </div>
      </div>
    </section>
  );
}
