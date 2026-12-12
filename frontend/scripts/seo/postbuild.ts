import { copyFileSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildRouteInventory } from './route-inventory';
import { routeToStaticFile } from './seo.config';
import { generateSitemap, setLastmodManifest } from './generate-sitemap';
import { buildDate, readLastmodManifest, refreshLastmods, writeLastmodManifest } from './content-lastmod';

function resolve(relative: string): string {
  return fileURLToPath(new URL(relative, import.meta.url));
}

function htmlFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === 'assets' ? [] : htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

function findRawMarkdownLinks(distDir: string): string[] {
  const leaks: string[] = [];
  for (const file of htmlFiles(distDir)) {
    const visible = readFileSync(file, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '');
    const match = /\[[^\]<>]{1,120}\]\(\/[^)\s<>]*\)/.exec(visible);
    if (match) leaks.push(`${relative(distDir, file)}: ${match[0]}`);
  }
  return leaks;
}

function postbuild() {
  const distDir = resolve('../../dist');
  const indexPath = `${distDir}/index.html`;
  const path404 = `${distDir}/404.html`;
  const vercelJsonPath = resolve('../../vercel.json');

  if (!existsSync(indexPath)) {
    console.error('[postbuild] ERROR: dist/index.html not found!');
    process.exit(1);
  }

  // `prerender.ts` (runs as part of `npm run build`, after `vite build`) writes a real,
  // fully-rendered dist/404.html from the app's actual NotFoundPage. Only fall back to
  // copying the SPA shell if that step didn't run (e.g. `vite build` invoked directly).
  if (existsSync(path404)) {
    console.log('[postbuild] dist/404.html already prerendered — leaving it as-is.');
  } else {
    copyFileSync(indexPath, path404);
    console.log('[postbuild] dist/404.html missing (prerender did not run) — fell back to copying dist/index.html.');
  }

  if (!existsSync(vercelJsonPath)) {
    console.error('[postbuild] ERROR: vercel.json not found!');
    process.exit(1);
  }

  const vercelConfig = JSON.parse(readFileSync(vercelJsonPath, 'utf8')) as {
    rewrites?: Array<{ source: string; destination: string }>;
    redirects?: Array<{ source: string; destination: string }>;
  };

  const hasWildcardRewrite = vercelConfig.rewrites?.some((r) => r.source === '/(.*)');
  if (hasWildcardRewrite) {
    console.error('[postbuild] ERROR: vercel.json still contains wildcard /(.*) rewrite rule!');
    process.exit(1);
  }

  console.log(`[postbuild] vercel.json validated: ${vercelConfig.redirects?.length ?? 0} redirects, ${vercelConfig.rewrites?.length ?? 0} explicit rewrites, 0 wildcard rewrites.`);

  // Content configs write internal links as `[anchor](/path)`. If a renderer outputs that string as
  // plain text instead of passing it through <Inline>, visitors and screen readers get raw markdown
  // and the link is lost. Fail the build on any such leak in prerendered visible HTML.
  const leaks = findRawMarkdownLinks(distDir);
  if (leaks.length > 0) {
    console.error('[postbuild] ERROR: raw markdown links rendered as text (use <Inline> for InlineText):');
    leaks.forEach((leak) => { console.error(`  - ${leak}`); });
    process.exit(1);
  }
  console.log('[postbuild] No raw markdown links in prerendered HTML.');

  // Content-based sitemap lastmod: fingerprint each prerendered page and date only real changes.
  const manifest = readLastmodManifest();
  const pages = buildRouteInventory()
    .filter((page) => !page.noindex && page.type !== 'guide')
    .map((page) => ({ path: page.path, file: join(distDir, routeToStaticFile(page.path)) }))
    .filter(({ file }) => existsSync(file))
    .map(({ path, file }) => ({ path, html: readFileSync(file, 'utf8') }));
  const changed = refreshLastmods(manifest, pages, buildDate());
  writeLastmodManifest(manifest);
  setLastmodManifest(manifest);
  const sitemap = generateSitemap();
  writeFileSync(join(distDir, 'sitemap.xml'), sitemap, 'utf8');
  writeFileSync(resolve('../../public/sitemap.xml'), sitemap, 'utf8');
  if (changed.length === 0) {
    console.log('[postbuild] lastmod: no page content changed against lastmod-manifest.json.');
  } else {
    console.log(`[postbuild] lastmod: ${changed.length} page(s) changed content and were dated ${buildDate()}: ${changed.join(', ')}`);
    if (process.env.VERCEL || process.env.CI) {
      console.warn('[postbuild] WARNING: lastmod-manifest.json is out of date in this commit. Run `npm run build` locally and commit scripts/seo/lastmod-manifest.json so these dates stay fixed on later deploys.');
    }
  }
  console.log('[postbuild] Postbuild verification successfully completed.');
}

postbuild();
