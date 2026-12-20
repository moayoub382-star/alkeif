"use client";

import { useEffect, useRef, useState } from "react";
import { useLocalizedPathname } from "@/i18n/useLocalizedPathname";
import { contactContext, referral } from "@/lib/discovery";
import { publicPaths } from "@/content/publicPaths";
import { site } from "@/content/site";

const id = process.env.NEXT_PUBLIC_GA4_ID;
const preference = "alkeif:analytics:v1";
let initialized = false;
let lastPage = "";

function tag(...args: unknown[]) {
  void args;
  // Google's command queue requires the original Arguments object.
  // eslint-disable-next-line prefer-rest-params
  ((window as Window & { dataLayer?: unknown[] }).dataLayer ??= []).push(arguments);
}

function applyConsent(allow: boolean) {
  if (!id) return;
  Reflect.set(window, `ga-disable-${id}`, !allow);
  if (!allow) {
    lastPage = "";
    if (initialized) {
      tag("consent", "update", { analytics_storage: "denied" });
      for (const cookie of ["_ga", "_ga_" + id.slice(2)]) {
        for (const domain of ["", `; Domain=${location.hostname}`]) {
          document.cookie = `${cookie}=; Max-Age=0; Path=/${domain}; Secure; SameSite=Lax`;
        }
      }
    }
    return;
  }

  if (!initialized) {
    tag("consent", "default", {
      ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied",
    });
    tag("js", new Date());
    const script = document.createElement("script");
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    script.async = true;
    script.referrerPolicy = "no-referrer";
    document.head.appendChild(script);
    initialized = true;
  }
  tag("consent", "update", { analytics_storage: "granted" });
  tag("config", id, {
    send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
    page_location: site.url + location.pathname, page_referrer: referral(document.referrer).page_referrer ?? "",
  });
}

function readPreference() {
  try {
    return localStorage.getItem(preference) === "allow";
  } catch {
    return false;
  }
}

export function Analytics() {
  const path = useLocalizedPathname();
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const known = publicPaths.includes(path);

  useEffect(() => {
    if (!id || !/^G-[A-Z0-9]+$/.test(id) || location.origin !== site.url) return;
    function sync() {
      setAllowed(readPreference());
    }
    function storage(event: StorageEvent) {
      if (event.key === preference || event.key === null) sync();
    }
    const frame = requestAnimationFrame(sync);
    window.addEventListener("storage", storage);
    window.addEventListener("pageshow", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", storage);
      window.removeEventListener("pageshow", sync);
    };
  }, []);

  useEffect(() => {
    if (allowed !== null) applyConsent(allowed && known);
  }, [allowed, known]);

  useEffect(() => {
    if (!allowed || !known) return;

    function send(event: string, details: Record<string, string> = {}) {
      tag("event", event, { page_location: site.url + path, ...details });
    }
    if (lastPage !== path) {
      const source = lastPage ? { page_referrer: site.url + lastPage } : referral(document.referrer);
      send("page_view", source);
      lastPage = path;
    }

    function click(e: MouseEvent) {
      const link = e.target instanceof Element && e.target.closest("a");
      if (!(link instanceof HTMLAnchorElement)) return;
      const channel = link.protocol === "tel:" ? "phone"
        : link.protocol === "mailto:" ? "email"
        : link.href === site.social.whatsapp ? "whatsapp" : null;
      if (channel) {
        // One interaction, segmented by context rather than counted twice.
        send(channel + "_click", { inquiry_context: contactContext(path, !!link.closest("#birthdays")) });
      } else if (link.href === site.address.mapsUrl) {
        send("directions_click");
      } else if (link.origin === site.url && link.pathname === "/menu") {
        const section = link.hash.slice(1);
        if (link.dataset.offer === "happy-hour") send("happy_hour_click");
        else if (section && /^[a-z-]{1,32}$/.test(section)) send("menu_category_click", { menu_category: section });
        else send("menu_click");
      }
    }
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, [allowed, path, known]);

  function choose(value: boolean) {
    try {
      localStorage.setItem(preference, value ? "allow" : "decline");
    } catch {
      // The choice lasts for this document if the browser blocks storage.
    }
    setAllowed(value);
    dialog.current?.close();
  }

  if (allowed === null) return null;
  return (
    <li>
      <button type="button" className="cursor-pointer text-xs text-text-muted hover:text-accent"
        onClick={() => dialog.current?.showModal()}>Analytics preferences</button>
      <dialog ref={dialog} aria-labelledby="analytics-title"
        className="fixed inset-0 m-auto w-[min(90vw,27rem)] rounded-lg bg-white p-6 text-left text-[#172e68] backdrop:bg-black/60">
        <h2 id="analytics-title" className="font-display text-2xl">Optional analytics</h2>
        <p className="my-4 text-sm leading-relaxed">
          Google Analytics is {allowed ? "on" : "off"}. Allow cookies to measure page visits, referral sources
          and clicks on menus and contact links? You can change this choice here at any time.
        </p>
        <div className="grid grid-cols-2 gap-3">
          {[false, true].map(value => (
            <button type="button" key={String(value)} onClick={() => choose(value)}
              className="min-h-11 cursor-pointer rounded-md bg-[#172e68] px-3 text-sm text-white">
              {value ? "Allow" : "Decline"}
            </button>
          ))}
        </div>
        <button type="button" className="mt-3 min-h-11 cursor-pointer text-sm underline" onClick={() => dialog.current?.close()}>
          Close without changes
        </button>
      </dialog>
    </li>
  );
}
