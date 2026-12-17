import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/content/site";
import { getDictionary } from "@/i18n/getDictionary";
import { isLocale, type Locale } from "@/i18n/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return pageMetadata({
    title: dict.meta.accessibility.seoTitle,
    description: dict.meta.accessibility.description(site.name[locale]),
    path: "/legal/accessibility",
    locale,
  });
}

export default async function AccessibilityPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const legal = dict.pages.legal;
  const t = legal.accessibility;

  return (
    <Container className="max-w-2xl py-16 md:py-24">
      <Eyebrow>{legal.legal}</Eyebrow>
      <h1 className="text-3xl md:text-4xl">{t.title}</h1>
      <p className="mt-2 text-sm text-text-muted">
        {legal.accessibilityPlaceholderNotice}
      </p>

      <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-text-secondary">
        <p>
          {t.introBefore(site.name[locale])}
          <strong className="text-text-primary">{t.wcag}</strong>
          {t.introAfter}
        </p>
        <h2 className="text-xl text-text-primary">{t.feedbackTitle}</h2>
        <p>
          {t.feedbackBody}{" "}
          <a href={`mailto:${site.contact.email}`} className="text-text-primary underline underline-offset-4 hover:text-accent">
            {site.contact.email}
          </a>{" "}
          {t.feedbackOr}{" "}
          <a href={`tel:${site.contact.phoneHref}`} className="text-text-primary underline underline-offset-4 hover:text-accent">
            {site.contact.phoneDisplay}
          </a>
          . {t.feedbackSuffix}
        </p>
        <h2 className="text-xl text-text-primary">{t.physicalTitle}</h2>
        <p>{t.physicalBody}</p>
      </div>
    </Container>
  );
}
