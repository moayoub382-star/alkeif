import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";

export function pageMetadata({
  title,
  description,
  path,
  locale,
}: {
  title: string;
  description: string;
  /** Locale-agnostic path, e.g. "/menu" — the locale prefix is added here. */
  path: string;
  locale: Locale;
}): Metadata {
  const url = `${site.url}/${locale}${path}`;
  const name = site.name[locale];
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} — ${name}`,
      description,
      url,
      siteName: name,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${name}`,
      description,
    },
  };
}
