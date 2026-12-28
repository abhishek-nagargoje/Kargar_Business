import type { ClusterId, PuneLandingPageContent } from '../domain/types';
import index from './pageIndex.json';

/**
 * What the rest of the app needs to know about every landing page: enough for routes, menus, the
 * footer, hub links and the enquiry form. `pageIndex.json` is generated from `punePages.ts` by
 * `npm run seo` (part of every build); do not edit it by hand.
 */
export type PunePageSummary = Pick<
  PuneLandingPageContent,
  'path' | 'cluster' | 'locality' | 'isPillar' | 'showInFooter' | 'breadcrumbLabel' | 'summary' | 'h1' | 'enquiryService'
> & {
  /** File in `./pages` that holds the page's full content. */
  file: string;
};

export const punePageList = index as PunePageSummary[];

export const punePagesByPath: Record<string, PunePageSummary> = Object.fromEntries(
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
export function footerClusterPages(id: ClusterId): PunePageSummary[] {
  return clusterPages(id).filter((page) => page.isPillar || page.showInFooter);
}

/**
 * City-level pages in a cluster, pillar first. Locality pages (e.g. Baner) are excluded so hubs,
 * the footer and sibling lists are unchanged by them; they are linked contextually instead.
 */
export function clusterPages(id: ClusterId): PunePageSummary[] {
  const pages = punePageList.filter((page) => page.cluster === id && !page.locality);
  return [...pages.filter((p) => p.isPillar), ...pages.filter((p) => !p.isPillar)];
}
