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
  for (const [source, target] of [['site/', ''], ['public-demo/', 'lab/']]) {
    const directory = new URL('../' + source, import.meta.url);
    for (const entry of await readdir(directory, { recursive: true, withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const from = join(entry.parentPath, entry.name);
      const path = relative(fileURLToPath(directory), from);
      const to = new URL(target + path, root);
      assert.deepEqual(await readFile(to), await readFile(from), source + path);
      if (/\.m?js$/.test(path)) execFileSync(process.execPath, ['--check', fileURLToPath(to)]);
    }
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
