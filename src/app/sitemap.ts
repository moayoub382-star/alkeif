import { pageUrl } from "@/lib/url";
import type { MetadataRoute } from "next";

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
    entries.push({
      url: pageUrl(path),
      lastModified: now,
      changeFrequency: path === "" || path === "/menu" ? "weekly" : "monthly",
      priority: path === "" ? 1 : path === "/reservations" || path === "/menu" ? 0.9 : 0.6,
    });
  }

  return entries;
}
