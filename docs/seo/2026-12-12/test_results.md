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

- **Lighthouse / PageSpeed / CrUX**: not measured. Run before and after deployment under the same conditions.
- **Rich Results Test / Schema Markup Validator** (Google-hosted): not run. Local JSON-LD validation passed. After deployment, paste the 4 new URLs into both tools.
- **Live form submission to real inboxes**: deliberately not done (it would create real leads). Use the owner's test procedure in `docs/seo/2026-11-24/LIVE_ENQUIRY_TEST.md` after deployment.
- **GSC URL inspection, indexing and Search Status Dashboard**: no access.
- **Unit tests**: the project has no unit-test script in `package.json`. The SEO validators and the Playwright QA are its regression suite.
- **Accessibility specialist review**: the project's accessibility-lead agent was not run. The new pages reuse the existing audited components unchanged; automated checks covered skip link, landmarks, one H1 and no overflow.

`frontend/qa-output/` (screenshots and `qa-report.json` from run 6) is a local artefact and is not committed.
