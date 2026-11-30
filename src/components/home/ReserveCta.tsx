"use client";

import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { TextLink } from "@/components/ui/TextLink";
import { OpenStatus } from "@/components/shared/OpenStatus";
import { vegas } from "@/content/media";
import { useDictionary } from "@/i18n/DictionaryProvider";

/**
 * The closing scene. The button goes to the real reservation page and its
 * live availability/validation flow (src/app/api/reservations) — nothing here
 * is a stand-in. Groups are pointed at Private Dining, the only homepage
 * mention of it now that its own section is gone.
 */
export function ReserveCta() {
  const dict = useDictionary();
  const t = dict.home.reserve;

  return (
    <section
      id="reserve-cta"
      className="on-dark relative isolate overflow-hidden bg-background py-20 text-center md:py-32"
    >
      <div className="absolute inset-0 -z-10">
        <Media
          fill
          src={vegas.fountainNight.src}
          objectPosition={vegas.fountainNight.position}
          alt={t.imageAlt}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-background/70" />
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "radial-gradient(55% 55% at 50% 50%, rgba(10,15,30,0.35), rgba(10,15,30,0.85))" }}
        />
        <div className="grain-overlay" />
      </div>

      <Container className="relative z-10">
        <Reveal variant="fade">
          <Eyebrow align="center">{t.eyebrow}</Eyebrow>
        </Reveal>
        <h2 className="mx-auto text-display font-display text-text-primary">
          <RevealText text={t.title} />
        </h2>
        <Reveal variant="blur" delay={200}>
          <p className="mx-auto mt-7 max-w-md text-base leading-[1.8] text-text-secondary md:text-lg">{t.body}</p>
        </Reveal>
        <Reveal variant="fade-up" delay={350} className="mt-10">
          <ButtonLink
            href="/reservations"
            arrow
            ariaLabel={dict.common.reserveATableAria}
            className="px-10 py-4 text-[15px]"
          >
            {t.cta}
          </ButtonLink>
        </Reveal>
        <Reveal variant="fade" delay={500} className="mt-8 flex flex-col items-center gap-5 text-sm text-text-secondary">
          <OpenStatus />
          <TextLink href="/private-dining">{t.groups}</TextLink>
        </Reveal>
      </Container>
    </section>
  );
}
