"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { RevealText } from "@/components/ui/RevealText";
import { OpenStatus } from "@/components/shared/OpenStatus";
import { useDictionary } from "@/i18n/DictionaryProvider";

export function Hero() {
  const dict = useDictionary();
  const t = dict.hero;
  const videoRef = useRef<HTMLVideoElement>(null);

  const [playing, setPlaying] = useState(false);

  function toggleVideo() {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) return video.pause();
    if (!video.src) {
      video.src = window.matchMedia("(max-width: 767px)").matches
        ? "/videos/hero-720.mp4"
        : "/videos/hero.mp4";
    }
    video.play().catch(() => setPlaying(false));
  }

  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative -mt-16 flex min-h-[100svh] flex-col overflow-hidden bg-background md:-mt-[88px]"
    >
      {/* Opens from black: the whole frame eases up over ~1.6s. */}
      <div className="absolute inset-0 motion-safe:animate-scale-in">
        <Image
          src="/media/alkeif-dining-room.jpg"
          alt={t.posterAlt}
          fill
          preload
          sizes="(max-width: 768px) 1100px, 100vw"
          className="object-cover object-[36%_center] md:object-center"
        />
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          data-ready={playing}
          className="absolute inset-0 h-full w-full object-cover opacity-0 motion-safe:transition-opacity duration-700 data-[ready=true]:opacity-100"
        />
      </div>

      {/* Cinematic grade: a floor for the headline, a soft crown for the
          header, and a vignette so the eye settles on the centre. */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background via-background/50 md:via-background/20 to-background/5" />
      {/* Left-side shade behind the headline/subheading, so the longer copy
          stays readable over the bright skyline. */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-background/80 via-background/35 via-45% to-transparent" />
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
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-6 pb-8 pt-28 md:pt-36 md:px-10 md:pb-10 lg:px-16">
        <p className="mb-6 flex items-center gap-4 text-xs font-medium uppercase tracking-[0.19em] text-[#c1dfff] motion-safe:animate-fade-up [animation-delay:150ms]">
          <span aria-hidden="true" className="h-px w-10 shrink-0 bg-accent/60" />
          {t.eyebrow}
        </p>

        {/* Longer headline than the original two-word lines, so it's set a
            little smaller than `text-mega` and balanced across two lines on
            desktop. */}
        <h1
          id="hero-title"
          className="max-w-[820px] font-display text-[clamp(3.6rem,7.6vw,7.5rem)] leading-[1.02] tracking-[-0.025em] text-balance text-text-primary"
        >
          <RevealText text={t.title} trigger="load" delay={120} />
        </h1>

        <p className="mt-7 max-w-[600px] text-base leading-relaxed text-white/95 md:mt-6 md:max-w-[565px] md:text-subhead motion-safe:animate-fade-up [animation-delay:450ms]">
          {t.description}
        </p>

        {/*
         * Reserve first, Menu second. Side by side from ~330px up (each
         * button grows to share the row); on narrower phones flex-wrap
         * stacks them full-width instead of squeezing the labels.
         */}
        <div className="mt-9 flex flex-wrap gap-3 motion-safe:animate-fade-up [animation-delay:600ms] md:mt-11 md:gap-4">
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

        <a href={`tel:${site.contact.phoneHref}`} className="mt-6 flex w-fit flex-wrap items-baseline gap-x-3 gap-y-1 border-l-2 border-[#e7c489] pl-4 text-sm text-white">
          <strong className="font-medium text-[#ffe1ad]">Happy Hour · 6–8 PM</strong>
          <span className="underline underline-offset-4">Call to confirm dates &amp; offers</span>
        </a>

        {/* md:pr-20 keeps the open/closed status clear of the floating WhatsApp button. */}
        <div className="mt-7 grid grid-cols-3 items-center gap-2 border-t border-white/15 pt-5 text-xs text-text-secondary motion-safe:animate-fade-in [animation-delay:750ms] md:mt-12 md:pr-20">
          <a href={site.address.mapsUrl} className="hidden hover:underline md:block">
            {site.address.line1} · {site.address.line2} ↗
          </a>
          <button type="button" onClick={toggleVideo}
            className="col-span-2 flex min-h-11 cursor-pointer items-center gap-3 text-xs tracking-wide text-white md:col-span-1 md:justify-self-center">
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-full border border-white/50">{playing ? "Ⅱ" : "▷"}</span>
            {playing ? "Pause skyline" : "Play Vegas skyline"}
          </button>
          <a href="#contact" className="self-center justify-self-end text-white hover:underline">
            <span className="md:hidden">Hours & map ↓</span>
            <span className="hidden md:block"><OpenStatus showHours={false} /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
