"use client";

import { createContext, useContext, type ReactNode } from "react";
import { defaultLocale, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/getDictionary";

// Defaults to English rather than `null` so the one legitimate no-provider
// case — app/[locale]/not-found.tsx rendering for a request whose locale
// segment failed validation, before the root layout ever reaches
// <DictionaryProvider> — degrades to an English 404 instead of crashing.
// Every normal render path is still wrapped by the real provider.
const DictionaryContext = createContext<{ dict: Dictionary; locale: Locale }>({
  dict: getDictionary(defaultLocale),
  locale: defaultLocale,
});

/**
 * Takes only `locale` (a plain, serializable string) from its Server
 * Component caller and resolves the dictionary itself on this side of the
 * boundary — a `dict` prop containing template functions (e.g.
 * `common.callAria`) can't cross Server → Client Component serialization at
 * all, so it must never be passed in from `layout.tsx`.
 */
export function DictionaryProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <DictionaryContext.Provider value={{ dict: getDictionary(locale), locale }}>
      {children}
    </DictionaryContext.Provider>
  );
}

/** For Client Components — Server Components should call getDictionary(locale)
 *  directly from their own `params` instead. */
export function useDictionary(): Dictionary {
  return useContext(DictionaryContext).dict;
}

export function useLocale(): Locale {
  return useContext(DictionaryContext).locale;
}
