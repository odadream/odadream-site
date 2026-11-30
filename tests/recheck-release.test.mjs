import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateRecheck, affectedBrowserFiles } from '../scripts/recheck-release.mjs';

const report = {
  requested: 'release',
  browserFiles: [],
  head: 'baseline',
  error: 'Check failed: browser',
  artifact: { sha256: 'checked-artifact' },
  jobs: ['format', 'metadata', 'unit', 'content', 'types', 'build', 'artifact'].map((name) => ({
    name,
    code: 0,
  })),
};
const run = { path: '.github/workflows/deploy.yml', head_sha: 'baseline' };
const log = '  1) [mobile] › e2e/media-gallery.spec.ts:54:1 › native zoom\n';
test('release recheck accepts a test-only correction with passed complete baseline checks', () => {
  assert.doesNotThrow(() => validateRecheck(report, run, ['e2e/media-gallery.spec.ts'], log));
});
test('production, unrelated, incomplete and uncovered failures cannot use a focused release', () => {
  for (const file of ['src/scripts/media-viewer.ts', 'public/documents/private.pdf', 'package-lock.json'])
    assert.throws(() => validateRecheck(report, run, [file], log));
  assert.throws(() => validateRecheck({ ...report, jobs: [] }, run, ['e2e/media-gallery.spec.ts'], log));
  assert.throws(() =>
    validateRecheck(report, { ...run, head_sha: 'other' }, ['e2e/media-gallery.spec.ts'], log),
  );
  assert.throws(() =>
    validateRecheck(report, run, ['e2e/media-gallery.spec.ts'], log.replace('media-gallery', 'analytics')),
  );
  assert.throws(() =>
    validateRecheck(
      { ...report, browserFiles: ['e2e/media-gallery.spec.ts'] },
      run,
      ['e2e/media-gallery.spec.ts'],
      log,
    ),
  );
});

test('gateway and homepage media expectations can reuse the exact unchanged production artifact', () => {
  const gatewayLog = '  1) [desktop] › e2e/site.spec.ts:132:1 › selected cover opens viewer\n';
  assert.doesNotThrow(() =>
    validateRecheck(report, run, ['e2e/site.spec.ts', 'scripts/recheck-release.mjs'], gatewayLog),
  );
  assert.throws(() =>
    validateRecheck(report, run, ['e2e/site.spec.ts', 'src/components/WorkCard.astro'], gatewayLog),
  );
});

test('recognition grouped-page expectations reuse only the unchanged full baseline artifact', () => {
  const groupedLog = '  1) [desktop] › e2e/full-materials.spec.ts:26:1 › grouped recognition pages\n';
  assert.doesNotThrow(() =>
    validateRecheck(report, run, ['e2e/full-materials.spec.ts', 'scripts/recheck-release.mjs'], groupedLog),
  );
  assert.throws(() =>
    validateRecheck(report, run, ['e2e/full-materials.spec.ts', 'src/data/site.ts'], groupedLog),
  );
});

test('editorial corrections repeat all failed and edited files while production changes remain forbidden', () => {
  const failed =
    '  1) [desktop] › e2e/design-rollout.spec.ts:27:3 › sections\n  2) [mobile] › e2e/cv-documents.spec.ts:5:1 › PDF\n  3) [mobile] › e2e/full-history-migration.spec.ts:11:1 › case count\n  4) [mobile] › e2e/narrative-media.spec.ts:4:1 › gallery\n';
  const changed = [
    'e2e/editorial-migration.spec.ts',
    'e2e/full-history-migration.spec.ts',
    'e2e/narrative-media.spec.ts',
    'scripts/recheck-release.mjs',
  ];
  assert.doesNotThrow(() => validateRecheck(report, run, changed, failed));
  assert.deepEqual(affectedBrowserFiles(changed, failed), [
    'e2e/cv-documents.spec.ts',
    'e2e/design-rollout.spec.ts',
    'e2e/editorial-migration.spec.ts',
    'e2e/full-history-migration.spec.ts',
    'e2e/narrative-media.spec.ts',
  ]);
  assert.throws(() => validateRecheck(report, run, [...changed, 'src/components/PageView.astro'], failed));
});
