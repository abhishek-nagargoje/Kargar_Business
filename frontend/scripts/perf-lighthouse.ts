/**
 * Lab performance comparison: Lighthouse (mobile and desktop presets) against the local production
 * build served with Vercel routing emulation. Three cold runs per page and form factor; reports
 * medians. Lab data only: it cannot establish a Core Web Vitals field pass.
 *
 *   npx tsx --tsconfig scripts/tsconfig.seo.json scripts/perf-lighthouse.ts <label> <outDir>
 *
 * Needs a Chromium: set CHROME_PATH, or it uses the newest Playwright Chromium. Lighthouse itself
 * is fetched with npx (not a project dependency). PERF_URL=<origin> measures a running site instead of dist/.
 */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { startDistServer } from './seo/serve-dist';

const ALL_PAGES = [
  '/',
  '/security-services-pune',
  '/housekeeping-services-pune',
  '/facility-management-company-pune',
  '/resources/housekeeping-cost-pune',
  '/housekeeping-services-baner',
  '/contact-us',
];
// PERF_PAGES=/,/contact-us and PERF_FORMS=mobile narrow a run (default: every page, both form factors).
const PAGES = process.env.PERF_PAGES ? process.env.PERF_PAGES.split(',') : ALL_PAGES;
const FORMS = (process.env.PERF_FORMS ?? 'mobile,desktop').split(',') as ('mobile' | 'desktop')[];
const RUNS = 3;
// Lighthouse's Chrome does not report navigator.webdriver, so the app would record these loads as visits.
// gtag.js itself still loads, because its script cost is part of what a visitor gets.
const BLOCKED = ['*google-analytics.com*', '*analytics.google.com*', '*doubleclick.net*', '*googleadservices.com*', '*//www.google.*', '*//google.com*', '*ahrefs.com*'];
// Async on purpose: a sync child process would block this process's dist server.
const run = promisify(execFile);

function chromePath(): string {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const root = join(process.env.LOCALAPPDATA ?? '', 'ms-playwright');
  const dir = readdirSync(root).filter((d) => /^chromium-\d+$/.test(d)).sort().pop();
  const exe = dir ? join(root, dir, 'chrome-win64', 'chrome.exe') : '';
  if (!existsSync(exe)) throw new Error('No Chromium found; set CHROME_PATH');
  return exe;
}

const median = (values: number[]) => {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)] ?? NaN;
};

interface Run { lcp: number; cls: number; tbt: number; fcp: number; si: number; score: number; lcpElement: string; transferKb: number; jsKb: number; imageKb: number; cssKb: number; fontKb: number }

function parse(file: string): Run {
  const lhr = JSON.parse(readFileSync(file, 'utf8')) as {
    categories: { performance: { score: number } };
    audits: Record<string, { numericValue?: number; details?: { items?: { node?: { snippet?: string; selector?: string }; items?: { node?: { snippet?: string } }[]; resourceType?: string; transferSize?: number; label?: string }[] } }>;
  };
  const a = lhr.audits;
  const lcpItems = a['largest-contentful-paint-element']?.details?.items ?? [];
  const lcpNode = lcpItems[0]?.items?.[0]?.node ?? lcpItems[0]?.node;
  const summary = a['resource-summary']?.details?.items ?? [];
  const kb = (type: string) => Math.round((summary.find((i) => i.resourceType === type)?.transferSize ?? 0) / 1024);
  return {
    lcp: a['largest-contentful-paint']?.numericValue ?? NaN,
    cls: a['cumulative-layout-shift']?.numericValue ?? NaN,
    tbt: a['total-blocking-time']?.numericValue ?? NaN,
    fcp: a['first-contentful-paint']?.numericValue ?? NaN,
    si: a['speed-index']?.numericValue ?? NaN,
    score: lhr.categories.performance.score,
    lcpElement: (lcpNode?.snippet ?? '').replace(/\s+/g, ' ').slice(0, 120),
    transferKb: kb('total'),
    jsKb: kb('script'),
    imageKb: kb('image'),
    cssKb: kb('stylesheet'),
    fontKb: kb('font'),
  };
}

async function main() {
  const [label = 'run', outDir = 'perf-output'] = process.argv.slice(2);
  mkdirSync(outDir, { recursive: true });
  const local = process.env.PERF_URL ? undefined : await startDistServer(4183);
  const baseUrl = process.env.PERF_URL ?? local?.baseUrl ?? '';
  const chrome = chromePath();
  const rows: string[] = ['label,page,form_factor,median_lcp_ms,median_cls,median_tbt_ms,median_fcp_ms,median_si_ms,median_score,lcp_element,transfer_kb,js_kb,image_kb,css_kb,font_kb,runs_lcp_ms,runs_cls'];
  try {
    for (const page of PAGES) {
      for (const formFactor of FORMS) {
        const runs: Run[] = [];
        for (let i = 0; i < RUNS; i++) {
          const file = join(outDir, `${label}-${formFactor}-${page.replace(/\W+/g, '_') || 'home'}-${i}.json`);
          // Reports already on disk are reused, so an interrupted session can resume. Use a new label to re-measure.
          if (!existsSync(file)) await run('npx', ['-y', 'lighthouse@12', baseUrl + page, '--quiet', '--only-categories=performance', '--output=json', `--output-path=${file}`, `--chrome-path=${chrome}`, '"--chrome-flags=--headless=new --no-first-run --ignore-certificate-errors"', ...BLOCKED.map((pattern) => `--blocked-url-patterns=${pattern}`), ...(formFactor === 'desktop' ? ['--preset=desktop'] : [])], { shell: true, maxBuffer: 64 * 1024 * 1024 }).catch((error: unknown) => { if (!existsSync(file)) throw error; /* Windows: Chrome's temp folder is sometimes still locked after the report is written. */ });
          runs.push(parse(file));
        }
        const m = (k: keyof Run) => median(runs.map((r) => r[k] as number));
        const lcpRun = runs.find((r) => r.lcp === m('lcp')) ?? runs[0];
        rows.push([label, page, formFactor, Math.round(m('lcp')), m('cls').toFixed(3), Math.round(m('tbt')), Math.round(m('fcp')), Math.round(m('si')), m('score'), `"${(lcpRun?.lcpElement ?? '').replace(/"/g, "'")}"`, m('transferKb'), m('jsKb'), m('imageKb'), m('cssKb'), m('fontKb'), runs.map((r) => Math.round(r.lcp)).join('/'), runs.map((r) => r.cls.toFixed(3)).join('/')].join(','));
        console.log(rows[rows.length - 1]);
      }
    }
  } finally {
    local?.server.close();
  }
  writeFileSync(join(outDir, `${label}-summary.csv`), `${rows.join('\n')}\n`);
}

void main();
