# KARGAR SEO audit and recovery: summary

Date: 23 December 2026. Site: https://www.kargarbusinessservices.com/ (Pune only).
Full tables: `KARGAR_SEO_Audit_and_Recovery_Report_2026-12-23.xlsx`. Keyword mapping: `seo-reports/KARGAR_Target_Keywords_and_Page_Links_2026-12-23.xlsx` (unchanged).

**Status: changes are committed on the local branch `seo/ranking-recovery-2026-12-23`. They are not pushed or live.**

## What the evidence shows

Technical health is not the cause. The production crawl found 71 URLs, 49 indexable, no critical or high issues and no broken links. `robots.txt`, the sitemap and canonicals are correct, so `robots.txt` was left unchanged.

Likely causes, strongest evidence first:

1. **Google updates and our own release happened together.** Google's November core update finished on 24 November, and the December core update started the same day and ran to 18 December. A spam update ran on 8 and 9 December. Our large content release also went live on 24 November. The effects cannot be separated without Search Console data.
2. **That release removed useful sections.** The "how to evaluate a company" sections left the housekeeping and facility management pages. Afterwards "facility management companies in pune" fell from page 1, #5 to page 2, and "professional housekeeping services in pune" fell from page 1, #5 to off page 1. The timing fits, but it does not prove the cause.
3. **Google picks the wrong Kargar page for some queries.** This affects general housekeeping, office housekeeping, industrial security and facility maintenance.
4. **Competitors show more proof.** They show client names, site photos, testimonials and figures. Kargar already has more text than most of them.
5. **The results page itself is hard.** Directories, home-cleaning firms and the map pack fill most of "housekeeping services in pune".

## What changed

- Restored the evaluation sections on both main pages, and moved the service description to the top of the housekeeping page.
- Added 19 internal links on 13 pages, aimed at pages with few links or where the wrong page ranks.
- Added a one-day browser cache for images and logos.

No pages, URLs, titles or keyword assignments changed. Locality lists and HVAC claims removed earlier for lack of confirmation were not restored.

## Checks

| Check | Result |
|---|---|
| Unit tests | 23 of 23 passed |
| Type check, lint on changed pages, production build | Passed |
| Strict crawl of the local build | 0 critical, 0 high, 2,468 links, 0 broken |
| Sitemap | 49 of 49 valid |
| Rendering checks | 544 of 544 passed |

The local build also contained the enquiry-form edits that are still uncommitted in the working folder.

## Speed

One mobile lab run on the live site gave these results. Google's "good" limit for LCP is 2.5 seconds.

| Page | Score | LCP | TBT | CLS |
|---|---|---|---|---|
| Home | 52 | 5.9 s | 580 ms | 0 |
| Housekeeping | 56 | 4.7 s | 790 ms | 0 |
| Facility management | 70 | 4.2 s | 360 ms | 0 |

Mobile loading is still slow. It was not improved in this round and is the main technical work left.

## Data that was not available

- **Search Console:** neither Google account signed in to Chrome has access. There are no clicks, impressions, average positions or coverage data.
- **GA4:** not checked. The code sends call, WhatsApp, email, call-to-action and form events, but their arrival in GA4 is unverified.
- **Real-user speed data:** the public API quota was exhausted.
- **Backlink and authority figures:** no paid tool was available.
- **Rankings:** all positions are single manual checks, not averages.

## Next steps

See the "Plan & Owner Actions" sheet. The main ones are approving deployment, merging the live branch into `main`, granting Search Console access and supplying real proof (photos, client names, testimonials, the PSARA licence).

Google has announced a January 2027 core update, so positions may move regardless of this work. No ranking or date is promised.
