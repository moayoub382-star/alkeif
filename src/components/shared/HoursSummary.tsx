"use client";

import { weekHours } from "@/lib/hours";
import { useDictionary, useLocale } from "@/i18n/DictionaryProvider";

/** The week's opening hours, one row per day with its full name. */
export function HoursSummary({ className = "" }: { className?: string }) {
  const dict = useDictionary();
  const locale = useLocale();
  const days = dict.common.days;
  const rows = weekHours(locale, dict.locationHours.closed);

  return (
    <ul className={`space-y-2 text-sm text-text-secondary ${className}`}>
      {rows.map((row) => (
        <li key={row.day} className="flex justify-between gap-4">
          <span className="shrink-0 text-text-muted">{days[row.day]}</span>
          <span className="text-end">
            {row.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}
