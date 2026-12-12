# Ranking loss investigation: the 24 Nov 2026 release (12 Dec 2026)

## 1. Scope, method and limits

**Question.** What changed on previously ranking pages in the 24 Nov 2026 deployment (PR #2, merge `1299dd2`), and which of those changes could plausibly explain a ranking loss?

**Method.** Each site was built and prerendered from git, then each page's rendered HTML was compared. This is what Google sees. Config-file diffs alone are misleading (see §3).

| Build | Commit | Meaning |
|---|---|---|
| Before | `6aae149` | Last commit before the 24 Nov release |
| Production | `180f337` (= `origin/main`) | 24 Nov release plus the 27 Nov Baner release |
| Branch | `seo/kargar-ranking-recovery-2026-12` | This PR |

The 27 Nov Baner release changed existing pages by one sentence each: a link to the matching Baner page on the housekeeping, security and facility-maintenance hubs. Every other difference between Before and Production comes from the 24 Nov release. Compared fields: title, meta description, canonical, robots, H1/H2/H3, word count, sentence-level retention, internal links with anchors, images with alt, JSON-LD types and FAQ questions, plus vercel.json redirects and the sitemap. Scripts: `cmp.mjs`, `terms.mjs` and `faq.mjs` in the session scratchpad, re-runnable against any two `dist/` folders.

**Hard limit.** All 43 rank observations are dated 5–23 Nov, before the release. **No data shows a post-release ranking loss, its size, or which queries it hit.** This document therefore lists what changed and how each change fits the loss hypothesis. It does not show cause. Confirming cause needs the GSC exports in `GSC_GA4_DATA_REQUEST.md` (G1–G5, G9).

## 2. What did *not* change (rules out several causes)

- **URLs and canonicals.** Every ranking URL kept its path and self-canonical. No robots or noindex change on any page.
- **Images and alt text.** Identical on every ranking page.
- **Crawl and render.** All pages remain prerendered with full body copy. Production returns 200 with a real 404 (see `technical_seo_audit.md`).
- **Most protected pages were not rewritten at all.** These pages are byte-for-byte identical in visible content, headings, links and meta:
  - commercial, corporate, office, society, industrial, school and healthcare housekeeping
  - building, plumbing and STP maintenance
  - landscaping
  - society, office and commercial FM
  - facility staffing
  - all five guides

## 3. Correction to the Phase 1 baseline

`SEO_BASELINE.md` §4 said the release "rewrote 11 protected ranking pages", based on which pages received a `REVIEWED_2026_11_24` review stamp. The rendered comparison shows that **commercial, corporate and office housekeeping and building maintenance did not change.** The stamp recorded a review, not a rewrite. The pages whose content actually changed are listed in §4.

The corporate housekeeping URL switching recorded in the rank sheet happened on **5, 13 and 23 Nov, before the release**. The release did not cause it.

## 4. Pages that changed, field by field

Retention means the share of the old page's sentences (over 25 characters) that survive word-for-word.

| Page | Recorded ranks (≤ 23 Nov) | Title / H1 | Description | Body (words, retention) | Headings | FAQ (schema) | Internal links |
|---|---|---|---|---|---|---|---|
| `/security-services-pune` | "Security Services in Pune" P1/4 | **Title and H1: "Security Services in Pune" → "Security Guard Services in Pune"** | Rewritten, guard-led | 1,666 → 1,719; 58% | H2 "What Does a Security Agency Provide?" removed. Proposal and "what to send" sections added. | 10 → 6. Removed: hire guards, how many guards, responsibilities, checks before hiring, how to request. Added: "Are you hiring?" | Removed the link to the security-agency guide. Added a Baner link (27 Nov). |
| `/housekeeping-staff-pune` | "Housekeeping Staff & Manpower Supply in Pune" P1/1 | **Title: "Housekeeping Staff in Pune" → "Housekeeping Manpower in Pune"**; H1 unchanged | Rewritten (keeps "Housekeeping staff in Pune") | 675 → 803; 84% | None | 5 → 7 (supervision, jobs) | None |
| `/housekeeping-services-pune` | "Professional Housekeeping Services in Pune" P1/5 | Unchanged | Unchanged | 1,832 → 1,831; 62% | Removed: "In-house or outsourced?", "What to evaluate before hiring". Added: quote factors, "what happens after you enquire". | 9 → 7 | Removed the links to the how-to-choose and cost guides. Added links to housekeeping staff and Baner. |
| `/facility-management-company-pune` | P1/1 to P1/5 for ~9 FM queries, incl. "facility management companies in pune" P1/5, "top 10 … companies" P1/3, "facility management services in baner" P1/2 | Unchanged | Unchanged | 1,284 → 1,471; 69% | Removed: "How to Evaluate a Facility Management Company in Pune" (Structure, Proof, Fit). Added: "Who Runs Your Site and How Escalation Works". | 7 → 6 | CTA anchors changed only |
| `/hvac-maintenance-services-pune` | "HVAC Maintenance Pune" P1/1; "Commercial HVAC Maintenance pune" P1/1–2 | Unchanged | Rewritten; dropped "chillers, cooling towers" | 427 → 823; **0%** (full rewrite) | All H2/H3 replaced | 4 → 4, all different (chillers, IAQ, VRV removed) | Removed the link to `/services/.../hvac-maintenance` (now a 301) |
| `/electrical-maintenance-services-pune` | P1/9 (13 Nov) | Unchanged | Unchanged | 603 → 853; 75% | Four H2s added (scope, "not household electrician", what to send) | 4 → 5 | Retargeted the old detail link to building maintenance |
| `/facility-maintenance-services-pune` | not tracked | Unchanged | Unchanged | 651 → 770; 88% | "What to send" added | — | Added a Baner link (27 Nov) |

**Redirects.** Four `/services/{category}/{service}` URLs (electrical, HVAC, housekeeping, security) changed from 200 pages to single-hop 301s into the Pune pages, and left the sitemap (44 → 40 URLs).
- Home, `/services`, `/services/hard-services`, `/services/soft-services` and `/sectors` were relinked from those URLs to the Pune pages.
- The "Learn More" anchors became descriptive, e.g. "HVAC Maintenance in Pune".
- None of the four old URLs appears in the rank sheet. Whether they had clicks is unknown (needs GSC G2 and G12).

**Site-wide anchor change.** Home, `/services` and `/services/soft-services` now link to the security hub with the anchor "Security Guard Services in Pune" (was "Security Services in Pune").

## 5. Assessment, change by change

| # | Change | Fit with a loss | Reasoning |
|---|---|---|---|
| 1 | Security hub title and H1 lost the exact phrase "Security Services in Pune" | **High** | The only recorded query for this page is that exact phrase (P1/4). The release removed it from the two strongest on-page signals and from the site-wide anchor. Body mentions of "security services in pune" fell only 7 → 6, but "security agency" halved (10 → 5) and 5 FAQs went. |
| 2 | Housekeeping staff title dropped "Staff" | **Medium** | The page ranked P1/1 under the old title. The H1 still contains "Housekeeping Staff & Manpower Supply", which limits the risk, and body mentions of "housekeeping staff" rose (6 → 9). |
| 3 | HVAC page fully rewritten (0% retention) | **Medium–High as re-evaluation risk; not reversible** | Two P1/1 queries rested on the old copy. "Commercial" fell from 5 mentions to 2. The removed scope (chillers, cooling towers, duct cleaning, IAQ testing) was **deliberately removed as unverified** (not in the brochure; `docs/seo/2026-11-24/C_FINAL_PAGE_COPY.md`). Restoring it would publish unverified claims, so it stays off until KARGAR confirms the services. |
| 4 | FM pillar lost the "How to Evaluate a FM Company in Pune" section | **Medium** for the "companies" queries | "facility management companies in pune" (P1/5) and "top 10 … companies" (P1/3) are list or comparison intent, and the evaluation section served it. The rest of the pillar's queries (company, services, maintenance, office FM, Baner) map to text that survived. |
| 5 | Housekeeping hub: comparison sections and two guide links removed | **Low–Medium** | Head-term density held ("housekeeping services in pune" 5 → 6). The removed evaluation intent now belongs to the dedicated guide, which ranks P1/2. Putting it back on the hub would compete with the guide. Guide inlinks site-wide held (5–8). |
| 6 | Four `/services/...` URLs 301'd | **Low** | Clean single-hop 301s to the matching page, sitemap updated, internal links retargeted. This is the standard consolidation pattern. It only matters if those URLs held rankings or links, which is unknown (GSC G2 and G12). |
| 7 | Electrical and facility maintenance expanded | **Low** | 75–88% retention plus added depth. Electrical was only P1/9. |
| 8 | Society FM drop P1/2 → P2/3 | **Not the release** | Recorded on 13 Nov, 11 days before the release. Page unchanged since. |
| 9 | Corporate housekeeping URL switching | **Not the release** | Observed 5–23 Nov, before the release. Those pages are unchanged. |

## 6. Corrections made in this PR

Each correction is targeted, reversible, and limited to the strongest evidence. Commit: `fix(seo): restore pre-24-Nov titles on security hub and housekeeping staff`.

1. **`/security-services-pune` title → "Security Services in Pune"**, the pre-release title and the exact recorded query. The H1 ("Security Guard Services in Pune"), description and intro still carry "security guard services", so the guard intent the release targeted is kept. Body copy is not reverted.
2. **`/housekeeping-staff-pune` title → "Housekeeping Staff in Pune"**, the title under which it ranked P1/1. Description, H1 and body are unchanged.

Both pass the metadata validators. Neither changes visible body content, so neither changes sitemap lastmod.

## 7. Considered and deliberately not done

| Candidate | Decision | Why |
|---|---|---|
| Restore the old HVAC copy (chillers, cooling towers, duct cleaning, IAQ) | **No** | Unverified service claims. Needs business confirmation first; see §9. |
| Restore the FM pillar "How to evaluate" section | **Hold, first candidate** | Do it if GSC G1/G3 shows "facility management companies in pune" lost position after 24 Nov. Without data, re-editing the strongest page risks another re-evaluation. |
| Restore the security hub H1 and removed FAQs | **Hold** | Title fix first. Re-check after 28 days (G1/G2). "What should businesses check before hiring a security agency?" now lives in the guide, so restoring it would compete with the guide. |
| Restore housekeeping hub comparison sections | **No (for now)** | That intent belongs to the guide (P1/2). Restoring it invites cannibalisation. |
| Undo the four 301s | **No** | Reverting would create duplicate, thinner, unverified pages competing with the Pune pages. |
| Rewrite other pages | **No** | They did not change in the release, so there is nothing to undo. |

## 8. How to confirm or reject each hypothesis

The codes refer to `GSC_GA4_DATA_REQUEST.md`.

| Hypothesis | Export | Confirmed if |
|---|---|---|
| H1: security hub title and H1 | G3 for `/security-services-pune` | "security services in pune" position or CTR fell in window B while impressions held |
| H2: housekeeping staff title | G3 for `/housekeeping-staff-pune` | "housekeeping staff …" queries lost position in B |
| H3: HVAC rewrite | G3 for `/hvac-maintenance-services-pune` | "commercial hvac maintenance", "chiller …" or "vrv …" queries lost position or impressions |
| H4: FM evaluation section | G3 for `/facility-management-company-pune` | "facility management companies …" or "top … companies" lost position in B |
| H6: 301s | G2 for the four old URLs (window A), G12 | The old URLs had meaningful clicks or external links in A |
| Google update instead | G5 daily trend | The drop date does not line up with 24–27 Nov, or matches a confirmed Google update |
| Recrawl status | G9 per page | Last crawl date after 24 Nov (otherwise Google has not yet seen the changes being blamed) |

## 9. Business information that would unlock further corrections

- **HVAC:** Do KARGAR technicians service chillers, cooling towers or VRV/VRF systems, or do duct cleaning or IAQ testing, at current sites? Which sites can be named? If confirmed, that scope can go back on the HVAC page with evidence.
- **Security:** PSARA licence number and validity. This lets the hub answer "security agency" queries with verifiable proof.
- **Rank checks:** a manual rank check of the 42 tracked queries **dated after 24 Nov**, with device and location recorded. Even without GSC, this would show whether a loss happened and where.
