# Test results, 26 December 2026

All checks ran on the final local production build, unless the row says otherwise. Every write request was blocked or answered by a mock. No enquiry was sent to the business.

| Check | Result |
|---|---|
| Unit and contract tests | 27 of 27 passed |
| Type check | Passed |
| Lint | 0 errors, 21 warnings. The same 21 existed before |
| Production build with prerendering | Passed, 54 sitemap pages and the 404 page |
| Strict crawl | 119 URLs, 54 indexable, 0 critical, 0 high, 0 broken links |
| Alias redirects | 36 of 36 reach their page in one permanent redirect. A tracking parameter is kept |
| Aliases in the sitemap, navigation or canonicals | None |
| Title equal to H1 on landing pages | 33 of 33 |
| Requested links in page content | 32 of 32 |
| Enquiry journey with mocks | 126 of 126. An earlier build failed 7 of 125, because text typed before the app started was lost. The form is now locked until then |
| Rendering at 320, 360, 390, 768, 1024 and 1440 px | 724 of 724. All 54 pages at 390 and 1440, the eight main pages at the other widths |
| Title, canonical and H1 the same before and after the app starts | All 54 pages |
| Page never goes blank while loading | All 54 pages |
| Baner survey checklist | Prints on one A4 page, without the site header or footer |
| "Compare staffing options" button | Scrolls to the table on a 390 px screen |
| `contact_form_start` | Sent once per form visit. It holds site paths and no typed text |
| Page view on the contact page | Sent once |
| Accessibility review of the changed code | No blocking issue. One focus outline fixed |

## Homepage loading, with and without the start-up fix

Two builds that differ only in the start-up code, loaded in turn five times each. Simulated phone: 412 px, 1.6 Mbps, 150 ms delay, processor slowed four times. Medians:

| Measure | Without the fix | With the fix |
|---|---|---|
| Time the page is blank after it first appeared | 2.2 s | 0 s |
| First paint | 5.2 s | 5.1 s |
| Largest content (LCP) | 5.4 s | 5.3 s |
| Main thread blocked | 5.5 s | 5.0 s |

The blank page is gone. **The difference in LCP is within normal variation, so this is not an LCP improvement.**

## Not checked, or not reliable

- **Lighthouse:** the run on the housekeeping pages was stopped. The computer had under 200 MB of free memory, and the scores were not repeatable. Run `scripts/perf-lighthouse.ts` on a free machine, or use PageSpeed Insights on the preview.
- **Core Web Vitals in the field:** only the Search Console export was read. The change is not live, so there is no field data for it.
- **Screen reader and real phones:** not tested.
- **Email delivery:** not tested against the live inbox.
- **Private tools:** Business Profile, backlink data, manual actions and the URL Inspection tool were not available.

## Second round, after the push

Page styles and the main image now load before the scripts (`scripts/seo/prerender.ts`). Tested on a new local build:

| Check | Result |
|---|---|
| Unit and contract tests, type check, lint | 27 of 27, passed, 0 errors |
| Strict crawl | 119 URLs, 54 indexable, 0 critical, 0 high |
| Enquiry journey with mocks | 126 of 126 |
| Rendering, with a new load-order check | 864 of 864 |

Simulated slow phone, four loads each, medians, before and after the new load order:

| Page | First paint | Largest content (LCP) |
|---|---|---|
| Homepage | 2.8 s, 2.6 s | 3.6 s, 2.7 s |
| `/housekeeping-services-pune` | 2.1 s, 1.9 s | 2.1 s, 1.9 s |

These figures are lower than in the first round because the computer was less busy. Compare within a table only. The homepage is still above the 2.5 s target.

Lighthouse, live site, mobile, analytics blocked, median of three: homepage score 51, LCP 6.3 s; `/housekeeping-services-pune` score 62, LCP 4.7 s. The Baner run crashed. Lighthouse has not been run on the new build.

**Contact card photo:** fixed after this build. Checked by adding the style to the built page at 390 to 1920 px. The full test set has not been repeated with it.

**Preview:** every address tested redirects to the Vercel login with `X-Robots-Tag: noindex`, also for a Googlebot user agent. `POST /api/enquiry` returns 401. No page of the preview was tested behind the login.
