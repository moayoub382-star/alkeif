import { ogImageAlt, ogImageContentType, ogImageSize, renderOgImage } from "@/lib/ogImage";
import { isLocale } from "@/i18n/config";

export const alt = ogImageAlt;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  return renderOgImage(isLocale(rawLocale) ? rawLocale : "en");
}
