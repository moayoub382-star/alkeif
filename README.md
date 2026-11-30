# ALKEIF Restaurant & Lounge — Las Vegas

A bilingual (English + Arabic, real RTL), cinematic restaurant website built
with Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4. No
animation, i18n, or UI libraries — motion is IntersectionObserver +
rAF-throttled transforms + CSS, and i18n is a small typed dictionary system.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000  (redirects to /en; /ar is Arabic)
npm run build    # type-checked production build (all routes, both locales)
npm run lint
```

## Structure

| Path | What lives there |
|---|---|
| `src/app/[locale]/` | Every page. `/en/*` and `/ar/*`, prefixed by `src/proxy.ts` (cookie → `Accept-Language` → English). |
| `src/components/home/` | The homepage chapters: Hero → Intro → Experience → Cuisine → Atmosphere → Story → Gallery → Private Dining → Las Vegas → Reservation. |
| `src/components/ui/` | `Media`, `Reveal`, `RevealText`, `Parallax(Media)`, `PageHero`, `Button`, `TextLink`… |
| `src/components/layout/` | Header (adapts to the chapter beneath it), full-screen mobile nav, Footer, sticky mobile reserve bar, language switcher. |
| `src/content/` | All facts and copy as typed data: `site.ts` (NAP, hours), `menu.ts`, `gallery.ts`, `private-dining.ts`, `faq.ts`, `media.ts`. Translatable fields are `{ en, ar }`. |
| `src/i18n/` | `dictionaries/en.ts` is the schema; `ar.ts` is typed `typeof en`, so a missing Arabic string is a build error. |
| `src/lib/` | Hours/reservation logic (overnight and multi-service aware), metadata, JSON-LD, OG image. |
| `src/app/api/` | `reservations`, `contact`, `private-dining` route handlers (validated, rate-limited, localized errors). |

## Adding real photography (the one thing still pending)

Every picture on the site renders through `components/ui/Media`. A slot with
no photograph shows an on-brand design plate at its final size, crop and
motion, so photos drop in with **no layout or component changes**:

1. Put the file in `public/media/` (landscape ≥ 2400 px for wide slots,
   ≥ 1600×2000 for tall ones — Next generates AVIF/WebP sizes).
2. Set its path in `src/content/media.ts`, e.g.
   `restaurant.cuisine["lamb-chops"] = { src: "/media/lamb-chops.jpg", position: "50% 40%" }`.

Slots: `experience.*`, `cuisine[dishSlug]`, `atmosphere.*`, `privateDining.*`,
`ourStory.*`, `gallery[imageId]`, `menuCategories[slug]`, `spaces[slug]`.

The stills already in `public/media/` (`vegas-*.jpg`) come from the
client-supplied Las Vegas aerial footage and are used only where the page is
about the city (the Las Vegas chapter, the closing reservation scene, the
private-dining hero, the share card) — never presented as the restaurant.

## Hours model

`site.hours[].periods` supports several services per day (Sunday: brunch +
dinner) and closing times past midnight (a `close` earlier than its `open`
means the next day, e.g. Mon–Thu `17:00 → 01:00`). Open/closed status,
reservation slots, lead-time math, the calendar file and JSON-LD all derive
from that one structure. The live "Open now" badge is evaluated on the client
in Las Vegas time (pages are statically generated).

## Media pipeline

- Hero: `hero.mp4` (1080p) for large screens, `hero-720.mp4` (~5 MB) for
  phones, chosen in `Hero.tsx`; never loaded under `prefers-reduced-motion`
  or Data Saver — the poster frame stays.
- `next.config.ts`: AVIF-first images, 30-day image cache, 1-day cache on
  `/videos`, `/media`, `/brand`.

## Placeholder content

Everything under `src/content/` is sample data for the brand (fictional 555
phone numbers, `.example` domain) until real facts replace it. Testimonials
and events are intentionally empty — never fabricated.

## Not built yet

CMS/admin, real reservation platform integration (the API is an in-memory
stub; swap the `fetch("/api/reservations")` call in `ReservationForm.tsx` for
a vendor), transactional email/SMS, event RSVP pages.
