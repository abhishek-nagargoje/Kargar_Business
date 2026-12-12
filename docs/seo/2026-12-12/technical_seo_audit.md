# Technical SEO Audit — 12 December 2026

**Stack (from the repository):** React 19 + Vite SPA, React Router 7, react-helmet-async for head tags, and **build-time prerendering** (`scripts/seo/prerender.ts`, headless Chromium) of every public route to `dist/<path>.html`. It is hosted on Vercel; `vercel.json` rewrites each route to its prerendered file. There is no wildcard SPA fallback for public paths, so unknown URLs return a real 404. Routes, sitemap, rewrites, prerender list and validators all come from one inventory (`scripts/seo/route-inventory.ts`), which reads `src/features/seo/registry.ts`, `pune-landing/config/punePages.ts`, `resources/config/guides.ts` and `services/config`.

## Checks: production (raw HTML, 12 Dec) and local build (this branch)

| Check | Production | Branch build | Notes |
|---|---|---|---|
| Sitemap URLs returning 200 | 43/43 | 47/47 | `validate-sitemap` against local dist: every URL 200, self-canonical, indexable |
| Self-referencing absolute canonical | 43/43 | 47/47 | |
| Accidental noindex | 0 | 0 | 404 page and `/admin` are noindex, as intended |
| One H1 per page | 43/43 | 47/47 | |
| Meaningful body in raw HTML | yes | yes | Prerendered. Smallest: `/company-profile` (237 words in `<main>`) |
| JSON-LD present and parseable | yes | yes | `validate-schema` passes. No AggregateRating or review markup anywhere |
| Real 404 for unknown paths | yes | yes | |
| Redirect chains | 1 (http apex → https apex → www) | same | Vercel domain setting. Optional fix: set the apex redirect target straight to `https://www` in Vercel Domains |
| Trailing slash / case / query handling | 308 / 404 / clean canonical | same | |
| robots.txt | allows all, disallows /admin, lists sitemap | same | |
| Strict SEO crawl (`npm run seo:audit`) | – | 66 URLs crawled, 47 indexable, **0 critical, 0 high** | |
| Orphan pages | – | none | `check-links` inbound counts in `internal_link_audit.csv` |
| Raw markdown links leaking into HTML | – | none | postbuild check |
| Images without alt attribute (raw HTML) | see `url_inventory.csv` | same | `validate-alt-text` passes |
| Horizontal overflow at 390/768/1440 px (new pages) | – | none | Playwright |

## Issues and changes

1. **Fixed (accuracy, P0):** the homepage reviews strip prerendered fallback figures (4.9/5, "200+ Verified Reviews") and unsourced counters (500+ projects and 50+ enterprise clients, prerendered as "0+"). `ReviewStats.tsx` now renders only database figures ("4.9/5 from 7 published reviews" on 12 Dec) and hides itself when there is no data or the query fails.
2. **Fixed (sitemap truthfulness):** `lastmod` for landing pages came from the last commit to the page's *cluster* file, so a page in a new file had none and an edit to one page re-stamped every page in its cluster file. It now maps each path to its own source file. The granularity is still per file: editing one page in `housekeeping.ts` re-stamps the other pages in that file. This is a known limitation, documented in the code.
3. **Open (low):** two-hop redirect for `http://kargarbusinessservices.com`. Needs a Vercel Domains change, which this session has no access to.
4. **Open (measurement):** Core Web Vitals field data (CrUX) and Lighthouse were **not measured** in this session. Run PageSpeed Insights on `/`, `/facility-management-company-pune` and `/housekeeping-services-pune` (mobile and desktop) before and after deployment. `lighthouserc.json` exists in `frontend/` for a local Lighthouse CI run.
5. **Not changed:** no framework migration, no dependency upgrades, no redirect or URL changes.
