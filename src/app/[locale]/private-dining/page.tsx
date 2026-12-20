import { Link } from "@/i18n/Link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { PageSchema } from "@/components/seo/JsonLd";
import { ContactActions } from "@/components/shared/ContactActions";
import { pageMetadata } from "@/lib/metadata";
import { interior } from "@/content/media";
import { site } from "@/content/site";
import { getDictionary } from "@/i18n/getDictionary";
import { isLocale, type Locale } from "@/i18n/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return pageMetadata({
    title: dict.meta.privateDining.seoTitle,
    description: dict.meta.privateDining.description(site.name[locale]),
    path: "/private-dining",
    locale,
  });
}

export default async function PrivateDiningPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const t = dict.pages.privateDining;
  const home = dict.home.privateDining;

  return (
    <>
      <PageSchema path="/private-dining" name={dict.meta.privateDining.title} locale={locale} home={dict.common.home} />

      <PageHero
        tone="night"
        image={{ src: interior.diningRoom3.src, position: interior.diningRoom3.position, alt: "Seating in the Al Keif dining room in Las Vegas" }}
        eyebrow={t.eyebrow}
        title={home.title}
        description={home.body}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#inquire" arrow>
            {t.cta}
          </ButtonLink>
          <ButtonLink
            href={`tel:${site.contact.phoneHref}`}
            variant="secondary"
            ariaLabel={dict.common.callAria(site.name[locale], site.contact.phoneDisplay)}
          >
            {dict.common.callUs} {site.contact.phoneDisplay}
          </ButtonLink>
          {site.social.whatsapp && (
            <ButtonLink
              href={site.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              ariaLabel={dict.common.social.whatsapp}
            >
              WhatsApp
            </ButtonLink>
          )}
        </div>
      </PageHero>

      <Container className="grid gap-10 py-10 md:grid-cols-2 md:gap-14 md:py-16">
        <section id="birthdays" className="scroll-mt-28">
          <h2 className="font-display text-3xl">Birthday dinners</h2>
          <p className="my-5 leading-relaxed text-text-secondary"><a className="underline underline-offset-4" href={`tel:${site.contact.phoneHref}`}>Call us</a> to reserve a table for a birthday dinner. For a larger celebration, <a className="underline underline-offset-4" href={`mailto:${site.contact.email}`}>email our team</a> with your preferred date and guest count.</p>
          <ButtonLink href="/location-contact" variant="secondary">{dict.common.contactUs}</ButtonLink>
        </section>
        <section id="venue" className="scroll-mt-28">
          <h2 className="font-display text-3xl">Venue rental inquiries</h2>
          <p className="my-5 leading-relaxed text-text-secondary">Tell us about your gathering, preferred time and seating needs. Ask our team about space, availability and pricing for your date.</p>
          <ButtonLink href="#inquire" arrow>Ask about the space</ButtonLink>
        </section>
      </Container>

      <section id="inquire" className="scroll-mt-24 bg-surface py-12 md:py-20">
        <Container className="mx-auto max-w-2xl">
          <h2 className="text-headline font-display text-text-primary">{t.inquireTitle}</h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary">
            {t.inquireBody}
          </p>
          <ContactActions />
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-primary underline underline-offset-4">
            <Link href="/gallery">See the dining room</Link>
            <Link href="/menu">View the menu</Link>
          </div>
        </Container>
      </section>
    </>
  );
}
