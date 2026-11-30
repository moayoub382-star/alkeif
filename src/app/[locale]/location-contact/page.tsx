import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { MapPreview } from "@/components/shared/MapPreview";
import { OpenStatus } from "@/components/shared/OpenStatus";
import { ButtonLink } from "@/components/ui/Button";
import { ContactForm } from "@/components/forms/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { Link } from "@/i18n/Link";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";
import { dayHoursLines } from "@/lib/hours";
import { site } from "@/content/site";
import { getDictionary } from "@/i18n/getDictionary";
import { isLocale, type Locale } from "@/i18n/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return pageMetadata({
    title: dict.meta.locationContact.title,
    description: dict.meta.locationContact.description(site.name[locale]),
    path: "/location-contact",
    locale,
  });
}

const sectionHeading = "text-[11px] font-medium uppercase tracking-[0.25em] text-text-muted";

export default async function LocationContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const t = dict.pages.locationContact;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: dict.common.home, href: "/" },
            { name: dict.meta.locationContact.title, href: "/location-contact" },
          ],
          locale
        )}
      />

      <PageHero eyebrow={t.eyebrow} title={t.title} />

      <section className="py-16 md:py-24">
        <Container className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="min-w-0 space-y-14">
            <div>
              <h2 className={sectionHeading}>{t.addressTitle}</h2>
              <address
                className="mt-4 space-y-1 font-display text-2xl not-italic leading-snug text-text-primary md:text-3xl"
                itemScope
                itemType="https://schema.org/PostalAddress"
              >
                <p itemProp="streetAddress">
                  <bdi>{site.address.line1}</bdi>
                  {site.address.line2 && (
                    <>
                      <br />
                      <bdi>{site.address.line2}</bdi>
                    </>
                  )}
                </p>
                <p>
                  <bdi>
                    <span itemProp="addressLocality">{site.address.city}</span>,{" "}
                    <span itemProp="addressRegion">{site.address.state}</span>{" "}
                    <span itemProp="postalCode">{site.address.zip}</span>
                  </bdi>
                </p>
              </address>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-secondary">{site.address.landmark[locale]}</p>
              <ButtonLink
                href={site.address.mapsUrl}
                variant="secondary"
                arrow
                className="mt-6"
                ariaLabel={dict.locationHours.mapAria(site.name[locale])}
              >
                {dict.common.getDirections}
              </ButtonLink>
            </div>

            <div>
              <h2 className={sectionHeading}>{t.contactTitle}</h2>
              <dl className="mt-4 space-y-3 text-base text-text-secondary">
                <div className="flex gap-4">
                  <dt className="w-32 shrink-0 text-text-muted">{t.general}</dt>
                  <dd className="min-w-0 break-words">
                    <a href={`tel:${site.contact.phoneHref}`} dir="ltr" className="hover:text-accent" itemProp="telephone">
                      {site.contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-4">
                  <dt className="w-32 shrink-0 text-text-muted">{t.reservationsLabel}</dt>
                  <dd className="min-w-0 break-words">
                    <a href={`tel:${site.contact.reservationsPhoneHref}`} dir="ltr" className="hover:text-accent">
                      {site.contact.reservationsPhoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-4">
                  <dt className="w-32 shrink-0 text-text-muted">{t.email}</dt>
                  <dd className="min-w-0 break-words">
                    <a href={`mailto:${site.contact.email}`} className="hover:text-accent">
                      <bdi>{site.contact.email}</bdi>
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className={sectionHeading}>{t.parkingTitle}</h2>
              <ul className="mt-4 max-w-md space-y-3 text-sm leading-relaxed text-text-secondary">
                <li>{site.parking.selfParking[locale]}</li>
                <li>{site.parking.valet[locale]}</li>
                <li>{site.parking.rideshare[locale]}</li>
              </ul>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-12">
            <MapPreview locale={locale} className="min-h-[300px]" />

            <div>
              <h2 className={sectionHeading}>{t.hoursTitle}</h2>
              {/* Live: evaluated on the client, in Las Vegas time (this page
                  is statically generated, so it can't be computed here). */}
              <OpenStatus className="mt-3 text-sm text-text-secondary" />
              <p className="mt-1 text-xs text-text-muted">{t.pacificTime}</p>
              <table className="mt-5 w-full text-sm">
                <caption className="sr-only">{t.hoursTitle}</caption>
                <tbody>
                  {site.hours.map((h) => (
                    <tr key={h.day} className="border-b border-border last:border-0">
                      <th scope="row" className="py-3 pe-4 text-start font-normal text-text-secondary">
                        {dict.common.days[h.day]}
                      </th>
                      <td className="py-3 text-end text-text-primary">
                        {dayHoursLines(h, locale, dict.locationHours.closed).map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-secondary">{site.walkInPolicy[locale]}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-surface py-16 md:py-28">
        <Container className="mx-auto max-w-2xl">
          <h2 className="text-headline font-display text-text-primary">{t.sendMessageTitle}</h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary">
            {t.sendMessageBody}{" "}
            <Link href="/reservations" className="underline underline-offset-4 hover:text-accent">
              {t.sendMessageLink}
            </Link>{" "}
            {t.sendMessageSuffix}
          </p>
          <div className="mt-10">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
