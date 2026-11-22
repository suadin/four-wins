import { cpSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// Copies the test reports into the Pages build, next to the static overview page.
// Missing reports are skipped, so a build without a full run still works.
const target = join('dist', 'four-wins', 'browser', 'test');
mkdirSync(target, { recursive: true });
for (const suite of ['unit', 'e2e']) {
  const src = join('tests', 'report', suite);
  if (existsSync(src)) {
    cpSync(src, join(target, suite), { recursive: true });
  }
}
cpSync(join('tests', 'index.html'), join(target, 'index.html'));

// The journey video lives in the per-test output folder; copy it to a stable name.
for (const dir of existsSync('tests/results') ? readdirSync('tests/results') : []) {
  const src = join('tests', 'results', dir, 'journey.webm');
  if (existsSync(src)) {
    cpSync(src, join(target, 'e2e', 'journey.webm'));
    break;
  }
}

console.log(`Test reports copied to ${target}`);
