import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Media } from "@/components/ui/Media";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";
import { restaurant } from "@/content/media";
import { site } from "@/content/site";
import { getDictionary } from "@/i18n/getDictionary";
import { isLocale, type Locale } from "@/i18n/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return pageMetadata({
    title: dict.meta.ourStory.title,
    description: dict.meta.ourStory.description(site.name[locale]),
    path: "/our-story",
    locale,
  });
}

export default async function OurStoryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const t = dict.pages.ourStory;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: dict.common.home, href: "/" },
            { name: dict.meta.ourStory.title, href: "/our-story" },
          ],
          locale
        )}
      />

      <PageHero eyebrow={t.eyebrow} title={t.title} />

      <section className="bg-background py-20 md:py-36">
        <Container>
          <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal variant="image" className="relative aspect-[4/5] lg:col-span-5">
              <Media
                fill
                src={restaurant.ourStory.diningRoom?.src}
                objectPosition={restaurant.ourStory.diningRoom?.position}
                alt={t.diningRoomImageAlt}
                caption={t.diningRoomImageCaption}
                tone="warm"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </Reveal>
            <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
              <Reveal variant="fade">
                <Eyebrow>{t.philosophyTitle}</Eyebrow>
              </Reveal>
              <p className="font-display text-[clamp(1.5rem,1rem+1.9vw,2.6rem)] leading-[1.3] text-text-primary">
                <RevealText text={t.philosophyP1} />
              </p>
              <Reveal variant="blur" delay={150}>
                <p className="mt-10 max-w-md text-base leading-[1.8] text-text-secondary md:text-lg">{t.philosophyP2}</p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-surface py-20 md:py-36">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6 lg:col-start-1">
              <Reveal variant="fade">
                <Eyebrow>{t.chefEyebrow}</Eyebrow>
              </Reveal>
              <h2 className="text-headline font-display text-text-primary">
                <RevealText text={t.chefName} />
              </h2>
              <Reveal variant="blur" delay={150}>
                <p className="mt-8 max-w-lg text-base leading-[1.8] text-text-secondary md:text-lg">{t.chefBio}</p>
                <p className="mt-4 text-xs text-text-muted">{t.chefBioNote}</p>
              </Reveal>
            </div>
            <Reveal variant="image" className="relative aspect-square lg:col-span-5 lg:col-start-8">
              <Media
                fill
                src={restaurant.ourStory.chef?.src}
                objectPosition={restaurant.ourStory.chef?.position}
                alt={t.chefImageAlt}
                tone="deep"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-background py-24 text-center md:py-40">
        <Container>
          <h2 className="mx-auto max-w-[16ch] text-statement font-display text-text-primary">
            <RevealText text={t.closing} />
          </h2>
          <Reveal variant="fade-up" delay={200} className="mt-10">
            <ButtonLink href="/reservations" arrow ariaLabel={dict.common.reserveATableAria}>
              {dict.common.reserveATable}
            </ButtonLink>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
