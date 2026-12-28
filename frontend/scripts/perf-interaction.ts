/**
 * Lab check that a page responds quickly on a slow phone: 390 px wide, CPU slowed 4x, slow 4G.
 * Medians of three cold loads per page. Lab data only: it cannot establish a field INP pass.
 *
 *   npx tsx --tsconfig scripts/tsconfig.seo.json scripts/perf-interaction.ts <label>
 *
 * PERF_URL=<origin> measures a running site instead of dist/. Enquiries are answered with mocks and
 * every other external request is blocked, so no lead, email or analytics hit leaves this computer.
 *
 *  - lcp: ms until the largest text or image shows, with the slow network and CPU really applied
 *  - ready: ms from opening the page until the menu button (or the enquiry form) responds
 *  - interaction: slowest input-to-next-paint while using the menu, FAQ and enquiry form
 *  - next page: ms from tapping a footer link until the next page's heading shows
 */
import { chromium, type Page } from 'playwright';
import { startDistServer } from './seo/serve-dist';

const PAGES = (process.env.PERF_PAGES ?? '/,/housekeeping-services-pune,/contact-us').split(',');
const NEXT = '/security-services-pune';
const median = (values: number[]) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)] ?? NaN;

async function mockNetwork(page: Page) {
  await page.route('**/*', (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.pathname === '/api/enquiry') return route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
    if (url.hostname === '127.0.0.1') return route.continue();
    if (!url.hostname.endsWith('supabase.co')) return route.abort();
    return request.method() === 'GET'
      ? route.fulfill({ status: 200, contentType: 'application/json', body: '[]' })
      : route.fulfill({ status: 201, body: '' });
  });
}

/** Resolves with the page's own clock once React has attached its handlers to the element. */
const readyAt = (page: Page, selector: string) => page.waitForFunction((s) => {
  const el = document.querySelector(s);
  return el && !el.closest('[inert]') && Object.keys(el).some((key) => key.startsWith('__reactProps')) ? performance.now() : false;
}, selector, { polling: 50, timeout: 60_000 }).then((handle) => handle.jsonValue() as Promise<number>);

async function measure(baseUrl: string, path: string) {
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, ignoreHTTPSErrors: true });
    const page = await context.newPage();
    await mockNetwork(page);
    await page.addInitScript(() => {
      const seen: { name: string; duration: number }[] = [];
      Object.assign(window, { __interactions: seen, __lcp: 0 });
      new PerformanceObserver((list) => {
        Object.assign(window, { __lcp: list.getEntries().at(-1)?.startTime ?? 0 });
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & { interactionId?: number })[]) {
          if (entry.interactionId) seen.push({ name: entry.name, duration: entry.duration });
        }
      }).observe({ type: 'event', durationThreshold: 16, buffered: true } as PerformanceObserverInit);
    });
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 128, uploadThroughput: 750 * 128 });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });

    const isContact = path === '/contact-us';
    await page.goto(baseUrl + path, { waitUntil: 'commit' });
    const ready = await readyAt(page, isContact ? '#contact-form input[name="name"]' : '.kb-mobile');

    const lcp = await page.evaluate(() => (window as unknown as { __lcp: number }).__lcp);

    await page.tap('.kb-mobile');
    await page.tap('.kb-mobile');
    if (isContact) {
      await page.selectOption('#contact-form select', { index: 2 });
      await page.locator('#contact-form input[name="name"]').pressSequentially('QA Test', { delay: 60 });
      await page.locator('#contact-form input[name="phone"]').pressSequentially('9000000000', { delay: 60 });
      await page.locator('#contact-form input[name="email"]').pressSequentially('qa-test@example.com', { delay: 60 });
      await page.locator('#contact-form input[name="locality"]').pressSequentially('Baner', { delay: 60 });
      await page.tap('#contact-form button[type="submit"]');
      await page.waitForSelector('#contact-form .kb-enquiry-status--success', { timeout: 20_000 });
    } else if (path !== '/') {
      const faq = page.locator('main details summary').nth(1);
      await faq.scrollIntoViewIfNeeded();
      await faq.tap();
    }
    await page.waitForTimeout(300);
    const events = await page.evaluate(() => (window as unknown as { __interactions: { name: string; duration: number }[] }).__interactions);
    const slowest = events.reduce((max, event) => (event.duration > max.duration ? event : max), { name: 'none over 16 ms', duration: 0 });

    const link = page.locator(`footer a[href="${NEXT}"]`).first();
    await link.scrollIntoViewIfNeeded();
    const started = Date.now();
    await link.tap();
    await page.waitForURL(`**${NEXT}`);
    await page.locator('main h1', { hasText: 'Security' }).waitFor();
    return { lcp, ready, interaction: slowest.duration, event: slowest.name, next: Date.now() - started };
  } finally {
    await browser.close();
  }
}

async function main() {
  const label = process.argv[2] ?? 'dist';
  const local = process.env.PERF_URL ? undefined : await startDistServer(4184);
  const baseUrl = process.env.PERF_URL ?? local?.baseUrl ?? '';
  try {
    console.log('label,page,lcp_ms,ready_ms,interaction_ms,slowest_event,next_page_ms');
    for (const path of PAGES) {
      const runs = [];
      for (let i = 0; i < 3; i++) runs.push(await measure(baseUrl, path));
      const pick = (key: 'lcp' | 'ready' | 'interaction' | 'next') => Math.round(median(runs.map((run) => run[key])));
      console.log([label, path, pick('lcp'), pick('ready'), pick('interaction'), runs.map((run) => run.event).join('/'), pick('next')].join(','));
    }
  } finally {
    local?.server.close();
  }
}

void main();
