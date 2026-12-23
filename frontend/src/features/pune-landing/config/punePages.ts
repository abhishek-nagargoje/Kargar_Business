import type { BreadcrumbItem } from '@/features/services/components/Breadcrumb';
import type { ClusterId, PuneLandingPageContent } from '../domain/types';
import { housekeepingPages } from './pages/housekeeping';
import { facilityManagementPages } from './pages/facilityManagement';
import { maintenancePages } from './pages/maintenance';
import { securityPages } from './pages/security';
import { banerPages } from './pages/baner';
import { specialistPages } from './pages/specialist';
import { warehousePages } from './pages/warehouse';

/**
 * Single source of truth for the Pune local-commercial landing pages.
 * Routes (App.tsx), the SEO route inventory (sitemap, prerender, vercel.json rewrites), hub
 * links and the footer directory are all derived from this list — adding a page here is the
 * only wiring step. See docs/SEO-LANDING-PAGE-ARCHITECTURE.md.
 */
/** Every authored page, including drafts. Only governance tooling should read this. */
export const allAuthoredPunePages: PuneLandingPageContent[] = [
  ...housekeepingPages,
  ...facilityManagementPages,
  ...maintenancePages,
  ...securityPages,
  ...banerPages,
  ...specialistPages,
  ...warehousePages,
];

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

export interface ClusterMeta {
  id: ClusterId;
  label: string;
  pillarPath: string;
}

/** Display order of clusters on hubs and in the footer. */
export const clusters: ClusterMeta[] = [
  { id: 'housekeeping', label: 'Housekeeping', pillarPath: '/housekeeping-services-pune' },
  { id: 'facility-management', label: 'Facility Management', pillarPath: '/facility-management-company-pune' },
  { id: 'maintenance', label: 'Maintenance', pillarPath: '/facility-maintenance-services-pune' },
  { id: 'security', label: 'Security', pillarPath: '/security-services-pune' },
];

/** Pages shown in the site-wide footer for a cluster: the pillar plus pages flagged `showInFooter`. */
export function footerClusterPages(id: ClusterId): PuneLandingPageContent[] {
  return clusterPages(id).filter((page) => page.isPillar || page.showInFooter);
}

/**
 * City-level pages in a cluster, pillar first. Locality pages (e.g. Baner) are excluded so hubs,
 * the footer and sibling lists are unchanged by them; they are linked contextually instead.
 */
export function clusterPages(id: ClusterId): PuneLandingPageContent[] {
  const pages = punePageList.filter((page) => page.cluster === id && !page.locality);
  return [...pages.filter((p) => p.isPillar), ...pages.filter((p) => !p.isPillar)];
}

/** Home › Services › [pillar] › page — the same trail feeds the visible breadcrumb and BreadcrumbList. */
export function buildPuneBreadcrumbs(content: PuneLandingPageContent): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [{ label: 'Services', href: '/services' }];
  if (content.parent) items.push({ label: content.parent.label, href: content.parent.href });
  items.push({ label: content.breadcrumbLabel, href: '#' });
  return items;
}
