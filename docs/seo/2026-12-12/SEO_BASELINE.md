# SEO Baseline — KARGAR Business Services (12 December 2026)

Branch `seo/kargar-ranking-recovery-2026-12`, cut from `origin/main` at **180f337** (the commit live on production: GitHub commit status for `main` reads "Deployment has completed"). Baseline captured before any edit.

## 1. Data available and not available

| Source | Status | Effect |
|---|---|---|
| Repository + local build | Available | Source of truth for routes, metadata, sitemap, schema |
| Production raw HTML (curl/fetch of all 43 sitemap URLs) | Available, 12 Dec 2026 | Status, canonical, robots, title, H1, body size per URL |
| Historical manual ranks (supplied screenshots, 5/13/23 Nov) | Available, 43 rows (1 exact duplicate) | `historical_rankings.csv`. Device and location not recorded |
| Google Search Console | **Not available** (no credentials in this environment) | No clicks, impressions, CTR, average position, indexing or manual-action data |
| GA4 / CRM conversions | **Not available** | No organic-lead baseline. Template and steps in §6 |
| Keyword volume/difficulty/CPC tools | **Not available** | All volume/difficulty/CPC/trend columns left blank, never estimated |
| Live localized SERP (India/Pune, mobile/desktop) | **Not available** | No current-rank or competitor-position claims |
| Vercel dashboard/logs | **Not available** (team access forbidden in previous sessions) | Deploy state read from the GitHub commit-status API only |

## 2. Production technical baseline (raw HTML, 12 Dec 2026)

- **43/43 sitemap URLs return 200**, each with a self-referencing absolute canonical, `index, follow` meta robots, exactly one H1, at least one JSON-LD block, and server-rendered body copy (prerendered HTML: 237–1,953 words inside `<main>`). No JS dependency for primary content.
- `robots.txt`: 200, `Allow: /`, `Disallow: /admin`, sitemap referenced. `/admin` additionally sends `X-Robots-Tag: noindex, nofollow`.
- `sitemap.xml`: 200, `application/xml`, 43 `<loc>` entries, `X-Robots-Tag: noindex` on the sitemap file itself (does not affect URL discovery).
- Host and protocol variants: `http://www` → 308 → `https://www` (1 hop); `https://` apex → 308 → `https://www` (1 hop); `http://` apex → `https://` apex → `https://www` (**2 hops**, Vercel domain default, low priority).
- Trailing slash → 308 to the slashless URL. Uppercase path → 404 (no duplicate). Query strings → 200 with the clean canonical.
- Unknown path → **real 404** with a noindexed "Page Not Found" document (not a soft 404).
- Legacy `/home` and the four consolidated `/services/{category}/{service}` URLs → single-hop 308 to their owners.
- **Defect found:** homepage reviews strip prerendered placeholder numbers: `4.9/5`, `200+ Verified Reviews` (hard-coded fallbacks; the database holds **7** published reviews) and `0+ Projects Completed` / `0+ Enterprise Clients` (hard-coded 500 and 50 that animate from 0, with no source document). Fixed in this release (see the final report).
- Hero stats (98%, 95%, 100%, 6) prerender their real values, and each comes from the Company Profile.

Full per-URL data: `url_inventory.csv`.

## 3. Historical ranking baseline (manual checks, not GSC)

42 unique observations across 31 keywords. "P1/3" = page 1, position 3 on that page. Movement for keywords checked more than once:

| Keyword | 5 Nov | 13 Nov | 23 Nov |
|---|---|---|---|
| Building Maintenance Services in Pune | P1/3 | P1/1 | – |
| Corporate Housekeeping Services in Pune | P2/4 (office page) | P1/8 (corporate page) | P1/4 (commercial page) |
| Facility Staffing & Manpower Services in Pune | P1/1 | P1/1 | P1/1 |
| Housekeeping Services for Housing Societies in Pune | P1/1 | P1/5 | P1/1 |
| Facility Maintenance Services in Pune (FM pillar) | P1/1 | P1/3 | P1/1 |
| Housekeeping Cost in Pune | P1/3 | P1/2 | – |
| Healthcare Housekeeping, Pune | P1/2 | P1/2 | P1/1 |
| Commercial HVAC Maintenance pune | P1/2 | P1/1 | – |
| Society Facility Management pune | P1/2 | **P2/3** | – |

**Reading:** up to 23 Nov the record shows stable or improving page-1 visibility. The only recorded decline is *Society Facility Management pune* (13 Nov). **The reported recent ranking loss is not in this dataset**: there is no observation after 23 Nov, so its size, scope and timing are unknown.

## 4. Root-cause hypotheses (none confirmed, ranked by fit)

1. **24 Nov release (PR #2, merge 1299dd2).** Deployed the day after the last rank check. It changed 7 ranking pages (housekeeping hub, housekeeping staff, FM pillar, maintenance pillar, electrical, HVAC, security hub). *Corrected 12 Dec (Phase 2): an earlier version said 11. The rendered-HTML comparison in `RANKING_LOSS_INVESTIGATION.md` shows commercial, corporate and office housekeeping and building maintenance were review-stamped but not changed.* and 301-redirected four `/services/...` detail URLs into Pune pages. Large on-page rewrites can cause re-evaluation and temporary movement. **Test:** in GSC compare each of those 11 pages for 28 days before and after 24 Nov, and check whether the four retired URLs had clicks before redirecting.
2. **URL switching inside the corporate/commercial/office housekeeping trio.** The ranking URL changed three times in three checks. That is consistent with Google testing several similar pages, but it is not proof of harmful cannibalisation. **Test:** GSC page/query report for those queries; look for impressions split across the URLs.
3. **Measurement noise.** Manual checks with unrecorded device, location and personalisation can vary by several positions between sessions. **Test:** repeat checks with a fixed device and location (see `rank_tracking.csv`), and rely on GSC average position.
4. **Algorithmic or seasonal change.** Not assessed: Search Status Dashboard and Trends were not checked with authorised tools. Do not attribute a drop to a core update without a dated incident that matches GSC data.
5. **Technical regression: ruled out for the current production build.** No noindex, canonical, status, robots or render problems found (section 2).

## 5. Priority

| Priority | Item | Status |
|---|---|---|
| P0 | Crawl/index blockers | None found on production |
| P0 | Prerendered placeholder review figures (accuracy/trust) | Fixed on branch |
| P1 | Protect ranking URLs; avoid further rewrites until GSC confirms the cause | Applied: link-only edits to protected pages |
| P1 | GSC diagnosis of hypotheses 1–3 | **Blocked: GSC access** |
| P2 | Validated new pages (industrial FM, technical manpower) and guides (FM cost, society FM checklist) | Implemented on branch |
| P2 | Locality pages (PCMC, Chakan, Hinjewadi and others) | HOLD: no local evidence |

## 6. Analytics export: owner steps (no data fabricated)

**GSC** (Performance → Search results): Search type Web, Country India. Export **Queries** and **Pages** for (a) the last 28 complete days vs the previous 28 days, (b) last 7 vs previous 7, (c) 16 months, (d) Device = Mobile and Desktop separately, and (e) a custom range 27 Oct–23 Nov vs 25 Nov–22 Dec to isolate the 24 Nov release. Also export Indexing → Pages, Sitemaps, Manual actions, Security issues, Crawl stats and Core Web Vitals. For the page/query view, filter Page = each protected URL and export Queries.

**GA4**: Reports → Engagement → Events, filtered Session default channel group = Organic Search. Use the site's existing events (`src/lib/analytics.ts`): `contact_form_submit`, `call_click`, `whatsapp_click`, `email_click` and `cta_click`. Check in GA4 DebugView that `contact_form_submit` fires only on a successful submission before treating it as a lead count. Export counts by landing page per month. Export no personal data.

Paste results into `rank_tracking.csv` (clicks, impressions, CTR, avg_position, lead_count columns) without overwriting the historical rows.
