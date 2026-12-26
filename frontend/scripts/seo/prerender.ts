/**
 * Build-time prerenderer — run via `npm run prerender` (wired into `npm run build`, after
 * `vite build`). The site is a client-rendered SPA (GSAP, Swiper, Framer Motion, React Query,
 * Supabase all assume a real browser), so rather than migrating to SSR, this boots the actual
 * built app in a real headless browser, lets it fully hydrate on every real route, and saves
 * the resulting DOM as static HTML. Vercel then serves that file directly for the route
 * (see `generate-redirects.ts`), so crawlers get complete title/meta/canonical/H1/body/JSON-LD
 * in the initial HTTP response without executing JavaScript.
 */
import { chromium, type Browser, type Page, type Request } from 'playwright-core';
import { preview, type PreviewServer } from 'vite';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DATA_STATE_KEY, PRERENDER_FLAG, type DataState } from '@/lib/prerender';
import { buildRouteInventory } from './route-inventory';
import { routeToStaticFile } from './seo.config';

function resolve(relative: string): string {
  return fileURLToPath(new URL(relative, import.meta.url));
}

const ROOT_DIR = resolve('../..');
const DIST_DIR = resolve('../../dist');
const NOT_FOUND_PROBE_PATH = '/__prerender-404-probe__';

/**
 * Vercel's build container is a minimal Amazon-Linux-based image with no `apt`, so
 * Playwright's own downloaded Chromium fails to launch there (missing shared libraries
 * like libnspr4.so — there's no `--with-deps` equivalent without apt). `@sparticuz/chromium`
 * ships a Chromium build specifically compiled for exactly this class of minimal serverless/
 * build environment, so it's used only when `VERCEL=1` (set automatically during Vercel
 * builds). Everywhere else (local dev, other CI), the Chromium installed via
 * `npx playwright install chromium` — which works fine on a normal OS — is used unchanged.
 */
const IS_VERCEL = process.env.VERCEL === '1';

/**
 * @sparticuz/chromium's default args target AWS Lambda and include `--single-process`, which
 * runs every tab's renderer inside the browser process: one renderer crash or OOM kills the
 * whole browser ("Target page, context or browser has been closed" for every later route).
 * Vercel's build container is a normal multi-process environment, so that flag is dropped
 * there; if Chromium refuses to start without it, the stock args are used as a fallback (the
 * retry/relaunch logic below still keeps the run alive in that mode).
 */
async function launchBrowser(): Promise<Browser> {
  if (IS_VERCEL) {
    const sparticuzChromium = (await import('@sparticuz/chromium')).default;
    const executablePath = await sparticuzChromium.executablePath();
    const multiProcessArgs = sparticuzChromium.args.filter((arg) => arg !== '--single-process');
    try {
      console.log('[prerender] Running on Vercel — launching @sparticuz/chromium (multi-process).');
      return await chromium.launch({ args: multiProcessArgs, executablePath, headless: true });
    } catch (error) {
      console.warn('[prerender] Multi-process launch failed, retrying with stock args:', (error as Error).message);
      return chromium.launch({ args: sparticuzChromium.args, executablePath, headless: true });
    }
  }
  return chromium.launch({ headless: true });
}

/**
 * One shared browser, relaunched on demand if it disconnects (crash/OOM). Concurrent workers
 * share a single in-flight launch so a crash never spawns several browsers at once.
 */
class BrowserManager {
  private browser: Browser | undefined;
  private launching: Promise<Browser> | undefined;

  async get(): Promise<Browser> {
    if (this.browser?.isConnected()) return this.browser;
    if (!this.launching) {
      const wasRunning = this.browser !== undefined;
      this.launching = launchBrowser()
        .then((browser) => {
          if (wasRunning) console.warn('[prerender] Browser was closed — relaunched.');
          this.browser = browser;
          return browser;
        })
        .finally(() => {
          this.launching = undefined;
        });
    }
    return this.launching;
  }

  /** Drops a browser that stopped responding so the next get() launches a fresh one. */
  abandon(browser: Browser): void {
    if (this.browser !== browser) return;
    this.browser = undefined;
    void browser.close().catch(() => undefined);
  }

  async close(): Promise<void> {
    await this.launching?.catch(() => undefined);
    if (this.browser?.isConnected()) await this.browser.close();
  }
}

const MAX_ATTEMPTS = 3;
/** Hard cap per attempt (goto 60s + networkidle 30s + hydration 30s + data 20s + margin) so a wedged browser can't hang the build. */
const ATTEMPT_DEADLINE_MS = 150000;
/** Requests that only fetch bytes for already-rendered elements; they never change the saved DOM. */
const NON_DOM_RESOURCE_TYPES = new Set(['image', 'media', 'font', 'stylesheet']);
const PAGE_CLOSE_DEADLINE_MS = 10000;

function withDeadline<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => { reject(new Error(`${label} exceeded ${ms / 1000}s`)); }, ms);
  });
  return Promise.race([promise, deadline]).finally(() => { clearTimeout(timer); });
}

/** Fresh page per attempt (isolated context), always closed; relaunches the browser if it died. */
async function prerenderWithRetry(
  browsers: BrowserManager,
  baseUrl: string,
  routePath: string,
  outFile: string,
): Promise<boolean> {
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    const handles: { browser?: Browser; page?: Page } = {};
    try {
      await withDeadline(
        (async () => {
          handles.browser = await browsers.get();
          handles.page = await handles.browser.newPage();
          // Animated figures render their final value, so a slow machine cannot save them mid-count.
          await handles.page.addInitScript((flag) => { Object.assign(globalThis, { [flag]: true }); }, PRERENDER_FLAG);
          await prerenderRoute(handles.page, baseUrl, routePath, outFile, attempt === MAX_ATTEMPTS);
        })(),
        ATTEMPT_DEADLINE_MS,
        'Prerender attempt',
      );
      return true;
    } catch (error) {
      // A browser that is still "connected" but stopped answering won't recover on its own.
      if (handles.browser && (error as Error).message.includes('Prerender attempt exceeded')) {
        browsers.abandon(handles.browser);
      }
      const message = (error as Error).message;
      if (attempt < MAX_ATTEMPTS) {
        console.warn(`[prerender] Attempt ${attempt}/${MAX_ATTEMPTS} failed for ${routePath}: ${message} — retrying.`);
      } else {
        console.error(`[prerender] FAILED for ${routePath} after ${MAX_ATTEMPTS} attempts:`, message);
      }
    } finally {
      if (handles.page) {
        await withDeadline(handles.page.close(), PAGE_CLOSE_DEADLINE_MS, 'page.close').catch(() => undefined);
      }
    }
  }
  return false;
}

async function waitForHydration(page: Page): Promise<void> {
  // The SPA shell has no <h1>; every real page renders exactly one after hydration.
  await page.waitForSelector('h1', { timeout: 15000 });
  // react-helmet-async commits title/meta/JSON-LD in a post-render effect — give it a beat.
  // `attached`, not the default `visible`: a <script> is never visible, so the default always
  // burned the full 15s timeout on every route. Required, not best-effort: every page (incl. the
  // 404 page) emits Organization/WebSite JSON-LD, so its absence means Helmet hasn't committed yet.
  await page.waitForSelector('script[type="application/ld+json"]', { state: 'attached', timeout: 15000 });
  await page.waitForTimeout(250);
}

/**
 * Waits until every data lookup on the page has finished, then rejects a failed one so the route is
 * retried. On the last attempt a failure is accepted with a warning: the page then has its static
 * fallback images, which is what visitors see too when the database is down, and a deploy still works.
 */
async function waitForData(page: Page, routePath: string, lastAttempt: boolean): Promise<void> {
  const handle = await page.waitForFunction((key) => {
    const state = (globalThis as unknown as Record<string, () => string>)[key]();
    return state === 'pending' ? false : state;
  }, DATA_STATE_KEY, { timeout: 20000 });
  if ((await handle.jsonValue()) as DataState !== 'failed') return;
  if (!lastAttempt) throw new Error('a data lookup failed (Media Library or reviews)');
  console.warn(`[prerender] WARNING ${routePath}: data lookup still failing; saved with fallback content.`);
}

/** The untouched SPA shell (dist/index.html as Vite wrote it), read before the first route is saved. */
let shellHtml = '';

async function prerenderRoute(
  page: Page,
  baseUrl: string,
  routePath: string,
  outFile: string,
  lastAttempt: boolean,
): Promise<void> {
  const url = `${baseUrl}${routePath}`;
  // 60s, not 30s: pages with several unthumbnailed real photos in a "Real Service Work"
  // gallery can legitimately take longer to reach networkidle over a real network than a
  // page with only a few small assets — this is not a hang, just more bytes to fetch.
  // networkidle can be missed because of a stalled third-party *image* download (e.g. the
  // full-size Unsplash photos on /sectors), which used to fail the whole build after 3 attempts
  // even though the DOM was complete. Image bytes never change the saved HTML, so a missed
  // networkidle is tolerated only when every still-pending request is media/font; a pending
  // document/script/fetch/xhr (e.g. a Supabase query) means the DOM may be incomplete -> retry.
  const pending = new Set<Request>();
  page.on('request', (request) => pending.add(request));
  page.on('requestfinished', (request) => pending.delete(request));
  page.on('requestfailed', (request) => pending.delete(request));

  // JS chunks this route actually needs (lazy page code, vendor chunks), written into the saved HTML as
  // modulepreload hints so the browser fetches them with the entry script, not after it runs.
  const loadedScripts = new Set<string>();
  page.on('response', (response) => {
    const path = new URL(response.url()).pathname;
    if (path.startsWith('/assets/') && path.endsWith('.js')) loadedScripts.add(path);
  });

  // vite preview falls back to dist/index.html, which this script overwrites with the first prerendered
  // route. Always answer the document request with the original shell so no route starts from another
  // route's HTML (its markup and preload hints).
  await page.route(url, (route) => route.request().resourceType() === 'document'
    ? route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: shellHtml })
    : route.continue());
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.unroute(url);
  const reachedIdle = await page
    .waitForLoadState('networkidle', { timeout: 30000 })
    .then(() => true)
    .catch(() => false);
  if (!reachedIdle) {
    const blocking = Array.from(pending).filter((request) => !NON_DOM_RESOURCE_TYPES.has(request.resourceType()));
    if (blocking.length > 0) {
      throw new Error(
        `networkidle not reached and ${blocking.length} DOM-affecting request(s) still pending: ` +
          blocking.map((request) => `${request.resourceType()} ${request.url().slice(0, 120)}`).join(', '),
      );
    }
    console.warn(
      `[prerender] ${routePath}: networkidle not reached in 30s; only ${pending.size} media/font request(s) pending — DOM is complete, continuing.`,
    );
  }
  await waitForHydration(page);
  await waitForData(page, routePath, lastAttempt);
  // The font stylesheet swaps itself from rel=preload to rel=stylesheet on load (index.html).
  // Undo that in the saved HTML so visitors get the non-blocking form, not a baked blocking one.
  await page.evaluate((scripts) => {
    document.querySelectorAll('link[data-async-style]').forEach((link) => link.setAttribute('rel', 'preload'));
    // GSAP scroll reveals set their hidden start state inline (opacity: 0) before the snapshot.
    // Saved as-is, that content stays invisible until JS runs; the app re-applies it when it renders.
    document.querySelectorAll<HTMLElement>('[data-gsap-reveal], [data-gsap-stagger-item]').forEach((el) => {
      el.style.removeProperty('opacity');
      el.style.removeProperty('transform');
      el.style.removeProperty('translate');
      el.style.removeProperty('rotate');
      el.style.removeProperty('scale');
      if (!el.getAttribute('style')?.trim()) el.removeAttribute('style');
    });
    // Admin and recorder chunks are never needed to show a public page; Supabase loads after first paint.
    // Vite also adds preload links to the live page when it lazy-loads a chunk (e.g. the managed-image lookup
    // pulling in Supabase). Saved, they would make every visitor download those chunks up front.
    document.querySelectorAll('link[rel="modulepreload"]').forEach((el) => {
      if (/Admin|VideoRecorder|Recorder|Mentor|vendor-supabase|\/client-/.test(el.getAttribute('href') ?? '')) el.remove();
    });
    const known = new Set(Array.from(document.querySelectorAll('script[src], link[rel="modulepreload"]')).map((el) => new URL(el.getAttribute('src') ?? el.getAttribute('href') ?? '', location.href).pathname));
    for (const src of scripts) {
      if (known.has(src) || /Admin|VideoRecorder|Recorder|Mentor|vendor-supabase|\/client-/.test(src)) continue;
      const link = document.createElement('link');
      link.rel = 'modulepreload';
      link.crossOrigin = '';
      link.href = src;
      document.head.appendChild(link);
    }
    // Load order for slow phones: page styles and the main image download ahead of the scripts, because
    // the saved page is readable without them. Before this, about 20 script preloads shared the connection.
    document.querySelectorAll('script[type="module"], link[rel="modulepreload"]').forEach((el) => el.setAttribute('fetchpriority', 'low'));
    const first: Element[] = Array.from(document.querySelectorAll('link[rel="stylesheet"][href^="/assets/"]'));
    const hero = document.querySelector<HTMLImageElement>('img[fetchpriority="high"][srcset]');
    if (hero) {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.setAttribute('fetchpriority', 'high');
      link.setAttribute('imagesrcset', hero.srcset);
      link.setAttribute('imagesizes', hero.sizes);
      first.push(link);
    }
    document.querySelector('meta[charset]')?.after(...first);
  }, Array.from(loadedScripts));
  const html = await page.content();
  mkdirSync(dirname(outFile), { recursive: true });
  // page.content() already serializes the document's doctype; prepending one gave every page two.
  writeFileSync(outFile, /^\s*<!doctype/i.test(html) ? html : `<!DOCTYPE html>\n${html}`, 'utf8');
  console.log(`[prerender] ${routePath} -> ${outFile.replace(`${ROOT_DIR}\\`, '').replace(`${ROOT_DIR}/`, '')}`);
}

async function main() {
  if (!existsSync(DIST_DIR)) {
    console.error('[prerender] ERROR: dist/ not found. Run `vite build` before `npm run prerender`.');
    process.exit(1);
  }

  shellHtml = readFileSync(join(DIST_DIR, 'index.html'), 'utf8');
  const inventory = buildRouteInventory();
  if (inventory.length === 0) {
    console.error('[prerender] ERROR: route inventory is empty — nothing to prerender.');
    process.exit(1);
  }

  let previewServer: PreviewServer | undefined;
  const browsers = new BrowserManager();
  let failures = 0;

  try {
    await browsers.get();
    previewServer = await preview({
      root: ROOT_DIR,
      preview: { port: 4174, strictPort: false, host: '127.0.0.1' },
      logLevel: 'error',
    });
    const localUrl = previewServer.resolvedUrls?.local?.[0];
    if (!localUrl) {
      throw new Error('Could not resolve a local preview server URL.');
    }
    const baseUrl = localUrl.replace(/\/$/, '');
    console.log(`[prerender] Preview server running at ${baseUrl}\n`);

    // Each route is an independent page load in its own tab, so a small worker pool cuts wall
    // time without changing the HTML produced for any route. Sequential by default on Vercel's
    // 2-CPU build machine, where parallel heavy pages exhaust memory; override with
    // PRERENDER_CONCURRENCY.
    const concurrency = Math.max(1, Number(process.env.PRERENDER_CONCURRENCY ?? (IS_VERCEL ? 1 : 4)));
    const pending = [...inventory];
    await Promise.all(
      Array.from({ length: Math.min(concurrency, pending.length) }, async () => {
        for (let routeEntry = pending.shift(); routeEntry; routeEntry = pending.shift()) {
          const outFile = join(DIST_DIR, routeToStaticFile(routeEntry.path));
          if (!(await prerenderWithRetry(browsers, baseUrl, routeEntry.path, outFile))) failures += 1;
        }
      }),
    );

    // Prerender the real 404 page content (a genuinely nonexistent path hits the * route).
    if (!(await prerenderWithRetry(browsers, baseUrl, NOT_FOUND_PROBE_PATH, join(DIST_DIR, '404.html')))) {
      failures += 1;
    }

    console.log(
      `\n[prerender] Done. ${inventory.length + 1 - failures}/${inventory.length + 1} routes prerendered successfully.`,
    );
  } finally {
    // Only after every route (and the 404 probe) has finished or exhausted its retries.
    await browsers.close().catch(() => undefined);
    await previewServer?.httpServer.close();
  }

  if (failures > 0) {
    console.error('[prerender] SEO pipeline FAILED — one or more routes could not be prerendered.');
    process.exit(1);
  }
}

void main();
