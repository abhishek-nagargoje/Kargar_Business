# GSC and GA4 data request: exact exports needed (12 Dec 2026)

None of the analysis below can be done yet. **No Google Search Console or GA4 data has been supplied, and no figure in this repo is invented to stand in for it.** Every ranking statement in the docs so far rests on the 43-row manual rank sheet supplied with the brief.

Property: `https://www.kargarbusinessservices.com/`. Use the **Domain property** if you have one. Otherwise use the **URL-prefix property for `https://www.`**.

The site sends these GA4 events (`frontend/src/lib/analytics.ts`):
- `contact_form_submit`
- `call_click` (param `link_url`)
- `whatsapp_click` (param `link_url`)
- `email_click`
- `cta_click`
- page views, sent manually per route (`send_page_view: false` plus a manual page_view)

A GA4 measurement ID is configured for builds. Google Ads conversion IDs are empty locally, so Ads conversions are not firing from this environment.

## Date windows (use the same windows in every export)

| Window | Dates | Why |
|---|---|---|
| A, before | 27 Oct – 23 Nov 2026 (28 days) | Before the 24 Nov release (PR #2) |
| B, after | 25 Nov – 22 Dec 2026 (28 days), or "until today" if earlier | After the release. Excludes the release day. |
| Long view | 16 months, daily | Seasonality and the Google update timeline |

In GSC use **Compare → Custom** with A against B. GSC data lags by about 2 days.

---

## Google Search Console

| # | Report | Where in GSC | Settings | Export | Used for |
|---|---|---|---|---|---|
| G1 | Queries, compare | Performance → Search results | Search type Web; Compare A vs B; metrics Clicks, Impressions, CTR, Position | Export → Google Sheets / CSV (the "Queries" tab) | Losing keywords: queries whose clicks, impressions or position fell in B |
| G2 | Pages, compare | Same report, **Pages** tab | Same | Same export (Pages tab) | Losing pages, especially the 11 pages rewritten on 24 Nov and the 4 redirected `/services/...` URLs |
| G3 | Query × Page | Same report. Filter **Page = exact URL**, then open the Queries tab. Repeat per priority URL (about 15). | Compare A vs B | Export per URL | Cannibalisation: the same query ranking on two URLs across windows (e.g. office, corporate and commercial housekeeping) |
| G4 | Query × Page in bulk (preferred) | **Search Console API** or **Looker Studio** with the "URL impression" table, dimensions query + page | Both windows | CSV | Same as G3 at full scale; G3 is the manual fallback |
| G5 | Daily trend | Performance, no comparison, 16 months, Date tab | Daily | Export (Dates tab) | Pinpoint the date of the drop. Separate 24 Nov from Google update dates and from 13 Nov (society FM drop). |
| G6 | Devices and Countries | Performance → Devices / Countries tabs | A vs B | Export | Rule out a mobile-only or non-India loss |
| G7 | Page indexing | Indexing → Pages | Look at "Why pages aren't indexed" | Export each reason's examples | Indexing: confirm the 4 old `/services/...` URLs are "Page with redirect" and the new pages get indexed |
| G8 | Sitemaps | Indexing → Sitemaps | `sitemap.xml` | Screenshot: discovered count and last read | Confirm 43 (later 47) URLs are read and the lastmod fix is picked up |
| G9 | URL Inspection | Top bar inspector, per priority URL | "Inspect URL" then "View crawled page" | Screenshot: Google-selected canonical, last crawl date | Check Google's canonical matches ours. Check the rewritten pages have been recrawled since 24 Nov. |
| G10 | Manual actions and Security issues | Security & Manual actions | — | Screenshot (expect "No issues") | Rule out penalties |
| G11 | Core Web Vitals | Experience → Core Web Vitals | Mobile and Desktop | Export | Field data, compared with the local Lighthouse numbers in test_results.md |
| G12 | Links | Links → Top linking sites, Top linked pages, Top linking text | — | Export (3 CSVs) | Check whether any external links pointed at the redirected `/services/...` URLs |

### How the GSC data will be analysed

- **Losing keywords and pages.** From G1 and G2, keep rows with impressions ≥ 20 in A. Sort by Δclicks, then Δposition. Join to `historical_rankings.csv` and `url_inventory.csv`.
- **Declining impressions and CTR.** A page whose impressions fell but whose position held points to demand or seasonality. A page whose CTR fell at the same position points to the title or description, so compare against the `RANKING_LOSS_INVESTIGATION.md` meta diffs.
- **Cannibalisation.** In G3/G4, find queries where more than one KARGAR URL has impressions in the same window, or where the top URL changed between A and B.
- **High-impression, low-CTR pages.** Pages with impressions ≥ 100 and CTR below the median for their position band. These are candidates for title and description tests.
- **Positions 4–20 (striking distance).** Queries at average position 4–20 in B with impressions ≥ 20. These get the internal-link and content-depth work first.
- **Indexing.** G7, G8 and G9 confirm every sitemap URL is "Indexed" and Google's canonical equals ours.

---

## GA4

| # | Report | Where in GA4 | Settings | Export | Used for |
|---|---|---|---|---|---|
| A1 | Landing pages, organic | Reports → Engagement → **Landing page** | Add filter "Session default channel group = Organic Search"; compare A vs B; metrics Sessions, Engaged sessions, Key events | Share → Download CSV | Organic landing-page losses: does GSC's click loss show up as sessions? |
| A2 | Key events by landing page | Explore → Free form. Rows: Landing page + query string. Columns: Event name. Values: Event count. Filter: Organic Search; event name in contact_form_submit, call_click, whatsapp_click, email_click, cta_click | A and B separately | Export CSV | Conversions: which pages produce leads, and whether lead volume fell with rankings |
| A3 | Key event setup | Admin → Data display → **Events** / Key events | — | Screenshot of which events are marked as key events | Confirm contact_form_submit, call_click and whatsapp_click are key events. If not, mark them. |
| A4 | Traffic acquisition | Reports → Acquisition → Traffic acquisition | Session default channel group; A vs B | CSV | Separate organic loss from direct, referral and paid changes |
| A5 | Pages and screens | Reports → Engagement → Pages and screens | Page path; Views, Average engagement time; A vs B | CSV | Engagement before and after the content rewrite on the 11 pages |
| A6 | Search Console link | Admin → Product links → Search Console links | — | Screenshot of linked or not | If linked, the GA4 "Search Console" collection gives query and landing-page data inside GA4 (an alternative to G4) |
| A7 | Data retention and filters | Admin → Data collection and modification → Data retention; Data filters | — | Screenshot | Make sure internal and developer traffic is filtered out and the event data covers both windows |

---

## Business data (cannot come from GSC or GA4)

- **Leads by source, A vs B:** form, phone, WhatsApp and email. From the EmailJS inbox, the call log or the CRM. Counts only; no personal data.
- **Google Business Profile → Performance:** searches, calls, website clicks and direction requests for A vs B. Export from business.google.com.

## How to hand it over

Drop the CSV and screenshot files into `docs/seo/2026-12-12/data/` (do not commit personal data). Name them by the codes above, e.g. `G1_queries_compare.csv`. Once they are in, the analysis above will be run, and `RANKING_LOSS_INVESTIGATION.md` and `rank_tracking.csv` updated with measured data in place of hypotheses.
