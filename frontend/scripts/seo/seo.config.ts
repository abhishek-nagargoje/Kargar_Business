/**
 * Single source of truth for the Node-side SEO build pipeline.
 *
 * Scripts in this directory run under plain `tsx`, not Vite, so they cannot import
 * `@/config` (it reads `import.meta.env`, which only Vite populates) or anything that
 * transitively imports it (`@/lib/seo/*`, `@/components/seo/SEO`). SITE_URL below is
 * therefore a standalone constant — keep it in sync with the `siteUrl` default in
 * `frontend/src/config/index.ts` whenever the canonical domain changes.
 */

import { serviceCategories, allServices, SERVICE_LANDING_PATHS } from '../../src/features/services/config';

export const SITE_URL = 'https://www.kargarbusinessservices.com';

/**
 * Static routes that render pages and are covered by `src/features/seo/registry.ts`.
 * Pune landing pages and /resources guides are NOT listed here — route-inventory.ts reads them
 * straight from their content configs, so a new page is wired by adding its content entry.
 */
export const STATIC_ROUTES = [
  '/',
  '/services',
  '/sectors',
  '/company-profile',
  '/support',
  '/contact-us',
  '/privacy-policy',
  '/resources',
];

/** Route prefixes that must never appear in the sitemap and must be disallowed in robots.txt. */
export const DISALLOWED_PREFIXES = ['/admin'];

export interface RedirectRule {
  from: string;
  to: string;
  permanent: boolean;
}

/** Single source of truth for redirects — generated into vercel.json's `redirects` array. */
export const REDIRECTS: RedirectRule[] = [
  { from: '/contact', to: '/contact-us', permanent: true },
  { from: '/about', to: '/company-profile', permanent: true },
  { from: '/about-us', to: '/company-profile', permanent: true },
  { from: '/category/services', to: '/services', permanent: true },
  { from: '/amp', to: '/', permanent: true },
  // Legacy pre-React homepage URL; GSC reported it as 404 (Nov 2026). Not linked anywhere in this codebase.
  { from: '/home', to: '/', permanent: true },
  // GSC reported /home/ -> /home -> / (two hops). Explicit rule so it can be one hop where the
  // platform matches it before trailing-slash stripping.
  { from: '/home/', to: '/', permanent: true },
  // 2026-12-26: the "in-pune"/"in-baner" spelling of each owner page, plus close synonyms. All were 404.
  // Never link to these, and never list them in the sitemap (tests/seo-contract.test.ts).
  ...[
    'housekeeping-services-pune', 'housekeeping-services-baner', 'security-services-pune', 'security-services-baner',
    'facility-management-company-pune', 'office-housekeeping-services-pune', 'facility-staffing-services-pune',
    'commercial-housekeeping-services-pune', 'corporate-housekeeping-services-pune', 'society-housekeeping-services-pune',
    'housekeeping-staff-pune', 'industrial-housekeeping-services-pune', 'facility-management-for-societies-pune',
    'office-facility-management-pune', 'commercial-facility-management-pune', 'corporate-security-services-pune',
    'industrial-security-services-pune', 'society-security-services-pune', 'industrial-facility-management-pune',
    'facility-maintenance-services-pune', 'facility-maintenance-services-baner', 'electrical-maintenance-services-pune',
    'hvac-maintenance-services-pune', 'plumbing-maintenance-services-pune', 'building-maintenance-services-pune',
    'landscaping-services-pune', 'technical-manpower-services-pune', 'school-housekeeping-services-pune',
    'healthcare-housekeeping-services-pune',
  ].map((slug) => ({ from: `/${slug.replace(/-(pune|baner)$/, '-in-$1')}`, to: `/${slug}`, permanent: true })),
  { from: '/stp-operation-and-maintenance-in-pune', to: '/stp-operation-maintenance-pune', permanent: true },
  { from: '/security-agency-in-pune', to: '/security-services-pune', permanent: true },
  { from: '/security-guard-services-in-pune', to: '/security-services-pune', permanent: true },
  { from: '/facility-management-services-in-pune', to: '/facility-management-company-pune', permanent: true },
  { from: '/housekeeping-agency-in-pune', to: '/housekeeping-services-pune', permanent: true },
  { from: '/office-cleaning-services-in-pune', to: '/office-housekeeping-services-pune', permanent: true },
  // Vercel matches sources case-sensitively, so this mixed-case address needs its own rule.
  { from: '/housekeeping-services-in-Pune', to: '/housekeeping-services-pune', permanent: true },
  // 2026-11-24: generic service-detail pages consolidated into their Pune landing pages.
  ...Object.values(serviceCategories).flatMap((category) =>
    Object.values(allServices)
      .filter((service) => service.categoryId === category.id && SERVICE_LANDING_PATHS[service.slug])
      .map((service) => ({
        from: `/services/${category.slug}/${service.slug}`,
        to: SERVICE_LANDING_PATHS[service.slug] as string,
        permanent: true,
      })),
  ),
];

/**
 * Image entries for the sitemap's `<image:image>` block. The site's hero photographs are generic
 * illustrations (not KARGAR sites or staff), so titles describe only what is literally in the
 * frame — never a location, client or KARGAR team. Pune landing pages and guides use the same
 * illustrative photos as decorative backdrops and are deliberately not given image entries.
 */
export const PAGE_IMAGES: Record<string, { src: string; alt: string }> = {
  '/': { src: '/images/page/hero-building.webp', alt: 'Modern glass office building at dusk' },
  '/services': { src: '/images/page/services-hero.webp', alt: 'Bright office lobby with a cleaner operating a floor machine' },
  '/services/hard-services': {
    src: '/images/services/hard-services.webp',
    alt: 'Technicians in safety gear inspecting an electrical panel and plant-room equipment',
  },
  '/services/soft-services': {
    src: '/images/services/soft-services.webp',
    alt: 'Cleaning staff wiping desks and mopping the floor of an open-plan office',
  },
  '/services/hard-services/electrical-maintenance': {
    src: '/images/services/hard-services.webp',
    alt: 'Technicians in safety gear inspecting an electrical panel and plant-room equipment',
  },
  '/services/hard-services/hvac-maintenance': {
    src: '/images/services/hard-services.webp',
    alt: 'Technicians in safety gear inspecting an electrical panel and plant-room equipment',
  },
  '/services/soft-services/housekeeping': {
    src: '/images/services/housekeeping-services.webp',
    alt: 'Cleaning staff operating floor scrubbers in a marble-floored office lobby',
  },
  '/services/soft-services/security-services': {
    src: '/images/services/security-services.webp',
    alt: 'Uniformed security officer standing at the glass entrance of an office building',
  },
};

export function buildCanonicalUrl(path: string): string {
  const normalizedPath = path === '/' ? '' : path.replace(/\/+$/, '');
  return `${SITE_URL}${normalizedPath || '/'}`;
}

/**
 * Maps a route path to the static HTML file the prerenderer writes it to under `dist/`.
 * '/' -> 'index.html' (the build's own entry file); every other route -> '<path>.html'
 * so Vercel rewrites can serve real prerendered markup instead of the SPA shell.
 * Shared by `prerender.ts` (writes the files) and `generate-redirects.ts` (points rewrites at them).
 */
export function routeToStaticFile(path: string): string {
  if (path === '/') return 'index.html';
  return `${path.replace(/^\/+/, '').replace(/\/+$/, '')}.html`;
}
