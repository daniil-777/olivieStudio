import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

const { rows } = JSON.parse(await readFile(new URL('../../site/static/data/benchmarks.json', import.meta.url)));
const catalog = new Map(rows.map(row => [row.id, row]));

async function openTab(page, name) {
  const tab = page.locator('#tab-btn-' + name);
  await (await tab.isVisible() ? tab : page.locator('[data-mobile-tab="' + name + '"]')).click();
}

async function checkPlot(plot, tableRows, attribute, metric) {
  const ids = await tableRows.evaluateAll((elements, attr) => elements.map(row => row.getAttribute(attr)), attribute);
  expect(ids.length).toBeGreaterThan(0);
  const expected = ids.map(id => {
    const value = catalog.get(id)[metric];
    return [id, Number.isFinite(value) ? value : null];
  });
  await expect.poll(() => plot.locator('[data-pnl-id]').evaluateAll(elements => elements.map(row => [
    row.dataset.pnlId,
    row.hasAttribute('data-pnl-value') ? Number(row.dataset.pnlValue) : null,
  ]))).toEqual(expected);
}

test('the two horizontal PnL charts use the exact catalog values and follow their tables', async ({ page }) => {
  await page.goto('./?lang=en');
  const daily = page.locator('#studio-method-pnl');
  const dailyRows = page.locator('#studio-overall-tbody tr[data-studio-row-id]');
  await expect(dailyRows).toHaveCount(rows.length);
  await daily.locator('[data-pnl-view="bars"]').click();
  await checkPlot(daily, dailyRows, 'data-studio-row-id', 'sum4');
  await daily.locator('[data-pnl-metric]').selectOption('higher_fees');
  await checkPlot(daily, dailyRows, 'data-studio-row-id', 'higher_fees');
  await page.locator('[data-studio-scope="top15"]').click();
  await expect(dailyRows).toHaveCount(15);
  await checkPlot(daily, dailyRows, 'data-studio-row-id', 'higher_fees');

  await openTab(page, 'benchmarks');
  const benchmark = page.locator('#benchmark-method-pnl');
  const benchmarkRows = page.locator('#benchmarks-tbody tr[data-row-id]');
  await expect(benchmarkRows).toHaveCount(rows.length);
  await benchmark.locator('[data-pnl-view="bars"]').click();
  await benchmark.locator('[data-pnl-metric]').selectOption('base');
  await checkPlot(benchmark, benchmarkRows, 'data-row-id', 'base');
  await page.locator('#benchmark-sort-select').selectOption('latency_ms');
  await expect(benchmark.locator('[data-pnl-metric]')).toHaveValue('base');
  await checkPlot(benchmark, benchmarkRows, 'data-row-id', 'base');
  await page.locator('#benchmark-search-input').fill('Adaptive Execution');
  await expect.poll(() => benchmarkRows.count()).toBeLessThan(rows.length);
  await checkPlot(benchmark, benchmarkRows, 'data-row-id', 'base');
  await page.locator('[data-olivie-language-picker] select').first().selectOption('ru');
  await expect(benchmark.locator('[data-pnl-coverage]')).toContainText(/[А-Яа-яЁё]/);
  await expect(benchmark.locator('[data-pnl-metric]')).toHaveValue('base');
  await checkPlot(benchmark, benchmarkRows, 'data-row-id', 'base');
  expect(await benchmark.evaluate(el => el.getBoundingClientRect().right <= innerWidth + 1)).toBe(true);
});

test('library stages open by keyboard and touch, with a matching explanation in each language', async ({ page }) => {
  await page.goto('index.html?lang=en&stage=ledger#architecture');
  const pipeline = page.locator('#panel-architecture olivie-library-pipeline');
  const selected = pipeline.locator('[data-stage][aria-selected="true"]');
  await expect(pipeline.locator('button[data-stage]')).toHaveCount(10);
  await expect(selected).toHaveAttribute('data-stage', 'ledger');
  const features = pipeline.locator('[data-stage="features"]');
  await features.focus();
  await features.press('Enter');
  await expect(features).toHaveAttribute('aria-selected', 'true');
  await features.press('ArrowRight');
  await expect(selected).toHaveAttribute('data-stage', 'models');
  const details = pipeline.getByRole('tabpanel');
  await expect(details).toBeVisible();
  const description = await details.innerText();
  await pipeline.locator('[data-stage="execution"]').click();
  await expect(selected).toHaveAttribute('data-stage', 'execution');
  await expect.poll(() => new URL(page.url()).searchParams.get('stage')).toBe('execution');
  await expect(details.locator('dd')).toHaveCount(2);
  await expect(details).not.toHaveText(description);
  await expect(details.getByRole('link').first()).toHaveAttribute('href', /\S/);
  await page.locator('[data-olivie-language-picker] select').first().selectOption('ru');
  await expect(selected).toHaveAttribute('data-stage', 'execution');
  await expect(details).toContainText(/[А-Яа-яЁё]/);
  expect(await pipeline.evaluate(el => el.getBoundingClientRect().right <= innerWidth + 1)).toBe(true);
});

test('chart controls stay within the card with enlarged Russian text', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.addInitScript(() => localStorage.setItem('olivie_studio_text_scale', '1.5'));
  await page.goto('index.html?lang=ru#benchmarks');
  const chart = page.locator('#benchmark-method-pnl');
  await expect(chart.locator('[data-curve-method] option')).toHaveCount(rows.length + 1);
  async function staysInside(controls) {
    const bounds = await chart.boundingBox();
    for (const element of await controls.all()) {
      const control = await element.boundingBox();
      expect(control.x).toBeGreaterThanOrEqual(bounds.x);
      expect(control.x + control.width).toBeLessThanOrEqual(bounds.x + bounds.width + 1);
    }
  }
  await staysInside(chart.locator('olivie-pnl-curves select, [data-pnl-view]'));
  await chart.locator('[data-pnl-view="bars"]').click();
  await expect(chart.locator('[data-pnl-id]')).toHaveCount(rows.length);
  await staysInside(chart.locator('[data-pnl-metric]'));
});
