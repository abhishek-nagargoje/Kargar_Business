# Test Results — 12 December 2026

All commands were run in `frontend/` on branch `seo/kargar-ranking-recovery-2026-12`, Windows 11, Node 22.

| # | Command / check | Result |
|---|---|---|
| 1 | `npm run seo` (generate robots/sitemap/vercel.json, then validate canonicals, metadata, headings, schema, alt text, governance, route coverage, internal links) | **PASS**, 47 sitemap URLs, no orphans. First run failed on two meta descriptions over 160 chars (technical manpower 168, FM cost guide 163); both were shortened and the rerun passed |
| 2 | `npm run type-check` (`tsc -b`) | **PASS**, exit 0 |
| 3 | `npm run lint` | **0 errors**, 21 warnings. `eslint` on the changed folders reports one warning, in an untouched file (`useNavigationGuard.ts`, unused disable directive). The warning count was not compared with `main` |
| 4 | `PRERENDER_CONCURRENCY=1 npm run build` (tsc, vite build, prerender, postbuild, validate-sitemap) | **PASS**: 48/48 routes prerendered (47 pages + 404 probe); vercel.json 10 redirects / 49 rewrites / 0 wildcards; no raw markdown links; every sitemap URL 200, self-canonical and indexable |
| 5 | `npm run seo:audit` (strict crawl of local dist) | **PASS**: 66 URLs crawled, 47 indexable, 0 critical, 0 high |
| 6 | `scripts/qa-enquiry-journey.ts` (Playwright; Supabase and EmailJS intercepted, so no real leads sent), with the two new landing pages added to its priority list | **119/119 PASS**: sitemap membership, raw HTML without JS, 360 px and 1280 px layout, CTA, tel links, service routing, lead record, notification email, success/failure states, empty-submit validation, no PII in analytics |
| 7 | Playwright on the 4 new URLs at 390×844, 768×1024 and 1440×900 | **12/12**: status 200, 1 H1, skip link, `<main>`, no horizontal overflow, no broken images, no page errors |
| 8 | CTA → contact form preselection on new pages | **PASS**: technical manpower → `building-technicians`; industrial FM → `facility-management` |
| 9 | Homepage reviews strip after the fix | **PASS**: prerendered HTML has no "0+" or "200+"; live render shows "4.9 /5 Average Rating · 7 Published Reviews" (real database values) |
| 10 | Production crawl, raw HTML of 43 sitemap URLs + host/slash/case/query/404/redirect variants | Recorded in `SEO_BASELINE.md` and `url_inventory.csv` |

## Not run

- **Lighthouse**: measured in Phase 2 (below). **PageSpeed Insights / CrUX field data**: not measured; field data needs real traffic after deployment.
- **Rich Results Test / Schema Markup Validator** (Google-hosted): not run. Local JSON-LD validation passed. After deployment, paste the 4 new URLs into both tools.
- **Live form submission to real inboxes**: deliberately not done (it would create real leads). Use the owner's test procedure in `docs/seo/2026-11-24/LIVE_ENQUIRY_TEST.md` after deployment.
- **GSC URL inspection, indexing and Search Status Dashboard**: no access.
- **Unit tests**: the project has no unit-test script in `package.json`. The SEO validators and the Playwright QA are its regression suite.
- **Accessibility specialist review**: not run in Phase 1. It was run in Phase 2 on the performance changes (below).

`frontend/qa-output/` (screenshots and `qa-report.json` from run 6) is a local artefact and is not committed.

---

# Phase 2: preview and performance (12 Dec 2026)

## Lighthouse: production code vs this branch, same machine, same server

Both builds were made locally and served by `scripts/seo/serve-dist.ts`, which now gzips like Vercel:
- **before** = `origin/main` (`180f337`, identical to production);
- **after** = this branch.

Tool: Lighthouse 12.8.2, Chromium 1234, default simulated throttling (mobile = Moto G Power / slow 4G; desktop preset). Scores are Performance / Accessibility / Best Practices / SEO.

| Page | Mobile before | Mobile after | Desktop before | Desktop after |
|---|---|---|---|---|
| `/` | 48 · LCP 7.5 s · TBT 580 ms | **52 · LCP 5.8 s** · TBT 600 ms | 88 · LCP 1.9 s | **90 · LCP 1.7 s** |
| `/housekeeping-services-pune` | 63 · LCP 7.2 s | **67 · LCP 6.0 s** | 88 · LCP 1.8 s | **92 · LCP 1.6 s** |
| `/facility-management-company-pune` | 61 · LCP 7.7 s | **68 · LCP 5.8 s** | 93 · LCP 1.5 s | **95 · LCP 1.3 s** |
| `/security-services-pune` (median of 3) | 63 · LCP 7.2 s | **65 · LCP 6.1 s** | 90 · LCP 1.7 s | **94 · LCP 1.3 s** |

On every page measured:
- Accessibility 96–100, Best Practices 100, SEO 100.
- CLS 0–0.005.
- FCP (mobile) 5.0–5.2 s → 4.4–4.5 s.
- Home page transfer 1,194 KiB → 873 KiB.
- Render-blocking savings estimate: 0 ms after.

New pages (after only, mobile / desktop):

| Page | Mobile | Desktop |
|---|---|---|
| industrial FM | 50 | 93 |
| technical manpower | 64 | 94 |
| FM cost guide | 54 | 96 |
| society checklist | 59 | 96 |

**Mobile TBT is noisy on this machine.** The security hub's first run read 460 ms against 70 ms before. Three repeats per build gave 100–320 ms after and 70–170 ms before, so its row uses the medians.

**Remaining mobile bottleneck.** The JS bundle (~279 KB gzip) still has to execute before the app re-renders over the prerendered HTML, because it uses `createRoot` and not hydration. The home page also bakes 11 GSAP reveal elements at opacity 0. Both are structural (hydration and animation strategy) and are out of scope for this PR.

Production Lighthouse (live site, measured before these changes) gave mobile 45–59, desktop 89–93. After deploy, re-measure live with PageSpeed Insights.

## Changes measured

| Change | Evidence |
|---|---|
| Explicit lucide icon map in place of the wildcard import | Main chunk 1,711,164 → 950,419 bytes (gzip 420,572 → 279,202) |
| Google Fonts CSS non-blocking, weight 300 dropped, metric-matched fallback | Render-blocking audit 0 ms; no CLS increase |
| Responsive WebP heroes (640w/1024w), WebP logo (8 KB at 400w vs 53 KB PNG) | Mobile loads `hero-building-640w.webp` and `kargar-logo-400w.webp` (verified with `currentSrc`) |
| Priority images visible in static HTML (no opacity-0 wait for JS) | Mobile LCP −1.1 to −1.9 s |

## Regression checks on the final build

| Check | Result |
|---|---|
| `npm run seo` | PASS (all validators; 47 sitemap URLs) |
| `npm run type-check` | PASS |
| `eslint` on changed folders | 0 errors; 7 pre-existing unused-disable warnings |
| `PRERENDER_CONCURRENCY=1 npm run build` | PASS, 48/48 prerendered, validate-sitemap PASS |
| `npm run seo:audit` | 66 crawled, 47 indexable, 0 critical, 0 high |
| Enquiry journey QA (forms, tel, WhatsApp, routing, failure path, no PII) | **119/119 PASS** |
| Visual comparison vs production build at 390 px and 1440 px (home, security hub, HK hub) | Same layout and page height, except home mobile −279 px (the Phase 1 reviews strip now shows 2 real figures, not 4). Inter loads; 0 broken images. |
| Accessibility-lead review of the performance changes | No regressions. One minor finding acted on: decorative icons in `CollectionSection` now have `aria-hidden` (lucide 0.475 does not add it). Pre-existing, not changed: 500 ms lazy-image fade has no reduced-motion override. |

## Sitemap lastmod

Postbuild now fingerprints each prerendered `<main>` (visible text plus internal link targets) against the committed `scripts/seo/lastmod-manifest.json`:
- Fingerprints were identical across two consecutive builds.
- The manifest was seeded against live production. **21 pages with unchanged content keep their production lastmod. 19 changed or new pages carry 2026-12-12.** Guides keep `dateModified`.
- Before this fix, 30 URLs had been re-dated to 2026-12-12.
- 21 of the locally built page fingerprints matched the Vercel-built production HTML exactly, so the fingerprint is stable across build environments.

## Preview deployment

The Vercel preview for this branch is behind Vercel Authentication (302 to SSO, `X-Robots-Tag: noindex`), so it is not indexable. For the same reason it could not be crawled from here: the Vercel MCP returned 403 for this team. The verification above ran on identical local builds. Checking the preview itself needs a logged-in browser or a share link.
