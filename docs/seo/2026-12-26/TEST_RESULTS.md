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

## Third round, speed, 28 December 2026

Local production build. "Before" is the code that is live now, built and served in the same way. Three Lighthouse 12 runs per page and build, taken in turn on the same computer over HTTP/2, analytics blocked. Medians. This is lab data: it shows the difference between the builds, not what Google measures from real visitors.

### Mobile

| Page | Score before | Score after | LCP before | LCP after | CLS before | CLS after | Blocked before | Blocked after |
|---|---|---|---|---|---|---|---|---|
| Homepage | 59 | 86 | 5.7 s | 2.9 s | 0 | 0 | 424 ms | 402 ms |
| `/housekeeping-services-pune` | 68 | 85 | 3.3 s | 2.7 s | 0 | 0 | 684 ms | 434 ms |
| `/housekeeping-services-baner` | 78 | 93 | 3.5 s | 2.6 s | 0 | 0 | 376 ms | 225 ms |
| `/security-services-pune` | 87 | 96 | 3.0 s | 2.4 s | 0 | 0.017 | 266 ms | 154 ms |
| `/facility-management-company-pune` | 90 | 96 | 3.0 s | 2.4 s | 0 | 0 | 167 ms | 168 ms |
| `/contact-us` | 76 | 98 | 4.4 s | 2.3 s | 0 | 0 | 66 ms | 28 ms |

### Desktop

| Page | Score before | Score after | LCP before | LCP after | CLS before | CLS after |
|---|---|---|---|---|---|---|
| Homepage | 86 | 99 | 1.3 s | 0.8 s | 0.192 | 0 |
| `/housekeeping-services-pune` | 99 | 100 | 0.9 s | 0.7 s | 0 | 0 |
| `/housekeeping-services-baner` | 99 | 100 | 0.8 s | 0.7 s | 0 | 0 |
| `/security-services-pune` | 99 | 100 | 0.8 s | 0.7 s | 0.001 | 0 |
| `/facility-management-company-pune` | 98 | 100 | 1.0 s | 0.8 s | 0.001 | 0 |
| `/contact-us` | 98 | 100 | 1.0 s | 0.6 s | 0.019 | 0.013 |

**Targets not met in this simulation:** a mobile score of 90 on the homepage and `/housekeeping-services-pune`, and LCP under 2.5 s on those two and `/housekeeping-services-baner`. With the slow network and processor really applied (next table), LCP is under 2.5 s on all three pages measured.

### Does the page respond sooner?

Phone 390 px wide, processor slowed four times, slow 4G, `scripts/perf-interaction.ts`. Two rounds, each a median of three. Enquiries were answered by a mock.

| Page | Menu or form usable, before | After | Slowest interaction, before | After | Next page opens, before | After |
|---|---|---|---|---|---|---|
| Homepage | 4.6 s, 4.8 s | 3.4 s, 3.3 s | 72, 64 ms | 72, 64 ms | 1.0 s, 1.2 s | 0.7 s, 0.6 s |
| `/housekeeping-services-pune` | 2.6 s, 2.6 s | 2.4 s, 2.4 s | 64, 64 ms | 64, 72 ms | 0.3 s, 0.3 s | 0.3 s, 0.3 s |
| `/contact-us` | 4.2 s, 4.2 s | 2.1 s, 2.7 s | 80, 88 ms | 88, 160 ms | 0.7 s, 0.7 s | 0.6 s, 1.4 s |

LCP after, in the same test: homepage 2.1 s, `/housekeeping-services-pune` 1.7 s, `/contact-us` 1.6 s and 2.1 s. INP is a field measure. These lab figures cannot prove an INP pass.

### Problems found and fixed on the way

- A main image preload placed before the viewport tag made phones download the image twice. Introduced in `ca43029`.
- Skipping the layout of sections further down made 9 of 54 taps on a footer link miss, because the page moved under the finger. It now applies only until the app starts: 0 of 54 missed.
- Headlines wrapped again when the web font arrived (homepage CLS 0.192 on desktop). Bold text now has its own matched stand-in font.
- "Explore our services" on the homepage scrolled 220 px too far on phones, also in production. The logo placeholder was taller than the logos.
- If the review code failed to load, Retry did nothing. The button now reloads the page.
- Most phones downloaded the full 211 KB homepage image. They now get 107 KB or 47 KB.

### Checks on the final build

| Check | Result |
|---|---|
| Unit and contract tests, type check, lint | 31 of 31, passed, 0 errors and the same 21 warnings as before |
| Rendering, with new checks for taps, focus, in-page links and failed files | 1,015 of 1,015 |
| Enquiry journey with mocks. No email was sent | 126 of 126 |
| Strict crawl | 119 URLs, 54 indexable, 0 critical, 0 high |
| Sitemap pages: status 200, own canonical, indexable, one H1 | 54 of 54 |
| Alias redirects, one hop, tracking parameter kept | 36 of 36 |
| Requested links | 32 of 32 |
| Titles unchanged since 26 December | 54 of 54 |
| Structured data parses, and its page addresses exist | All 54 pages |
| Proposed location pages | All 28 still answer 404 |
| Contact card photo | Visible and not overlapping at seven widths, 390 to 1920 px |
| Page layout compared with the old styles | No difference on 16 pages at three widths, before the font and placeholder changes above |

### Still open

- **Preview:** its pages have not been tested. Access was requested in Vercel and waits for a team owner.
- **Two homepage photos** (housekeeping and security cards) are PNG files of about 2 MB each. Upload them again in the Media Library, which makes small versions.
- **Contact page headline** can move slightly when the font arrives on screens of 1280 to 1440 px (CLS up to 0.058, limit 0.1).
- **Reviews:** fixed in the fourth round, below.
- **Real phones, screen readers and field data:** not tested.

## Fourth round, buyer content and reviews, 28 December 2026

Local production build. Enquiries were answered by mocks, and Chrome's simulated camera replaced the real one. No enquiry or review was sent.

| Check | Result |
|---|---|
| Unit and contract tests, type check, lint | 31 of 31, passed, 0 errors and the same 21 warnings as before |
| Rendering | 1,015 of 1,015 |
| Enquiry journey with mocks | 157 of 157. 31 new checks follow six fictional small or mixed requirements, such as one housekeeper in Aundh or two warehouse shifts in Chakan |
| Review form, camera windows and moving content, `scripts/qa-reviews.ts` | 21 of 21, new |
| Strict crawl | 119 URLs, 54 indexable, 0 critical, 0 high |
| Sitemap pages, alias redirects, requested links, titles unchanged | 54 of 54, 36 of 36, 32 of 32, 54 of 54 |
| Links on the pages after the app starts | 3,333 links on 54 pages. All are also in the first HTML. No broken in-page target, no link without a name |
| Clicks from the homepage | 40 pages at one click, 13 at two, none deeper, no orphan |
| Structured data after the app starts | Same blocks as in the first HTML. One business name, address and phone on all pages |
| Outside links | All 7 answer 200 (four social profiles, EPFO, ESIC, Ministry of Home Affairs) |

Mobile Lighthouse, same method as the third round, median of three:

| Page | Score | LCP | CLS |
|---|---|---|---|
| Homepage | 87 (76 to 89) | 2.9 s | 0 |
| `/housekeeping-services-pune` | 94 (89 to 95) | 2.6 s | 0 |
| `/facility-management-company-pune` | 91 (90 to 94) | 2.6 s | 0 |

### Problems found and fixed

- "Record Video" and "Take photo" turned the camera on, but their window opened behind the review form. Escape then closed the form and lost the review. This is also in production.
- When camera permission was refused, the photo window had no working Close button.
- Space on a focused button in the video window could start a recording.
- The automatic build check failed on `main` because the site could not be built without database settings. This branch builds without them.
- The build could save no page at random, because request interception was switched off while page code was still downloading. Forced timing: 8 of 64 loads stayed blank before the fix, 0 of 69 after. It affected builds only, never visitors.

## Fifth round, final readiness check, 28 December 2026

Local production build. Enquiries were answered by mocks and the camera was simulated. No enquiry or review was sent.

| Check | Result |
|---|---|
| Unit and contract tests, type check, lint | 32 of 32, passed, 0 errors |
| Rendering | 1,021 of 1,021. New: small-screen menu by keyboard, and focused items never hidden under the sticky header |
| Enquiry journey with mocks | 157 of 157 |
| Reviews, `scripts/qa-reviews.ts` | 33 of 33. New: one press moves one review, and every review opens and closes by keyboard |
| Strict crawl | 119 URLs, 54 indexable, 0 critical, 0 high |
| Automatic accessibility scan (axe), 54 pages at 390 and 1280 px | No critical issue. One serious: contrast of the brand orange, see below |
| Old addresses from Search Console exports, earlier sitemaps and earlier redirects | 103 of 103 end on a working page. On the live site 36 answer 404 |
| Build compared with the live site, 54 pages | No page is shorter. No lost link, image or structured data type. H1s and descriptions are the same |
| Overlap between pages | 54 different titles, H1s and descriptions. The closest pair shares about half of its wording: `/facility-maintenance-services-pune` and `/services/hard-services` |

Mobile Lighthouse, same method as before, median of three:

| Page | Score | LCP | CLS |
|---|---|---|---|
| Homepage, two sets | 77 and 78 (70 to 81) | 2.9 s | 0 |
| `/housekeeping-services-pune` | 88 | 2.7 s | 0 |
| `/contact-us` | 96 | 2.4 s | 0 |

The homepage score was 87 in the fourth round. LCP and code size are the same. The computer was slower this time (its own speed index was 1,125 to 1,870, earlier 2,310 to 2,450), and that raises the blocked time in the score. The two builds were not measured in turn, so this is the likely reason, not a proven one.

### Problems found and fixed

- On desktop, tabbing backwards left focused links hidden under the sticky header.
- The small-screen menu did not take keyboard focus, and Escape did not close it.
- One press on a review arrow could move two reviews. Short reviews had no button to open them by keyboard.
- Closing a review window lost the keyboard position. The same applied to two admin windows.
- `react-router` and `swiper` were updated to versions without known advisories. The enquiry address now refuses a body over 50,000 characters before it reads it.

The first four are also in production.

### Still open

- **Brand orange `#ff5a0a` on white, and white on it:** contrast 3.12 to 1, the standard asks for 4.5 to 1. It is the same in production. A change of the brand colour is the owner's decision.
- **Preview pages, real phones, screen readers and field data:** not tested.

## Sixth round, validation library and indexability, 28 December 2026

Zod went from 3.25.76 to 4.6.7 and `@hookform/resolvers` from 3.10.0 to 5.9.2. No other package changed. Enquiries were answered by mocks. No enquiry or review was sent.

| Check | Result |
|---|---|
| `npm audit --omit=dev` | 0 advisories. The last one was in Zod |
| 2,651 inputs judged by both Zod versions, the six forms that use it and the enquiry address | 2 differ: a malformed enquiry ID and an impossibly large start time are now refused. The site cannot send either |
| Unit and contract tests, type check, lint | 32 of 32, passed, 0 errors |
| Rendering | 1,021 of 1,021 |
| Enquiry journey with mocks | 157 of 157 |
| Reviews | 35 of 35. New: the review text has a label and its own error, and faulty input gets plain messages |
| Strict crawl | 119 URLs, 54 indexable, 0 critical, 0 high |
| Built pages compared with the fifth round | 56 of 56 the same, apart from script file names. Sitemap and robots.txt are the same |
| Form library | 13 KB larger when compressed. Only the review form and the admin pages load it |

### Security follow-up, 29 December 2026

| Check | Result |
|---|---|
| `npm audit`, build and test tools included | 0 advisories, was 17. Only the lock file changed, all within the version ranges already in use |
| Header `X-Content-Type-Options: nosniff` | Added for all addresses in `vercel.json`. The live site sends the right file type for all 53 files of the start page, so the header blocks nothing |
| Unit tests, types, lint, rendering, enquiry with mocks, reviews, strict crawl | Repeated on this build with the same results as above. The review test now uses invented reviews and reads nothing from the live database |
| Built pages compared with the build before | 54 of 56 the same, all scripts and styles the same size. The start page and `/services` differ in their photos, see the next section |
| Not added | A content security policy. It needs a trial in report-only mode on the live site first |

### Database refused all requests, found on 29 December 2026

Since 28 December, about 17:20 IST, Supabase answers every read with HTTP 402 `exceed_cached_egress_quota`. The live site uses the same database.

| Part | Effect |
|---|---|
| Reviews | "Failed to load reviews" instead of the review cards |
| Stored photos | The site shows its own fallback photos. No broken image on the live start page |
| Enquiry form | The email is still sent and the visitor sees success (test "DB failure, email ok", with mocks). The lead is not saved in the database |
| Review form, admin area | Do not work |
| A build made now | Passes, but saves fallback photos on the start page and `/services`: 8 stored photos fewer than the live site. The preview of `d24f7a8` was built in this state too |

Before a release the database must answer again, followed by a new build. Its log must not contain `saved with fallback content`.

### Warehouses sector and page, 29 December 2026

The owner asked for a warehouse sector with its own page, and for housekeeping to leave the Healthcare sector.

| Check | Result |
|---|---|
| New page `/warehouse-facility-management-services-in-pune` | URL, title and H1 are the same phrase. Indexable, canonical to itself, in the sitemap, linked from 14 pages |
| Sitemap | 55 pages, was 54. All 200, self-canonical, one H1 |
| Pages still held | 27 of 27 answer 404 |
| Links lost against the live site | One, on purpose: `/sectors` to `/healthcare-housekeeping-services-pune`. That page still has 11 pages linking to it |
| Unit tests, types, lint | 32 of 32, no errors |
| Rendering, enquiry with mocks, reviews | 1,035 of 1,035, 157 of 157, 35 of 35 |
| Strict crawl | 120 addresses, 0 critical, 0 high |
| axe on the six changed pages, phone and desktop | Nothing critical. The brand orange contrast (3.12) stays open |
| Sector photos | Three were loaded at full camera size, 6.9 MB together. Now 137 KB at card width |

The page uses only facts already published on the site. It does not name a client, a licence, a price or a headcount.

### Can noindex reach production?

| Check | Result |
|---|---|
| Live site, 54 sitemap pages | 54 say index, none sends `X-Robots-Tag` |
| Preview address | Sends `X-Robots-Tag: noindex`. Vercel adds it there, the website does not |
| Sources of noindex in the code | The 404 page, the admin area and the sitemap file itself. None depends on the environment |
| Planted faults: noindex in a page, noindex as a header for all pages, a foreign canonical | `validate-sitemap` stopped each one. It is part of `npm run build`, so Vercel would not release such a build |

After a release, run `npm run seo:validate-sitemap -- --url https://www.kargarbusinessservices.com`. It takes a few seconds.

### Problem found and fixed

- In the review form, the review text box was not linked to its label or its error message. Screen readers read only the placeholder. This is also in production.
