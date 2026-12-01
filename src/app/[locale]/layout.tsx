import type { Metadata, Viewport } from "next";
import { Amiri, Fraunces, IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyReserveBar } from "@/components/layout/StickyReserveBar";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { DictionaryProvider } from "@/i18n/DictionaryProvider";
import { getDictionary } from "@/i18n/getDictionary";
import { dirFor, isLocale, locales, type Locale } from "@/i18n/config";
import { site } from "@/content/site";
import { restaurantJsonLd } from "@/lib/schema";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Arabic faces, not preloaded (so English visitors never pay for them unless a
// glyph actually needs one — the decorative Arabic wordmark on the homepage
// uses Amiri everywhere; Plex Arabic is applied to <html> only on /ar). Amiri (a calligraphic Naskh) carries
// editorial headlines to match Fraunces's warmth; IBM Plex Sans Arabic carries
// body/UI text to match Inter's clarity. globals.css re-points the shared
// font variables at these under html[lang="ar"].
const amiri = Amiri({
  variable: "--font-amiri",
  weight: ["400", "700"],
  subsets: ["arabic", "latin"],
  display: "swap",
  preload: false,
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  weight: ["300", "400", "500", "600"],
  subsets: ["arabic", "latin"],
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const name = site.name[locale];

  return {
    metadataBase: new URL(site.url),
    title: {
      default: dict.meta.siteTitleDefault(name),
      template: `%s — ${name}`,
    },
    description: dict.meta.siteDescription(name),
    alternates: {
      canonical: `${site.url}/${locale}`,
      languages: {
        en: `${site.url}/en`,
        ar: `${site.url}/ar`,
      },
    },
    openGraph: {
      url: `${site.url}/${locale}`,
      siteName: name,
      type: "website",
      locale: locale === "ar" ? "ar_SA" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#1b2a5e",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const dir = dirFor(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      // Smooth anchor scrolling is set in globals.css; Next needs this flag
      // to know so it can disable it during route transitions (and to stop
      // warning about it in the console).
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${inter.variable} ${amiri.variable} ${
        locale === "ar" ? plexArabic.variable : ""
      } h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-text-primary">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd(locale)) }}
        />
        <DictionaryProvider locale={locale}>
          <a href="#main-content" className="skip-link">
            {dict.common.skipToContent}
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <StickyReserveBar />
          <WhatsAppButton />
        </DictionaryProvider>
      </body>
    </html>
  );
}
