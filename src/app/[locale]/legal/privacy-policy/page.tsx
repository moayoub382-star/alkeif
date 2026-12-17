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
    title: dict.meta.privacyPolicy.seoTitle,
    description: dict.meta.privacyPolicy.description(site.name[locale]),
    path: "/legal/privacy-policy",
    locale,
  });
}

export default async function PrivacyPolicyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const legal = dict.pages.legal;
  const t = legal.privacyPolicy;

  return (
    <Container className="max-w-2xl py-16 md:py-24">
      <Eyebrow>{legal.legal}</Eyebrow>
      <h1 className="text-3xl md:text-4xl">{t.title}</h1>
      <p className="mt-2 text-sm text-text-muted">
        {legal.placeholderNotice}
      </p>

      <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-text-secondary">
        <p>{t.intro(site.legalName, site.name[locale])}</p>
        <h2 className="text-xl text-text-primary">{t.usageTitle}</h2>
        <p>{t.usageBody}</p>
        <p>Form submissions are sent to our team by email. Embedded maps can send your IP address and browser information to Google, which may use cookies. If you opt in to analytics, Google Analytics may measure page views and actions such as requests and clicks on contact links.</p>
        <h2 className="text-xl text-text-primary">{t.retentionTitle}</h2>
        <p>{t.retentionBody}</p>
        <h2 className="text-xl text-text-primary">{t.contactTitle}</h2>
        <p>
          {t.contactBody}{" "}
          <a href={`mailto:${site.contact.email}`} className="text-text-primary underline underline-offset-4 hover:text-accent">
            {site.contact.email}
          </a>
          .
        </p>
      </div>
    </Container>
  );
}
