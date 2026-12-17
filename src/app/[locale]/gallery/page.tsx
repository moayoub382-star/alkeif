import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";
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
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: dict.common.home, href: "/" },
            { name: dict.meta.gallery.title, href: "/gallery" },
          ],
          locale
        )}
      />

      <PageHero eyebrow={t.eyebrow} title={t.title} />

      <Container className="py-12 md:py-20">
        <GalleryClient />
      </Container>
    </>
  );
}
