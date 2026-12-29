# Pune SEO recovery, 26 December 2026

**Status: branch `seo/pune-recovery-2026-12-26` is pushed and Vercel builds a preview from it. Not merged, not in production.** The live site is unchanged. The preview needs a Vercel login with access to the team, so its pages have not been tested yet. Everything else was tested on the same code, built locally: see the last section of `TEST_RESULTS.md`.

| File | Contents |
|---|---|
| [`AUDIT.md`](AUDIT.md) | Baseline, Search Console reading, issue register, page decisions |
| [`TEST_RESULTS.md`](TEST_RESULTS.md) | Every check that was run, and what was not |
| [`page_changes.csv`](page_changes.csv) | Title, H1, word count and inbound links for 54 pages, before and after |
| [`query_map.csv`](query_map.csv) | 540 researched searches, each with one owner page |
| [`redirect_manifest.csv`](redirect_manifest.csv) | 36 alias redirects and their result |
| [`internal_link_pairs.csv`](internal_link_pairs.csv) | The 32 requested links, before and after |
| [`held_pages.csv`](held_pages.csv) | 27 pages not published, with the evidence each needs |
| [`LOCAL_SEO_ACTIONS.md`](LOCAL_SEO_ACTIONS.md) | Business Profile, listings, reviews and link prospects |
| [`REPORTING_PLAN.md`](REPORTING_PLAN.md) | Keyword set and checks for days 0, 7, 28, 56 and 90 |
| [`before/`](before/), [`after/`](after/) | Crawl of production, and crawl of the new local build |

## What changed

| Area | Before | After |
|---|---|---|
| Landing pages with title equal to H1 | 0 of 33 | 33 of 33 |
| Alias spellings that work | 0 of 36 | 36 of 36, in one redirect |
| Requested links in page content | 0 of 32 | 32 of 32 |
| Links in page content, all pages | 559 | 592 |
| Indexable pages | 54 | 54 |

H1s, descriptions, canonicals and page URLs did not change.

- **Pune housekeeping:** new opening, the managed or staff-only comparison near the top, a second button that jumps to it, and an example inspection record marked as illustrative.
- **Baner housekeeping:** new opening, office and housing society comparison, and a survey checklist that prints on one page.
- **Other service pages:** shift handover, monthly report and asset register examples (marked as illustrative), a facility manager role brief, and answers that send job seekers to HR.
- **Sectors, 29 December:** Warehouses is the seventh sector, on the owner's request, with its own page `/warehouse-facility-management-services-in-pune`. It replaces the warehouse subsection inside Manufacturing. Housekeeping is no longer offered in the Healthcare sector on the start page and `/sectors`. The page `/healthcare-housekeeping-services-pune` is unchanged.
- **Guides:** links to the official EPFO and ESIC employer searches and the Ministry of Home Affairs licence FAQ. They explain what a buyer can check and do not say that KARGAR is endorsed.
- **Enquiry form:** one option renamed so warehouse and loading enquiries fit. The option ids, email routing and validation did not change.
- **Page loading:** the homepage, main site pages, service hubs and `/resources` no longer go blank for a moment while the app starts.
- **Privacy:** the enquiry form can be used only once the app has started. Before, a very early click on Send could have put the visitor's details in the page address, and early typing was lost.
- **Speed, 28 December:** each page loads only its own text and code, phones get a smaller main image, unused styles are gone, and headlines no longer move when the font arrives. Mobile Lighthouse went from 59–90 to 85–98 on the six main pages.
- **Buyer questions, 28 December:** ten service pages gained a short table, card or answer where a buyer question had none, such as who handles what at an STP plant, or what happens when a guard is absent. They use only facts the site already stated. Seven checklists in five guides can be printed on their own.
- **Reviews, 28 December:** the camera windows open in front of the review form, keep keyboard focus and close without losing the review. The moving reviews and client logos have a pause button.
- **Keyboard use, 28 December:** the small-screen menu, the review arrows and the review windows work fully by keyboard, and the sticky header no longer hides focused links. The review text box is linked to its label and error message.
- **Automatic checks:** GitHub now also runs the unit tests, and runs all checks on `seo/` branches.
- **Analytics:** one new event, `contact_form_start`. It carries site paths only.
- **Guards against regression:** a contract test pins all 33 titles, H1s and 36 aliases. The crawl fails if a title and H1 differ or an alias stops working.

## Risk

| Risk | Level | Handling |
|---|---|---|
| Titles changed for the third time since 24 November, so positions may move for some weeks | Medium | No further title changes before day 56 |
| The brand name no longer appears in service page titles. Google may show a different title | Low | Brand stays in the logo, page text and structured data. Check at day 7 |
| `/housekeeping-services-pune` and `/housekeeping-services-baner` have new openings | Low to medium | Compare at days 28 and 56 |
| App start-up order changed in `main.tsx` and `App.tsx` | Medium | Checked on all 54 pages. On the preview, open the homepage and `/contact-us` on a phone |
| Permanent redirects are cached by browsers | Low | All 36 returned 404 before, and none appears in past sitemaps |
| A redirect with a trailing slash takes two hops | Low | Accepted |

## Release

1. Push the branch. Vercel builds a preview.
2. Check the preview: the homepage, both housekeeping pages, `/contact-us`, three redirects, and the sitemap.
3. Merge to `main` with the owner's approval.
4. Run `npm run seo:audit -- --strict --url https://www.kargarbusinessservices.com` from `frontend/`.
5. Follow day 0 in the reporting plan.

## Rollback

- **Fastest:** promote the previous production deployment in Vercel.
- **In Git:** revert the merge commit and push. `npm run build` regenerates `vercel.json` and the sitemap.
- **Titles only:** revert `SEO.tsx`, `PuneLandingPage.tsx`, `route-inventory.ts`, `validate-metadata.ts` and the contract test together.
- **Start-up and speed changes:** revert the speed commit of 28 December as a whole. Its parts depend on each other.
- Keep the 36 redirects in any partial rollback. They do no harm, and visitors may have used them.
- There is no database change and no new environment variable for the website.

## Needed from the business

1. The PSARA licence, its district coverage and expiry date.
2. One address form: 301, or 301-302.
3. A source and period for the retention figures on the site.
4. One approved client example or photo for each main service.
5. Evidence for the five pilot pages in `held_pages.csv`, if KARGAR wants them.
6. Access to, or exports from, the Business Profile and the Search Console Links report.
7. Search Console export with query and page together, for the two housekeeping pages.
