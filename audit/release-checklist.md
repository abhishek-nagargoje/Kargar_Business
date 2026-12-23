# Release checklist: branch seo/pune-recovery-20261217

Environment tested so far: **local production build** (`npm run build`, dist served with Vercel routing emulation). Preview and production are **not yet tested**; see "Preview".

## Before merge
- [ ] Preview deployment READY for the branch head; open it (it sits behind Vercel Authentication, so use a share link or the team login).
- [ ] On the preview: `/home/` hop count; `/support/` 308; `/sitemap.xml` lists 49 URLs on the www host; `/robots.txt`; the two new resources return 200 with a self canonical; unknown path returns a real 404.
- [ ] Preview must send `X-Robots-Tag: noindex` (Vercel does this for non-production). Confirm it is **not** present on production after release.
- [ ] Environment variables on the Vercel project (names only; values stay in Vercel): `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, `EMAILJS_PRIVATE_KEY`, `ADMIN_EMAIL`. Scope them to Preview as well if the preview should send mail.
- [ ] EmailJS dashboard: "Allow EmailJS API for non-browser applications" on, "Use Private Key" on, template To = `{{to_email}}`.
- [ ] One **manual** enquiry from the preview, sent by a person, confirms delivery to BD@kargar.co.in. Automated tests never send a live lead.
- [ ] Business confirmations below answered.

## Rerun locally (npm)
```
cd frontend
npm ci
npm test
npx tsc -b
npx eslint .
PRERENDER_CONCURRENCY=1 npm run build
npx tsx --tsconfig scripts/tsconfig.seo.json scripts/seo-audit.ts --strict --out ../audit/crawl-local
npx tsx --tsconfig scripts/tsconfig.seo.json scripts/seo-audit.ts --url https://www.kargarbusinessservices.com --external --out ../audit/crawl-production
npx tsx --tsconfig scripts/tsconfig.seo.json scripts/qa-rendering.ts ../audit/qa
npx tsx --tsconfig scripts/tsconfig.seo.json scripts/qa-enquiry-journey.ts
npx tsx --tsconfig scripts/tsconfig.seo.json scripts/perf-lighthouse.ts <label> ../audit/perf
```
Windows: build needs about 1 GB free RAM (`PRERENDER_CONCURRENCY=1`). Git Bash needs `MSYS_NO_PATHCONV=1` for leading-slash arguments.

## Rollback
Nothing is deployed from this work yet. After release: Vercel dashboard, Deployments, previous production deployment, "Promote"/"Instant Rollback". Or `git revert <merge commit>` on main (never force push). The enquiry function can be disabled independently by unsetting `EMAILJS_PRIVATE_KEY` (the form then shows the error message and keeps the visitor's input; Supabase still stores the lead).
Commits are split: `fbed528` enquiry API; the SEO commit is separate, so either can be reverted alone.

## After release
1. Verify production URLs again (sitemap, robots, the 2 new URLs, `/home/`, 404).
2. GSC URL Inspection on `/`, `/security-services-pune`, `/housekeeping-services-pune`, `/facility-management-company-pune`, and the two new resources: compare declared and Google-selected canonical and the rendered HTML. Request indexing once for the changed priority pages and the two new pages.
3. Sitemap: confirm `/sitemap.xml` re-read with 49 URLs. Remove only the confirmed obsolete `/sitemap_index.xm` entry.
4. Follow the existing mobile LCP validation; do not re-validate intentional alternates.
5. Measure: 48 h (crawl errors, enquiry count), day 7, day 14, day 28 and day 56 full windows. Report non-brand clicks, impressions, CTR, impression-weighted position, qualified enquiries, organic conversion rate and the Maps grid separately. Annotate this release date in GSC/GA4.

## Business confirmations still needed
- Mosquito control: does Kargar offer it directly or through a documented partner? See `docs/drafts/mosquito-control-services-pune.md` (8 approvals). Until then nothing is published. If the real service is multi-skilled technicians, say so and the technical-manpower page is strengthened instead.
- PSARA licence number and display wording, if guards are to be described as licensed.
- Staff checks, PF/ESIC statements and response times quoted on pages: confirm each is current.
- GBP: exact primary category, address form, service-area setting (see gbp-checklist.md).
- Fazier: whether a working listing URL exists. The badge was removed because the URL returned 404.
- Facebook link: returned 400 to the crawler; check in a browser.
