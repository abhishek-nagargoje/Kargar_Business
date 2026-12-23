# Warehouse SEO Implementation Roadmap

Date: 23 December 2026. Site: https://www.kargarbusinessservices.com/ (Pune only).
Status: proposal for approval. No page, route, sitemap, redirect or setting has been changed.

## Executive summary

**Recommendation: build three new pages, not six, and extend two existing ones.** One of the three new pages waits for legal advice.

| Question | Answer |
|---|---|
| Keywords kept | 181, plus 39 excluded and listed separately |
| Keywords with verified search volume | **0.** No volume source was accessible |
| Keywords Google suggests in autocomplete | 131 of 181 |
| Best commercial keywords | warehouse manpower services / supply, warehouse staffing services, warehouse security guard services, godown security services, warehouse cleaning services |
| Best Pune opportunities | warehouse housekeeping services in pune (already page 1), warehouse security services in pune, warehouse manpower supply in pune, warehouse staffing services in pune |
| New landing pages | 3: manpower (P1), security (P1), loading and unloading (P2, held) |
| Existing pages to extend | 2: industrial housekeeping (P1), industrial facility management (P2) |
| Main competitor gaps | Thin warehouse manpower pages, no dedicated warehouse page seen that joins staff, security and housekeeping, few clear dock and dispatch plans |

**Expect small numbers.** Google suggests nothing for most "warehouse ... in pune" phrases. In Google Trends for Maharashtra, "warehouse manpower" and "warehouse housekeeping" averaged 0 against 57 for "labour contractor" over the past year. These pages can win a few valuable business enquiries. They are unlikely to bring large traffic.

## What was available and what was not

| Source | Result |
|---|---|
| Google autocomplete (India, English) | Used, 195 seed phrases |
| Live Google results from Pune | Used, 24 searches, one check each |
| Google Trends, Maharashtra | Used. Relative index only, not volume |
| Google Keyword Planner | Not available: no Google Ads account under the signed-in login |
| Google Search Console | Not available: no property under the signed-in login |
| Paid keyword and backlink tools | Not available, so no difficulty or CPC figures |

**Phase 7 (Search Console) could not be done.** The live results give a partial answer to whether Google links KARGAR with warehouse services:

| Topic | KARGAR in sampled results, 23 December 2026 |
|---|---|
| Warehouse housekeeping | Organic 5, industrial housekeeping page |
| Warehouse facility management | Organic 1, main facility management page |
| Warehouse cleaning | Not on page 1 |
| Warehouse security | Not on page 1 |
| Warehouse, industrial and logistics manpower | Not on page 1 |
| Loading and unloading manpower | Not on page 1 |
| Picker and packer manpower | Not on page 1 |

## Implementation order

### Step 0: before any warehouse work

1. Finish the ranking recovery release. The branch `seo/ranking-recovery-2026-12-23` is not pushed or live.
2. Bring `main` in line with what production serves. An earlier check found that deploying from `main` would remove live pages.
3. Grant Search Console access and record a baseline.
4. Open a Google Ads account for Keyword Planner and fill in the volume columns. If the numbers change the picture, revise the priorities first.
5. Get the business facts listed in section 8 of the content strategy.

### Step 1: strengthen what already ranks (P1)

Add the warehouse section to the industrial housekeeping page. It needs no new URL and is the lowest-risk change. Record the position of both tracked terms first.

### Step 2: warehouse manpower page (P1)

Build once the role list is confirmed. This is the main page of the category and includes the picker and packer section. In the same release, expand the warehouse section on industrial facility management and add the link from facility staffing.

### Step 3: warehouse security page (P1)

Build after the PSARA status is confirmed and after the industrial security page has settled. That page was on page 1 in November; this month Google shows the main security page instead, on page 2, so adding another security page too early could deepen the confusion. On launch day, remove "Warehouse Security Services Pune" from the industrial security page's keywords and shorten its warehouse FAQ to a link.

### Step 4: loading and unloading page (P2)

Build only after written legal advice on the Mathadi Act. If the advice is unfavourable, drop the page and remove the loader row from the manpower page.

### Step 5: review and extend (P3)

After at least eight weeks of Search Console data, decide on the two guides and on splitting out picker and packer.

Release one step at a time, with about two weeks between steps. Google has announced a January 2027 core update; avoid launching during its rollout, because the effects could not be separated.

## Internal linking plan

The full list, with anchors and placement, is in the `Internal Links` sheet of the mapping workbook.

- Warehouse manpower is the centre. The security and loading pages link to it and it links to them.
- Warehouse security links up to the main security page and across to industrial security.
- Industrial facility management links to every warehouse page and receives a link from each.
- Facility staffing and industrial housekeeping each link to warehouse manpower.
- `/services` should show the pages under one "Warehouse Services" heading. No `/warehouse-services-pune` page is needed, because that search is about storage and logistics.

## Technical SEO considerations

Checked on the live site on 23 December 2026:

| Item | Finding | Action for warehouse pages |
|---|---|---|
| robots.txt | Allows all pages except `/admin`, names the sitemap | None |
| Sitemap | 49 URLs, no warehouse pages | Generated from page data at build. Do not edit by hand |
| Canonicals | Each of the 11 pages checked points to itself | Template handles it |
| URL pattern | Flat, ending in `-pune` | Proposed URLs match |
| Breadcrumbs | Home, Services, main page, page | Manpower and loading sit under facility management, security under security |
| Structured data | Service, FAQPage and BreadcrumbList on the service pages checked | Template handles it |
| Redirects | `/home/` takes two steps, a known hosting limit | None. No redirects needed, as all proposed URLs are new |
| Missing pages | The warehouse URLs tested return a proper 404 | None |
| Mobile | Viewport is set; layout was not retested here | Test new pages on a phone before release |
| Page speed | Slow on mobile: LCP 4.2 to 5.9 seconds in this month's audit, against a 2.5 second target | Fix separately. Use compressed WebP images |
| Images | Current header photos are generic illustrations | Use real, permitted photographs with the file names in the content strategy |

**Notes for the developer, once approved**

- Pages are entries in `frontend/src/features/pune-landing/config/pages/`. A published entry creates the route, sitemap entry and hub links.
- Use `status: 'draft'` for pages waiting on facts. Drafts stay off every public surface.
- A new page appears automatically in its group's hub and "more in this topic" lists. Check that this does not crowd the facility management list.
- The enquiry form's `staffing` and `security` options already fit. "Factory, plant or warehouse" is already a property type.
- The image, link and metadata checks run in the build. Commit the refreshed sitemap date file with any content change.
- Include an accessibility review, because these are public pages.

## Content requirements

- Use the outlines in the content strategy. Do not reuse paragraphs between pages.
- Publish no licence, client, headcount, price or deployment time without written confirmation.
- Have operations review the dock, handling and supervision sections.
- Have a labour lawyer review anything on contract labour or Mathadi rules. Contract labour law changed with the OSH Code in November 2025, and the sources we found disagree on whether Maharashtra's rules are final.

## Monitoring plan

| When | Check |
|---|---|
| Before each step | Positions for tracked terms; Search Console export for affected pages |
| Day 2 to 7 | Page indexed, canonical accepted, no structured data errors |
| Weeks 2, 4, 8 | Queries, impressions, clicks and position for each warehouse page |
| Monthly | Which KARGAR page shows for each tracked term |
| Monthly | Enquiries by page, split into business enquiries and job applications |

**Track these terms:** warehouse housekeeping services in pune, industrial housekeeping services in pune, warehouse manpower supply in pune, warehouse staffing services in pune, warehouse labour contractor in pune, warehouse security services in pune, godown security guard services in pune, industrial security services in pune, facility staffing services pune, loading unloading labour contractor in pune, picker packer manpower in pune.

**Act when:**

- The warehouse security page and the industrial security page swap places for the same term in two checks running: tighten the wording and links.
- Industrial housekeeping drops off page 1 for either term after the update: review the new section and roll back if the timing fits.
- Facility staffing loses its position for "facility staffing services pune": remove general manpower wording from the warehouse page.
- Most manpower page enquiries are job applications: make the careers route clearer.
- The picker and packer section draws employer queries for eight weeks: consider its own page.

## Risks

| Risk | Control |
|---|---|
| Real demand is lower than hoped | Confirm volumes first; build two pages before the third |
| Pages compete with each other | One owner per term, monthly check |
| Pages claim services not yet running | Confirm roles before publishing |
| Legal exposure on loading work | Page held until advice is received |
| Directories and map results take the clicks | Add warehouse services to the Google Business Profile and key directories, using confirmed services only |

## Decisions needed

1. Approve three new pages and two updates in place of six new pages.
2. Approve the order above.
3. Confirm the warehouse roles, PSARA status and served areas.
4. Arrange legal advice on the Mathadi Act.
5. Provide Search Console and Keyword Planner access.

## Legal background read

These are starting points for a lawyer, not advice.

- [Maharashtra Mathadi, Hamal and Other Manual Workers Act, 1969 (India Code)](https://www.indiacode.nic.in/handle/123456789/15841). The Schedule could not be opened during this research.
- [Contract labour compliance after the OSH Code (NineRole)](https://ninerole.com/resources/clra-compliance-osh-code)
- [Contract Labour Licence and Registration under OSH Code (Khanal's)](https://khanals.in/guides/contract-labour-registration-and-licence/)
