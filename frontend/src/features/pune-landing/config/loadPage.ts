import type { PuneLandingPageContent } from '../domain/types';
import type { PunePageSummary } from './pageIndex';

/** One chunk per content file, so a page downloads its own topic and not the whole site's text. */
const contentFiles = import.meta.glob<Record<string, PuneLandingPageContent[]>>('./pages/*.ts');

export async function loadPunePage({ path, file }: PunePageSummary): Promise<PuneLandingPageContent> {
  const pages = Object.values((await contentFiles[`./pages/${file}.ts`]?.()) ?? {}).flat();
  const content = pages.find((page) => page.path === path);
  if (!content) throw new Error(`No content for ${path} in pages/${file}.ts`);
  return content;
}
