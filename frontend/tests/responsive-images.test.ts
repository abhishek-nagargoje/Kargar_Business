import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { it } from 'node:test';
import { staticSrcSet } from '../src/config/responsiveImages';

const root = resolve(import.meta.dirname, '..');

it('every image size offered to browsers exists in public/', () => {
  const sources = readFileSync(resolve(root, 'src/config/responsiveImages.ts'), 'utf8').match(/\/images\/[\w/-]+\.webp/g) ?? [];
  assert.ok(sources.length > 0);
  for (const src of sources) {
    for (const candidate of (staticSrcSet(src) ?? '').split(', ')) {
      const file = candidate.split(' ')[0] ?? '';
      assert.ok(file !== '' && existsSync(resolve(root, `public${file}`)), `${src}: ${file}`);
    }
  }
});
