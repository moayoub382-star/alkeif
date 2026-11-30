import { ogImageAlt, ogImageContentType, ogImageSize, renderOgImage } from "@/lib/ogImage";
import { isLocale } from "@/i18n/config";

// Same card as opengraph-image.tsx (see src/lib/ogImage.tsx) — Twitter/X
// doesn't reliably fall back to og:image for summary_large_image cards, so
// this needs its own file per Next's file-convention.
export const alt = ogImageAlt;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  return renderOgImage(isLocale(rawLocale) ? rawLocale : "en");
}
