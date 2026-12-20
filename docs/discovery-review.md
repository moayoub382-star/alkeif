# Al Keif search discovery release review

Local candidate on development/search-discovery based on 16491fe. The active deployment branch is untouched. See [setup and external actions](search-discovery.md), [page inventory](page-audit.md) and [release checklist](launch-review.md).

## What changes for guests and search systems

- The existing homepage heading, route structure, English language, photography, skyline video, 42 items, payment prices and offer are retained. No new forms, booking endpoints, location pages, dependencies or account connections.
- A connected set of page, business, website and menu identifiers helps search systems associate the correct hours, products and business with each URL. Restaurant is already a LocalBusiness. There is no duplicate business, booking action, rating or invented event.
- South Jones Boulevard, suite, overnight hours, kitchen guidance and relevant menu examples make specific questions easier to answer. Contextual links shorten paths from inspiration to the menu, location and direct contact. These changes support retrieval without guaranteeing results.
- Reveal elements start visible and animate only when a functioning observer identifies offscreen content. This also helps guests and crawlers without JavaScript.
- The previous consent integration required an outside signal. The optional footer dialog now provides a choice and withdrawal. Only consenting visits with a valid production configuration can contribute to measurement. A footer-only control may result in low participation. Counts represent interactions, not confirmed bookings or sales.

## Changed files and purpose

Paths in the following table start at src/app/[locale]/ and refer to each listed file. Every public page now identifies its page entity and links it to the site. Nested pages include linked breadcrumbs.

| File | Additional purpose |
|---|---|
| layout.tsx | Emit one shared Restaurant and WebSite per document. |
| page.tsx | Associate the approved homepage with the restaurant. |
| events/page.tsx | Link game-night planning to the menu and hours. |
| faq/page.tsx | Use a single FAQPage sourced from visible answers. |
| gallery/page.tsx | Connect photos with the menu, group dining and visit information. |
| location-contact/page.tsx | Distinguish overnight hours from kitchen availability and link event options. |
| menu/page.tsx | Connect structured menu, hours and group planning. |
| our-story/page.tsx | Identify the AboutPage and link food and photography. |
| private-dining/page.tsx | Add direct birthday contacts and menu and gallery links. |
| legal/privacy-policy/page.tsx | Describe optional analytics and preference changes. |
| legal/accessibility/page.tsx | Link the existing statement to its page and breadcrumb entities. |
| legal/terms/page.tsx | Link the existing terms to their page and breadcrumb entities. |

Other paths start at the repository root.

| File | Purpose |
|---|---|
| src/app/globals.css | Keep reveal content visible by default. |
| src/lib/useReveal.ts | Arm below-the-fold motion only after observer feedback. |
| src/app/sitemap.ts | Consume the common public URL inventory. |
| src/content/publicPaths.ts | Share approved paths between sitemap and analytics. |
| src/content/faq.ts | Clarify hours, menu examples, birthday planning and arrival. |
| src/content/site.ts | Specify South Jones Boulevard in arrival guidance. |
| src/i18n/dictionaries/en.ts | Refine menu, FAQ and sports search snippets. |
| src/components/home/Hero.tsx | Identify Happy Hour clicks separately. |
| src/components/home/MenuPreview.tsx | Link directly to desserts. |
| src/components/layout/Footer.tsx | Locate analytics preferences alongside legal links. |
| src/components/layout/StickyReserveBar.tsx | Offer directions on the contact page instead of linking back to itself. |
| src/components/seo/Analytics.tsx | Consent, withdrawal, manual page views and segmented click events. |
| src/components/seo/JsonLd.tsx | Safely serialize shared page and breadcrumb data. |
| src/lib/schema.ts | Link stable identifiers, page types, menu sections, contact and reservation facts. |
| src/lib/discovery.ts | Limit referral information and classify contact context. |
| src/lib/discovery.test.ts | Exercise referral privacy and contact classification. |
| scripts/test-routes.mjs | Check crawl directives, entity links, FAQ and menu data across builds. |
| docs/launch-review.md | Reflect confirmed indexing and the new consent workflow. |
| docs/page-audit.md | Record all candidate titles, headings, descriptions and schema types. |
| docs/search-discovery.md | Document crawler scope, approvals, measurement and integration instructions. |
| docs/discovery-review.md | Record implementation, review evidence and decisions. |

## Decisions for management

Before publication, please approve the short factual copy revisions and privacy language. Separately confirm whether to enable optional analytics and Bing reporting. Keep the existing Facebook link until https://www.facebook.com/AlkeifRestaurantLounge can be checked against the restaurant name, phone and address. Confirm the map pin and coordinates against the entrance. No listings have been edited.

With evidence and approval, add a short arrival paragraph to Location covering actual parking and nearby cross streets, kitchen hours to the FAQ, and capacity, birthday arrangements and viewing details to the existing group and sports pages. Confirm any venue-wide alcohol policy before describing one. Consider an owner interview for Our Story and permissioned guest quotations with sources. Only consider dedicated pages if distinct guest questions warrant them. Avoid unsupported neighborhood and travel claims.

## Verification

- Two production-mode builds generated 22 static outputs each. The regular preview returned HTTP 200 with noindex, nofollow. The separate indexable configuration was loopback-only.
- Both route suites passed 11 public pages and 37 link targets, with metadata, canonicals, crawl directives, redirects, icons, JSON-LD relationships and menu checks. Local assertions are distinct from Google's Rich Results Test and live URL Inspection.
- The 48 unit tests passed, including repeats under three time zones. Archived email checks passed without contacting customers. TypeScript passed.
- Chromium checked all 11 pages at 320, 390, 768 and 1440 CSS pixels. No horizontal overflow, form controls, missing image alt values or skipped heading levels were found. Automated axe checks at desktop width reported no violations for the selected WCAG 2 A, AA and 2.1 AA tags. This does not establish full accessibility compliance.
- On the homepage, private dining and story pages, content remained visible without JavaScript and without IntersectionObserver. In standard motion mode the horizontal gallery revealed its remaining photos when scrolled horizontally. All 42 menu rows and both prices matched the supplied list at each width, including the additional Happy Hour pair.
- Local Chromium simulated the canonical host with a dummy ID and intercepted the tag script. Decline, allow, one page view per navigation, click labels, birthday and private event context, sanitized ChatGPT referral, withdrawal, cookie cleanup and reload passed. The initial test proxy dropped framework headers, causing a hard reload. Forwarding the navigation headers resolved the test failure. No real analytics delivery or account verification was performed.
- ESLint passed. Skyline playback stayed on demand, muted and inline. Playback and the return to the restaurant photograph passed at 320, 390 and 1440 pixels. The 320-pixel test also simulated a network failure and retried successfully.

## Performance comparison

Same workspace, production-mode preview configuration, no analytics, Chromium with external requests blocked for the transfer test. Medians of three fresh pages after one warmup. Bytes include transfer overhead. Measurements compare 16491fe with the local candidate.

| Width and URL | Document bytes before → after | Script bytes before → after | First contentful paint in ms before → after |
|---|---:|---:|---:|
| 390 / | 19,016 → 19,300 | 177,086 → 172,559 | 1,972 → 1,156 |
| 390 /menu | 19,816 → 20,344 | 169,311 → 164,745 | 588 → 1,540 |
| 1440 / | 19,016 → 19,300 | 177,086 → 172,559 | 2,168 → 3,600 |
| 1440 /menu | 19,816 → 20,344 | 169,311 → 164,745 | 1,260 → 572 |

No video was requested automatically in either version. Total document plus script transfer fell by about 4 KB on each route. Timing is mixed. The mobile menu and desktop home were slower in these samples. Shared CPU contention and different run times limit causal comparisons. Repeat on a dedicated runner before release and check field metrics after any approved rollout. These lab results cannot establish a real-user improvement or rule out regression.

### Lighthouse 13.9.0

Same protected preview settings and Lighthouse profiles for both builds. Scores are out of 100. The second homepage baseline illustrates run-to-run variation. LCP means largest contentful paint. TBT means total blocking time.

| Page and profile | Performance before → after | LCP ms before → after | TBT ms before → after | Candidate layout shift | Candidate accessibility / best practices / SEO |
|---|---|---|---|---|---|
| / mobile | 49 → 66 | 4220 → 1329 | 6200 → 8732 | 0 | 100 / 100 / 69 |
| / desktop | 62 → 61 | 595 → 599 | 1398 → 1802 | 0 | 100 / 100 / 69 |
| /menu mobile | 69 → 75 | 1265 → 1267 | 5039 → 1432 | 0 | 100 / 100 / 69 |
| /menu desktop | 71 → 97 | 408 → 343 | 742 → 144 | 0 | 100 / 100 / 69 |

The repeated baseline homepage scored 66 mobile and 61 desktop. The protected preview deliberately blocks indexing. Its SEO score does not describe the verified production homepage. Keep preview protection in place. High blocking times warrant profiling framework and hydration work on a quiet machine. Avoid treating single-run differences as proof of a ranking or performance gain.
