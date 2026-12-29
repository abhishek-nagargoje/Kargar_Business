import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { REDIRECTS } from '../scripts/seo/seo.config';
import { buildRouteInventory } from '../scripts/seo/route-inventory';
import { punePagesByPath } from '../src/features/pune-landing/config/punePages';

/**
 * Keyword contract, 26 December 2026: on every service and location page the URL owns one search
 * phrase, and the <title> and the H1 are exactly that phrase. Changing a row is a decision about
 * which page owns a search, so the table is written out here instead of being read from the config.
 */
const KEYWORD_PAGES: Record<string, string> = {
  '/housekeeping-services-pune': 'Housekeeping Services in Pune',
  '/housekeeping-services-baner': 'Housekeeping Services in Baner',
  '/security-services-pune': 'Security Services in Pune',
  '/facility-management-company-pune': 'Facility Management Company in Pune',
  '/office-housekeeping-services-pune': 'Office Housekeeping Services in Pune',
  '/facility-staffing-services-pune': 'Facility Staffing Services in Pune',
  '/security-services-baner': 'Security Services in Baner',
  '/commercial-housekeeping-services-pune': 'Commercial Housekeeping Services in Pune',
  '/corporate-housekeeping-services-pune': 'Corporate Housekeeping Services in Pune',
  '/society-housekeeping-services-pune': 'Society Housekeeping Services in Pune',
  '/housekeeping-staff-pune': 'Housekeeping Staff in Pune',
  '/industrial-housekeeping-services-pune': 'Industrial Housekeeping Services in Pune',
  '/facility-management-for-societies-pune': 'Facility Management for Societies in Pune',
  '/office-facility-management-pune': 'Office Facility Management in Pune',
  '/commercial-facility-management-pune': 'Commercial Facility Management in Pune',
  '/corporate-security-services-pune': 'Corporate Security Services in Pune',
  '/industrial-security-services-pune': 'Industrial Security Services in Pune',
  '/society-security-services-pune': 'Society Security Services in Pune',
  '/industrial-facility-management-pune': 'Industrial Facility Management in Pune',
  '/warehouse-facility-management-services-in-pune': 'Warehouse Facility Management Services in Pune',
  '/warehouse-security-services-in-pune': 'Warehouse Security Services in Pune',
  '/warehouse-manpower-services-in-pune': 'Warehouse Manpower Services in Pune',
  '/loading-unloading-labour-contractor-in-pune': 'Loading Unloading Labour Contractor in Pune',
  '/facility-maintenance-services-pune': 'Facility Maintenance Services in Pune',
  '/facility-maintenance-services-baner': 'Facility Maintenance Services in Baner',
  '/electrical-maintenance-services-pune': 'Electrical Maintenance Services in Pune',
  '/hvac-maintenance-services-pune': 'HVAC Maintenance Services in Pune',
  '/plumbing-maintenance-services-pune': 'Plumbing Maintenance Services in Pune',
  '/building-maintenance-services-pune': 'Building Maintenance Services in Pune',
  '/stp-operation-maintenance-pune': 'STP Operation and Maintenance in Pune',
  '/landscaping-services-pune': 'Landscaping Services in Pune',
  '/technical-manpower-services-pune': 'Technical Manpower Services in Pune',
  '/school-housekeeping-services-pune': 'School Housekeeping Services in Pune',
  '/healthcare-housekeeping-services-pune': 'Healthcare Housekeeping Services in Pune',
};

/** Alternative addresses that must reach their owner page in one permanent hop. */
const ALIASES: Record<string, string> = {
  ...Object.fromEntries(
    Object.keys(KEYWORD_PAGES)
      .filter((path) => !path.endsWith('-in-pune'))
      .map((path) => [path.replace(/-(pune|baner)$/, '-in-$1'), path]),
  ),
  '/stp-operation-and-maintenance-in-pune': '/stp-operation-maintenance-pune',
  '/security-agency-in-pune': '/security-services-pune',
  '/security-guard-services-in-pune': '/security-services-pune',
  '/facility-management-services-in-pune': '/facility-management-company-pune',
  '/housekeeping-agency-in-pune': '/housekeeping-services-pune',
  '/office-cleaning-services-in-pune': '/office-housekeeping-services-pune',
  '/housekeeping-services-in-Pune': '/housekeeping-services-pune',
};
// The brief's alias spells out "and"; the mechanical form of the STP address is not in it.
delete ALIASES['/stp-operation-maintenance-in-pune'];

const inventory = buildRouteInventory();

test('every keyword page has its exact phrase as title and H1', () => {
  const landing = inventory.filter((page) => page.type === 'landing');
  assert.deepEqual(landing.map((p) => p.path).sort(), Object.keys(KEYWORD_PAGES).sort());
  for (const page of landing) {
    assert.equal(page.title, KEYWORD_PAGES[page.path], `title of ${page.path}`);
    assert.equal(punePagesByPath[page.path]?.h1, KEYWORD_PAGES[page.path], `H1 of ${page.path}`);
  }
});

test('the 36 aliases redirect permanently and straight to the owner page', () => {
  assert.equal(Object.keys(ALIASES).length, 36);
  for (const [from, to] of Object.entries(ALIASES)) {
    assert.deepEqual(REDIRECTS.filter((r) => r.from === from), [{ from, to, permanent: true }], from);
  }
});

test('no redirect loops, chains, duplicates or public pages used as a source', () => {
  const paths = new Set(inventory.map((page) => page.path));
  const sources = REDIRECTS.map((r) => r.from);
  assert.equal(new Set(sources).size, sources.length, 'duplicate source');
  for (const { from, to } of REDIRECTS) {
    assert.ok(!paths.has(from), `${from} is a public page`);
    assert.ok(paths.has(to), `${from} points at ${to}, which is not a public page`);
  }
});

test('aliases stay out of the sitemap', () => {
  const sitemap = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  for (const { from } of REDIRECTS) assert.ok(!sitemap.includes(`.com${from}<`), from);
});
