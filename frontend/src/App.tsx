import { Routes, Route } from 'react-router';
import { lazy, Suspense } from 'react';
import { ServicesProvider } from '@/features/services/context/ServicesProvider';
import { PuneLandingPage } from '@/features/pune-landing/pages/PuneLandingPage';
import { punePageList } from '@/features/pune-landing/config/punePages';
import { GuidePage } from '@/features/resources/pages/GuidePage';
import { guidePageList } from '@/features/resources/config/guides';

/**
 * Public pages that are not Pune landing pages or guides load as their own chunks, so a landing
 * page does not download the home page's animation and carousel code (scripts/seo/prerender.ts
 * adds a modulepreload hint for the chunks each page needs, so they are not discovered late).
 */
const KargarSinglePage = lazy(() => import('@/pages/KargarSinglePage').then((m) => ({ default: m.KargarSinglePage })));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
const CategoryPage = lazy(() => import('@/features/services/pages/CategoryPage').then((m) => ({ default: m.CategoryPage })));
const ServicePage = lazy(() => import('@/features/services/pages/ServicePage').then((m) => ({ default: m.ServicePage })));
const ResourcesHubPage = lazy(() => import('@/features/resources/pages/ResourcesHubPage').then((m) => ({ default: m.ResourcesHubPage })));
const PrivacyPolicyPage = lazy(() => import('@/pages/PrivacyPolicyPage'));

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
        <Suspense>
          <Routes>
          <Route path="/" element={<KargarSinglePage />} />
          <Route path="/services" element={<KargarSinglePage />} />
          <Route path="/services/:categoryId" element={<CategoryPage />} />
          <Route path="/services/:categoryId/:serviceId" element={<ServicePage />} />
          <Route path="/sectors" element={<KargarSinglePage />} />
          <Route path="/company-profile" element={<KargarSinglePage />} />
          <Route path="/support" element={<KargarSinglePage />} />
          <Route path="/contact-us" element={<KargarSinglePage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          {/* Pune landing pages and guides are generated from their content configs (single source of truth). */}
          {punePageList.map((page) => (
            <Route key={page.path} path={page.path} element={<PuneLandingPage />} />
          ))}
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
      </ServicesProvider>
      <GlobalCameraModal />
    </>
  );
}
