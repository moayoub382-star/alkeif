import { Link } from "@/i18n/Link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { PageSchema } from "@/components/seo/JsonLd";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/content/site";
import { getDictionary } from "@/i18n/getDictionary";
import { isLocale, type Locale } from "@/i18n/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return pageMetadata({
    title: dict.meta.gallery.seoTitle,
    description: dict.meta.gallery.description(site.name[locale]),
    path: "/gallery",
    locale,
  });
}

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const t = dict.pages.gallery;

  return (
    <>
      <PageSchema path="/gallery" name={dict.meta.gallery.title} locale={locale} home={dict.common.home} />

      <PageHero eyebrow={t.eyebrow} title={t.title} />

      <Container className="py-12 md:py-20">
        <GalleryClient />
        <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm text-primary underline underline-offset-4">
          <Link href="/menu">Explore the menu</Link>
          <Link href="/private-dining">Plan a private event</Link>
          <Link href="/location-contact">Hours & directions</Link>
        </div>
      </Container>
    </>
  );
}
