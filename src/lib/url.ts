import { site } from "@/content/site";

/**
 * Absolute public URL for a site path — no language prefix.
 * pageUrl("/") -> "https://alkeiflv.com", pageUrl("/menu") -> "https://alkeiflv.com/menu".
 * Used for canonical tags, Open Graph, the sitemap and JSON-LD.
 */
export function pageUrl(path: string): string {
  return path === "" || path === "/" ? site.url : `${site.url}${path}`;
}
