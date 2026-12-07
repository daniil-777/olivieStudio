import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

async function sameMethods(chart, tableRows, attribute) {
  const table = await tableRows.evaluateAll((rows, key) => rows.map(row => row.getAttribute(key)), attribute);
  await expect.poll(() => chart.locator('[data-curve-method] option').evaluateAll(items => items.slice(1).map(option => option.value))).toEqual(table);
  await expect.poll(() => chart.locator('[data-curve-row]').evaluateAll(items => items.map(row => row.dataset.curveRow))).toEqual(table);
}

test('daily curves show single-account receipts, missing histories and the selected cohort', async ({ page }) => {
  await page.goto('index.html?lang=en#studio');
  const chart = page.locator('#studio-method-pnl');
  const table = page.locator('#studio-overall-tbody tr[data-studio-row-id]');
  const coverage = chart.locator('[data-curve-coverage]');
  await expect(chart.locator('[data-pnl-view="curves"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(coverage).toHaveAttribute('data-full', '45');
  await expect(coverage).toHaveAttribute('data-partial', '40');
  await expect(coverage).toHaveAttribute('data-unanchored', '3');
  await expect(coverage).toHaveAttribute('data-missing', '7');
  await expect(chart.locator('[data-curve-id]')).toHaveCount(85);
  await chart.locator('.mp-curve-details summary').click();
  await sameMethods(chart, table, 'data-studio-row-id');
  await chart.locator('[data-curve-calendar]').selectOption('task');
  await expect(coverage).toHaveAttribute('data-full', '85');
  await chart.locator('[data-curve-account]').selectOption('delay_50ms');
  await chart.locator('[data-curve-method]').selectOption('autodrive_xl_v40');
  const xl = chart.locator('[data-curve-row="autodrive_xl_v40"]');
  const february = -0.41918593503764934;
  await expect(xl.locator('td').nth(0)).toHaveAttribute('data-btc', String(february));
  await expect(xl.locator('td').nth(1)).toHaveAttribute('data-btc', String(1.6961179730507068 + february));
  await expect(xl).toContainText('Replay receipt');
  await expect(chart.locator('g.is-chosen circle')).toHaveCount(2);
  const single = 'tstu_xl_distilled_v41';
  await expect(chart.locator('[data-curve-id="' + single + '"]')).toHaveCount(0);
  await chart.locator('[data-curve-measure]').selectOption('session');
  await expect(coverage).toHaveAttribute('data-single', '3');
  await expect(chart.locator('[data-curve-id="' + single + '"] circle')).toHaveCount(1);
  await expect(chart.locator('[data-curve-id="' + single + '"] path')).toHaveCount(0);
  await expect(chart.locator('[data-curve-row="' + single + '"]')).toContainText('Dated benchmark ledger');
  await chart.locator('[data-curve-calendar]').selectOption('monthly');
  await expect(coverage).toHaveAttribute('data-full', '47');
  await expect(coverage).toHaveAttribute('data-single', '41');
  await chart.locator('[data-curve-calendar]').selectOption('d12');
  await expect(coverage).toHaveAttribute('data-full', '16');
  await expect(coverage).toHaveAttribute('data-missing', '79');
  await expect(chart.locator('[data-curve-day]')).toHaveValue('2023-01-30');
  await expect(chart.locator('.mp-curve-caption')).toContainText('own archived calibration');
  await page.locator('[data-studio-scope="top15"]').click();
  await expect(table).toHaveCount(15);
  await sameMethods(chart, table, 'data-studio-row-id');
  await chart.locator('[data-pnl-view="bars"]').click();
  await expect(chart.locator('[data-pnl-id]')).toHaveCount(15);
  await chart.locator('[data-pnl-view="curves"]').click();
  await expect(chart.locator('[data-curve-measure]')).toHaveValue('session');
  await sameMethods(chart, table, 'data-studio-row-id');
});

test('benchmark curves follow search, sort and language, including an empty result', async ({ page }) => {
  await page.goto('index.html?lang=en#benchmarks');
  const chart = page.locator('#benchmark-method-pnl');
  const table = page.locator('#benchmarks-tbody tr[data-row-id]');
  await expect(chart.locator('[data-curve-method] option')).toHaveCount(96);
  await chart.locator('.mp-curve-details summary').click();
  await page.locator('#benchmark-sort-select').selectOption('combined');
  await expect(chart.locator('[data-curve-account]')).toHaveValue('combined');
  await page.locator('#benchmark-search-input').fill('Adaptive Execution');
  await expect.poll(() => table.count()).toBeLessThan(95);
  await sameMethods(chart, table, 'data-row-id');
  await page.locator('[data-olivie-language-picker] select').first().selectOption('ru');
  await expect(chart.getByRole('button', { name: 'Кривые' })).toHaveAttribute('aria-pressed', 'true');
  await expect(chart.getByLabel('Торговые сессии')).toBeVisible();
  await expect(chart.locator('.mp-curve-caption')).toContainText('ликвидность');
  await chart.locator('[data-curve-calendar]').selectOption('monthly');
  await chart.locator('[data-curve-day]').selectOption('2025-03-01');
  await chart.locator('[data-curve-method]').selectOption('autodrive_xl_v40');
  await expect(chart.locator('g.is-chosen circle')).toHaveCount(26);
  await expect(chart.locator('.mp-curve-selected')).toContainText('2025');
  await page.locator('#benchmark-search-input').fill('this is not a method');
  await expect(chart.locator('[data-curve-message]')).toHaveText('Нет методов, соответствующих фильтрам.');
  await expect(chart.locator('[data-curve-content]')).toBeHidden();
  await page.locator('#benchmark-search-input').fill('');
  await expect(chart.locator('[data-curve-method] option')).toHaveCount(96);
});


test('benchmark Top 15 takes the first sorted matches for both views, exports and comparison preset', async ({ page }) => {
  await page.goto('index.html?lang=en#benchmarks');
  const scope = page.locator('#benchmark-scope-select');
  const table = page.locator('#benchmarks-tbody tr[data-row-id]');
  const chart = page.locator('#benchmark-method-pnl');
  const ids = () => table.evaluateAll(rows => rows.map(row => row.dataset.rowId));
  await expect(table).toHaveCount(95);
  await page.locator('#benchmark-sort-select').selectOption('base');
  const full = await ids();
  await scope.selectOption('top15');
  await expect(table).toHaveCount(15);
  expect(await ids()).toEqual(full.slice(0, 15));
  await chart.locator('.mp-curve-details summary').click();
  await sameMethods(chart, table, 'data-row-id');
  await page.locator('[data-filter="1day_only"]').click();
  await scope.selectOption('all');
  const filtered = await ids();
  expect(filtered.length).toBeGreaterThan(15);
  await scope.selectOption('top15');
  expect(await ids()).toEqual(filtered.slice(0, 15));
  await expect(page.locator('#benchmark-showing-label')).toHaveText('Showing 15 of ' + filtered.length + ' matching methods (95 total)');
  await page.locator('#compare-preset-btn').click();
  const compared = page.locator('#compare-drawer [data-remove-cmp]');
  const pinned = await compared.evaluateAll(buttons => buttons.map(b => b.dataset.removeCmp).sort());
  expect(pinned).toEqual(filtered.slice(0, 3).sort());
  for (const [button, extension] of [['#export-json-btn','json'], ['#export-csv-btn','csv']]) {
    const [download] = await Promise.all([page.waitForEvent('download'), page.locator(button).click()]);
    expect(download.suggestedFilename()).toBe('olivie_benchmarks_all_top15_base.' + extension);
    const bytes = await readFile(await download.path(), 'utf8');
    const exported = extension === 'json' ? JSON.parse(bytes).map(row => row.id) : bytes.trim().split('\n').slice(1).map(row => row.split(',')[0]);
    expect(exported).toEqual(filtered.slice(0, 15));
  }
  await page.locator('[data-olivie-language-picker] select').first().selectOption('ru');
  await expect(scope).toHaveAccessibleName('Показывать методы');
  await expect(page.locator('#benchmark-showing-label')).toContainText('по фильтрам');
  await page.locator('#benchmark-order-btn').click();
  expect(await ids()).not.toEqual(filtered.slice(0, 15));
  expect(await compared.evaluateAll(buttons => buttons.map(b => b.dataset.removeCmp).sort())).toEqual(pinned);
  await chart.locator('[data-pnl-view="bars"]').click();
  await expect(chart.locator('[data-pnl-id]')).toHaveCount(15);
  await page.locator('#reset-benchmark-filters-btn').click();
  await expect(scope).toHaveValue('all');
  await expect(table).toHaveCount(95);
});

test('curve axes follow a resized viewport and a reopened tab without observer errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('index.html?lang=en#benchmarks');
  const chart = page.locator('#benchmark-method-pnl');
  const svg = chart.locator('[data-curve-svg]');
  await expect(svg.locator('[data-curve-id]').first()).toBeAttached();
  // Cross the compact graph breakpoint in both directions. Synchronizing via the
  // viewBox ensures the browser actually delivers each resize before the next one.
  for (const width of [990, 390, 870, 375]) {
    await page.setViewportSize({width, height: 800});
    await expect.poll(() => svg.evaluate(el => {
      const cssWidth = el.getBoundingClientRect().width;
      const box = el.viewBox.baseVal;
      return Math.abs(box.width - cssWidth) < 1 && box.height === (cssWidth < 550 ? 225 : 288);
    })).toBe(true);
  }
  await chart.locator('[data-pnl-view="bars"]').click();
  await page.setViewportSize({width: 990, height: 800});
  await chart.locator('[data-pnl-view="curves"]').click();
  await expect.poll(() => svg.evaluate(el => el.viewBox.baseVal.height)).toBe(288);
  await expect(svg.locator('[data-curve-id]')).toHaveCount(85);
  expect(errors).toEqual([]);
});
