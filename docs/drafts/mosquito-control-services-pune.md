# DRAFT, NOT PUBLISHED: Mosquito Control Services in Pune

**Status:** private draft, 2026-12-17. Outside every public route, the sitemap and the prerender.
Do not publish until every item under "Approvals needed" is confirmed in writing.

## Why this is a draft

- The reported query is "mosquito services in Pune". None of the 47 published pages mentions
  mosquito control, fogging or pest control (production crawl, 17 Dec 2026).
- "Pest control" was removed from `/services/soft-services` on 2 Nov 2026 (commit b7a1e5d). It was
  not in the brochure's soft-service lines, so the claim could not be supported.
- Git history, the services registry and the enquiry taxonomy have no mosquito or fogging service.
  No retired URL exists to restore.
- GSC query data was not available in this session, so the query's impressions, URL and device
  split are unknown.
- MST (multi-skilled technician) language appears on `/technical-manpower-services-pune` and
  `/facility-staffing-services-pune`. That is a different service. This draft does not assume
  "mosquito" was a mis-typed "MST".

## Approvals needed (business owner)

1. Does KARGAR provide mosquito control directly, through a documented partner, or not at all?
2. If a partner: the partner's legal name, the agreement, and who is accountable to the client.
3. Licences or registrations that apply to whoever applies the treatment (for example the state
   pesticide licence held by the applicator). Provide the document; do not describe it from memory.
4. Property types actually served: housing societies, offices, campuses, plants.
5. What a visit includes: inspection scope, breeding-source survey, treatment types (fogging,
   larvicide, ongoing management), frequency options and follow-up.
6. Records given to the client: service report, chemical used, date and area treated.
7. Exclusions and what the site must do (for example draining stagnant water, access to areas).
8. Whether the enquiry form should get a "Mosquito control" option, and which team receives it.

## Page outline once approved (/mosquito-control-services-pune)

- Title: "Mosquito Control Services in Pune | Kargar", within the site's title-length rule.
- H1: "Mosquito Control Services in Pune".
- Sections: property types served (confirmed only), inspection and site coordination, treatment
  options (fogging only versus ongoing management, only where the business confirms both),
  documentation, follow-up visits, exclusions, what to send for a proposal.
- No health or "mosquito-free" guarantees, no pesticide instructions, no unsupported licence
  claims.
- Links from `/services/soft-services`, `/society-housekeeping-services-pune` and
  `/facility-management-for-societies-pune` only after publication.
- Add the page to `src/features/pune-landing/config/pages/` with `review.status: 'draft'` first.
  The governance validator keeps drafts off every public surface until the status is `published`.
