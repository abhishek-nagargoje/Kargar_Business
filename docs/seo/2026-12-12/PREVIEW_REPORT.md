# Preview report: SEO ranking recovery, Phase 2 (12 Dec 2026)

**Status: not merged, not deployed to production.** Waiting for the owner's preview approval.

## 1. Branch

`seo/kargar-ranking-recovery-2026-12`: https://github.com/abhishek-nagargoje/Kargar_Business/tree/seo/kargar-ranking-recovery-2026-12

## 2. Pull request

Draft PR #4 against `main`: https://github.com/abhishek-nagargoje/Kargar_Business/pull/4

It is a draft on purpose, so it cannot be merged by accident.

## 3. Preview

https://kargar-business-git-seo-kargar-ranking-recovery-2026-12-kargar1.vercel.app

- **Not indexable.** It sits behind Vercel Authentication (302 to SSO) and sends `X-Robots-Tag: noindex`.
- **Not verified page by page from here.** The same protection blocks automated access, and the Vercel MCP returns 403 for team `kargar1`. All verification ran on byte-identical local builds (§6).
- **To verify the preview,** open it while logged into Vercel, or create a Shareable Link (deployment → Share) and send it.

Spot-check list for the preview:
- the 4 new URLs (§4);
- `/security-services-pune` (title "Security Services in Pune");
- `/housekeeping-staff-pune` (title "Housekeeping Staff in Pune");
- home page reviews strip and logo;
- `/sitemap.xml` (47 URLs, mixed lastmod dates);
- a test enquiry, using `docs/seo/2026-11-24/LIVE_ENQUIRY_TEST.md`.

## 4. New pages (4)

| URL | Type | Primary intent |
|---|---|---|
| `/industrial-facility-management-pune` | Landing (FM cluster) | Industrial and factory FM in Pune and PCMC |
| `/technical-manpower-services-pune` | Landing (maintenance cluster) | Technician and MST manpower |
| `/resources/facility-management-cost-pune` | Guide | FM cost and pricing factors |
| `/resources/housing-society-facility-management-checklist` | Guide | Society FM checklist |

All four are in the sitemap (43 → 47 URLs), vercel.json rewrites and hub links, with internal links from relevant pillars. Details are in `new_pages_manifest.csv`.

## 5. Remaining technical issues

| Issue | Impact | Status |
|---|---|---|
| Mobile Lighthouse still 50–68: ~279 KB gzip JS runs before the app re-renders the prerendered HTML (`createRoot`, not hydration), and the home page has 11 GSAP reveals at opacity 0 | Mobile LCP 5.8–6.9 s (simulated) | Structural. A separate PR (hydration or partial hydration, animation strategy). Not started. |
| Preview not crawlable by automation | Verification relies on local builds | Needs owner Vercel access or a share link |
| No GSC or GA4 data | Loss cause unconfirmed | `GSC_GA4_DATA_REQUEST.md` |
| `lastmod-manifest.json` must be committed with content changes | If forgotten, Vercel dates changed pages with the build date on every deploy, and postbuild prints a warning | Documented in `content-lastmod.ts`. Running `npm run build` locally refreshes it. |
| Lazy-image 500 ms fade has no reduced-motion override | Minor, pre-existing | Not changed |
| Google Ads conversion IDs empty in the local env | Ads conversions do not fire from local builds; production env unknown | Owner to check the Vercel env vars |
| 69 pre-existing `tsc` errors in `scripts/tsconfig.seo.json` (module setting, vite types) | None at runtime (tsx runs them) | Unchanged |
| 7 pre-existing "unused eslint-disable" warnings | None | Unchanged |

There are no broken internal links, no orphan pages, no redirect chains (every redirect is a single hop) and no canonical or noindex errors. The seo:audit found 0 critical and 0 high issues.

## 6. Lighthouse

Local builds were served with gzip by the same server, using Lighthouse 12.8.2 with simulated throttling. Full table: `test_results.md` (Phase 2).

| Page | Mobile perf (before → after) | Mobile LCP | Desktop perf |
|---|---|---|---|
| Home | 48 → 52 | 7.5 → 5.8 s | 88 → 90 |
| Housekeeping hub | 63 → 67 | 7.2 → 6.0 s | 88 → 92 |
| FM pillar | 61 → 68 | 7.7 → 5.8 s | 93 → 95 |
| Security hub (median of 3) | 63 → 65 | 7.2 → 6.1 s | 90 → 94 |

Across these pages: Accessibility 96–100, Best Practices 100, SEO 100, CLS ≤ 0.005. Home page weight fell from 1,194 KiB to 873 KiB, and the main JS from 421 KB to 279 KB gzip.

Live production, measured earlier: mobile 45–59, desktop 89–93. Re-measure live with PageSpeed Insights after deployment. Field CWV (CrUX or GSC) needs real traffic.

## 7. Keyword expansion

`KEYWORD_EXPANSION_PHASE_2.csv` has 41 keywords across Pune and 12 localities:
- PCMC/Pimpri-Chinchwad, Bhosari, Chakan, Talegaon, Ranjangaon
- Hinjewadi, Wakad, Ravet, Baner
- Kharadi, Hadapsar
- Pune-wide

**Search volume, keyword difficulty and CPC are marked "not measured".** No keyword tool was available, and nothing was estimated.

Competitor evidence comes from web discovery searches run on 12 Dec. These are US-located results, not Indian SERPs, so there is no ranking data. Findings:
- Locality results are dominated by directories (IndiaMART, Quikr) and small vendor listings.
- Only one vendor site (Saras Group) names Chakan, Talegaon and Ranjangaon together.
- No vendor clearly based in Kharadi turned up.
- BVG India is registered in Hinjewadi.

Recommendation:
- **Build no new locality pages yet.** The Phase 1 locality hold stands. A locality page without real local proof (sites served, property types, a permitted case study) would be a thin doorway page.
- **Strongest candidates once evidence exists:**
  1. Chakan MIDC facility management (industrial; pairs with the new industrial FM page)
  2. PCMC facility management, housekeeping and security
  3. Hinjewadi office FM
  4. Wakad/Ravet society FM
- Pune-wide gaps already covered in this PR: industrial FM, technical manpower, FM cost and society checklist.

## 8. Ranking loss investigation

Full detail: `RANKING_LOSS_INVESTIGATION.md`.

- **No rank observation exists after 23 Nov,** so the loss itself is unmeasured.
- Rendered-HTML comparison (pre-release `6aae149` against production) shows the 24 Nov release **changed 7 ranking pages, not 11**, as Phase 1 had stated (now corrected). Commercial, corporate and office housekeeping and building maintenance were unchanged. URLs, canonicals, images and indexability did not change on any ranking page.
- **Strongest evidence:**
  - The security hub's title and H1 lost the exact recorded query "Security Services in Pune" (P1/4).
  - The housekeeping staff title dropped "Staff" (ranked P1/1).
  - The HVAC page was fully rewritten (0% sentence retention) after unverified scope (chillers, cooling towers, IAQ) was removed.
  - The FM pillar lost its "How to evaluate a FM company" section, which matches the "companies in pune" queries.
- **Corrected in this PR:** the security hub and housekeeping staff titles are restored. Both are minimal and reversible.
- **Held, with test criteria:** the FM evaluation section, and the security hub H1 and FAQs.
- **Rejected:** restoring unverified HVAC claims and undoing the 301s.
- The 13 Nov society FM drop and the corporate URL switching both happened **before** the release.

## 9. Business information needed

1. **GSC and GA4 exports** as listed in `GSC_GA4_DATA_REQUEST.md` (codes G1–G12, A1–A7), or read access to both properties.
2. **A post-24-Nov manual rank check** of the 42 tracked queries, recording device and location.
3. **HVAC scope:** are chillers, cooling towers, VRV/VRF, duct cleaning or IAQ testing actually serviced, and at which sites (named with permission)?
4. **Security:** PSARA licence number and validity.
5. **Industrial FM:** 1–2 plants or warehouses that can be described (sector, locality, services), with permission. Confirm that production machinery is out of scope.
6. **Technical manpower:** licences held (electrical supervisor/wireman, fire), and whether resident DG or HVAC technicians are supplied.
7. **Localities (Chakan, PCMC, Hinjewadi, Wakad/Ravet, Talegaon, Ranjangaon, Kharadi, Hadapsar, Bhosari):** for each, the active sites or property types served, local supervision arrangements, and one permitted case study.
8. **Mechanised housekeeping:** machines owned and where they are deployed.
9. **Google Business Profile** performance export (searches, calls, website clicks, A vs B windows).
10. **Ads:** whether Google Ads conversion IDs are set in the Vercel production environment.

## 10. Production readiness

**Ready for preview review, not yet approved.**

- All automated checks pass on the final build:
  - SEO validators, type-check, build with 48/48 prerendered, sitemap validation;
  - seo:audit with 0 critical and 0 high issues;
  - enquiry QA 119/119;
  - visual comparison against production;
  - accessibility review with no regressions.
- Nothing has been merged or deployed.

**To release:**
1. The owner reviews the preview (§3).
2. The owner approves.
3. Mark PR #4 ready, then merge.
4. Vercel deploys production.
5. Run the post-deploy checks in `deployment_and_rollback.md`:
   - live crawl of 47 URLs;
   - PageSpeed Insights;
   - Rich Results Test on the 4 new URLs;
   - one live test enquiry;
   - submit the sitemap in GSC.

**Rollback:** promote the previous production deployment in Vercel (instant), or revert the merge commit. Each phase is its own commit, so a single change (e.g. a title) can also be reverted alone.
