# Search and customer discovery

## Scope and release boundary

Management confirmed that Vercel serves 16491fe from development/guest-experience, the homepage is indexed, the domain is assigned, Search Console is verified and the sitemap was submitted. Do not push to that deployment branch or change accounts without release approval. The local candidate uses the same public URLs. No new location pages, service claims, training permissions or submission services were added.

## Crawl and retrieval

The site sends one wildcard rule allowing public paths and disallowing /api/. With no narrower user-agent groups, that rule applies equally to Googlebot, Bingbot, OAI-SearchBot and PerplexityBot. There is no bot-specific rendering. Server HTML includes menu prices, hours, address, phone, FAQ text and crawlable links. Retired booking links redirect to contact. All three old submission routes reject POSTs. Robots directives are not authentication.

- Googlebot covers Google Search, including eligibility for AI Overviews and AI Mode. Indexing and snippet eligibility matter. No special AI schema or file is required.
- Bingbot supports Bing search discovery. Bing indexing may help discovery in Copilot. Google and Bing referrers alone cannot establish an AI citation.
- OAI-SearchBot is for ChatGPT search. GPTBot is a separate model-development crawler. ChatGPT-User describes user-initiated fetches, which can follow different rules.
- PerplexityBot is a search crawler. Perplexity-User is user-initiated retrieval. Google-Extended controls certain Gemini training and grounding uses separately from Google Search.
- No new allow rules for training. The inherited wildcard is permissive and is **not** a training opt-out. A management decision on training or product-specific restrictions should consider any grounding tradeoffs. Keep preview authentication, noindex, API restrictions and existing firewall policies. No llms.txt is required.

On the approved production host verify a representative menu, event, location and private dining URL with URL Inspection and Bing URL Inspection. Compare Google-selected canonicals to the submitted ones. Check server logs and firewall challenges for verified crawler requests, using official IP feeds or verification procedures before any firewall exceptions. A user-agent string alone proves nothing. Preview builds should retain noindex. Only production and isolated indexability tests should use SITE_INDEXABLE=true. No production firewall or crawl log was available for this change.

## Measurement setup for management approval

1. In GA4 Admin, select the correct property and its web data stream for https://alkeiflv.com. Copy the Measurement ID beginning G-. It is public. No API secret, service account or Google Tag Manager container is needed.
2. Before activation disable automatic Enhanced Measurement on that stream, including page history, outbound link and form events. Avoid duplicate collection through other tags. Enable email redaction and review data retention, consent requirements and regional settings. Keep analytics off until reviewed. Google Maps embeds have separate behavior.
3. After deployment authorization, set NEXT_PUBLIC_GA4_ID to that Measurement ID for Vercel Production only and rebuild. Do not use a secret as the value. Leave unset elsewhere. The site requires the exact canonical origin and an affirmative choice under Analytics preferences in the footer. Consent is not implied by scrolling. The current implementation is opt-in, without a pop-up on arrival.
4. Test decline, allow, navigation, withdrawal and cross-tab preferences using Tag Assistant and DebugView. Confirm no Google tag request before opt-in and no additional measurement after decline. Decline sets the GA disable flag and expires standard first-party GA cookies. Browser storage restrictions can make the choice session-only. Verify the provider's actual cookies and consent behavior before release.
5. Register event-scoped custom dimensions for inquiry_context, menu_category and ai_source. Use page_view filtered to /menu for menu visits. Track menu_click, menu_category_click, happy_hour_click, phone_click, email_click, directions_click and whatsapp_click. Birthday links in the birthday section are tagged birthday. Other private dining contacts are private_event, sports page contacts sports, and others general. These describe click context, not the contents of a conversation. No customer-entered details belong in events.
6. Report page views and click rates by landing page, device and source. The optional ai_source classification recognizes known ChatGPT, Perplexity, Gemini and Copilot origins on entry when provided. Direct, stripped and unrecognized referrals remain unattributed. No arbitrary source URLs, fragments, search strings or link destinations are event parameters. Never place customer data in marketing URLs. Do not interpret clicks as reservations, visits, citations or revenue. Reconcile aggregate staff counts separately.

## Search tools and IndexNow

- Keep the existing Search Console property and submitted sitemap. Inspect changed URLs and compare queries, impressions, clicks and pages over comparable 28-day periods. Avoid repeated sitemap submissions.
- With account permission, sign in to Bing Webmaster Tools, import the verified Search Console property or use Bing's DNS verification. Confirm https://alkeiflv.com/sitemap.xml and inspect key URLs. In AI Performance, if available, review cited pages, citations and grounding queries over time. Separate citation reporting from referral clicks and Google search activity. No external setup was performed.
- IndexNow is optional for this small, mostly static site. First check whether a host integration already submits changes. If updates become frequent, generate a dedicated random IndexNow key using a secure generator. Publish only the required matching UTF-8 proof file on the verified host. Its contents are intentionally public, separate from all private deployment credentials.
- After a successful authorized production deployment, compare canonical paths and normalized content fingerprints to the last successful production manifest. Include meaningful text, prices, hours, metadata, links, schema, redirects and removals. Exclude build hashes, animation state and deployment timestamps. Seed the baseline once without a mass ping. Check actual production responses and allow only canonical https://alkeiflv.com URLs from the trusted inventory, plus verified previously public URLs that now redirect or return 404/410. Exclude previews, private APIs, parameters and fragments.
- Use one server-side release job with a fixed IndexNow endpoint and bounded batches. Send host, key, keyLocation and changed urlList only. Deduplicate by release and fingerprint. Record accepted responses separately from indexing. Back off for 429 and transient failures. Investigate authorization or format errors before resubmitting. No client-side trigger, public submit endpoint or scheduled full-site resubmission.

## Content decisions

Confirm the Facebook profile and canonical Maps pin before changing sameAs. Management approval and evidence are needed for Spring Valley boundaries, cross streets, parking, kitchen cutoff, venue capacity, group policies, specific sports schedules, alcohol-free venue claims, new testimonials, business history or new experience pages. Use authentic material on existing pages first. Do not imply kitchen service until closing. Never mark up unscheduled events or unverified ratings.

## Official references for release verification

- [Google Search AI features](https://developers.google.com/search/docs/appearance/ai-features) and [Google crawler controls](https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers)
- [Google local business data](https://developers.google.com/search/docs/appearance/structured-data/local-business) and [site names](https://developers.google.com/search/docs/appearance/site-names)
- [OpenAI bots](https://platform.openai.com/docs/bots) and [Perplexity crawlers](https://docs.perplexity.ai/guides/bots)
- [Bing Webmaster Tools](https://www.bing.com/webmasters/) and [IndexNow protocol](https://www.indexnow.org/documentation)
- [Google consent guidance](https://developers.google.com/tag-platform/security/guides/consent) and [GA4 page views](https://developers.google.com/analytics/devguides/collection/ga4/views)

Official documentation and Facebook requests were blocked by the workspace network. Recheck provider guidance before changing any live settings. No indexing, rankings or citations are guaranteed.
