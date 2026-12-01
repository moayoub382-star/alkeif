"use client";

import { siWhatsapp } from "simple-icons";
import { site } from "@/content/site";
import { useDictionary } from "@/i18n/DictionaryProvider";
import { BrandIcon } from "@/components/shared/SocialLinks";

/**
 * Floating WhatsApp chat button, bottom-right on every page. On small
 * screens it automatically lifts above the mobile Reserve/Call bar while
 * that bar is showing, and hides while the mobile menu is open — both
 * handled in CSS (`.whatsapp-fab` in globals.css), no scroll listeners.
 */
export function WhatsAppButton() {
  const dict = useDictionary();
  const href = site.social.whatsapp;
  if (!href) return null;
  const label = dict.common.social.whatsapp;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="whatsapp-fab fixed right-4 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_-6px_rgba(0,0,0,0.35)] md:right-6 md:size-15"
    >
      <BrandIcon icon={siWhatsapp} size={28} />
    </a>
  );
}
