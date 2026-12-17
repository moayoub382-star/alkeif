import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Link } from "@/i18n/Link";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/content/site";
import { getDictionary } from "@/i18n/getDictionary";
import { isLocale, type Locale } from "@/i18n/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return pageMetadata({
    title: dict.meta.terms.seoTitle,
    description: dict.meta.terms.description(site.name[locale]),
    path: "/legal/terms",
    locale,
  });
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const legal = dict.pages.legal;
  const t = legal.terms;

  return (
    <Container className="max-w-2xl py-16 md:py-24">
      <Eyebrow>{legal.legal}</Eyebrow>
      <h1 className="text-3xl md:text-4xl">{t.title}</h1>
      <p className="mt-2 text-sm text-text-muted">
        {legal.placeholderNotice}
      </p>

      <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-text-secondary">
        <p>{t.intro(site.legalName)}</p>
        <h2 className="text-xl text-text-primary">{t.reservationsTitle}</h2>
        <p>
          {t.reservationsBody}{" "}
          <Link href="/faq" className="text-text-primary underline underline-offset-4 hover:text-accent">
            {t.reservationsLink}
          </Link>
          .
        </p>
        <h2 className="text-xl text-text-primary">{t.liabilityTitle}</h2>
        <p>{t.liabilityBody}</p>
      </div>
    </Container>
  );
}
