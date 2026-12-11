import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { expect, test as base } from '@playwright/test';

const catalog = async name => JSON.parse(await readFile(new URL('../../site/static/data/' + name, import.meta.url)));
const models = await catalog('models.json');
const benchmark = await catalog('benchmarks.json');
const samples = await catalog('presets-precomputed.json');
const tabs = ['studio', 'finetune', 'benchmarks', 'forecast', 'architecture', 'optimizer', 'agents'];
const accounts = ['base', 'higher_fees', 'delay_50ms', 'combined', 'sum4'];

const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (response.url().startsWith(baseURL) && response.status() >= 400) {
        errors.push(response.status() + ' ' + response.url());
      }
    });
    await use(page);
    expect(errors, 'browser exceptions and missing Studio assets').toEqual([]);
  },
});

async function openStudio(page) {
  await page.goto('./');
  await expect(page.locator('#engine-status-text')).toContainText('WebWorker');
  await expect(page.locator('#exec-state-badge')).toHaveText('Complete');
}

async function tab(page, id) {
  const desktop = page.locator('#tab-btn-' + id);
  const button = await desktop.isVisible() ? desktop : page.locator('[data-mobile-tab="' + id + '"]');
  await button.click();
  await expect(page.locator('#panel-' + id)).toBeVisible();
}

async function downloadFrom(page, selector) {
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator(selector).click()]);
  return { name: download.suggestedFilename(), bytes: await readFile(await download.path()) };
}

test('original navigation, two-column dashboard, text size and theme', async ({ page }, info) => {
  await openStudio(page);
  await expect(page.locator('#app-version-chip')).toHaveText('v3.2.0');
  expect(await page.locator('[id^="tab-btn-"]').evaluateAll(nodes => nodes.map(n => n.dataset.tab))).toEqual(tabs);
  expect(await page.locator('[data-mobile-tab]').evaluateAll(nodes => nodes.map(n => n.dataset.mobileTab))).toEqual(tabs);
  await expect(page.locator('#studio-stepper .stepper-node')).toHaveCount(5);
  await expect(page.locator('#scenario-kpi-grid .kpi-value')).toHaveCount(5);
  const inputs = await page.locator('#preset-cards-container').boundingBox();
  const results = await page.locator('#scenario-kpi-grid').boundingBox();
  if (page.viewportSize().width >= 1000) expect(inputs.x + inputs.width).toBeLessThanOrEqual(results.x);
  else expect(results.y).toBeGreaterThan(inputs.y);
  await info.attach('Run Day Studio', { body: await page.screenshot(), contentType: 'image/png' });
  for (const id of tabs.slice(1)) await tab(page, id);
  await tab(page, 'studio');
  const theme = await page.locator('html').getAttribute('data-theme');
  await page.locator('#theme-toggle-btn').click();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', theme);
  await page.locator('#text-size-btn').click();
  await page.locator('#text-scale-inc-btn').click();
  const scale = await page.locator('#text-size-btn-label').textContent();
  expect(scale).not.toEqual('100%');
  await page.reload();
  await expect(page.locator('#text-size-btn-label')).toHaveText(scale);
});

test('presets reproduce their recorded accounts and each recommended model can run', async ({ page }) => {
  await openStudio(page);
  for (const preset of samples.presets) {
    await page.locator('[data-preset="' + preset + '"]').click();
    await page.locator('#run-studio-btn').click();
    await expect(page.locator('#exec-state-badge')).toHaveText('Complete');
    const reference = samples.runs[preset]['auto_best:balanced'];
    await expect(page.locator('#ds-day-label')).toHaveText(reference.day_summary.day_label);
    for (const key of accounts) {
      const text = await page.locator('#kpi-' + key.replaceAll('_', '-')).textContent();
      expect(parseFloat(text), preset + '/' + key).toBeCloseTo(reference.scenarios[key], 4);
    }
  }
  const recommended = ['auto_best', 'autodrive_xl_v40', 'autodrive_l_v40', 'selector_v2_online'];
  const selector = page.getByRole('combobox', { name: 'Recommended model' });
  await expect(selector.locator('option')).toHaveCount(recommended.length);
  expect(await selector.locator('option').evaluateAll(options => options.map(o => o.value))).toEqual(recommended);
  for (const id of recommended.slice(1)) {
    const model = models.models.find(model => model.id === id);
    await selector.selectOption(id);
    await page.locator('#run-studio-btn').click();
    await expect(page.locator('#exec-status-message')).toContainText(model.name);
    await expect(page.locator('#exec-state-badge')).toHaveText('Complete');
  }
  await expect(page.locator('#studio-text-notes, #audit-rationale-bar, #repro-extended-models-details')).toHaveCount(0);
  const toggle = page.locator('#pnl-series-toggles [data-series=base]');
  await toggle.click();
  await expect(toggle).not.toHaveClass(/is-on/);
});

test('a custom catalog can run its default model or its first available model', async ({ page }) => {
  let custom = models.models.filter(model => ['lob_homog_de_1d', 'onnx_cpu_fast'].includes(model.id));
  let defaultId = custom[1].id;
  await page.route('**/static/data/models.json', route => route.fulfill({
    json: { ...models, models: custom, default_model_id: defaultId },
  }));
  for (const expected of [custom[1], custom[0]]) {
    await openStudio(page);
    const selector = page.getByRole('combobox', { name: 'Recommended model' });
    await expect(selector.locator('option')).toHaveCount(1);
    await expect(selector).toHaveValue(expected.id);
    await page.locator('#run-studio-btn').click();
    await expect(page.locator('#exec-status-message')).toContainText(expected.name);
    defaultId = 'retired_model';
  }
  // A valid server default stays selectable alongside any known recommendations.
  custom = models.models.filter(model => ['selector_v2_online', 'onnx_cpu_fast'].includes(model.id));
  defaultId = 'onnx_cpu_fast';
  await openStudio(page);
  const selector = page.getByRole('combobox', { name: 'Recommended model' });
  await expect(selector.locator('option')).toHaveCount(2);
  await expect(selector).toHaveValue(defaultId);
});

test('a compressed local upload reaches the replay worker', async ({ page }) => {
  await openStudio(page);
  const quotes = Array.from({ length: 256 }, (_, i) => {
    const mid = 20000 + 4 * Math.sin(i / 16);
    return { t: 300 + i * 330, bids: [[mid - 0.5, 12000 + i]], asks: [[mid + 0.5, 13000 - i]] };
  });
  await page.locator('#day-file-input').setInputFiles({
    name: 'generated-2031-01-02.json.gz', mimeType: 'application/gzip', buffer: gzipSync(JSON.stringify(quotes)),
  });
  await page.locator('#run-studio-btn').click();
  await expect(page.locator('#ds-n-events')).toHaveText('256');
  await expect(page.locator('#exec-state-badge')).toHaveText('Complete');
  for (const key of accounts) await expect(page.locator('#kpi-' + key.replaceAll('_', '-'))).toContainText(/\d/);
  await page.locator('#clear-primary-file-btn').click();
  await expect(page.locator('#day-file-input')).toHaveValue('');
});

test('benchmark filters and exports preserve the displayed cohort and columns', async ({ page }) => {
  await openStudio(page);
  await tab(page, 'benchmarks');
  for (const view of benchmark.available_views) {
    await page.locator('[data-view="' + view + '"]').click();
    await expect(page.locator('#benchmarks-tbody tr[data-row-id]')).toHaveCount(benchmark[view].rows.length);
  }
  await page.locator('[data-view=all]').click();
  await page.locator('#benchmark-search-input').fill('Adaptive Execution');
  await expect(page.locator('#benchmarks-tbody tr[data-row-id]').first()).toContainText(/Adaptive Execution/i);
  await expect.poll(() => page.locator('#benchmarks-tbody tr[data-row-id]').count()).toBeLessThan(benchmark.rows.length);
  await page.locator('#benchmark-search-input').fill('');
  await page.locator('#benchmark-sort-select').selectOption('base');
  await page.locator('#benchmark-order-btn').click();
  const exported = await downloadFrom(page, '#export-json-btn');
  const json = JSON.parse(exported.bytes);
  const rows = Array.isArray(json) ? json : json.rows;
  expect(rows).toHaveLength(benchmark.rows.length);
  const numeric = rows.map(row => row.base).filter(Number.isFinite);
  expect(numeric.length).toBeGreaterThan(1);
  const order = await page.locator('#benchmarks-thead-row [data-sort=base]').getAttribute('aria-sort');
  expect(numeric).toEqual([...numeric].sort((a, b) => order === 'ascending' ? a - b : b - a));
  const csv = await downloadFrom(page, '#export-csv-btn');
  expect(csv.bytes.toString()).toContain('base');
  await page.locator('#compare-preset-btn').click();
  await expect(page.locator('#compare-drawer')).toBeVisible();
  await page.locator('#clear-compare-btn').click();
  await expect(page.locator('#repro-explorer-card, #open-repro-explorer-btn')).toHaveCount(0);
  await expect(page.locator('#benchmarks-thead-row')).not.toContainText(/Vault.?1|D12|t-stat/i);
  await expect(page.locator('#benchmarks-thead-row [data-sort="sum4"]')).toContainText('4-scenario total');
  await expect(page.locator('#benchmark-sort-select option[value="vault1_d12_sum4"], #benchmark-sort-select option[value="t_stat_vs_xl"]')).toHaveCount(0);
  for (const row of rows) {
    expect(row).not.toHaveProperty('t_stat_vs_xl');
    expect(row).not.toHaveProperty('vault1_d12_sum4');
    expect([row.name, row.notes, row.caveat].join(' ')).not.toMatch(/Vault.?1|\bD12\b|\bt-stat|\bt=[-+]?\d/i);
  }
});

test('four fine-tuning modes, news, holdout checks and model exchange', async ({ page }) => {
  await openStudio(page);
  await tab(page, 'finetune');
  const modes = await page.locator('#finetune-mode-select option').evaluateAll(nodes => nodes.map(n => n.value));
  expect(modes).toHaveLength(4);
  let model;
  for (const mode of modes) {
    await page.getByLabel('Training mode', {exact: true}).selectOption(mode);
    if (mode.endsWith('_news')) await expect(page.locator('#finetune-news-lab-card')).toBeVisible();
    else await expect(page.locator('#finetune-news-lab-card')).toBeHidden();
    await page.locator('#run-finetune-btn').click();
    await expect(page.locator('#ft-exec-badge')).toHaveText('Complete');
    await expect(page.locator('#run-finetune-btn')).toBeEnabled();
    model = await downloadFrom(page, '#export-ready-model-btn');
    const bundle = JSON.parse(model.bytes);
    expect(bundle.mode).toBe(mode);
    expect(bundle.prior_selection.ranked).toHaveLength(mode.endsWith('_news') ? 5 : 7);
    expect(bundle.prior_selection.winner).toBe(bundle.base_model_id);
    expect(bundle.weights_sha256).toMatch(/^[a-f0-9]{64}$/i);
  }
  await page.locator('#ft-open-optimizer').click();
  await expect(page.locator('#panel-optimizer')).toBeVisible();
  await expect(page.locator('#opt-lab-comparison')).toBeVisible();
  await page.locator('#opt-lab-comparison summary').click();
  await expect(page.locator('#opt-lab-comparison tbody tr')).toHaveCount(5);
  await page.locator('#opt-lab-comparison a').click();
  await page.locator('#extract-news-now-btn').click();
  await expect(page.locator('#finetune-news-links-tbody a').first()).toBeVisible();
  await page.locator('#ft-test-overlap-btn').click();
  await expect(page.locator('#finetune-overlap-banner')).toBeVisible();
  await page.locator('#ft-load-holdout-btn').click();
  await expect(page.locator('#finetune-overlap-banner')).toBeHidden();
  await expect(page.locator('#finetune-predict-tbody tr').first()).toBeVisible();
  await expect(page.locator('#finetune-news-links-tbody time').first()).toHaveAttribute('datetime', /^2024-/);
  await expect(page.locator('#finetune-hawkes-chart-box')).toHaveCount(0);
  const chartScenarios = ['base', 'higher_fees', 'delay_50ms', 'combined', 'sum4'];
  for (const scenario of chartScenarios) {
    await page.locator('#ft-chart-scenario').selectOption(scenario);
    await expect(page.locator('#finetune-equity-curve-svg polyline')).toHaveCount(2);
    await expect(page.locator('#ft-chart-values')).toContainText('BTC');
  }
  const notebook = await downloadFrom(page, '#download-colab-ipynb-btn');
  expect(JSON.parse(notebook.bytes).nbformat).toBe(4);
  await page.locator('#import-ready-model-input').setInputFiles({
    name: model.name, mimeType: 'application/json', buffer: model.bytes,
  });
  await expect(page.locator('#ft-exec-message')).toContainText(/import/i);
  await expect.poll(() => page.evaluate(() => window.OlivieFinetuneUI.getState().lastPredictResult?.bundle_id)).toBe(JSON.parse(model.bytes).bundle_id);
  const target = await page.evaluate(() => window.OlivieFinetuneUI.getState().lastPredictResult);
  await page.locator('#promote-finetuned-studio-btn').click();
  await expect(page.locator('#panel-studio')).toBeVisible();
  await expect(page.locator('#ds-day-label')).toHaveText(target.eval_day_utc);
  const baseBtc = target.finetuned_scenarios.base;
  await expect(page.locator('#kpi-base')).toHaveText((baseBtc > 0 ? '+' : '') + baseBtc.toFixed(4) + ' BTC');
  await expect(page.locator('#run-model-select')).toHaveValue(target.bundle_id);
  await expect(page.locator('#clear-promoted-model-btn')).toBeVisible();
  await page.locator('#clear-promoted-model-btn').click();
  await expect(page.locator('#run-model-select')).toHaveValue('auto_best');
});

test('scratch training is explicit, stoppable and produces a reusable model', async ({ page }) => {
  await openStudio(page);
  await tab(page, 'finetune');
  await expect(page.locator('#run-finetune-btn')).toBeEnabled();
  await page.locator('[data-ft-initialization="zero"]').click();
  await expect(page.locator('#finetune-training-budget')).toHaveValue('120000');
  await expect(page.locator('#run-finetune-btn')).toHaveText('Train from scratch');
  await expect(page.locator('#ft-exec-badge')).toHaveText('Ready');
  await expect(page.locator('#finetune-mode-select option[value="3_single_day_news"]')).toBeDisabled();
  await page.locator('#run-finetune-btn').click();
  await expect(page.locator('#ft-exec-message')).toContainText('updates');
  await page.locator('#stop-finetune-btn').click();
  await expect(page.locator('#ft-exec-badge')).toHaveText('Stopped');
  await expect(page.locator('#run-finetune-btn')).toBeEnabled();
  await expect(page.locator('#export-ready-model-btn')).toBeDisabled();

  await page.locator('#finetune-training-budget').selectOption('5000');
  await page.locator('#run-finetune-btn').click();
  await expect(page.locator('#ft-exec-badge')).toHaveText('Complete');
  await expect(page.locator('#ft-fit-work')).toContainText('Float64 momentum SGD');
  const bundle = JSON.parse((await downloadFrom(page, '#export-ready-model-btn')).bytes);
  expect(bundle.fit_work.initialization).toBe('zero');
  expect(bundle.fit_work.initial_coefficients).toEqual(Array(10).fill(0));
  expect(bundle.fit_work.training_elapsed_ms).toBeGreaterThanOrEqual(5000);
  expect(bundle.fit_work.optimizer_steps).toBeGreaterThan(0);
  expect(bundle.adapted_params.theta.some(weight => weight !== 0)).toBe(true);
  await expect(page.locator('#finetune-predict-tbody tr').first()).toBeVisible();
  await page.locator('#promote-finetuned-studio-btn').click();
  await expect(page.locator('#panel-studio')).toBeVisible();
  await expect(page.locator('#run-model-select option:checked')).toHaveText('Scratch-trained market signal');
  await expect(page.getByRole('button', { name: 'Remove promoted model' })).toBeVisible();
});

test('forecast distribution and live engine latency', async ({ page }) => {
  await openStudio(page);
  await tab(page, 'forecast');
  await page.locator('#forecast-preset-select').selectOption('synthetic_stressed_day');
  await page.locator('#forecast-text-input').fill('FOMC tomorrow and rising volatility.');
  await page.locator('#run-forecast-btn').click();
  await expect(page.locator('#forecast-matched-keywords')).toContainText(/FOMC/i);
  await expect(page.locator('#quantile-table-tbody tr')).toHaveCount(5);
  const percent = await page.locator('.regime-prob-big').allTextContents();
  expect(Math.abs(percent.reduce((sum, s) => sum + parseFloat(s), 0) - 100)).toBeLessThan(1);
  await tab(page, 'architecture');
  await expect(page.locator('#server-benchmarks-tbody tr').first()).toBeVisible();
  await page.locator('#ping-server-btn').click();
  await expect(page.locator('#arch-ping-readout')).toContainText(/WebWorker IPC RTT:\s*\d/);
});

test('the method ledger accepts its first selection while the results are loading', async ({ page }) => {
  let loadApp;
  let loadResults;
  const app = new Promise(resolve => { loadApp = resolve; });
  const results = new Promise(resolve => { loadResults = resolve; });
  await page.route('**/static/app.js', async route => { await app; await route.continue(); });
  await page.route('**/static/data/benchmarks.json', async route => { await results; await route.continue(); });
  const group = page.locator('#studio-overall-scope-pills');
  const top = group.locator('[data-studio-scope="top15"]');
  try {
    await page.goto('./', { waitUntil: 'commit' });
    await expect(top).toBeVisible();
    await expect(group.locator('button:disabled')).toHaveCount(3);
    loadApp();
    await top.click();
    await expect(top).toHaveAttribute('aria-pressed', 'true');
    loadResults();
    await expect(page.locator('#studio-overall-tbody tr[data-studio-row-id]')).toHaveCount(15);
    await expect(group.locator('[aria-pressed="true"]')).toHaveCount(1);
  } finally {
    loadApp();
    loadResults();
  }
});

test('opening the Lab before engine discovery finishes still produces a real fit', async ({ page }) => {
  let releaseCatalog;
  const heldCatalog = new Promise(resolve => { releaseCatalog = resolve; });
  await page.route('**/static/data/models.json', async route => {
    await heldCatalog;
    await route.continue();
  });
  await page.goto('./', { waitUntil: 'domcontentloaded' });
  await tab(page, 'finetune');
  releaseCatalog();
  await expect(page.locator('#ft-exec-badge')).toHaveText('Complete');
  await expect(page.locator('#ft-fit-work')).toContainText('fit rows');
  const checksum = await page.evaluate(() => window.OlivieFinetuneUI.getState().activeModelBundle.weights_sha256);
  await tab(page, 'architecture');
  await page.locator('#local-server-url-input').fill('http://127.0.0.1:39887');
  await tab(page, 'finetune');
  await expect(page.locator('#export-ready-model-btn')).toBeEnabled();
  expect(await page.evaluate(() => window.OlivieFinetuneUI.getState().activeModelBundle.weights_sha256)).toBe(checksum);
});

test('an incomplete opening replay leaves the account values empty and can be retried', async ({ page }) => {
  await page.addInitScript(() => {
    const RealWorker = window.Worker;
    window.Worker = class extends RealWorker {
      postMessage(message, ...rest) {
        if (message.type === 'run_day' && !this.sentIncompleteReplay) {
          this.sentIncompleteReplay = true;
          queueMicrotask(() => this.dispatchEvent(new MessageEvent('message', {
            data: { type: 'complete', reqId: message.reqId, result: { scenarios: { base: 1 } } },
          })));
          return;
        }
        super.postMessage(message, ...rest);
      }
    };
  });
  await page.goto('./');
  await expect(page.locator('#exec-status-message')).toContainText('incomplete four-scenario replay');
  await expect(page.locator('#kpi-base')).toHaveText('—');
  await page.locator('#run-studio-btn').click();
  await expect(page.locator('#exec-state-badge')).toHaveText('Complete');
  await expect(page.locator('#kpi-base')).toContainText('BTC');
});

test('the Lab reports actual work and invalidates an export when the engine fails', async ({ page }) => {
  await openStudio(page);
  await tab(page, 'finetune');
  await expect(page.locator('#ft-exec-badge')).toHaveText('Complete');
  await page.locator('[data-compute-target="colab"]').click();
  await page.locator('#run-finetune-btn').click();
  await expect(page.locator('#ft-fit-work')).toContainText(/Synthetic preset.*fit rows.*selection rows.*10 coefficients.*1 fit pass/);
  await expect(page.locator('#ft-runtime-pill')).toHaveText('Browser worker · CPU');
  const exported = JSON.parse((await downloadFrom(page, '#export-ready-model-btn')).bytes);
  expect(exported.compute_target).toBe('browser_worker');
  expect(exported.requested_compute_target).toBe('colab');
  const rows = Array.from({ length: 240 }, (_, i) => ({
    t: 300 + 5 * i, mid: 60_000 + 50 * Math.sin(i / 9), bid_sz: 28_000 + 7000 * Math.cos(i / 9),
  }));
  await page.locator('#finetune-train-files').setInputFiles({
    name: 'bitmex_2025-01-08.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(rows)),
  });
  await expect(page.locator('#export-ready-model-btn')).toBeDisabled();
  await page.locator('#run-finetune-btn').click();
  await expect(page.locator('#ft-fit-work')).toContainText(/Uploaded tape.*240 primary snapshots.*168 fit rows, 30 selection rows/);
  const uploaded = JSON.parse((await downloadFrom(page, '#export-ready-model-btn')).bytes);
  expect(uploaded.train_days_utc).toEqual(['2025-01-08']);
  // A legacy worker used to trigger a manufactured result on the page.
  await page.evaluate(() => {
    const bridge = window.OlivieFinetuneUI.getState().bridge;
    const send = bridge.callBrowserWorker;
    bridge.callBrowserWorker = (command, ...args) => command === 'finetune_sync'
      ? Promise.reject(new Error('Unknown worker command: finetune_sync'))
      : send(command, ...args);
  });
  await page.locator('#run-finetune-btn').click();
  await expect(page.locator('#ft-exec-badge')).toHaveText('Error');
  await expect(page.locator('#export-ready-model-btn')).toBeDisabled();
  await expect(page.locator('#promote-finetuned-studio-btn')).toBeDisabled();
  await expect(page.locator('#finetune-predict-tbody tr')).toHaveCount(0);
  expect(await page.evaluate(() => window.OlivieFinetuneUI.getState().activeModelBundle)).toBeNull();
});

test('changing inputs while a fit is in flight cannot activate the stale result', async ({ page }) => {
  await openStudio(page);
  await tab(page, 'finetune');
  await expect(page.locator('#run-finetune-btn')).toBeEnabled();
  await page.evaluate(() => {
    const bridge = window.OlivieFinetuneUI.getState().bridge;
    const send = bridge.callBrowserWorker;
    bridge.callBrowserWorker = async (command, ...args) => {
      const result = await send(command, ...args);
      if (command === 'finetune_sync') {
        bridge.callBrowserWorker = send;
        await new Promise(resolve => { window.releaseHeldFit = resolve; });
      }
      return result;
    };
  });
  await page.locator('#run-finetune-btn').click();
  await page.waitForFunction(() => typeof window.releaseHeldFit === 'function');
  await page.locator('#finetune-mode-select').selectOption('2_multi_day');
  await page.evaluate(() => window.releaseHeldFit());
  await expect(page.locator('#ft-exec-badge')).toHaveText('Complete');
  await expect(page.locator('#run-finetune-btn')).toBeEnabled();
  const exported = JSON.parse((await downloadFrom(page, '#export-ready-model-btn')).bytes);
  expect(exported.mode).toBe('2_multi_day');
  expect(exported.fit_work.active_coefficients).toBe(6);
  await page.locator('#finetune-lambda-input').fill('9');
  await page.locator('#finetune-lambda-input').press('Tab');
  await expect(page.locator('#export-ready-model-btn')).toBeDisabled();
  await expect(page.locator('#ft-exec-badge')).toHaveText('Ready');
});

test('50 method cards, chapter deep links, search and diagrams', async ({ page }) => {
  await page.goto('book.html#xl');
  await expect(page.locator('article.model-card')).toHaveCount(50);
  await expect(page.locator('article#xl')).toBeInViewport();
  await page.locator('#xl .js-zoom-trigger').first().click();
  await expect(page.locator('#svg-lightbox-modal')).toBeVisible();
  await expect.poll(() => page.locator('#lightbox-svg-img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await page.locator('#lightbox-close-btn').click();
  await page.locator('#book-search-input').fill('unmatchablezz');
  await expect(page.locator('article.model-card')).toHaveCount(0);
  await page.locator('#book-search-clear').click();
  await expect(page.locator('article.model-card')).toHaveCount(50);
  await page.goto('book.html#chapter-g4-top-10-methods');
  await expect(page.locator('#chapter-g4-top-10-methods')).toBeInViewport();
  await expect(page.locator('#interactive-top10-showcase')).toBeAttached();
});

test('the General playbook filters both tables and links to the method cards', async ({ page }) => {
  await page.goto('book.html');
  await page.getByRole('link', { name: 'What helped and what didn’t', exact: true }).click();
  const chapter = page.locator('#chapter-g0-master-playbook-tables');
  await expect(chapter).toBeInViewport();
  const worked = chapter.locator('#playbook-worked-tbody tr:visible');
  const failed = chapter.locator('#playbook-failed-tbody tr:visible');
  await expect(worked).toHaveCount(28);
  await expect(failed).toHaveCount(20);

  await chapter.getByRole('link', { name: 'What didn’t help', exact: true }).click();
  const failedTitle = chapter.locator('#playbook-table-failed h3');
  await expect(failedTitle).toBeInViewport();
  await expect.poll(() => failedTitle.evaluate(heading =>
    heading.getBoundingClientRect().top >= document.querySelector('.book-topbar').getBoundingClientRect().bottom)
  ).toBe(true);
  await chapter.getByRole('link', { name: 'What helped', exact: true }).click();
  await expect(chapter.locator('#playbook-table-worked h3')).toBeInViewport();

  await chapter.locator('[data-playbook-cat="math_symmetry"]').click();
  await expect(worked).toHaveCount(4);
  await expect(failed).toHaveCount(3);
  await chapter.getByRole('searchbox', { name: 'Filter playbook methods by keyword' }).fill('no-such-method-zz');
  await expect(worked).toHaveCount(0);
  await expect(failed).toHaveCount(0);
  await expect(chapter.locator('#playbook-worked-empty')).toBeVisible();
  await expect(chapter.locator('#playbook-failed-empty')).toBeVisible();
  await chapter.getByRole('button', { name: 'Clear', exact: true }).click();
  await expect(worked).toHaveCount(28);
  await expect(failed).toHaveCount(20);

  const firstRow = worked.first();
  const evidence = firstRow.locator('details');
  await expect(firstRow).toContainText('Scaling by recent volatility');
  await expect(evidence).not.toHaveAttribute('open', '');
  await evidence.locator('summary').click();
  await expect(evidence.getByRole('link', { name: 'Evidence' })).toHaveAttribute('href', /AUTODRIVE_METHODS_AND_METRICS_ANALYSIS/);
  await expect(evidence).toContainText('5.09 to 8.71 BTC');
  const news = failed.filter({ hasText: 'Use headline text to veto a trade' }).locator('details');
  await news.locator('summary').click();
  await expect(news).toContainText('0 of 13,907 openings');
  await expect(news.getByRole('link', { name: 'Evidence' })).toHaveAttribute('href', /counterfactual_entry_value\/RESULTS\.md$/);
  await firstRow.getByRole('link', { name: '#ridge', exact: true }).click();
  await expect(page.locator('article#ridge')).toBeInViewport();
  await page.getByRole('link', { name: 'From forecast to settlement (G5)', exact: true }).click();
  const stages = page.locator('#chapter-g5-simplified-math-and-trust');
  await expect(stages).toBeInViewport();
  const methods = stages.getByRole('table').filter({ hasText: 'G4 method' });
  await expect(methods.getByRole('row')).toHaveCount(11);
  await expect(methods.getByRole('link', { name: 'Reference and symmetric trees' })).toHaveAttribute('href', '#ref-tree');
  await expect(stages.getByRole('link', { name: 'Projection implementation' })).toHaveAttribute(
    'href', /^https:\/\/github\.com\/daniil-777\/tradingOlivie\/blob\/[0-9a-f]{40}\/src\/trading_olivie\/processors\/kernels\.py$/
  );
});

test('the secondary market lab remains accessible at its own address', async ({ page }) => {
  await page.goto('lab/');
  await expect(page.locator('#accounts tr')).toHaveCount(4);
  await page.getByRole('navigation').getByText('Method guide').click();
  await expect(page.locator('#method-list article')).toHaveCount(50);
});

test('the Russian lab exposes the same mode, source, prior and PnL evidence', async ({ page }) => {
  await page.goto('./index.html?lang=ru#finetune');
  const select = page.getByLabel('Режим обучения', {exact: true});
  await expect(select).toBeVisible();
  await expect(select.locator('option')).toHaveText([
    'Один день · рынок', 'Несколько дней · рынок', 'Один день · рынок и новости', 'Несколько дней · рынок и новости',
  ]);
  await select.selectOption('3_single_day_news');
  await expect(page.locator('#finetune-news-lab-card')).toBeVisible();
  await expect(page.locator('#ft-prior-receipt summary')).toContainText('Выбранная начальная модель');
  await expect(page.locator('#finetune-news-links-tbody')).toContainText('Иллюстративное время');
  await expect(page.locator('#ft-chart-values')).toContainText('Модель после обучения');
  await page.getByLabel('Сценарий исполнения заявок', {exact: true}).selectOption('sum4');
  await expect(page.locator('#finetune-equity-curve-svg title')).toContainText('целевой день');
  await select.selectOption('2_multi_day');
  await expect(page.locator('#finetune-news-lab-card')).toBeHidden();
});

test('v3.2.0 open-access documentation portal, hi-res taxonomy, 51 APIs, zero raw HTML and mobile zero-overflow', async ({ page }) => {
  await page.goto('./docs.html');
  await expect(page.locator('#docs-version-chip')).toHaveText('v3.2.0');
  await expect(page.locator('.hero-install-bar')).toHaveCount(0);
  await expect(page.locator('#docs-notebooks-grid .nb-row')).toHaveCount(5);
  await expect(page.locator('#docs-notebooks-grid .nb-action-primary').first()).toHaveAttribute(
    'href', /^https:\/\/colab\.research\.google\.com\/github\/daniil-777\/olivieStudio\/blob\/main\/notebooks\/01_/
  );
  await expect(page.locator('#docs-footer-license')).toContainText('Proprietary Evaluation-Only');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);

  // Zero raw unparsed HTML tags (<table>, <thead>, <picture>, <a href) on docs.html#method-taxonomy
  await page.goto('./docs.html#method-taxonomy');
  await expect(page.locator('#method-taxonomy table').first()).toBeVisible();
  const docsLeak = await page.evaluate(() => {
    const txt = document.body.innerText || '';
    const m = txt.match(/<(?:table|thead|tbody|tr|th|td|picture|source)\b|<a\s+href=/i);
    return m ? m[0] : null;
  });
  expect(docsLeak).toBeNull();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);

  await page.locator('#docs-tab-methods').click();
  await expect(page.locator('#methods-taxonomy-showcase')).toBeVisible();
  await expect(page.locator('#methods-taxonomy-showcase a[href$="methods_taxonomy_hires.png"]')).toBeVisible();
  await expect(page.locator('#methods-taxonomy-showcase a[href$="methods_taxonomy_hires.pdf"]')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);

  await page.locator('#docs-tab-api').click();
  await expect(page.locator('#docs-api-match-count')).toHaveText('51 / 51 APIs');
  await expect(page.locator('#api-extract_news')).toBeVisible();
  await expect(page.locator('#api-build_submission_zip')).toBeVisible();
  await expect(page.locator('#api-TradingAgent .api-signature-pre')).toContainText('AgentRole.SPECIALIST');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);

  // Live Studio #benchmarks displays hi-res Methods Taxonomy Map (3600px) with click-to-zoom lightbox
  await page.goto('./index.html#benchmarks');
  await expect(page.locator('#studio-methods-taxonomy-card')).toBeVisible();
  const studioTaxImg = page.locator('#studio-methods-taxonomy-card img');
  await studioTaxImg.scrollIntoViewIfNeeded();
  await expect.poll(async () => studioTaxImg.evaluate(img => img.naturalWidth)).toBe(3600);
  await page.locator('#studio-taxonomy-zoom-btn').click();
  await expect(page.locator('#studio-taxonomy-lightbox-backdrop')).toBeVisible();
  await page.locator('#close-studio-taxonomy-lightbox-btn').click();
  await expect(page.locator('#studio-taxonomy-lightbox-backdrop')).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);

  // Methods Book #method-taxonomy displays hi-res Methods Taxonomy Map (3600px)
  await page.goto('./book.html#method-taxonomy');
  await expect(page.locator('#book-version-chip')).toHaveText('v3.2.0');
  await expect(page.locator('#book-methods-taxonomy-card')).toBeVisible();
  const bookTaxImg = page.locator('#book-methods-taxonomy-card img');
  await bookTaxImg.scrollIntoViewIfNeeded();
  await expect.poll(async () => bookTaxImg.evaluate(img => img.naturalWidth)).toBe(3600);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
});
