import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Media } from "@/components/ui/Media";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { PrivateDiningInquiryForm } from "@/components/forms/PrivateDiningInquiryForm";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";
import { privateDiningSpaces, privateDiningPackagesNote } from "@/content/private-dining";
import { restaurant, vegas } from "@/content/media";
import { site } from "@/content/site";
import { getDictionary } from "@/i18n/getDictionary";
import { isLocale, type Locale } from "@/i18n/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return pageMetadata({
    title: dict.meta.privateDining.title,
    description: dict.meta.privateDining.description(site.name[locale]),
    path: "/private-dining",
    locale,
  });
}

const tones = ["warm", "cool", "deep"] as const;

export default async function PrivateDiningPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const t = dict.pages.privateDining;
  const home = dict.home.privateDining;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: dict.common.home, href: "/" },
            { name: dict.meta.privateDining.title, href: "/private-dining" },
          ],
          locale
        )}
      />

      <PageHero
        tone="night"
        image={{ src: vegas.stripNight.src, position: vegas.stripNight.position, alt: "" }}
        eyebrow={t.eyebrow}
        title={home.title}
        description={home.body}
      >
        <ButtonLink href="#inquire" arrow>
          {t.cta}
        </ButtonLink>
      </PageHero>

      <section className="bg-background py-20 md:py-32">
        <Container>
          <Reveal variant="fade">
            <Eyebrow>{t.spacesEyebrow}</Eyebrow>
          </Reveal>
          <h2 className="max-w-[18ch] text-statement font-display text-text-primary">
            <RevealText text={t.spacesTitle} />
          </h2>

          <div className="mt-16 md:mt-24">
            {privateDiningSpaces.map((space, i) => {
              const photo = restaurant.spaces[space.slug];
              return (
                <article
                  key={space.slug}
                  className="grid items-center gap-10 border-t border-border py-14 first:border-t-0 lg:grid-cols-12 lg:gap-16 lg:py-24"
                >
                  <Reveal
                    variant="image"
                    className={`relative aspect-[4/3] lg:col-span-6 ${i % 2 === 1 ? "lg:col-start-7" : "lg:col-start-1"}`}
                  >
                    <Media
                      fill
                      src={photo?.src}
                      objectPosition={photo?.position}
                      alt={space.name[locale]}
                      tone={tones[i % tones.length]}
                      caption={space.name[locale]}
                      sizes="(min-width: 1024px) 48vw, 100vw"
                    />
                  </Reveal>
                  <Reveal variant="fade-up" className={`lg:col-span-5 ${i % 2 === 1 ? "lg:col-start-1" : "lg:col-start-8"}`}>
                    <span aria-hidden="true" className="font-display text-5xl leading-none text-accent/65 md:text-6xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-5 text-headline font-display text-text-primary">{space.name[locale]}</h3>
                    <p className="mt-6 flex items-end gap-3 border-y border-border py-5">
                      <span dir="ltr" className="font-display text-5xl leading-none text-primary md:text-6xl">
                        {space.capacityMin}–{space.capacityMax}
                      </span>
                      <span className="pb-1 text-sm text-text-secondary">{home.unit}</span>
                    </p>
                    <p className="mt-6 max-w-lg text-base leading-[1.8] text-text-secondary">{space.description[locale]}</p>
                    <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-secondary">
                      {space.features.map((f, fi) => (
                        <li key={fi} className="flex items-center gap-2">
                          <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {f[locale]}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </article>
              );
            })}
          </div>

          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-text-muted">{privateDiningPackagesNote[locale]}</p>
        </Container>
      </section>

      <section id="inquire" className="scroll-mt-24 border-t border-border bg-surface py-20 md:py-32">
        <Container className="mx-auto max-w-2xl">
          <h2 className="text-headline font-display text-text-primary">{t.inquireTitle}</h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary">
            {t.inquireBody}{" "}
            <a href={`mailto:${site.contact.privateDiningEmail}`} className="underline underline-offset-4 hover:text-accent">
              {site.contact.privateDiningEmail}
            </a>
            .
          </p>
          <div className="mt-10">
            <PrivateDiningInquiryForm />
          </div>
        </Container>
      </section>
    </>
  );
}
