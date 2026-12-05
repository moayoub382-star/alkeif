import type { Locale } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";

// Plain synchronous TS module, importable from both Server and Client
// Components. Server Components call this directly from their own `params`;
// Client Components read it from DictionaryProvider's context instead (see
// src/i18n/DictionaryProvider.tsx). English is the only locale.
const dictionaries = { en };

export type Dictionary = typeof en;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
