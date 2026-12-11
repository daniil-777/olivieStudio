import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = new URL('../build/olivieStudio/', import.meta.url);
const data = async name => JSON.parse(await readFile(new URL('static/data/' + name, root), 'utf8'));

test('each runnable README example has its output directly below the code', async () => {
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
  const fences = readme.matchAll(/^```([^\n`]*)\n[\s\S]*?^```[ \t]*$/gm);
  const blocks = [...fences].filter(match => match[1].trim() !== 'text');
  assert.ok(blocks.length > 0);
  for (const block of blocks) {
    const following = readme.slice(block.index + block[0].length);
    assert.match(following, /^\s*\*\*Output[^\n]*\*\*\s*\n+```text\n[^\n]/);
  }
});

test('Pages preserves every file from the Studio and the separate market lab', async () => {
  const inlineCleanupRe = /\n?  <script data-olivie-legacy-sw-cleanup="v320">[\s\S]*?<\/script>/;
  for (const [source, target] of [['site/', ''], ['public-demo/', 'lab/']]) {
    const directory = new URL('../' + source, import.meta.url);
    for (const entry of await readdir(directory, { recursive: true, withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const from = join(entry.parentPath, entry.name);
      const path = relative(fileURLToPath(directory), from);
      const to = new URL(target + path, root);
      if (path.toLowerCase().endsWith('.html')) {
        const builtHtml = await readFile(to, 'utf8');
        const srcHtml = await readFile(from, 'utf8');
        assert.match(builtHtml, inlineCleanupRe, `missing inline legacy-SW cleanup in ${source + path}`);
        assert.equal(builtHtml.replace(inlineCleanupRe, ''), srcHtml, source + path);
      } else {
        assert.deepEqual(await readFile(to), await readFile(from), source + path);
      }
      if (/\.m?js$/.test(path)) execFileSync(process.execPath, ['--check', fileURLToPath(to)]);
    }
  }
});

test('Pages ships self-destructing access-worker.js, .nojekyll and inline legacy-SW cleanup', async () => {
  // .nojekyll must exist at the Pages root.
  await readFile(new URL('.nojekyll', root));

  // Self-destructing access-worker.js must exist, parse cleanly, unregister itself, and NEVER register a fetch listener.
  const workerUrl = new URL('access-worker.js', root);
  execFileSync(process.execPath, ['--check', fileURLToPath(workerUrl)]);
  const workerJs = await readFile(workerUrl, 'utf8');
  assert.match(workerJs, /skipWaiting\s*\(/);
  assert.match(workerJs, /registration\.unregister\s*\(/);
  assert.match(workerJs, /olivie-access:/);
  assert.doesNotMatch(workerJs, /addEventListener\s*\(\s*['"]fetch['"]/);

  for (const page of ['index.html', 'docs.html', 'book.html', 'lab/index.html']) {
    const html = await readFile(new URL(page, root), 'utf8');
    assert.match(html, /data-olivie-legacy-sw-cleanup="v320"/, page);
    assert.match(html, /access-worker\.js/, page);
    assert.match(html, /olivie_legacy_sw_cleared_v320/, page);
  }
});

test('the complete model catalog and all archived table views ship together', async () => {
  const models = await data('models.json');
  assert.equal(new Set(models.all_executable_models.map(model => model.id)).size, 15);
  const catalog = await data('benchmarks.json');
  assert.equal(new Set(catalog.rows.map(row => row.id)).size, 95);
  for (const view of catalog.available_views) assert.ok(catalog[view].rows.length, view);

  const ledger = await data('per-day-reproduction.json');
  const inspectorCopy = JSON.parse(await readFile(new URL('static/per-day-reproduction.json', root)));
  assert.deepEqual(ledger, inspectorCopy);
  assert.equal(ledger.readme_tables_audit.length, 8);
  for (const table of ledger.readme_tables_audit) assert.equal(table.rows.length, table.row_count, table.table_id);
  assert.equal(ledger.readme_tables_audit.flatMap(table => table.rows).length, 96);

  const docsHtml = await readFile(new URL('docs.html', root), 'utf8');
  assert.match(docsHtml, /v3\.2\.0/);
  assert.match(docsHtml, /docs-app\.js/);
  assert.match(docsHtml, /docs-data\.js/);
  assert.doesNotMatch(docsHtml, /class="hero-install-bar"/);
});

test('all 24 recorded sample variants reconcile the four displayed account balances', async () => {
  const { presets, variants, runs } = await data('presets-precomputed.json');
  assert.equal(presets.length, 3);
  assert.equal(variants.length, 8);
  for (const preset of presets) {
    for (const variant of variants) {
      const run = runs[preset][variant];
      const { base, higher_fees, delay_50ms, combined, sum4, flat_eod } = run.scenarios;
      assert.equal(run.status, 'completed');
      assert.equal(flat_eod, true);
      // The source rounds each account to six decimal places.
      assert.ok(Math.abs(base + higher_fees + delay_50ms + combined - sum4) < 0.000003, preset + '/' + variant);
    }
  }
});
