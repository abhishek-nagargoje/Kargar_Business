import { startTransition, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter } from 'react-router';
import App, { preloadOtherPages, preloadPage } from './App';
import { initGoogleTag } from '@/lib/analytics';
import { exposeDataState, isPrerendering } from '@/lib/prerender';
import '@/styles/index.css';

// Google tag (GA4 + Google Ads): loaded once per page load, before the first render.
initGoogleTag();

/**
 * TanStack Query client with sensible defaults for an enterprise application.
 * - 5 minute stale time reduces unnecessary refetches
 * - 1 retry with exponential backoff for resilience
 * - refetchOnWindowFocus disabled for predictable UX
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});

if (isPrerendering) exposeDataState(queryClient);

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element not found');

const app = (
  <StrictMode>
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <App />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1E293B',
                color: '#F8FAFC',
                borderRadius: '12px',
                padding: '16px',
                fontSize: '14px',
                fontFamily: 'Inter, system-ui, sans-serif',
              },
              success: {
                iconTheme: { primary: '#22C55E', secondary: '#F8FAFC' },
              },
              error: {
                iconTheme: { primary: '#EF4444', secondary: '#F8FAFC' },
              },
            }}
          />
        </BrowserRouter>
      </QueryClientProvider>
    </HelmetProvider>
  </StrictMode>
);

// The first render removes the prerendered HTML. Wait for this page's code, or the visitor sees a
// blank page until the lazy chunk has loaded. Not a top-level await: page chunks import from this
// module, so that would deadlock. The transition lets React render in slices, so a slow phone can
// still scroll while the page is prepared.
void preloadPage(window.location.pathname).then(() => {
  const root = createRoot(rootElement);
  startTransition(() => { root.render(app); });
});

// Not while prerendering: the saved page would then preload every other page's code.
if (!isPrerendering) {
  const preload = () => { void preloadOtherPages(); };
  if (document.readyState === 'complete') preload();
  else window.addEventListener('load', preload, { once: true });
}
