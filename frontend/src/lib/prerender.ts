/** Set on `globalThis` by scripts/seo/prerender.ts before any app code runs. Never set for visitors. */
export const PRERENDER_FLAG = '__KARGAR_PRERENDER__';

/**
 * True only while the build saves a page's HTML. Counters then render their final value instead of
 * animating: a snapshot taken mid-count would ship wrong figures (e.g. "76%" for 98%).
 */
export const isPrerendering = PRERENDER_FLAG in globalThis;
