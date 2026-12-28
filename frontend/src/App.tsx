import { Routes, Route } from 'react-router';
import { lazy, Suspense, type ComponentType } from 'react';
import { ServicesProvider } from '@/features/services/context/ServicesProvider';
import { punePageList } from '@/features/pune-landing/config/pageIndex';
import { loadPunePage } from '@/features/pune-landing/config/loadPage';
import { guidePageList } from '@/features/resources/config/guideIndex';

/**
 * A page in its own chunk. Once preload() has resolved it renders at once: lazy() always suspends on
 * its first render, even when the chunk is already there, and React then waits up to 300 ms to retry.
 */
function lazyPage(load: () => Promise<{ default: ComponentType }>) {
  let Loaded: ComponentType | undefined;
  const Lazy = lazy(load);
  const Page = () => (Loaded ? <Loaded /> : <Lazy />);
  return Object.assign(Page, { preload: async () => { Loaded = (await load()).default; } });
}

/**
 * Public pages load as their own chunks, so a page downloads its own code and text and not the
 * whole site's (scripts/seo/prerender.ts adds a modulepreload hint for the chunks each page needs,
 * so they are not discovered late).
 */
const KargarSinglePage = lazyPage(() => import('@/pages/KargarSinglePage').then((m) => ({ default: m.KargarSinglePage })));
const ContactPage = lazyPage(() => import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
const CategoryPage = lazyPage(() => import('@/features/services/pages/CategoryPage').then((m) => ({ default: m.CategoryPage })));
const ServicePage = lazy(() => import('@/features/services/pages/ServicePage').then((m) => ({ default: m.ServicePage })));
const ResourcesHubPage = lazyPage(() => import('@/features/resources/pages/ResourcesHubPage').then((m) => ({ default: m.ResourcesHubPage })));
const PrivacyPolicyPage = lazyPage(() => import('@/pages/PrivacyPolicyPage'));
const GuidePage = lazyPage(() => import('@/features/resources/pages/GuidePage').then((m) => ({ default: m.GuidePage })));
const landingPages = Object.fromEntries(punePageList.map((page) => [page.path, lazyPage(async () => {
  const [{ PuneLandingPage }, content] = await Promise.all([import('@/features/pune-landing/pages/PuneLandingPage'), loadPunePage(page)]);
  return { default: () => <PuneLandingPage content={content} /> };
})]));

/** Every prerendered page, so main.tsx can load its code before the app replaces the ready-made HTML. */
const PRELOADED_PAGES: Record<string, { preload: () => Promise<void> }> = {
  ...landingPages,
  ...Object.fromEntries(guidePageList.map((guide) => [guide.path, GuidePage])),
  '/': KargarSinglePage,
  '/services': KargarSinglePage,
  '/services/hard-services': CategoryPage,
  '/services/soft-services': CategoryPage,
  '/sectors': KargarSinglePage,
  '/company-profile': KargarSinglePage,
  '/support': KargarSinglePage,
  '/contact-us': ContactPage,
  '/privacy-policy': PrivacyPolicyPage,
  '/resources': ResourcesHubPage,
};

/** Loads the page code for the URL being opened. Never rejects: lazy() reports a failed chunk on render. */
// eslint-disable-next-line react-refresh/only-export-components -- used once by main.tsx at start-up
export async function preloadPage(pathname: string): Promise<void> {
  await PRELOADED_PAGES[pathname]?.preload().catch(() => undefined);
}

/** Fetches the other pages one at a time, so the visitor's next page opens without waiting for its code. */
// eslint-disable-next-line react-refresh/only-export-components -- used once by main.tsx after start-up
export async function preloadOtherPages(): Promise<void> {
  for (const page of new Set([ContactPage, ...Object.values(PRELOADED_PAGES)])) await page.preload().catch(() => undefined);
}

/** Lazy-loaded admin routes for code splitting */
const AdminShell = lazy(() => import('@/features/admin/components/AdminShell'));
const AdminLoginPage = lazy(() => import('@/features/admin/pages/AdminLoginPage'));
const ForgotPasswordPage = lazy(() => import('@/features/admin/pages/ForgotPasswordPage'));
const UpdatePasswordPage = lazy(() => import('@/features/admin/pages/UpdatePasswordPage'));
const AdminDashboardPage = lazy(() => import('@/features/admin/pages/AdminDashboardPage'));
const AdminReviewsPage = lazy(() => import('@/features/admin/pages/AdminReviewsPage'));
const AdminContactsPage = lazy(() => import('@/features/admin/pages/AdminContactsPage'));
const AdminMediaLibraryPage = lazy(() => import('@/features/admin/pages/AdminMediaLibraryPage'));

import { ScrollToTop } from '@/components/layout/ScrollToTop';

import { Analytics } from '@/components/Analytics';
import { LoadErrorBoundary } from '@/components/LoadErrorBoundary';
import { GlobalCameraModal } from '@/media-sdk/capture-ui/GlobalCameraModal';


/**
 * Root application component.
 * - HomePage is eagerly loaded (main content)
 * - Admin routes are code-split and lazy-loaded
 */
export default function App() {
  return (
    <>
      <ServicesProvider>
        <Analytics />
        <ScrollToTop />
        <LoadErrorBoundary>
        <Suspense>
          <Routes>
          <Route path="/" element={<KargarSinglePage />} />
          <Route path="/services" element={<KargarSinglePage />} />
          <Route path="/services/:categoryId" element={<CategoryPage />} />
          <Route path="/services/:categoryId/:serviceId" element={<ServicePage />} />
          <Route path="/sectors" element={<KargarSinglePage />} />
          <Route path="/company-profile" element={<KargarSinglePage />} />
          <Route path="/support" element={<KargarSinglePage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          {/* Pune landing pages and guides are generated from their content configs (single source of truth). */}
          {punePageList.map(({ path }) => {
            const Page = landingPages[path];
            return Page && <Route key={path} path={path} element={<Page />} />;
          })}
          <Route path="/resources" element={<ResourcesHubPage />} />
          {guidePageList.map((guide) => (
            <Route key={guide.path} path={guide.path} element={<GuidePage />} />
          ))}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/admin/update-password" element={<UpdatePasswordPage />} />
          
          {/* The session provider only matters for the admin area; public visitors never start an auth check. */}
          <Route path="/admin" element={<AdminShell />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="reviews" element={<AdminReviewsPage />} />
            <Route path="contacts" element={<AdminContactsPage />} />
            <Route path="media" element={<AdminMediaLibraryPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
        </LoadErrorBoundary>
      </ServicesProvider>
      <GlobalCameraModal />
    </>
  );
}
