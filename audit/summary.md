# Pune SEO recovery: implementation summary (17 Dec 2026)

Branch `seo/pune-recovery-20261217` (from main b61eb67). Commits: `fbed528` enquiry API; the SEO commit follows it. **Nothing is deployed or pushed by this document.** Environments tested: local production build only (see release-checklist.md for preview and production steps).

## Evidence and limits
- No GSC, GA4 or CrUX access in this session. No drop diagnosis from Performance data was possible; every decision is provisional and `gsc-baseline-template.csv` is blank on purpose. Prior manual rank checks (docs/seo/2026-12-12/historical_rankings.csv) were used where they exist.
- Production crawl, 17 Dec: 66 URLs crawled, 47 in the sitemap and indexable, 0 critical, 0 high. 2,351 internal links, none broken. Fazier badge: 404 from 52 pages. Instagram, LinkedIn and X returned 200 to the crawler; Facebook returned 400 (inconclusive). Every production page had two doctypes.
- Local build, final: 71 URLs crawled, 49 indexable (47 + 2 new resources), 0 critical, 0 high, 2,449 internal links none broken. 47 existing URLs: titles, H1 and descriptions identical to the supplied audit CSV (no regression).
- SERP sample (`serp-sample.md`) came from a US-based search tool, not a Pune device. It shows page types and buyer questions only, not rankings.
- Maps grid (0% top-3, avg 61.5) is a separate Maps metric and is not mixed into organic position.

## Done
1. Double doctype fixed in prerender (all 50 prerendered pages now have exactly one; the Google verification file has none by design; the crawler now reports a count other than 1 as a HIGH issue).
2. Fazier badge and image request removed; support linked from /contact-us.
3. Security and housekeeping hubs: suggested openings, post-schedule and sample-scope tables, contextual links. Titles and H1s kept (ranking evidence). Office, corporate and commercial housekeeping not merged.
4. Two new printable resources with calculators and no data collection (security post planning; housekeeping quotation comparison). Arithmetic unit-tested.
5. Mosquito control: not published. Private draft with 8 approvals needed (`docs/drafts/mosquito-control-services-pune.md`). Not reinterpreted as MST.
6. `/home/` one-hop rewrite added; **unverified until a preview or production test**.
7. Enquiries go server-side through `/api/enquiry` to BD@kargar.co.in (separate commit). Field-level error focus and ARIA added.
8. Accessibility review (WCAG 2.2 AA) of the new UI and enquiry form: 10 defects fixed (contrast of borders, placeholder and focus, focus after add/remove, live-region noise, invalid-amount handling, CTA wrapping, honeypot focus bug). Open: primary button white-on-#ff5a0a is about 3.1:1 (brand decision).
9. Layout bugs found by the new QA: CTA labels clipped at 320 px on landing pages; contact page overflowed at 768 px and 1024 px. Both fixed.

## Checks run on the final build
- `npm test` 18/18. `tsc -b` clean. ESLint: 1 error in `scripts/seo/validate-metadata.ts` (file untouched; error existed before this work) and 22 warnings, none in new code.
- `npm run build` exit 0; sitemap validator PASS for 49 URLs; strict crawl 0 critical, 0 high.
- `scripts/qa-rendering.ts`: 544/544 (all sitemap URLs at 390 and 1440 px, priority pages at 320/360/768/1024, console clean, no overflow or clipped CTAs, raw HTML equals rendered head, worksheets compute and print with site chrome hidden, nothing posted, guide CTA preselects the service).
- `scripts/qa-enquiry-journey.ts`: 124/124 with Supabase and `/api/enquiry` mocked. **No live lead was sent.** Real email delivery is **not verified**; it needs the preview manual test.
- Bundle scan: no EmailJS private key in any built file.

## Performance (lab, `performance.csv`)
Lighthouse 12, local production build, simulated throttling, median of 3 cold runs, before = main-equivalent build, after = this branch. This is lab data; it cannot show a Core Web Vitals field pass. Field goals: LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.10.
- Mobile LCP: / 5.88 -> 5.96 s; security 6.46 -> 6.01; housekeeping 6.46 -> 6.23; FM 6.47 -> 5.83; cost guide 5.72 -> 5.50; Baner 5.85 -> 5.87; contact 5.94 -> 5.59.
- Desktop LCP 1.2 to 2.6 s; CLS 0.000 on all pages (the 0.019 on /contact-us desktop before is now 0.000).
- Transfer: contact page 918 -> 813 KB mobile (-105 KB), 919 -> 764 KB desktop; other pages within +-8 KB or lower.
- TBT rose on a few pages (home 493 -> 808 ms mobile, Baner desktop 0 -> 562 ms); it is a diagnostic metric, the runs share one machine, and the Baner page's code did not change. Not treated as a regression, not proven noise either: repeat on the preview.
- What controls the mobile number: observed (unthrottled) FCP is 0.5 to 1.0 s and observed LCP 0.9 to 1.1 s, while the simulated run reports 4.5 s FCP. The gap is the 273 KB main script plus a render-blocking stylesheet on a 4x slower CPU; the LCP element is the hero image (homepage) or the 20%-opacity decorative service image (landing pages), whose render waits on that script. The real fix is structural (hydration instead of `createRoot`, plus splitting the bundle), which I tried briefly and **backed out** because it needs per-component hydration QA; it is the recommended next change.
- Not done: the large Supabase-hosted service photos (2.2 MB and 1.9 MB PNGs on the home page desktop) are an upload-pipeline issue (the Supabase image transform endpoint returned 403 and the files are uncompressed originals); re-export those two assets as optimised WebP in the media library.

## Remaining
Preview verification, one manual enquiry, GSC actions and the 48 h / 7 / 14 / 28 / 56 day measurements: see `release-checklist.md`. Business confirmations: mosquito service, PSARA, staff statements, GBP category and address form, Fazier listing.
