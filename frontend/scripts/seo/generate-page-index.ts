import { punePagesByFile } from '../../src/features/pune-landing/config/punePages';
import { guidePageList } from '../../src/features/resources/config/guides';
import type { PunePageSummary } from '../../src/features/pune-landing/config/pageIndex';

/** The light page lists the app ships with every page, so full page text loads only where it is shown. */
export function generatePageIndex(): string {
  const summaries = Object.entries(punePagesByFile).flatMap(([file, pages]) =>
    pages
      .filter((page) => page.review.status === 'published')
      .map(({ path, cluster, locality, isPillar, showInFooter, breadcrumbLabel, summary, h1, enquiryService }): PunePageSummary =>
        ({ path, file, cluster, locality, isPillar, showInFooter, breadcrumbLabel, summary, h1, enquiryService })),
  );
  return `${JSON.stringify(summaries, null, 2)}\n`;
}

export function generateGuideIndex(): string {
  return `${JSON.stringify(guidePageList.map(({ path, h1, summary }) => ({ path, h1, summary })), null, 2)}\n`;
}
