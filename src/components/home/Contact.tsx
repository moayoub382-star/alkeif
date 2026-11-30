"use client";

import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { TextLink } from "@/components/ui/TextLink";
import { HoursSummary } from "@/components/shared/HoursSummary";
import { OpenStatus } from "@/components/shared/OpenStatus";
import { site } from "@/content/site";
import { useDictionary, useLocale } from "@/i18n/DictionaryProvider";

const label = "text-[11px] font-medium uppercase tracking-[0.25em] text-text-muted";

/**
 * Everything a guest needs to find and reach the restaurant, once: address
 * and directions, phone and email, opening hours. The Footer leaves these out
 * on the homepage (it shows them on every other page) so nothing repeats.
 */
export function Contact() {
  const dict = useDictionary();
  const locale = useLocale();
  const t = dict.home.contact;

  return (
    <section id="contact" className="scroll-mt-16 bg-background py-16 md:py-28">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal variant="fade">
              <Eyebrow>{t.eyebrow}</Eyebrow>
            </Reveal>
            <h2 className="text-headline font-display text-text-primary">
              <RevealText text={t.title} />
            </h2>
          </div>
          <Reveal variant="fade-up" delay={200}>
            <ButtonLink
              href={site.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              arrow
              className="px-8 py-3.5"
              ariaLabel={dict.locationHours.mapAria(site.name[locale])}
            >
              {dict.common.getDirections}
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal
          variant="fade-up"
          delay={100}
          className="mt-12 grid gap-10 border-t border-border pt-10 sm:grid-cols-2 md:mt-16 md:pt-12 lg:grid-cols-3 lg:gap-16"
        >
          <div>
            <h3 className={label}>{dict.footer.visit}</h3>
            <address className="mt-4 space-y-1 text-base not-italic text-text-primary">
              <p>
                <bdi>{site.address.line1}</bdi>
              </p>
              {site.address.line2 && (
                <p>
                  <bdi>{site.address.line2}</bdi>
                </p>
              )}
              <p>
                <bdi>
                  {site.address.city}, {site.address.state} {site.address.zip}
                </bdi>
              </p>
            </address>
          </div>

          <div>
            <h3 className={label}>{dict.pages.locationContact.contactTitle}</h3>
            <div className="mt-4 space-y-1 text-base text-text-primary">
              <a
                href={`tel:${site.contact.phoneHref}`}
                dir="ltr"
                className="block w-fit py-1 font-display text-2xl transition-colors hover:text-accent"
              >
                {site.contact.phoneDisplay}
              </a>
              <a
                href={`mailto:${site.contact.email}`}
                className="block w-fit break-all py-1 text-text-secondary transition-colors hover:text-accent"
              >
                <bdi>{site.contact.email}</bdi>
              </a>
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className={label}>{dict.footer.hours}</h3>
            <OpenStatus showHours={false} className="mt-4 text-sm text-text-primary" />
            <HoursSummary className="mt-4" />
          </div>
        </Reveal>

        <Reveal variant="fade" delay={200} className="mt-12">
          <TextLink href="/location-contact">{t.more}</TextLink>
        </Reveal>
      </Container>
    </section>
  );
}
