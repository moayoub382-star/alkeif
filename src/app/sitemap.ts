import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { locales } from "@/i18n/config";

const routes = [
  "",
  "/menu",
  "/our-story",
  "/gallery",
  "/reservations",
  "/private-dining",
  "/events",
  "/location-contact",
  "/faq",
  "/legal/privacy-policy",
  "/legal/terms",
  "/legal/accessibility",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const path of routes) {
    const languages = Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`]));
    for (const locale of locales) {
      entries.push({
        url: `${site.url}/${locale}${path}`,
        lastModified: now,
        changeFrequency: path === "" || path === "/menu" ? "weekly" : "monthly",
        priority: path === "" ? 1 : path === "/reservations" || path === "/menu" ? 0.9 : 0.6,
        alternates: { languages },
      });
    }
  }

  return entries;
}
