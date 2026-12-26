# SEO audit: Kargar Facility Management

Audit date: 26 December 2026. Site: https://www.kargarbusinessservices.com/
Work branch: `seo/pune-recovery-2026-12-26`, from `599533c`.

Private Search Console exports were read on the owner's computer and are not stored in this repository. Only totals appear here.

## 1. Baseline, rechecked on 26 December

| Item | Research snapshot | Live recheck | Change |
|---|---|---|---|
| Sitemap URLs | 54 | 54, all 200 and indexable | None |
| Crawl | 54 pages | 76 URLs including probes, 0 critical, 0 high | None |
| Alias spellings (36) | 404 | 404 | None |
| Proposed new pages (28) | 404 | 404 | None |
| Suggested link pairs with a link in body content | 0 of 32 | 0 of 32 | None |
| Lint, type check, tests | Not in snapshot | Exit 0, exit 0, 23 of 23 | - |

Raw files: [`before/`](before/).

## 2. Is there a measured ranking loss?

**For the two housekeeping pages, Search Console does not show an aggregate loss.** Both gained visibility and sit near the edge of page one, with very few clicks. Several other pages do show weaker average positions.

| Period | Clicks | Impressions | CTR | Average position |
|---|---|---|---|---|
| 14 Aug to 13 Nov (92 days) | 276 | 5,156 | 5.35% | 6.95 |
| 19 Sep to 16 Oct (28 days) | 78 | 1,340 | 5.82% | 5.98 |
| 17 Oct to 13 Nov (28 days) | 115 | 2,744 | 4.19% | 8.30 |
| 14 to 23 Nov | No data | No data | - | - |
| 24 Nov to 21 Dec (28 days) | 148 | 7,489 | 1.98% | 9.28 |

Impressions grew much faster than clicks. A lower average position and CTR is partly a mix effect: the site now appears for more searches where it ranks lower.

| Page | 92 days to 13 Nov: clicks / impressions / position | 24 Nov to 21 Dec | Reading | Confidence |
|---|---|---|---|---|
| `/housekeeping-services-pune` | 3 / 175 / 12.16 | 3 / 545 / 8.66 | More visible, clicks flat | Medium |
| `/housekeeping-services-baner` | Not live | 0 / 51 / 7.57 | New page, too little data | Low |
| `/security-services-pune` | position 5.22, 81 impressions | position 13.94, 920 impressions, 3 clicks | Weaker, on a far larger set of searches | Medium |
| `/building-maintenance-services-pune` | position 6.07 | position 18.09 | Weaker | Low to medium |
| `/facility-maintenance-services-pune` | position 4.61 | position 18.11 | Weaker | Low to medium |
| `/hvac-maintenance-services-pune` | position 5.52 | position 13.67 | Weaker | Low to medium |
| `/industrial-housekeeping-services-pune` | position 2.74 | position 11.18 | Weaker | Low to medium |
| `/society-security-services-pune` | position 7.80 | position 13.44 | Weaker | Low to medium |
| `/commercial-facility-management-pune` | position 16.73 | position 26.45 | Weaker | Low to medium |
| `/facility-management-company-pune` | position 10.91 | position 9.50 | Slightly better | Medium |

| Query | Before | 24 Nov to 21 Dec |
|---|---|---|
| housekeeping services pune | 2 impressions, position 81 | 194 impressions, position 9.06, 3 clicks |
| housekeeping services in pune | 3 impressions, position 39 | 45 impressions, position 10.64, 0 clicks |
| housekeeping agency in pune | - | 14 impressions, position 11.14 |
| housekeeping services baner | - | 16 impressions, position 16.81 |

**Limits.** The two windows differ in length. There is no year-on-year data. Query rows and page rows come from separate tables, so no query is attributed to a page here. Low-volume queries are hidden by Google. Average position moves when the set of searches changes.

### What may explain the movement

These overlap in time, so their effects cannot be separated:

1. Google's November core update ended on 24 November, and a December core update ran from 24 November to 18 December. A spam update ran on 8 and 9 December.
2. The site's own large release went live on 24 November and changed titles, copy and URLs.
3. Titles changed again on 12 December and change again in this work. Repeated title changes make cause and effect harder to read. **Do not change them again during the measurement period.**

No manual action, penalty or backlink loss was checked, because those reports were not available. They are unverified, not ruled out.

### Speed

The Core Web Vitals field export (mobile, to 15 December) lists 37 URLs as "Need improvement" for LCP above 2.5 seconds, none as poor, and no INP issues. Validation had started. Lab results are in [`TEST_RESULTS.md`](TEST_RESULTS.md) and are not a substitute for field data.

## 3. Issue register

Owner "Dev" means this change set. "Business" means KARGAR has to act or supply something.

| ID | Severity | Page | Evidence | Suspected effect | Fix | Owner | Test | Status |
|---|---|---|---|---|---|---|---|---|
| T1 | High | 33 landing pages | Titles added words or a brand suffix to the search phrase, and differed from the H1 | Mixed signal about each page's subject | `<title>`, `og:title` and H1 are now the same phrase | Dev | `tests/seo-contract.test.ts`, strict crawl | Fixed, not deployed |
| T2 | Medium | 33 landing pages | A line above the H1 repeated the service and city | Repetition before the main heading | Removed | Dev | Rendering check | Fixed, not deployed |
| T3 | Medium | 36 alias paths | Natural spellings returned 404 | Lost visits from typed or guessed URLs | One permanent redirect each | Dev | Contract test, crawl probes | Fixed, not deployed |
| T4 | Medium | 32 page pairs | No link in body content | Buyers and crawlers miss the related page | Links added where the sentence needed one | Dev | `internal_link_pairs.csv` | Fixed, not deployed |
| T5 | Medium | `/housekeeping-services-pune` | The managed-or-staff-only choice sat low on the page | Visitors cannot tell quickly which service fits | Comparison moved to the top, with a button to it | Dev | Rendering check | Fixed, not deployed |
| T6 | Medium | `/housekeeping-services-baner` | No survey card, and little difference between office and society needs | Page reads like the Pune page | Printable survey checklist and an office or society comparison | Dev | Rendering and print check | Fixed, not deployed |
| T7 | Medium | `/sectors` | Warehouses had no section | Warehouse buyers do not see themselves | Subsection under Manufacturing. The sector total stays at six | Dev | Rendering check | Fixed, not deployed |
| T8 | Medium | `/facility-staffing-services-pune` | Facility manager role was one table row | Buyer cannot judge scope, relief or escalation | Sample role brief, plus answers for job seekers | Dev | Rendering check | Fixed, not deployed |
| T9 | Low | Enquiry form | Warehouse and loading enquiries arrived under "Facility staffing (several roles)" | Buyer unsure the form fits | Option renamed. Routing and ids unchanged | Dev | Enquiry journey with mocks | Fixed, not deployed |
| T10 | Low | Enquiry form | No event when a visitor starts the form | Drop-off cannot be measured | `contact_form_start`, sent once, ids only | Dev | Enquiry journey with mocks | Fixed, not deployed |
| T11 | Low | Aliases with a trailing slash | Vercel strips the slash first, then redirects | Two hops for a rare request | None. Removing it needs a rule per alias | Dev | Crawl probe on `/category/services/` | Accepted |
| T12 | Low | `/contact-us` | The building photo in the "Get in Touch" card is hidden behind the card on desktop. The live page does the same | Decoration missing. No text is covered | Fix the card layout in a separate change | Dev | Checked at seven widths by adding the style to the built page | Fixed in the source, not deployed |
| T13 | High | `/`, `/services`, `/sectors`, `/company-profile`, `/support`, `/contact-us`, `/resources`, both service hubs, `/privacy-policy` | On load, the ready-made page was wiped and stayed blank until the page code arrived: about 0.4 s on a fast computer and about 2 s in a slow-phone simulation. Measured on the live homepage and on the local build | A visible flash to an empty page, and no H1 for that time | Load the page code first, then draw the app in one step. Service pages were not affected | Dev | `qa-rendering.ts`: the H1 must never disappear, on all 54 pages | Fixed, not deployed |
| T14 | High | `/contact-us` | Found by reading the code: pressing Send before the app has started makes the browser submit the form itself, with name, phone and email in the page address. The page-view event records that address | Personal details could reach analytics and server logs, and the enquiry would be lost. Text typed that early was also wiped | The form cannot be used until the app has started, normally a moment after the page appears | Dev | Raw HTML check, enquiry journey with mocks | Fixed, not deployed |
| P1 | Medium | 37 URLs, mobile | LCP above 2.5 s in field data | Weaker page experience | Watch the validation already running. In a slow-phone simulation the first paint itself takes about 5 s, so the next step is the size and order of the CSS, fonts and scripts loaded before it | Dev | Search Console after 28 days | Open |
| B1 | High | Business Profile, directories | The company profile gives "301-302, near Amar Business Zone". The site gives "301, 3rd Floor, Unity Commercial" | Conflicting address records | Choose one form and use it everywhere | Business | Manual comparison | Open |
| B2 | High | Security pages | No PSARA licence number supplied | Security buyers cannot verify the agency | Supply the licence, district coverage and expiry date | Business | Document review | Open |
| B3 | Medium | Enquiry email | Live delivery to the inbox has not been confirmed | An enquiry could be missed | Submit one labelled test after release, with the owner's approval | Business | Inbox check | Unverified |
| B4 | Medium | Social profiles | Instagram, LinkedIn and X answered 200. Facebook answered 400 to an automated check | Possible dead link or old company name | Open each one and check the name, address and phone | Business | Manual | Unverified |
| B5 | Medium | All service pages | No approved client example, photo or reference | Competitors show more proof | Supply one approved example per main service | Business | Consent on file | Open |
| B7 | Medium | Home, `/services`, company profile | Figures such as "98% Client Retention" and "95% Employee Retention" were already on the site, with no source on file | A buyer or competitor may challenge them | Confirm each figure with its period and method, or remove it | Business | Document review | Open, not changed |
| B6 | Medium | Backlinks | No backlink export available | Lost links cannot be ruled out | Export the Links report from Search Console | Business | Compare the export | Unverified |

## 4. Page decisions

- Each of the 540 researched searches is assigned to one existing URL in [`query_map.csv`](query_map.csv).
- Service pages keep their URLs. No page was added, removed or merged.
- The 28 proposed pages stay unpublished. [`held_pages.csv`](held_pages.csv) lists the evidence each one needs.
- The Chakan search stays with the industrial security page. That page now says what KARGAR needs to know about a Chakan site, and that coverage is confirmed in the assessment. It does not claim a Chakan office or client.
