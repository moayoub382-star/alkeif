import { ContactActions } from "@/components/shared/ContactActions";
import { Link } from "@/i18n/Link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Media } from "@/components/ui/Media";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PageSchema } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { events } from "@/content/events";
import { interior } from "@/content/media";
import { site } from "@/content/site";
import { getDictionary } from "@/i18n/getDictionary";
import { isLocale, type Locale } from "@/i18n/config";
import { formatEventDate } from "@/lib/date";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return pageMetadata({
    title: dict.meta.events.seoTitle,
    description: dict.meta.events.description(site.name[locale]),
    path: "/events",
    locale,
  });
}

export default async function EventsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const t = dict.pages.events;

  return (
    <>
      <PageSchema path="/events" name={dict.meta.events.title} locale={locale} home={dict.common.home} />

      <PageHero eyebrow={t.eyebrow} title={t.title} />

      <Container className="py-16 md:py-28">
        {events.length === 0 ? (
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <h2 className="text-headline font-display text-text-primary">{t.emptyTitle}</h2>
              <p className="mt-6 max-w-md text-base leading-[1.8] text-text-secondary md:text-lg">{t.emptyDescription}</p>
              <ContactActions />
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-primary underline underline-offset-4">
                <Link href="/menu">View the menu</Link>
                <Link href="/location-contact">Hours & directions</Link>
              </div>
              <ButtonLink href="/private-dining" variant="tertiary" arrow className="mt-4 block w-fit">
                {t.cta}
              </ButtonLink>
            </div>
            <Reveal variant="image" className="relative aspect-[4/3] lg:col-span-5 lg:col-start-8">
              <Media
                fill
                src={interior.diningRoom2.src}
                objectPosition={interior.diningRoom2.position}
                alt="A screen above the illuminated Al Keif sign and dining tables"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </Reveal>
          </div>
        ) : (
          <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">
            {events.map((event) => (
              <li key={event.slug}>
                <time dateTime={event.date} className="text-xs uppercase tracking-[0.2em] text-accent">
                  {formatEventDate(event.date, locale, { year: true })}
                </time>
                <h2 className="mt-2 font-display text-2xl text-text-primary">{event.title[locale]}</h2>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{event.description[locale]}</p>
              </li>
            ))}
          </ul>
        )}
        {events.length > 0 && <ContactActions />}
      </Container>
    </>
  );
}
