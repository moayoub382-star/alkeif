"use client";

import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { TextLink } from "@/components/ui/TextLink";
import { interior } from "@/content/media";
import { useDictionary } from "@/i18n/DictionaryProvider";

// A "hookah" pillar is on hold until the licence is issued — see
// src/content/drafts/hookah.ts.
const pillars = ["atmosphere", "cuisine", "hospitality"] as const;

/**
 * The whole restaurant experience in one screen: a single statement over a
 * real photo of the ALKEIF lounge, and three numbered pillars.
 */
export function Experience() {
  const t = useDictionary().home.experience;

  return (
    <section
      id="experience"
      // Extra bottom padding on mobile so the floating WhatsApp button and the
      // sticky Reserve bar never sit over the last pillar / link.
      className="on-dark relative isolate scroll-mt-16 overflow-hidden bg-background pt-20 pb-32 md:py-36"
    >
      <div className="absolute inset-0 -z-10">
        <Media
          fill
          src={interior.lounge.src}
          objectPosition={interior.lounge.position}
          alt={t.imageAlt}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-background/60" />
        <div className="absolute inset-0 bg-linear-to-r from-background/85 via-background/45 to-background/10" />
        <div className="absolute inset-x-0 top-0 h-1/4 bg-linear-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background to-transparent" />
        <div className="grain-overlay" />
      </div>

      <Container>
        <Reveal variant="fade">
          <Eyebrow>{t.eyebrow}</Eyebrow>
        </Reveal>
        <h2 className="max-w-[24ch] font-display text-[clamp(1.75rem,4.6vw,4rem)] leading-[1.1] tracking-[-0.02em] text-balance text-text-primary">
          <RevealText text={t.statement} />
        </h2>

        {/* Three columns from lg, stacked below. */}
        <ol className="mt-14 grid gap-10 border-t border-border pt-10 md:mt-20 md:pt-12 lg:grid-cols-3 lg:gap-12">
          {pillars.map((key, i) => (
            <Reveal as="li" key={key} variant="fade-up" delay={i * 100}>
              <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-accent">
                <span aria-hidden="true" className="tabular-nums text-text-muted">
                  0{i + 1}
                </span>
                {t[key].label}
              </p>
              <p className="mt-4 max-w-[30ch] font-display text-[clamp(1.25rem,3.5vw,2rem)] leading-[1.3] text-balance text-text-primary">
                {t[key].line}
              </p>
            </Reveal>
          ))}
        </ol>

        <Reveal variant="fade-up" delay={300} className="mt-14 md:mt-16">
          <TextLink href="/our-story">{t.cta}</TextLink>
        </Reveal>
      </Container>
    </section>
  );
}
