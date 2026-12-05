"use client";

import { groupedWeekHours } from "@/lib/hours";
import { useDictionary, useLocale } from "@/i18n/DictionaryProvider";

/** The week's opening hours, consecutive days with identical hours grouped
 *  ("Sunday – Friday", "Saturday"), with full day names. */
export function HoursSummary({ className = "" }: { className?: string }) {
  const dict = useDictionary();
  const locale = useLocale();
  const days = dict.common.days;
  const groups = groupedWeekHours(locale, dict.locationHours.closed);

  return (
    <ul className={`space-y-2 text-sm text-text-secondary ${className}`}>
      {groups.map((group) => (
        <li key={group.first} className="flex justify-between gap-4">
          <span className="shrink-0 text-text-muted">
            <bdi>{group.first === group.last ? days[group.first] : `${days[group.first]} – ${days[group.last]}`}</bdi>
          </span>
          <span className="text-end">
            {group.lines.map((line) => (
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
