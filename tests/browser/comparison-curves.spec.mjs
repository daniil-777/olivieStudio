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
  await expect(chart.locator('[data-curve-svg] g.is-chosen circle')).toHaveCount(2);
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
  await expect(chart.locator('[data-curve-calendar] option[value=d12]')).toHaveCount(0);
  await chart.locator('[data-session-day]').selectOption('2023-03-01');
  await expect(chart.locator('[data-curve-day]')).toHaveValue('2023-03-01');
  await expect(chart.locator('[data-session-id="autodrive_xl_v40"] path')).toBeVisible();
  await expect(chart.locator('[data-session-svg]')).toHaveAttribute('aria-label', /2023-03-01.*delay_50ms/);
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
  await expect(chart.locator('.mp-curve-caption').first()).toContainText('ликвидность');
  await chart.locator('[data-curve-calendar]').selectOption('monthly');
  await chart.locator('[data-curve-day]').selectOption('2025-03-01');
  await chart.locator('[data-curve-method]').selectOption('autodrive_xl_v40');
  await expect(chart.locator('[data-curve-svg] g.is-chosen circle')).toHaveCount(26);
  await expect(chart.locator('[data-overview-selection]')).toContainText('2025');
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

test('published reference explorer links the two views and zooms a real intraday curve', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('static/pnl-explorer.html');
  const chart = page.locator('olivie-pnl-curves');
  const intraday = chart.locator('olivie-intraday-pnl');
  await expect(chart.locator('[data-method-key] button')).toHaveCount(7);
  await expect(intraday.locator('[data-session-id] path')).toHaveCount(7);
  await expect(intraday.locator('option')).toHaveCount(26);
  const xl = 'autodrive_xl_v40';
  await chart.locator('[data-key-method="' + xl + '"]').click();
  await expect(chart.locator('[data-curve-method]')).toHaveValue(xl);
  await expect(intraday.locator('[data-session-id="' + xl + '"]')).toHaveClass(/is-chosen/);
  await chart.locator('[data-overview-zoom]').click();
  expect(Number(await chart.locator('[data-curve-id="' + xl + '"] path').getAttribute('data-points'))).toBeLessThan(26);
  await chart.locator('[data-overview-reset]').click();
  await expect(chart.locator('[data-curve-id="' + xl + '"] path')).toHaveAttribute('data-points','26');
  await intraday.locator('select').selectOption('2023-03-01');
  await expect(chart.locator('[data-curve-day]')).toHaveValue('2023-03-01');
  await expect(intraday.locator('[data-session-svg]')).toHaveAttribute('aria-label',/2023-03-01/);
  const path = intraday.locator('[data-session-id="' + xl + '"] path');
  const original = await path.getAttribute('d');
  const initialHeight = await intraday.locator('[data-session-svg]').getAttribute('height');
  await intraday.locator('[data-session-enlarge]').click();
  expect(Number(await intraday.locator('[data-session-svg]').getAttribute('height'))).toBeGreaterThan(Number(initialHeight));
  await intraday.locator('[data-session-enlarge]').click();
  await expect(intraday.locator('[data-session-svg]')).toHaveAttribute('height', initialHeight);
  await intraday.locator('[data-session-zoom]').click();
  await expect(path).not.toHaveAttribute('d', original);
  await intraday.locator('[data-session-reset]').click();
  await expect(path).toHaveAttribute('d', original);
  // Hover an actual path vertex using the SVG transform (valid also on narrow layouts).
  await intraday.locator('[data-session-svg]').scrollIntoViewIfNeeded();
  const sample = await path.evaluate(node => {
    const vertices = node.getAttribute('d').match(/[ML][^ML]+/g);
    const [x,y] = vertices[Math.floor(vertices.length / 2)].slice(1).split(',').map(Number);
    const pt = new DOMPoint(x, y).matrixTransform(node.getScreenCTM());
    return {x:pt.x, y:pt.y};
  });
  if (!test.info().project.use.hasTouch) {
    await page.mouse.move(sample.x, sample.y);
    await expect(intraday.locator('output')).toContainText('BTC');
  }
  expect(errors).toEqual([]);
});

test('intraday reads recover from failure and ignore stale day responses', async ({ page }) => {
  await page.goto('static/pnl-explorer.html?lang=ru');
  const chart=page.locator('olivie-intraday-pnl');
  await expect(chart.locator('h4')).toContainText('Внутридневной');
  let fail=true;
  await page.route('**/pnl-sessions/2023-03-01.json', async route => {
    if (fail) { fail=false; await route.fulfill({status:503,body:''}); }
    else await route.continue();
  });
  await chart.locator('select').selectOption('2023-03-01');
  await expect(chart.locator('[data-session-status]')).toContainText('Не удалось');
  await chart.locator('[data-session-retry]').click();
  await expect(chart.locator('[data-session-id] path')).toHaveCount(7);
  let release;
  const held=new Promise(resolve => { release=resolve; });
  await page.route('**/pnl-sessions/2023-04-01.json', async route => { await held; await route.continue(); });
  await chart.locator('select').selectOption('2023-04-01');
  await chart.locator('select').selectOption('2023-05-01');
  await expect(chart.locator('[data-session-svg]')).toHaveAttribute('aria-label',/2023-05-01/);
  const received=page.waitForResponse('**/pnl-sessions/2023-04-01.json');
  release();
  await received;
  await expect(chart.locator('[data-session-svg]')).toHaveAttribute('aria-label',/2023-05-01/);
  await expect(chart.locator('[data-session-id] path')).toHaveCount(7);
  await page.evaluate(() => localStorage.setItem('olivie.locale', 'ru'));
  await page.goto('static/pnl-explorer.html');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await page.goto('static/pnl-explorer.html?lang=en');
  await expect(chart.locator('h4')).toHaveText('Intraday PnL by method');
});

test('all methods show only measured trajectories, isolated closes or an explicit gap', async ({ page }) => {
  const read = async name => JSON.parse(await readFile(new URL('../../site/static/'+name, import.meta.url)));
  const [ledger, packet] = await Promise.all([read('method-pnl-history.json'), read('pnl-sessions/2023-02-01.json')]);
  await page.goto('index.html?lang=en#benchmarks');
  const chart = page.locator('#benchmark-method-pnl');
  const intraday=chart.locator('olivie-intraday-pnl');
  const indices=Object.entries(ledger.methods);
  const closeValues = new Map(indices.map(([id,record]) => [id, record.days['2023-02-01']?.[1]?.[0]]));
  const expectedPaths = indices.filter(([id])=>packet.methods[id]?.[0]?.length);
  const onlyCloses = indices.filter(([id]) => Number.isFinite(closeValues.get(id)) && !packet.methods[id]?.[0]?.length);
  await expect(intraday.locator('[data-session-id] path')).toHaveCount(expectedPaths.length);
  await expect(intraday.locator('[data-only-close="true"] circle')).toHaveCount(onlyCloses.length);
  await expect(intraday.locator('[data-only-close="true"] path')).toHaveCount(0);
  const [marker] = onlyCloses;
  if (marker) {
    await chart.locator('[data-curve-method]').selectOption(marker[0]);
    const group=intraday.locator('[data-session-id="'+marker[0]+'"]');
    await expect(group).toHaveAttribute('data-close-btc', String(closeValues.get(marker[0])));
    await expect(intraday.locator('[data-session-selection]')).toContainText('closing balance only');
  }
  for (const [method, marks] of Object.entries(packet.portfolio_marks || {})) {
    await chart.locator('[data-curve-method]').selectOption(method);
    await expect(intraday.locator('[data-session-selection]')).toContainText(
      `Equal allocation across ${marks.accounts} expert accounts · recorded every ${marks.interval_s / 60} min`
    );
  }
  const alias = Object.entries(packet.identical_receipt_sources || {}).find(([, sources]) => sources.base);
  if (alias) {
    await chart.locator('[data-curve-method]').selectOption(alias[0]);
    await expect(intraday.locator('[data-session-selection]')).toContainText('Identical execution receipt and fills');
  }
  const gap=indices.find(([id]) => !Number.isFinite(closeValues.get(id)));
  expect(gap).toBeDefined();
  await chart.locator('[data-curve-method]').selectOption(gap[0]);
  await expect(intraday.locator('[data-session-id="'+gap[0]+'"]')).toHaveCount(0);
  await expect(intraday.locator('[data-session-selection]')).toContainText('No recorded account');
});
