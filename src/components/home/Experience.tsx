"use client";

import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { TextLink } from "@/components/ui/TextLink";
import { vegas } from "@/content/media";
import { useDictionary } from "@/i18n/DictionaryProvider";

const pillars = ["atmosphere", "cuisine", "hospitality"] as const;

/**
 * The whole restaurant experience in one screen: a single statement over the
 * Las Vegas night (real footage stills — the city, never presented as the
 * room) and three one-line pillars.
 */
export function Experience() {
  const t = useDictionary().home.experience;

  return (
    <section
      id="experience"
      className="on-dark relative isolate scroll-mt-16 overflow-hidden bg-background py-20 md:py-36"
    >
      <div className="absolute inset-0 -z-10">
        <Media
          fill
          src={vegas.nightWide.src}
          objectPosition={vegas.nightWide.position}
          alt={t.imageAlt}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-background/60" />
        <div className="absolute inset-0 bg-linear-to-r from-background/85 via-background/45 to-background/10 rtl:bg-linear-to-l" />
        <div className="absolute inset-x-0 top-0 h-1/4 bg-linear-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background to-transparent" />
        <div className="grain-overlay" />
      </div>

      <Container>
        <Reveal variant="fade">
          <Eyebrow>{t.eyebrow}</Eyebrow>
        </Reveal>
        <h2 className="max-w-[20ch] text-statement font-display text-text-primary">
          <RevealText text={t.statement} />
        </h2>

        <ol className="mt-14 grid gap-10 border-t border-border pt-10 md:mt-20 md:grid-cols-3 md:gap-12 md:pt-12">
          {pillars.map((key, i) => (
            <Reveal as="li" key={key} variant="fade-up" delay={i * 100}>
              <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-accent">
                <span aria-hidden="true" className="tabular-nums text-text-muted">
                  0{i + 1}
                </span>
                {t[key].label}
              </p>
              <p className="mt-4 max-w-[18ch] font-display text-2xl leading-snug text-text-primary md:text-[1.75rem]">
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
