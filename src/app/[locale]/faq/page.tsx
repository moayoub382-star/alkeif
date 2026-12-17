import type { Metadata } from "next";
import { Link } from "@/i18n/Link";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";
import { faqItems } from "@/content/faq";
import { site } from "@/content/site";
import { getDictionary } from "@/i18n/getDictionary";
import { isLocale, type Locale } from "@/i18n/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return pageMetadata({
    title: dict.meta.faq.seoTitle,
    description: dict.meta.faq.description(site.name[locale]),
    path: "/faq",
    locale,
  });
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const t = dict.pages.faq;

  return (
    <>
      <JsonLd data={faqJsonLd(faqItems, locale)} />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: dict.common.home, href: "/" },
            { name: dict.meta.faq.title, href: "/faq" },
          ],
          locale
        )}
      />

      <PageHero eyebrow={t.eyebrow} title={t.title} />

      <Container className="py-14 md:py-24">
        <div className="mx-auto max-w-3xl divide-y divide-border border-y border-border">
          {faqItems.map((item, i) => (
            <details key={i} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl leading-snug text-text-primary marker:content-none md:text-2xl">
                {item.question[locale]}
                <span
                  aria-hidden="true"
                  className="shrink-0 text-2xl text-accent transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-xl text-base leading-[1.8] text-text-secondary">
                {item.answer[locale]}{" "}
                {item.href && item.linkLabel && (
                  <Link href={item.href} className="underline underline-offset-4 hover:text-accent">
                    {item.linkLabel[locale]}
                  </Link>
                )}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </>
  );
}
