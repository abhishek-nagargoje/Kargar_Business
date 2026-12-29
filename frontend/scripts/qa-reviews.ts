/**
 * Keyboard and stacking checks for the review form, its two camera dialogs and the moving content,
 * run against dist/ with a simulated camera.
 *
 *   npx tsx --tsconfig scripts/tsconfig.seo.json scripts/qa-reviews.ts
 *
 * Safety: Chrome's fake device replaces the real camera, database answers are invented here, nothing
 * leaves the computer and no review is submitted.
 */
import { chromium, type Browser, type BrowserContextOptions, type Page } from 'playwright-core';
import { startDistServer } from './seo/serve-dist';

let failed = 0;
let total = 0;
function check(name: string, pass: boolean, actual: unknown) {
  total++;
  if (!pass) failed++;
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}  — ${String(actual)}`);
}

/** Invented reviews, short and long. The live database is not read, so its state and quota do not matter. */
const REVIEWS = Array.from({ length: 8 }, (_, i) => ({
  id: `00000000-0000-4000-8000-00000000000${i}`, customer_name: `Test Customer ${i + 1}`, company_name: `Test Company ${i + 1}`, service_name: 'Housekeeping',
  location: 'Pune', rating: 5, review_title: `Test review ${i + 1}`, review_text: 'The team arrives on time. '.repeat(i % 2 ? 2 : 14), recommend: true, is_featured: false, created_at: '2026-01-01T00:00:00Z',
}));

async function open(browser: Browser, baseUrl: string, options: BrowserContextOptions = {}, maxReviews = REVIEWS.length): Promise<Page> {
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 }, ...options })).newPage();
  page.setDefaultTimeout(10_000);
  await page.addInitScript('globalThis.__name = (fn) => fn'); // tsx adds this helper to functions sent to the page
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (route.request().method() !== 'GET') return route.abort();
    if (url.hostname === '127.0.0.1') return route.continue();
    if (!url.pathname.startsWith('/rest/v1/')) return route.abort();
    const rows = url.pathname.endsWith('/v_active_reviews') ? REVIEWS.slice(0, maxReviews) : [];
    return route.fulfill({ json: rows, headers: { 'content-range': `0-${rows.length}/${rows.length}` } });
  });
  await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
  await page.waitForSelector('main:not([data-prerendered])');
  for (let i = 0; i < 20 && !(await page.locator('.kb-swiper-next').count()); i++) {
    await page.mouse.wheel(0, 700);
    await page.waitForTimeout(300);
  }
  await page.locator('.kb-swiper-next').waitFor();
  return page;
}

/** Name of the dialog that holds focus, and of the one the visitor sees at the centre of the screen. */
const dialogState = (page: Page) =>
  page.evaluate(() => {
    const name = (el: Element | null | undefined) => {
      const dialog = el?.closest('[role="dialog"]');
      if (!dialog) return 'none';
      const labelledBy = dialog.getAttribute('aria-labelledby');
      return (labelledBy ? document.getElementById(labelledBy)?.textContent : dialog.getAttribute('aria-label')) ?? 'unnamed';
    };
    return { focus: name(document.activeElement), visible: name(document.elementFromPoint(innerWidth / 2, innerHeight / 2)), count: document.querySelectorAll('[role="dialog"]').length };
  });

/** One press moves one review, and every review opens without a mouse. */
async function carouselByKeyboard(page: Page, label: string) {
  const position = () => page.evaluate(() => [...document.querySelectorAll('.kb-swiper-pagination .swiper-pagination-bullet')].findIndex((b) => b.classList.contains('swiper-pagination-bullet-active')));
  const names = await page.evaluate(() => ['.kb-swiper-prev', '.kb-swiper-next'].map((s) => document.querySelector(s)?.getAttribute('aria-label')));
  check(`${label}: arrow names`, names.join() === 'Previous review,Next review', names.join(', '));
  const icons = await page.locator('.kb-swiper-next svg').count();
  check(`${label}: one icon in the arrow`, icons === 1, icons);
  const before = await position();
  await page.locator('.kb-swiper-next').focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(900);
  check(`${label}: one press moves one review`, (await position()) === before + 1, `${before} to ${await position()}`);
  const cards = await page.locator('.swiper-slide article').count();
  const buttons = page.getByRole('button', { name: /^Read more from / });
  check(`${label}: every review has a button`, cards > 0 && (await buttons.count()) === cards, `${await buttons.count()} of ${cards}`);
  await page.locator('.swiper-slide-active').getByRole('button', { name: /^Read more/ }).focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(700);
  check(`${label}: Enter opens the review`, /^Review by /.test((await dialogState(page)).focus), (await dialogState(page)).focus);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(700);
  const focused = await page.evaluate(() => document.activeElement?.textContent ?? '');
  check(`${label}: Escape returns to the button`, focused.startsWith('Read more'), `"${focused.slice(0, 40)}"`);
}

/** Opens a camera dialog from the review form and checks that it behaves as the top dialog. */
async function cameraDialog(page: Page, label: string, openerName: RegExp, dialogName: RegExp) {
  await page.getByRole('button', { name: openerName }).first().click();
  await page.waitForFunction(() => document.querySelectorAll('[role="dialog"]').length === 2);
  await page.waitForTimeout(1200);
  let state = await dialogState(page);
  check(`${label}: opens above the review form`, dialogName.test(state.visible), `visible: ${state.visible}`);
  check(`${label}: takes focus`, dialogName.test(state.focus), `focus: ${state.focus}`);
  const seen = new Set<string>();
  for (const key of [...Array<string>(6).fill('Tab'), ...Array<string>(6).fill('Shift+Tab')]) {
    await page.keyboard.press(key);
    seen.add((await dialogState(page)).focus);
  }
  check(`${label}: Tab stays inside`, seen.size === 1 && dialogName.test([...seen][0] ?? ''), [...seen].join(', '));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(700);
  state = await dialogState(page);
  const focused = await page.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.textContent ?? '');
  check(`${label}: Escape closes only this dialog`, state.count === 1 && state.focus === 'Write a review', `${state.count} dialog(s) left`);
  check(`${label}: focus returns to the button that opened it`, openerName.test(focused), `"${focused.trim().slice(0, 40)}"`);
}

const { server, baseUrl } = await startDistServer(4183);
const browser = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
const denied = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--deny-permission-prompts'] });
try {
  await Promise.all([
    (async () => {
      const page = await open(browser, baseUrl, { permissions: ['camera', 'microphone'] });
      await page.getByRole('button', { name: 'Write a Review' }).click();
      await page.waitForFunction(() => document.activeElement?.closest('[role="dialog"]'));
      check('review form has an accessible name', (await dialogState(page)).focus === 'Write a review', (await dialogState(page)).focus);
      await page.keyboard.press('Shift+Tab');
      check('review form: Shift+Tab right after opening stays inside', (await dialogState(page)).focus === 'Write a review', (await dialogState(page)).focus);
      await cameraDialog(page, 'video recorder', /record video/i, /record/i);
      await cameraDialog(page, 'photo camera', /camera|take photo/i, /camera|photo|logo/i);

      // Space must press the focused button, not start a recording.
      await page.getByRole('button', { name: /record video/i }).first().click();
      await page.getByRole('button', { name: 'Close recorder' }).focus();
      await page.waitForTimeout(1500);
      await page.keyboard.press('Space');
      await page.waitForTimeout(700);
      check('video recorder: Space on Close closes it', (await dialogState(page)).count === 1, `${(await dialogState(page)).count} dialog(s) left`);
    })(),
    (async () => {
      const page = await open(denied, baseUrl);
      await page.getByRole('button', { name: 'Write a Review' }).click();
      await page.getByRole('button', { name: /record video/i }).first().click();
      const alert = page.locator('[role="dialog"] [role="alert"]').last();
      await alert.waitFor();
      check('camera refused: the reason is announced', ((await alert.textContent()) ?? '').length > 20, await alert.textContent());
      await page.getByRole('button', { name: 'Close recorder' }).click();
      await page.waitForTimeout(700);
      check('camera refused: the review form is still open', (await dialogState(page)).count === 1, `${(await dialogState(page)).count} dialog(s) left`);

      // Faulty input: every message is ours, not the validation library's, and belongs to its field.
      await page.getByLabel('Full Name').fill('x'.repeat(121));
      await page.getByRole('button', { name: /submit/i }).click();
      const text = page.getByRole('textbox', { name: 'Your Review' });
      await page.locator('[role="dialog"] [aria-invalid="true"]').first().waitFor();
      const errors = await page.locator('[role="dialog"] .text-red-500').allTextContents();
      const described = await text.evaluate((el) => document.getElementById(el.getAttribute('aria-describedby') ?? '')?.textContent ?? 'none');
      check('review form: the review text has a label and its own error', described === 'Review must be at least 40 characters', described);
      check('review form: too long and empty fields get plain messages', errors.includes('Use 120 characters or fewer') && !errors.some((e) => /expected|invalid input|too big/i.test(e)), errors.filter((e) => e !== '*').join(' | '));
    })(),
    (async () => {
      const page = await open(browser, baseUrl);
      const button = page.getByRole('button', { name: /^(Pause|Play) reviews$/ });
      const active = () => page.evaluate(() => [...document.querySelectorAll('.swiper-slide')].findIndex((s) => s.classList.contains('swiper-slide-active')));
      check('reviews: pause button shown while moving', (await button.textContent()) === 'Pause reviews', await button.textContent());
      await button.click();
      const before = await active();
      await page.mouse.move(5, 5);
      await page.waitForTimeout(9500);
      check('reviews: stay still after Pause', (await active()) === before && (await button.textContent()) === 'Play reviews', `slide ${before} to ${await active()}, ${await button.textContent()}`);
      await button.click();
      check('reviews: Play starts them again', (await button.textContent()) === 'Pause reviews', await button.textContent());
      await page.locator('.kb-swiper-next').focus();
      check('reviews: keyboard focus inside stops them', (await button.textContent()) === 'Play reviews', await button.textContent());

      const logos = page.getByRole('button', { name: /^(Pause|Play) client logos$/ });
      await logos.scrollIntoViewIfNeeded();
      await logos.click();
      const states = await page.evaluate(() => [...document.querySelectorAll('.logo-marquee-track, .logo-marquee-track-reverse')].map((t) => getComputedStyle(t).animationPlayState));
      check('client logos: Pause stops every row', states.length > 0 && states.every((s) => s === 'paused') && (await logos.textContent()) === 'Play client logos', states.join(', '));
    })(),
    (async () => {
      const page = await open(browser, baseUrl, { reducedMotion: 'reduce' });
      check('reduced motion: nothing moves, so no pause buttons', (await page.getByRole('button', { name: /^(Pause|Play) (reviews|client logos)$/ }).count()) === 0, `${await page.getByRole('button', { name: /^(Pause|Play) / }).count()} buttons`);
      await carouselByKeyboard(page, 'reviews, all');
    })(),
    carouselByKeyboard(await open(browser, baseUrl, { reducedMotion: 'reduce' }, 4), 'reviews, only 4'),
  ]);
} finally {
  await Promise.all([browser.close(), denied.close()]);
  server.close();
}
console.log(`\n${total - failed}/${total} passed`);
process.exit(failed ? 1 : 0);
