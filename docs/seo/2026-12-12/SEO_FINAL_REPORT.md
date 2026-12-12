# SEO Final Report — KARGAR Ranking Recovery (12 December 2026)

## Executive summary

- **Production is technically healthy.** All 43 live sitemap URLs return 200, are self-canonical, indexable and prerendered with real body copy. There is a real 404, single-hop redirects for the www/https/slash variants, and nothing is blocked. No crawl or index blocker explains the reported ranking loss.
- **The reported loss cannot be diagnosed from the data available.** The historical manual checks end on 23 Nov and show stable or improving page-1 visibility. The only recorded drop is *Society Facility Management pune* (P1/2 → P2/3, 13 Nov). The strongest hypothesis is the **24 Nov release**, deployed the day after the last check, which changed 7 ranking pages (not 11, as first stated; see `RANKING_LOSS_INVESTIGATION.md`) and 301-redirected four old service URLs. Confirming it needs GSC (see `SEO_BASELINE.md` §4 and §6).
- **Fixed an accuracy defect:** the homepage shipped placeholder review figures ("200+ Verified Reviews"; the database holds 7) and "0+" counters for unsourced claims.
- **Added 2 landing pages and 2 guides** with distinct intent and facts limited to the brochure and company profile. Protected ranking pages received only link-level edits.
- **Release status:** committed on branch `seo/kargar-ranking-recovery-2026-12`, all tests passing, **not pushed and not deployed**.

## Execution checklist

| Item | Status |
|---|---|
| Branch from production commit, preserve uncommitted user file | Done (180f337; `docs/seo/2026-11-24/LIVE_ENQUIRY_TEST.md` left untouched and uncommitted) |
| Stack, routing, rendering, sitemap and robots inspection | Done (`technical_seo_audit.md`) |
| Production crawl and variant tests | Done (`url_inventory.csv`, `SEO_BASELINE.md`) |
| GSC / GA4 diagnosis | **Blocked: no access.** Export steps provided |
| SERP and competitor research | **Blocked: no authorised tool.** Method provided (`competitor_research.md`) |
| Historical dataset (43 rows, 1 duplicate flagged → 42) | Done (`historical_rankings.csv`) |
| Keyword ownership and backlog decisions | Done (`keyword_master.csv`, 76 rows) |
| Fix verified defects | Done (reviews strip; sitemap lastmod mapping) |
| New pages (validated batch) | Done: 2 landing pages + 2 guides |
| Internal links to new pages | Done (6 existing pages) |
| Tests | Done (`test_results.md`). Lighthouse, Rich Results Test and live form test not run |
| Deployment | **Not authorised.** Steps in `deployment_and_rollback.md` |

## Implemented

| URL (after deploy) | Type | Target query | Why it is justified |
|---|---|---|---|
| https://www.kargarbusinessservices.com/industrial-facility-management-pune | Landing | Industrial facility management services in Pune | Combined plant/warehouse intent that the single-service industrial pages don't answer; manufacturing sector and all listed services are in the brochure. Includes the warehouse section (merged candidate) |
| https://www.kargarbusinessservices.com/technical-manpower-services-pune | Landing | Technical manpower supply in Pune (+ MST) | Staffing-model intent (technicians under the client's direction) vs the maintenance-contract pages. Role table condensed to avoid competing with `/building-maintenance-services-pune` (P1/1 on 13 Nov) |
| https://www.kargarbusinessservices.com/resources/facility-management-cost-pune | Guide | Facility management cost in Pune | Cost factors with no prices, plus single vs integrated comparison (merged candidate). Companion to the housekeeping cost guide (P1/2) |
| https://www.kargarbusinessservices.com/resources/housing-society-facility-management-checklist | Guide | Housing society FM checklist | Committee scope, compliance, reporting and handover (handover checklist merged in) |

Other changes:
- `ReviewStats.tsx`: real database figures only.
- `generate-sitemap.ts`: per-file `lastmod`.
- Links added on `/facility-management-company-pune`, `/facility-staffing-services-pune` (plus a site-management role row), `/facility-management-for-societies-pune`, `/industrial-housekeeping-services-pune`, `/facility-maintenance-services-pune` and `/industrial-security-services-pune`.
- `/resources` hub grouping updated.

No titles, descriptions, H1s or URLs of existing pages changed. No redirects were added. Detail: `content_change_log.csv`.

Files changed: `frontend/src/features/reviews/components/ReviewStats.tsx`, `frontend/src/features/pune-landing/config/pages/{specialist (new), facilityManagement, housekeeping, maintenance, security}.ts`, `frontend/src/features/pune-landing/config/punePages.ts`, `frontend/src/features/resources/config/guides.ts`, `frontend/src/features/resources/pages/ResourcesHubPage.tsx`, `frontend/scripts/seo/generate-sitemap.ts`, `frontend/scripts/qa-enquiry-journey.ts`, and the generated `frontend/public/sitemap.xml` and `frontend/vercel.json`.

## Held or rejected (with reasons)

- **Locality pages (PCMC FM, housekeeping and security; Chakan, Hinjewadi, Kharadi, Wakad, Ravet, Talegaon, Ranjangaon; Baner FM): HOLD.** There is no verified local client, site or case study. These pages would be near-duplicates, and the brief forbids a service-by-neighbourhood matrix. Coverage of Pune and PCMC is already stated on the FM pillar. *Baner FM:* the pillar is the historical owner (P1/2).
- **Pantry services: HOLD.** Already covered on the office, corporate and staffing pages; pantry scope details are unconfirmed.
- **Mechanised housekeeping, IT-park FM, pool maintenance, fire safety, CCTV monitoring, DG standalone, society waste: HOLD.** Each needs confirmation of capability, authorisation or experience.
- **Resources (STP checklist, PPM checklist, SLA/KPI checklist, generic FM vendor checklist): HOLD.** They need technical subject-matter review, or would overlap existing guides.
- **Facility manager outsourcing: UPDATE** of the staffing page instead of a new page. **Warehouse FM: MERGED** into industrial FM.
- **Corporate/commercial/office housekeeping consolidation: REJECTED for now.** The URL switching is a hypothesis only, and the three pages have distinct intents.

## Business approvals and facts needed

1. GSC and GA4 access (or the exports listed in `SEO_BASELINE.md` §6). This is the critical blocker for diagnosing the loss.
2. Pending facts recorded in code (`review.pendingFacts`):
   - that production machinery is outside the standard scope;
   - industrial or warehouse sites that may be described;
   - licences held by deployed electricians and fire technicians;
   - whether DG and HVAC technicians are supplied as resident roles.
3. Still open from earlier releases: the PSARA licence, one confirmed address form for the website, PDF and Google Business Profile, and spares and out-of-hours terms.
4. Permission-based case studies, photos of real KARGAR sites, and award documentation. These are the evidence that would justify locality pages.
5. Google Business Profile audit: owner checklist — consistent name, address and phone (the website shows "301, 3rd Floor, Unity Commercial, Baner, Pune 411045", while the profile PDF shows "301-302"); accurate categories and services; the service area set to real coverage; ask every eligible client for a review in the same neutral way, with no incentives.

## Monitoring (30/60/90 days after deployment)

- **Day 7/14/28:** GSC → Pages: are the 4 new URLs indexed? URL Inspection for those only. Do not resubmit repeatedly.
- **Day 28:** compare the 28 days after deployment with the previous 28 days, by cluster and separately for mobile and desktop. Separate branded and non-branded queries. Check that the 11 protected pages from the 24 Nov release are stable before any further edits.
- **Day 60/90:** clicks, impressions, CTR and average position for the new targets. Record organic `contact_form_submit` events by landing page. Decide whether held locality pages are justified, based on evidence plus impressions for those queries in GSC.
- Manual checks: one fixed device and location, logged in `rank_tracking.csv`, with map pack, ads and organic results recorded separately. Ignore daily movement. Do not change metadata week to week without evidence.

Realistic expectation: new pages typically take several weeks to be indexed and to settle. Page-1 or top-3 visibility is an aspiration, not a forecast, and rankings are not guaranteed.

## Deliverables in this folder

`SEO_BASELINE.md`, `historical_rankings.csv`, `keyword_master.csv`, `url_inventory.csv`, `redirect_map.csv` (existing redirects only; none added), `content_change_log.csv`, `internal_link_audit.csv`, `technical_seo_audit.md`, `competitor_research.md`, `new_pages_manifest.csv`, `test_results.md`, `deployment_and_rollback.md`, `rank_tracking.csv`, `SEO_FINAL_REPORT.md`.
