import type { QueryClient } from '@tanstack/react-query';

/** Set on `globalThis` by scripts/seo/prerender.ts before any app code runs. Never set for visitors. */
export const PRERENDER_FLAG = '__KARGAR_PRERENDER__';

/**
 * True only while the build saves a page's HTML. Counters then render their final value instead of
 * animating: a snapshot taken mid-count would ship wrong figures (e.g. "76%" for 98%).
 */
export const isPrerendering = PRERENDER_FLAG in globalThis;

/** Name of the function the prerender polls before it saves a page. See exposeDataState. */
export const DATA_STATE_KEY = '__KARGAR_DATA_STATE__';
export type DataState = 'pending' | 'failed' | 'ready';

/**
 * Tells the prerender whether the data the page asked for has arrived. A quiet network does not
 * prove it: on a slow machine the page could be saved with fallback images before the Media Library
 * lookup ran. Disabled queries are not active, so they never hold a page back.
 */
export function exposeDataState(queryClient: QueryClient): void {
  const read = (): DataState => {
    const active = queryClient.getQueryCache().getAll().filter((query) => query.isActive());
    if (active.some((query) => query.state.status === 'pending' || query.state.fetchStatus !== 'idle')) return 'pending';
    return active.some((query) => query.state.status === 'error') ? 'failed' : 'ready';
  };
  Object.assign(globalThis, { [DATA_STATE_KEY]: read });
}
