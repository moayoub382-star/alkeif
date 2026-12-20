import { breadcrumbJsonLd, pageJsonLd } from "@/lib/schema";
import type { Locale } from "@/i18n/config";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function PageSchema({ path, name, locale, home }: {
  path: string;
  name: string;
  locale: Locale;
  home?: string;
}) {
  return (
    <>
      <JsonLd data={pageJsonLd(path, name, locale, Boolean(home))} />
      {home && <JsonLd data={breadcrumbJsonLd([{ name: home, href: "/" }, { name, href: path }], locale)} />}
    </>
  );
}
