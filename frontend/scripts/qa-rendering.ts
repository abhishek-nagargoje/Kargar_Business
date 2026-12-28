/**
 * Rendering QA for the local production build (dist/ + Vercel routing emulation).
 *
 *   npx tsx --tsconfig scripts/tsconfig.seo.json scripts/qa-rendering.ts [outDir]
 *
 * Every sitemap URL at 390px and 1440px: no console or page errors, no horizontal overflow, and the
 * same title, canonical and H1 in the raw HTML and after the app renders, and no blank page in between.
 * Priority pages also at 320px, 360px, 768px and 1024px. Plus: /admin/login and an unknown URL, client navigation
 * with back, forward and refresh, and the two printable worksheets (totals, print, no requests sent).
 * Supabase and /api/ writes never leave the browser; third-party requests are aborted.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium, type Page } from 'playwright';
import { parseSitemap } from './seo/crawl-utils';
import { startDistServer } from './seo/serve-dist';

const POST_SHEET = '/resources/security-guard-post-planning-pune';
const QUOTE_SHEET = '/resources/housekeeping-quotation-comparison-pune';
const PRIORITY = ['/', '/security-services-pune', '/housekeeping-services-pune', '/facility-management-company-pune', '/housekeeping-services-baner', '/contact-us', POST_SHEET, QUOTE_SHEET];

interface Row { test: string; path: string; width: number; pass: boolean; detail: string }
const rows: Row[] = [];
const record = (row: Row) => { rows.push(row); if (!row.pass) console.log(`FAIL ${row.test} ${row.path} @${row.width}: ${row.detail}`); };

async function headInfo(page: Page) {
  return page.evaluate(() => ({
    title: document.title,
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '',
    h1: document.querySelector('h1')?.textContent?.trim() ?? '',
    h1Count: document.querySelectorAll('h1').length,
    robots: document.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '',
  }));
}

function rawInfo(html: string) {
  const pick = (re: RegExp) => re.exec(html)?.[1]?.trim() ?? '';
  const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  return {
    title: decode(pick(/<title[^>]*>([\s\S]*?)<\/title>/i)),
    canonical: pick(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i),
    h1: decode(pick(/<h1[^>]*>([\s\S]*?)<\/h1>/i)),
  };
}

async function main() {
  const outDir = process.argv[2] ?? 'qa-output';
  mkdirSync(outDir, { recursive: true });
  const { server, baseUrl } = await startDistServer(4185);
  const browser = await chromium.launch();
  try {
    const sitemap = await (await fetch(`${baseUrl}/sitemap.xml`)).text();
    const paths = parseSitemap(sitemap).map((u) => new URL(u).pathname);

    const open = async (width: number) => {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await context.newPage();
      const messages: string[] = [];
      page.on('console', (msg) => { if (msg.type() === 'error') messages.push(`${msg.type()}: ${msg.text().slice(0, 200)}`); });
      // Set when an H1 that was on the page is gone in a later frame (prerendered HTML wiped before the app is ready).
      await page.addInitScript(`(() => { let seen = false; const tick = () => { const has = !!document.querySelector('h1'); if (seen && !has) window.__wentBlank = true; seen = seen || has; requestAnimationFrame(tick); }; tick(); })();`);
      page.on('pageerror', (err) => { messages.push(`pageerror: ${err.message.slice(0, 200)}`); });
      await page.route('**/*', (route) => {
        const url = new URL(route.request().url());
        if (url.hostname === '127.0.0.1' || url.hostname === 'localhost') {
          return url.pathname.startsWith('/api/') ? route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }) : route.continue();
        }
        if (url.hostname.endsWith('supabase.co') && route.request().method() === 'GET') return route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
        return route.abort();
      });
      return { context, page, messages };
    };

    for (const width of [390, 1440, 320, 360, 768, 1024]) {
      const { context, page, messages } = await open(width);
      for (const path of width === 390 || width === 1440 ? paths : PRIORITY) {
        messages.length = 0;
        const html = await (await fetch(baseUrl + path)).text();
        const raw = rawInfo(html);
        const stylesFirst = html.lastIndexOf('<link rel="stylesheet" crossorigin') < html.indexOf('<script type="module"') && !/<link rel="modulepreload"(?![^>]*fetchpriority="low")/.test(html);
        record({ test: 'styles load before scripts', path, width, pass: stylesFirst, detail: stylesFirst ? 'ok' : 'a page stylesheet follows the app script, or a script preload is not low priority' });
        const imagePreload = html.indexOf('imagesrcset=');
        const sizedForPhone = imagePreload < 0 || html.indexOf('name="viewport"') < imagePreload;
        record({ test: 'main image preload follows the viewport tag', path, width, pass: sizedForPhone, detail: sizedForPhone ? 'ok' : 'phones would download the image twice' });
        await page.goto(baseUrl + path, { waitUntil: 'load' });
        await page.waitForTimeout(600);
        const after = await headInfo(page);
        const wentBlank = await page.evaluate(() => (window as unknown as { __wentBlank?: boolean }).__wentBlank === true);
        record({ test: 'page never goes blank while loading', path, width, pass: !wentBlank, detail: wentBlank ? 'H1 disappeared after first paint' : 'H1 stayed' });
        const errors = messages.filter((m) => !/net::ERR_FAILED|Failed to load resource/.test(m));
        record({ test: 'no console/page errors', path, width, pass: errors.length === 0, detail: errors.join(' | ') || 'none' });
        const headOk = raw.title === after.title && raw.canonical === after.canonical && raw.h1 === after.h1 && after.h1Count === 1 && !/noindex/i.test(after.robots);
        record({ test: 'raw = rendered (title, canonical, h1, indexable)', path, width, pass: headOk, detail: headOk ? 'match' : `raw ${JSON.stringify(raw)} vs after ${JSON.stringify(after)}` });
        // Lay out the skipped sections too (content-visibility in index.css), or their overflow stays hidden.
        await page.addStyleTag({ content: '* { content-visibility: visible !important; }' });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        record({ test: 'no horizontal overflow', path, width, pass: overflow <= 0, detail: `${overflow}px` });
        // body clips horizontally, so a too-wide button never shows up as page overflow.
        const clipped = await page.evaluate(() => Array.from(document.querySelectorAll('main a, main button'))
          .filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.right > window.innerWidth + 1 && !el.closest('.swiper, [role="region"], [class*="marquee"], [class*="overflow-x-auto"]'); })
          .map((el) => (el.textContent ?? '').trim().slice(0, 50)));
        record({ test: 'no clipped links or buttons', path, width, pass: clipped.length === 0, detail: clipped.join(' | ') || 'none' });
        if (PRIORITY.includes(path)) await page.screenshot({ path: join(outDir, `${width}-${path.replace(/\W+/g, '_')}.png`), fullPage: true });
      }
      await context.close();
    }

    // Non-prerendered entry points: must still render.
    for (const path of ['/admin/login', '/this-page-does-not-exist']) {
      const { context, page } = await open(1440);
      const res = await page.goto(baseUrl + path, { waitUntil: 'load' });
      await page.waitForTimeout(1200);
      const h1 = (await headInfo(page)).h1;
      record({ test: 'non-prerendered path renders', path, width: 1440, pass: h1 !== '', detail: `status ${res?.status()}, h1 "${h1}"` });
      await context.close();
    }

    // Client-side navigation, back and forward.
    {
      const { context, page } = await open(1440);
      await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
      await page.waitForTimeout(800);
      const home = await headInfo(page);
      await page.locator('a[href="/security-services-pune"]').first().click();
      await page.waitForURL('**/security-services-pune');
      await page.waitForTimeout(600);
      const security = await headInfo(page);
      record({ test: 'client navigation updates head', path: '/ -> /security-services-pune', width: 1440, pass: security.canonical.endsWith('/security-services-pune') && security.h1 !== home.h1 && security.title !== home.title, detail: JSON.stringify(security) });
      const focus = await page.evaluate(() => document.activeElement?.tagName ?? '');
      record({ test: 'client navigation moves focus to the new heading', path: '/security-services-pune', width: 1440, pass: focus === 'H1', detail: focus });
      await page.goBack();
      await page.waitForTimeout(600);
      const back = await headInfo(page);
      record({ test: 'back restores head', path: '/', width: 1440, pass: back.canonical === home.canonical && back.h1 === home.h1, detail: JSON.stringify(back) });
      await page.goForward();
      await page.waitForTimeout(600);
      const forward = await headInfo(page);
      record({ test: 'forward restores head', path: '/security-services-pune', width: 1440, pass: forward.canonical === security.canonical && forward.h1 === security.h1, detail: JSON.stringify(forward) });
      await page.reload({ waitUntil: 'load' });
      await page.waitForTimeout(600);
      const reloaded = await headInfo(page);
      record({ test: 'refresh keeps page', path: '/security-services-pune', width: 1440, pass: reloaded.canonical === security.canonical && reloaded.h1 === security.h1, detail: JSON.stringify(reloaded) });
      await context.close();
    }

    // In-page links must land on their section although the sections above it may not be laid out yet.
    for (const width of [390, 1440]) {
      for (const [path, hash] of [['/', '#recognition'], ['/', '#services'], ['/housekeeping-services-pune', '#compare-staffing'], ['/sectors', '#manufacturing']] as const) {
        const { context, page } = await open(width);
        await page.goto(baseUrl + path, { waitUntil: 'load' });
        await page.waitForTimeout(1500);
        await page.locator(`main a[href="${hash}"]`).first().click();
        await page.waitForTimeout(1500);
        const top = await page.evaluate((id) => Math.round(document.getElementById(id)?.getBoundingClientRect().top ?? NaN), hash.slice(1));
        record({ test: 'in-page link lands on its section', path: path + hash, width, pass: top >= -5 && top <= 200, detail: `${top}px from the top` });
        await context.close();
      }
    }

    // Tabbing backwards must not hide the focused item under the sticky header.
    for (const path of ['/contact-us', '/housekeeping-services-pune']) {
      const { context, page } = await open(1280);
      await page.emulateMedia({ reducedMotion: 'reduce' }); // else positions are read while the page still scrolls
      await page.goto(baseUrl + path, { waitUntil: 'load' });
      await page.waitForSelector('main:not([data-prerendered])');
      await page.locator('footer a').first().focus();
      const hidden: string[] = [];
      for (let i = 0; i < 60; i++) {
        await page.keyboard.press('Shift+Tab');
        const covered = await page.evaluate(() => {
          const el = document.activeElement;
          const header = document.querySelector('.kb-header');
          if (!el || !header || !el.closest('main')) return '';
          return el.getBoundingClientRect().bottom <= header.getBoundingClientRect().bottom ? (el.textContent || el.tagName).slice(0, 30) : '';
        });
        if (covered) hidden.push(covered);
      }
      record({ test: 'focused items stay below the header', path, width: 1280, pass: hidden.length === 0, detail: hidden.join(' | ') || 'none hidden' });
      await context.close();
    }

    // Small-screen menu: usable by keyboard, and a tap on a link still opens the page.
    {
      const { context, page } = await open(390);
      await page.goto(`${baseUrl}/housekeeping-services-pune`, { waitUntil: 'load' });
      await page.waitForSelector('main:not([data-prerendered])');
      const toggle = page.getByRole('button', { name: 'Toggle navigation' });
      const state = () => page.evaluate(() => ({ open: document.querySelector('.kb-mobile')?.getAttribute('aria-expanded'), focus: document.activeElement?.textContent || document.activeElement?.getAttribute('aria-label'), header: !!document.activeElement?.closest('header') }));
      const menu = (test: string, pass: boolean, detail: unknown) => { record({ test: `menu: ${test}`, path: '/housekeeping-services-pune', width: 390, pass, detail: JSON.stringify(detail) }); };
      await toggle.focus();
      await page.keyboard.press('Enter');
      let now = await state();
      menu('opening moves focus to the first link', now.open === 'true' && now.focus === 'Home', now);
      await page.keyboard.press('Escape');
      now = await state();
      menu('Escape closes it and returns to the button', now.open === 'false' && now.focus === 'Toggle navigation', now);
      await page.keyboard.press('Enter');
      for (let i = 0; i < 12 && (await state()).header; i++) await page.keyboard.press('Tab');
      now = await state();
      menu('tabbing out of the header closes it', now.open === 'false' && !now.header, now);
      await toggle.click();
      await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Contact Us' }).click();
      await page.waitForURL('**/contact-us');
      menu('a link opens its page', (await state()).open === 'false', page.url());
      await context.close();
    }

    // Sections skipped at first (index.css) must have their real height once the app runs, or taps miss.
    {
      const { context, page } = await open(390);
      await page.goto(`${baseUrl}/`, { waitUntil: 'commit' });
      await page.waitForSelector('main[data-prerendered]');
      await page.waitForSelector('main:not([data-prerendered])');
      const skipped = await page.evaluate(() => Array.from(document.querySelectorAll('main > *, footer')).filter((el) => getComputedStyle(el).contentVisibility !== 'visible').length);
      record({ test: 'no skipped sections once the app runs', path: '/', width: 390, pass: skipped === 0, detail: `${skipped} skipped` });
      await context.close();
    }

    // The review code loads late. If that fails once, the visitor sees a message and can recover.
    {
      const { context, page } = await open(1440);
      let blocked = true;
      await page.route(/reviews\.service-/, (route) => (blocked ? route.abort() : route.continue()));
      await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
      await page.waitForSelector('main:not([data-prerendered])');
      await page.locator('#trusted-clients-heading').scrollIntoViewIfNeeded();
      const alert = page.getByText('Client logos could not be loaded.');
      const shown = await alert.waitFor({ timeout: 15_000 }).then(() => true, () => false);
      blocked = false;
      if (shown) await Promise.all([page.waitForEvent('load'), page.locator('[aria-labelledby="trusted-clients-heading"] button').click()]);
      await page.waitForSelector('main:not([data-prerendered])');
      await page.locator('#trusted-clients-heading').scrollIntoViewIfNeeded();
      await page.waitForTimeout(2500);
      const recovered = !(await alert.isVisible());
      record({ test: 'failed review file: message, then recovery', path: '/', width: 1440, pass: shown && recovered, detail: `shown ${shown}, recovered ${recovered}` });
      await context.close();
    }

    // Worksheets: totals, add/remove, print layout, and nothing typed leaves the browser.
    for (const width of [360, 1440]) {
      const { context, page } = await open(width);
      const sent: string[] = [];
      await page.goto(baseUrl + POST_SHEET, { waitUntil: 'load' });
      await page.waitForTimeout(600);
      const status = page.locator('.kb-worksheet [role="status"]');
      record({ test: 'post sheet: example total', path: POST_SHEET, width, pass: (await status.innerText()).includes('233.25'), detail: await status.innerText() });
      page.on('request', (r) => { if (r.method() !== 'GET') sent.push(`${r.method()} ${new URL(r.url()).hostname}`); });
      await page.getByRole('button', { name: 'Start a blank sheet' }).click();
      await page.getByLabel('Post name').fill('Night gate');
      await page.getByLabel('Manned from').fill('22:00');
      await page.getByLabel('Manned until').fill('06:00');
      await page.getByLabel('Days per week').fill('7');
      record({ test: 'post sheet: overnight post = 56 h', path: POST_SHEET, width, pass: (await status.innerText()).includes('56 hours a week'), detail: await status.innerText() });
      await page.getByRole('button', { name: 'Add a post' }).click();
      const added = await page.locator('.kb-worksheet-card').count();
      const focused = () => page.evaluate(() => document.activeElement?.closest('label, button')?.textContent?.trim() ?? '');
      const afterAdd = await focused();
      await page.getByRole('button', { name: 'Remove post 2' }).click();
      const removed = await page.locator('.kb-worksheet-card').count();
      const afterRemove = await focused();
      record({ test: 'post sheet: focus moves with add and remove', path: POST_SHEET, width, pass: afterAdd === 'Post name' && afterRemove === 'Add a post', detail: `"${afterAdd}" then "${afterRemove}"` });
      record({ test: 'post sheet: add and remove', path: POST_SHEET, width, pass: added === 2 && removed === 1, detail: `${added} then ${removed}` });

      await page.goto(baseUrl + QUOTE_SHEET, { waitUntil: 'load' });
      await page.waitForTimeout(600);
      await page.getByLabel('Monthly total, as quoted (₹), Quote A').fill('1,00,000');
      await page.getByLabel('Your estimate for excluded items (₹), Quote A').fill('5000');
      const totalRow = await page.locator('.kb-worksheet tbody tr').last().innerText();
      record({ test: 'quote sheet: comparable total', path: QUOTE_SHEET, width, pass: totalRow.includes('1,05,000'), detail: totalRow.replace(/\s+/g, ' ') });
      await page.getByLabel('Your estimate for excluded items (₹), Quote A').fill('12k');
      const invalidRow = await page.locator('.kb-worksheet tbody tr').last().innerText();
      record({ test: 'quote sheet: invalid estimate is flagged, not counted as 0', path: QUOTE_SHEET, width, pass: !invalidRow.includes('1,00,000') && await page.getByText('Enter numbers only').first().isVisible(), detail: invalidRow.replace(/\s+/g, ' ') });
      record({ test: 'worksheets send nothing', path: 'both', width, pass: sent.length === 0, detail: sent.join(', ') || 'none' });

      await page.goto(baseUrl + POST_SHEET, { waitUntil: 'load' });
      await page.getByRole('link', { name: 'Request a security staffing proposal' }).last().click();
      await page.waitForURL('**/contact-us?**');
      const preselected = await page.locator('#contact-form select[name="enquiry_service"]').inputValue();
      record({ test: 'guide CTA preselects the service', path: POST_SHEET, width, pass: preselected === 'security', detail: `${preselected} ${new URL(page.url()).search}` });

      if (width === 1440) {
        for (const path of [POST_SHEET, QUOTE_SHEET]) {
          await page.goto(baseUrl + path, { waitUntil: 'load' });
          await page.waitForTimeout(600);
          await page.emulateMedia({ media: 'print' });
          const chrome = await page.evaluate(() => Array.from(document.querySelectorAll('header, footer, nav')).filter((el) => el.getClientRects().length > 0).length);
          record({ test: 'print hides site chrome', path, width, pass: chrome === 0 && await page.locator('.kb-worksheet').isVisible(), detail: `${chrome} visible` });
          await page.pdf({ path: join(outDir, `print${path.replace(/\W+/g, '_')}.pdf`), format: 'A4', printBackground: true });
          await page.emulateMedia({ media: 'screen' });
        }
      }
      await context.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
  const failed = rows.filter((r) => !r.pass);
  writeFileSync(join(outDir, 'qa-rendering.json'), JSON.stringify({ ranAt: new Date().toISOString(), rows }, null, 2));
  console.log(`\n${rows.length - failed.length}/${rows.length} passed`);
  process.exit(failed.length ? 1 : 0);
}

void main();
