# Reporting plan

Day 0 is the production release date. It has not happened yet. Record it here, with the commit, when it does.

## Rules

- Use the same keywords, place, language and device each time.
- Compare 28 days with the previous 28 days, on the same weekdays. Add year-on-year once the data exists.
- Report missing data as missing. Do not fill it in.
- Export query and page data together for the two housekeeping pages. Do not combine separate query and page tables.
- Do not change titles, H1s or URLs on these pages before day 56, unless something is broken.
- Record Google updates, releases and Business Profile edits next to the numbers.

## Fixed keyword set

| Keyword | Page |
|---|---|
| housekeeping services in pune | `/housekeeping-services-pune` |
| housekeeping services in baner | `/housekeeping-services-baner` |
| office housekeeping services in pune | `/office-housekeeping-services-pune` |
| corporate housekeeping services in pune | `/corporate-housekeeping-services-pune` |
| society housekeeping services in pune | `/society-housekeeping-services-pune` |
| industrial housekeeping services in pune | `/industrial-housekeeping-services-pune` |
| security services in pune | `/security-services-pune` |
| security agency in pune | `/security-services-pune` |
| security services in baner | `/security-services-baner` |
| security services in chakan | `/industrial-security-services-pune` |
| facility management company in pune | `/facility-management-company-pune` |
| facility management services in pune | `/facility-management-company-pune` |
| facility staffing services in pune | `/facility-staffing-services-pune` |
| warehouse manpower services in pune | `/warehouse-manpower-services-in-pune` |
| warehouse security services in pune | `/warehouse-security-services-in-pune` |

## Schedule

| Day | Check | Act if |
|---|---|---|
| 0 | Strict crawl of production, redirects, sitemap, one approved test enquiry. Submit the sitemap and request indexing for the two housekeeping pages | Any critical or high issue: roll back |
| 7 | Index status, Google's chosen canonical, crawl errors, form starts and submissions | A page is not indexed or the wrong canonical is chosen |
| 28 | 28-day comparison for the keyword set, clicks, CTR, enquiries by page | Google shows another KARGAR page for a query |
| 56 | Same, plus Core Web Vitals field data | Impressions rise but clicks do not: review descriptions |
| 90 | Same, plus enquiry quality and held-page evidence | A held page has its evidence and measured demand |

## Lead measures

| Measure | Source |
|---|---|
| Proposal button clicks | `cta_click`, with page and position |
| Form started | `contact_form_start`, once per form visit |
| Enquiry confirmed | `contact_form_submit`, only after the email is accepted |
| Call clicks | `call_click` |
| WhatsApp and email clicks | `whatsapp_click`, `email_click` |
| Qualified enquiries, surveys, proposals, contracts | KARGAR's own records, by landing page |

No name, phone number, email, address or message text is sent to analytics.
