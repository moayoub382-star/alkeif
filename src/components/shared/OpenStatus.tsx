"use client";

import { useCallback, useSyncExternalStore } from "react";
import { isOpenNow, todayHoursLines } from "@/lib/hours";
import { useDictionary, useLocale } from "@/i18n/DictionaryProvider";

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
}

/**
 * Live "Open now / Closed now" + today's hours.
 *
 * The pages that show this are statically generated, so a status computed
 * while rendering would freeze at whatever the time was at build. This reads
 * the clock only on the client (the server snapshot is `null`, so server and
 * first client render agree — no hydration mismatch) and re-checks every 30
 * seconds, so the badge is correct the moment the page hydrates and stays
 * correct as the restaurant opens or closes. Times are always evaluated in
 * Las Vegas time, whatever the visitor's own timezone.
 */
export function OpenStatus({
  showHours = true,
  className = "",
}: {
  showHours?: boolean;
  className?: string;
}) {
  const dict = useDictionary();
  const locale = useLocale();
  const closed = dict.locationHours.closed;

  const getSnapshot = useCallback(
    () => `${isOpenNow() ? "1" : "0"}|${todayHoursLines(locale, closed).join("\n")}`,
    [locale, closed]
  );
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => null);

  if (snapshot === null) return <span aria-hidden="true" className={`inline-block min-h-5 ${className}`} />;

  const separator = snapshot.indexOf("|");
  const open = snapshot.slice(0, separator) === "1";
  const lines = snapshot.slice(separator + 1).split("\n");

  return (
    <span className={`inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 ${className}`}>
      <span className="inline-flex items-center gap-2">
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full ${open ? "bg-accent shadow-[0_0_10px_var(--color-accent)]" : "bg-text-muted"}`}
        />
        <span className="font-medium">{open ? dict.locationHours.openNow : dict.locationHours.closedNow}</span>
      </span>
      {showHours && (
        <>
          <span aria-hidden="true" className="opacity-50">
            ·
          </span>
          <span>
            {dict.locationHours.today}:{" "}
            {lines.map((line, i) => (
              <span key={line}>
                {i > 0 && (
                  <span aria-hidden="true" className="mx-1.5 opacity-50">
                    ·
                  </span>
                )}
                <span className="inline-block whitespace-nowrap">{line}</span>
              </span>
            ))}
          </span>
        </>
      )}
    </span>
  );
}
