import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * Content-based sitemap lastmod.
 *
 * A page's lastmod changes only when its visible content changes, judged by a fingerprint of the
 * prerendered <main>: visible text plus internal link targets. Markup-only changes (classes,
 * srcset, attribute order) do not count. Fingerprints and dates live in lastmod-manifest.json,
 * which is COMMITTED: `npm run build` refreshes it locally, so commit it with the content change.
 *
 * On a build machine that cannot commit (Vercel), a page whose fingerprint differs from the
 * committed manifest gets the build date in that deploy's sitemap, and a warning lists the pages
 * so the manifest can be updated. Guides are excluded: their lastmod is their visible dateModified.
 */

export interface LastmodEntry {
  hash: string;
  lastmod: string;
}
export type LastmodManifest = Record<string, LastmodEntry>;

export const MANIFEST_PATH = fileURLToPath(new URL('./lastmod-manifest.json', import.meta.url));

export function normalizeMainContent(html: string): string {
  const main = /<main[\s\S]*?<\/main>/.exec(html)?.[0] ?? '';
  return main
    .replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<a\b[^>]*?\shref="([^"]*)"[^>]*>/g, ' [$1] ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

export function contentFingerprint(html: string): string {
  return createHash('sha256').update(normalizeMainContent(html)).digest('hex').slice(0, 16);
}

export function readLastmodManifest(): LastmodManifest {
  if (!existsSync(MANIFEST_PATH)) return {};
  return JSON.parse(readFileSync(MANIFEST_PATH, 'utf8')) as LastmodManifest;
}

export function writeLastmodManifest(manifest: LastmodManifest): void {
  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(MANIFEST_PATH, `${JSON.stringify(sorted, null, 2)}\n`, 'utf8');
}

/** Build date (YYYY-MM-DD). SEO_BUILD_DATE overrides it for reproducible runs. */
export function buildDate(): string {
  return process.env.SEO_BUILD_DATE ?? new Date().toISOString().slice(0, 10);
}

/**
 * Updates `manifest` in place from prerendered HTML. Returns the paths whose content changed
 * (or that are new) and therefore received `date`.
 */
export function refreshLastmods(
  manifest: LastmodManifest,
  pages: { path: string; html: string }[],
  date: string,
): string[] {
  const changed: string[] = [];
  for (const { path, html } of pages) {
    const hash = contentFingerprint(html);
    const previous = manifest[path];
    if (previous?.hash === hash) continue;
    manifest[path] = { hash, lastmod: date };
    changed.push(path);
  }
  return changed;
}
