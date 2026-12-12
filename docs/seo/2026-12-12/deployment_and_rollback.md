# Deployment and Rollback — release `seo/kargar-ranking-recovery-2026-12`

**Status: release-ready, NOT deployed.** Production deployment was not authorised in this session, and the branch has not been pushed.

Production deploys from `main` via the Vercel Git integration (project `kargar-business`). This was confirmed from the GitHub commit-status API: `main` @ 180f337 = "Deployment has completed".

## Commits (on top of baseline 180f337)

1. `fix(home): show only real review figures in the reviews strip`
2. `feat(seo): industrial FM and technical manpower pages, FM cost and society checklist guides`
3. `chore(seo): regenerate sitemap and vercel.json rewrites for new pages`
4. `docs(seo): ranking recovery baseline, inventories and reports (2026-12-12)`

## Deploy steps

```bash
git push -u origin seo/kargar-ranking-recovery-2026-12
# Open a PR into main on GitHub; review the Vercel preview deployment it creates.
# On the preview URL, check the 4 new pages, the homepage reviews strip and /sitemap.xml.
# Merge the PR → Vercel builds main → production.
```

## Post-deploy smoke test (production)

```bash
S=https://www.kargarbusinessservices.com
for p in /industrial-facility-management-pune /technical-manpower-services-pune \
         /resources/facility-management-cost-pune /resources/housing-society-facility-management-checklist \
         / /facility-management-company-pune /housekeeping-services-pune; do
  curl -s -o /dev/null -w "%{http_code} $p\n" "$S$p"; done
curl -s $S/sitemap.xml | grep -c "<loc>"      # expect 47
curl -s $S/robots.txt                          # unchanged
curl -s $S/industrial-facility-management-pune | grep -o '<link rel="canonical"[^>]*>'
curl -s $S/ | grep -c 'Verified Reviews\|>0<span class="text-orange-500">+'   # expect 0
```

Then: Rich Results Test and Schema validator on the 4 new URLs; PageSpeed Insights on `/` and the FM pillar; one owner-run live enquiry from `/technical-manpower-services-pune` using the procedure in `docs/seo/2026-11-24/LIVE_ENQUIRY_TEST.md`.

**Search Console (owner):** the sitemap is already submitted, so do not resubmit it repeatedly. Request indexing once for the 4 new URLs only. Do not use the Indexing API.

## Rollback

- Fastest: in Vercel → Deployments, promote the previous production deployment (the one built from 180f337) with "Instant Rollback". No code change is needed.
- Code: `git revert -m 1 <merge-commit>` on `main` and push. Vercel redeploys the previous state.
- Partial: revert only `fa78df2` (reviews strip) or only `f049c53` + `d850302` (pages). The new pages have no redirects, so removing them simply returns 404s. Remove their sitemap entries by rebuilding.
