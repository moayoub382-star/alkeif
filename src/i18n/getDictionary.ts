import type { Locale } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import { ar } from "@/i18n/dictionaries/ar";

// Plain synchronous TS modules (not dynamic-imported JSON) — deliberately:
// this dictionary is short UI copy, not large paragraphs, so the simplicity
// of importing it directly from both Server and Client Components (no
// `server-only` restriction, no async loader) outweighs the small bundling
// cost of shipping both locales together. Server Components call this
// directly from their own `params`; Client Components read the current
// dictionary from DictionaryProvider's context instead (see
// src/i18n/DictionaryProvider.tsx), so they never need to know `locale`.
const dictionaries = { en, ar };

export type Dictionary = typeof en;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
