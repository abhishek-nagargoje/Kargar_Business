import type { PuneLandingPageContent } from '../domain/types';
import { housekeepingPages } from './pages/housekeeping';
import { facilityManagementPages } from './pages/facilityManagement';
import { maintenancePages } from './pages/maintenance';
import { securityPages } from './pages/security';
import { banerPages } from './pages/baner';
import { specialistPages } from './pages/specialist';
import { warehousePages } from './pages/warehouse';

/**
 * Single source of truth for the Pune local-commercial landing pages: the full text of all of them.
 * For build scripts and tests only. The app must import `pageIndex.ts` instead, so a visitor does
 * not download every page's text with every page (tests/page-index.test.ts checks this).
 * The SEO route inventory (sitemap, prerender, vercel.json rewrites) and `pageIndex.json` (routes,
 * hub links, footer directory) are derived from this list. Keys are the file names in `./pages`.
 */
/** Every authored page, including drafts. Only governance tooling should read this. */
export const punePagesByFile: Record<string, PuneLandingPageContent[]> = {
  housekeeping: housekeepingPages,
  facilityManagement: facilityManagementPages,
  maintenance: maintenancePages,
  security: securityPages,
  baner: banerPages,
  specialist: specialistPages,
  warehouse: warehousePages,
};
export const allAuthoredPunePages: PuneLandingPageContent[] = Object.values(punePagesByFile).flat();

/**
 * Public pages only. A page whose `review.status` is not 'published' never reaches a route,
 * the prerender, the sitemap, a hub card, the footer or a sibling link.
 */
export const punePageList: PuneLandingPageContent[] = allAuthoredPunePages.filter(
  (page) => page.review.status === 'published',
);

export const punePagesByPath: Record<string, PuneLandingPageContent> = Object.fromEntries(
  punePageList.map((page) => [page.path, page]),
);
