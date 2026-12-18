# Alkeif Restaurant & Lounge | Launch review

**Decision — hold production.** The approved design remains on the development branch. This review covers the fork and the supplied screenshots. The existing public site, listings and inbox have not been modified. Use this document over historical TODOs, which describe earlier drafts.

## Approved menu verification

All 42 item names and 84 regular prices matched the supplied list in the browser at 320, 390, 768 and 1440 pixels. All four homepage features link to current categories. The homepage special opens the hookah section. The automated route check compares Menu structured data with the approved CSV and verifies that the two extra offers belong exclusively to Mazaya.

Local Lighthouse on the isolated indexable production build. The first mobile home run overlapped other tests. The preview retains noindex.

| Page | Device | Performance | SEO | Accessibility | Best practices |
|---|---|---:|---:|---:|---:|
| Home | mobile | 82 | 100 | 100 | 100 |
| Home Repeat | mobile | 100 | 100 | 100 | 100 |
| Home | desktop | 99 | 100 | 100 | 100 |
| Menu | mobile | 91 | 100 | 100 | 100 |
| Menu | desktop | 100 | 100 | 100 | 100 |

## Earlier measurements before menu approval

Lighthouse 13.9.0, local Chromium, Next.js production builds. Mobile uses default simulated throttling. Desktop uses the desktop preset. All four scores are out of 100. Local runs exclude public network latency and active tracking. These are synthetic lab measurements. Field LCP, INP and CLS require real traffic. TBT measures blocking time in the lab.

| Page | Device | Performance | SEO | Accessibility | Best practices | LCP (s) | TBT (ms) | CLS |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Home before | mobile | 68 | 100 | 100 | 100 | 4.29 | 709 | 0 |
| Home before | desktop | 98 | 100 | 100 | 100 | 1.18 | 0 | 0 |
| Home | mobile | 99 | 100 | 100 | 100 | 1.21 | 98 | 0 |
| Home | desktop | 100 | 100 | 100 | 100 | 0.31 | 0 | 0 |
| Menu | mobile | 76 | 100 | 100 | 100 | 1.22 | 1215 | 0 |
| Menu | desktop | 100 | 100 | 100 | 100 | 0.31 | 0 | 0 |
| Menu repeat 2 | mobile | 100 | 100 | 100 | 100 | 1.21 | 72 | 0 |
| Menu repeat 3 | mobile | 100 | 100 | 100 | 100 | 1.21 | 41 | 0 |
| Reservations | mobile | 100 | 100 | 100 | 100 | 1.06 | 58 | 0 |
| Reservations | desktop | 100 | 100 | 100 | 100 | 0.27 | 0 | 0 |

Mobile menu performance varied from 76 to 100 (median 100). The first run included an unattributed 849 ms long task. The 90 target was not consistent. Monitor the menu on real phones. Baseline home is fork commit 091d889, not the public Owner.com benchmark. Lighthouse SEO is a technical checklist. A perfect result does not establish ranking or review quality. The review build intentionally blocks indexing. These scores use the isolated indexable build.

The production build, lint, TypeScript, 38 unit tests, the same suite in three time zones, 49 email and submission checks, and 12 route checks covering 39 internal destinations passed. No known production dependency advisories were reported by npm audit. No tracked private environment file or matching common credential patterns were found. These checks do not constitute a penetration test or a guarantee of security.

Desktop and mobile browser submissions for reservations, event inquiries and contact reached the loopback catcher. Invalid submissions did not trigger leads. The mock analytics check intercepted the tag locally and verified all seven event names and consent gating. Live inbox acceptance, real GA4 reports, listing ownership and public indexing remain unverified.

## What the screenshots establish

1. **Baseline.** The supplied report shows 59/100 overall, 18/40 search visibility, 25/40 guest experience and 16/20 local listings. It reports 11th place, 11 issues and four critical issues. It does not identify the four by severity. No equivalent live rescan, ranking query, search radius or scoring formula was provided.
2. **Issues.** All eleven appear in the table below. The partly obscured title example continues in image 3.
3. **Proposed title, H1 and description.** The recommendation conflicts with the approved positioning. Keep the approved homepage headline. Use the business name, Las Vegas and hookah dining in the title, and international fusion, coffee and smoothies in the description. Avoid unsupported grill, beverage or regional claims.
4. **Keyword priorities.** Late-night restaurant, lounge, private event venue and birthday intent are covered by the homepage, menu, story, events and private dining pages. Omit unverified superlatives, narrow cuisine positioning and unconfirmed flavors.
5. **Remaining keywords and places.** The home, menu and FAQ now cover hookah and shisha. No mocktail claims, “best” or artificial “near me” copy. Treat Spring Valley, Paradise, Enterprise, The Lakes, Summerlin, Henderson, Southwest Las Vegas, the Strip and Chinatown as possible search audiences. Do not imply branches or proximity there. Confirm the actual neighborhood first. Check demand by query and location before adding geographic content.
6. **Days 1–5.** Metadata, supporting headings, alt text and copy were checked on the fork. Day 4 listing edits require authorized access. Day 5 needs a staff process for genuine reviews.
7. **Days 6–7.** Reservations and private events have dedicated pages. Birthdays have a linked section at /private-dining#birthdays. A separate birthday page needs distinct approved material. Search Console verification is prepared, account verification and submission are pending.
8. **Objectives.** Track non-branded impressions and clicks, profile calls and directions, requests by channel, staff-confirmed reservations, attended covers and private event bookings. Compare each 28-day period with the previous 28 days. Track local rankings for fixed queries and locations. Top three is a goal. A click or request cannot establish attendance or revenue.
9. **Duplicate summary.** The same objectives and caveat appear again. The reported $163/month loss is an unverified estimate. Do not use it as a revenue forecast. Re-run the same Owner.com scan after deployment for a like-for-like comparison.

## Eleven findings compared with the development build

| # | Original finding | Current evidence and status |
|---|---|---|
| 1 | H1 lacks restaurant keywords | Partial by design. “Your New Favorite Spot in Las Vegas.” stays as approved. The adjacent copy explicitly identifies the restaurant and lounge. |
| 2 | Images missing ALT | Addressed. All rendered image elements on the 12 pages had nonempty alt text. Decorative overlays remain hidden. |
| 3 | Generic description | Addressed. Unique descriptions including local cuisine, smoothies, coffee and booking intent. |
| 4 | Title differs from Google profile | Pending profile comparison. The homepage title begins with Alkeif Restaurant & Lounge. Verify exact spelling and spacing against signage and the claimed profile. |
| 5 | Inadequate targeting | Addressed for confirmed services. Additional geographic and cuisine claims deferred. |
| 6 | Too few website reviews | Pending permission or a licensed feed for genuine attributed reviews. No fabricated endorsements or rating markup. |
| 7 | Missing FAQ | Addressed. Eleven questions on /faq plus matching FAQPage data. Rich results are not guaranteed. |
| 8 | Four Google reviews | Historical count only. Check the claimed profile, obtain an official review link and invite all guests equally after visits. No incentives, gating or pressure for positive ratings. |
| 9 | Yelp name inconsistent | External. Verify the existing listing and correct its name from the approved record. Follow Yelp’s no-solicitation guidance. |
| 10 | Missing MapQuest | External. Search by address and phone, claim or correct an existing pin before submitting a new record. |
| 11 | YP name and phone inconsistent | External. Claim and reconcile both fields and merge duplicates where possible. |

## Manager sign-off checklist

- [ ] Confirm public name **Alkeif Restaurant & Lounge** versus **Al Keif**, LLC legal name, logo spelling, official domain https://alkeiflv.com and the Google Business Profile name.
- [ ] Confirm 3650 S Jones Blvd, Suite 11, Las Vegas, NV 89103, United States, entrance signage, latitude 36.1231, longitude -115.2242 and the exact suite pin. Check [Maps](https://maps.app.goo.gl/HFZ8TcefY5WuKbrQ6) and the embedded address on a phone.
- [ ] Verify (702) 640-9999 for calls and reservations, [WhatsApp](https://wa.me/17026409999), and alkeifrestaurantandloungevegas@gmail.com for general, events and press inquiries. Identify the monitored staff recipient separately. No live calls or messages were sent.
- [ ] Verify [Instagram](https://www.instagram.com/alkeiflv), [TikTok](https://www.tiktok.com/@alkeiflv) and [Facebook](https://www.facebook.com/share/1HBRTUiy1i/). Supply the permanent Facebook profile URL in place of the share link. Outbound network policy returned 403 for both Maps destinations, WhatsApp and all three social profiles. The site’s link formats and phone consistency were checked. Destination ownership and availability remain unverified.
- [ ] Confirm local opening times. Sunday, Monday, Tuesday, Wednesday, Thursday and Friday each run 6 PM to 1 AM the next day. Saturday runs 6 PM to 2 AM Sunday. Confirm kitchen cutoff, holiday exceptions and daylight-saving arrangements. No holiday overrides are configured.
- [x] Management confirmed hookah licensing and approved website promotion. No age or flavor claims have been added.
- [x] [Approved 42-item menu](menu-confirmation.csv) across 11 categories with 84 exact USD prices. The website reads from src/content/menu.ts. Keep the signed-off CSV as the independent regression reference.
- [x] Mazaya Hookah alone has daily Happy Hour from 6 to 8 PM Las Vegas time, $14.99 cash and $15.59 non-cash. Regular prices are $24.99 and $25.99 respectively.
- [ ] Verify point-of-sale matching, required pricing disclosures, tax treatment and any applicable promotional notices before launch.
- [ ] Confirm 1–12 guests, suggestion for private dining at 8+, 60-day horizon, 90 minutes’ notice, 30-minute slots and final seating 30 minutes before closing. The tentative calendar duration is 90 minutes, which can exceed closing for late requests. Confirm the desired duration. Repeated fall-back times use the first occurrence.
- [ ] Confirm walk-ins as space allows, reservations recommended Thursday–Sunday, smart casual attire, no jacket requirement, cancellation notice of 4 hours through 6 guests and 48 hours for 7+. Confirm allergy, accommodation, wheelchair and celebration procedures. Unsupported guarantees and the 24-hour reply promise were removed.
- [ ] Confirm birthdays, corporate and holiday functions, wedding-related inquiries, venue hire scope, capacity, pricing process, game schedule and screening permissions. Event budget choices below $2,500, $2,500–5,000, $5,000–10,000 and $10,000+ are estimates supplied by guests, not offers.
- [ ] Obtain legal approval for the three visibly provisional legal pages, business identity, content rights, cancellation and data retention, inbox access, Google Maps cookies, analytics consent and accessibility. Replace draft notices only after approval. No independent WCAG certification is claimed.

## Operations, integrations and external access

All three APIs validate input and send staff notifications by SMTP. A real accepted notification generates an on-screen receipt. Reservations remain **pending**. There is no availability lookup, inventory hold, database, automatic guest email or SMS. The inbox is the only intended persistent record. Assign staff to monitor it, check availability, confirm or decline with the guest, record outcomes and handle duplicate requests. Choose a booking provider with an inventory API if automatic bookings are required. The hidden spam trap deliberately returns a benign response without sending.

Use deployment secret storage for SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, EMAIL_FROM and NOTIFY_EMAIL. Use the authorized sender and monitored recipient, verify SPF, DKIM and DMARC, and test delivery, spam folders, Reply-To and failure alerts with permission. No production bindings were present in the test machine. Never send passwords in chat. TLS is required for remote SMTP. Redacted failures contain codes rather than server replies. A relay accepting mail cannot prove inbox placement.

Set TRUSTED_IP_HEADER only behind a verified proxy that overwrites x-real-ip, x-forwarded-for (last hop) or cf-connecting-ip and restricts direct origin access. Otherwise attempts share one five-per-minute bucket per form per process. Configure a shared gateway limit for multi-instance hosting. Confirm abuse monitoring, retention and deletion processes. Enable alerting on repeated 429 and 5xx responses. No guest details should enter analytics or logs.

Use delegated access to Google Business Profile, Search Console, GA4, Apple Business Connect, Yelp, MapQuest and YP. Confirm primary and secondary categories, duplicate records, official name, phone, hours, map pin and special hours. Use the canonical site, menu and reservation URLs and real photos. Track profile links with consistent campaign tags. Do not publish listing changes before owner approval.

For Search Console use DNS verification or GOOGLE_SITE_VERIFICATION (HTML content token). After authorized release inspect /, /menu, /reservations and /private-dining, submit https://alkeiflv.com/sitemap.xml and monitor indexing, enhancements, local queries and field Core Web Vitals. Run Google’s Rich Results Test and Schema Markup Validator on the public URLs. Local structural checks do not validate Google eligibility.

GA4 is optional and disabled by default. Set NEXT_PUBLIC_GA4_ID before building. The approved consent manager must set window.alkeifAnalyticsConsent to true only after opt-in, or false on withdrawal, then dispatch new Event("alkeif:consent") on window. Reapply stored consent on each page load. Disable automatic history page views and enhanced form tracking to avoid double counting. Verify page_view, phone_click, directions_click, whatsapp_click, reservation_request, contact_request and private_event_inquiry in DebugView. Mark appropriate leads as key events, track confirmed bookings separately. The code sends no form details. Test consent withdrawal and cookie removal with the chosen provider. No live analytics account was contacted.

## Deployment and rollback

1. Obtain sign-off above and explicit release authorization. Save the current production artifact, revision, hosting variables and domain settings. The previous fork revision 091d889 is a development baseline, not necessarily the live release.
2. Build an immutable candidate using the lockfile. Run npm ci, lint, unit and timezone tests, build, TypeScript, routes and local email checks. Keep SITE_INDEXABLE unset or false for development, preview and staging. Verify the noindex header and meta tag. Protect staging with authentication. Never use a live inbox for test automation.
3. Only for the public build, set SITE_INDEXABLE=true and run the build and route suite with that same setting. Confirm HTTPS, the preferred apex domain, redirects from alternate hosts, canonical links, indexability, static assets, DNS, outbound SMTP and security headers. Keep the proxy and cache host-specific. Verify HSTS subdomain readiness before release.
4. After approval switch traffic to the candidate. Smoke-test all navigation, mobile actions and one authorized tagged submission of each kind. Match reference numbers with the inbox. Monitor errors, spam, missing notifications, redirects and unexpected indexing blocks. Submit the sitemap only after these checks.
5. If critical pages fail, notifications disappear, data leaks or indexing breaks, pause submissions as needed, restore the previously saved live artifact and its compatible configuration, purge affected caches, repeat smoke tests and reconcile in-flight requests against the inbox. Retain only redacted incident evidence. No production changes were made in this review.
