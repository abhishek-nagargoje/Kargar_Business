# Content changes (before and after)

All changes dated 2026-12-17. No rates, licences, client names, ratings or response times were added.

## /security-services-pune
- Title and H1 unchanged ("Security Services in Pune" / "Security Guard Services in Pune"). The title was restored on 12 Dec because the page ranked #4 for that query on 23 Nov; the master prompt allows keeping a title that has ranking evidence.
- **Opening, before:** two paragraphs repeating the same service summary.
- **Opening, after:** "Which entrances need a guard, and at what hours? Share your Pune site's gates, visitor traffic and shift timings. We can use those details to prepare a guarding proposal for your office, housing society or industrial site." plus the CTA link, then one condensed operational paragraph (posts, supervisor, absence cover, PF/ESIC employment, records). The facts in it were already on the page.
- **New table "Example Post Schedule"** (Post / When coverage is needed / What to record): main gate, loading bay, rounds; labelled illustrative. A note separates post from headcount and links to the new post planning sheet.
- Buyer-type links (corporate, industrial, society) and the agency guide link already existed and were kept.

## /society-security-services-pune
- Note under the roles table links to the post planning sheet; related links gained "Security Guard Post Planning Sheet".

## /housekeeping-services-pune
- H1 unchanged ("Professional Housekeeping Services in Pune": ranked #5 on 23 Nov).
- Opening now starts: "Tell us your floor area, washrooms, operating hours and busiest spaces. We'll use those details to plan cleaning tasks by area and shift, and clarify who supplies equipment and consumables." The rest of the paragraph is the previous text, shortened.
- **New table "Sample Scope by Area"** (Area / Task / Frequency agreed with client / Sign-off); frequencies are phrased "For example" and explained as agreed after the survey.
- Managed-vs-manpower table note links to the quotation comparison sheet.

## /office-housekeeping-services-pune
- "A Typical Office Housekeeping Day" note links to the quotation comparison guide.
- Not merged with corporate or commercial housekeeping: each ranked for its own query (office #1, commercial #1, corporate #8 with possible page switching to office). Revisit only with GSC Pages data.

## New: /resources/security-guard-post-planning-pune
Worked example (gate round the clock 7 days plus 45 min overlap = 173.25 h; delivery bay 10 h x 6 days = 60 h; total 233.25 h, about 29 eight-hour shifts), a printable post sheet that computes coverage hours in the browser, an explicit "coverage, not headcount" statement, and a proposal CTA that preselects Security. No data is collected or sent.

## New: /resources/housekeeping-quotation-comparison-pune
Worked example of two offers that differ only on consumables, a printable three-quote comparison sheet with a comparable monthly total (quoted total plus the buyer's own estimate for exclusions), no built-in rates, and a proposal CTA preselecting Housekeeping.

## Other pages
- Cost guide ("How to Compare Quotes Fairly") and the agency guide link to the new resources; the resources hub lists both.
- /contact-us: sentence pointing existing clients to /support.
- Footer: Fazier badge and its image removed (link returned 404 from 52 pages).
- Mosquito control: nothing published (private draft only).

## Technical
- Double doctype in every prerendered page fixed (prerender.ts).
- Enquiry: all form submissions go through `POST /api/enquiry` to BD@kargar.co.in (separate commit fbed528).
- Accessibility fixes from the review of the worksheets and form: darker field borders and placeholder colour, visible focus colour, focus kept after add/remove, one polite total announcement, invalid-number messages, field-level error focus on the enquiry form, honeypot skipped by the contact-CTA focus helper.
- Mobile: long CTA labels wrap instead of being clipped at 320 px (shared button); the contact page stacks to one column below 1080 px (it overflowed at 768 px); responsive images for the contact photo and landing-page hero.
- Not changed: primary button colour #ff5a0a with white text is about 3.1:1 contrast at 14 px bold, a brand-wide choice; flagged for a design decision.
