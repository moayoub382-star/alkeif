import { pageUrl } from "@/lib/url";
import type { MetadataRoute } from "next";
import { publicPaths } from "@/content/publicPaths";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({ url: pageUrl(path) }));
}
