import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it } from 'node:test';
import { generateGuideIndex, generatePageIndex } from '../scripts/seo/generate-page-index';
import { punePageList as fullPages, punePagesByFile } from '../src/features/pune-landing/config/punePages';
import { punePageList } from '../src/features/pune-landing/config/pageIndex';

const read = (path: string) => readFileSync(resolve(import.meta.dirname, '..', path), 'utf8').replace(/\r\n/g, '\n');

describe('generated page indexes', () => {
  it('match the page content (run `npm run seo` after editing a page)', () => {
    assert.equal(read('src/features/pune-landing/config/pageIndex.json'), generatePageIndex());
    assert.equal(read('src/features/resources/config/guideIndex.json'), generateGuideIndex());
  });

  it('list every published landing page, each with its content in the named file', () => {
    assert.deepEqual(punePageList.map((page) => page.path), fullPages.map((page) => page.path));
    for (const { path, file } of punePageList) {
      assert.ok(punePagesByFile[file]?.some((page) => page.path === path), path);
      assert.ok(read(`src/features/pune-landing/config/pages/${file}.ts`).includes(`'${path}'`), path);
    }
  });

  it('keep full page text out of the code every page loads', () => {
    for (const file of ['src/App.tsx', 'src/components/layout/SiteChrome.tsx', 'src/features/enquiry/components/EnquiryForm.tsx', 'src/features/pune-landing/components/PuneServicesLinksSection.tsx']) {
      assert.doesNotMatch(read(file), /config\/(punePages|guides)'/, file);
    }
  });
});
