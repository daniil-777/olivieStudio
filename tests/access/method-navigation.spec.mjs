import { expect, test } from '@playwright/test';

test('signed-in readers can open a Russian taxonomy entry from a direct link', async ({ page }) => {
  await page.goto('book.html?lang=ru#method-taxonomy');
  await page.locator('#username').fill(process.env.STUDIO_ACCESS_USER || 'trading');
  await page.locator('#password').fill(process.env.STUDIO_ACCESS_PASSWORD);
  await page.locator('#submit').click();
  const table = page.locator('#method-taxonomy');
  await expect(table.getByRole('heading')).toHaveText('Классификация методов');
  await table.getByRole('searchbox').fill('autodrive_xl_v40');
  await table.getByRole('link', { name: 'autodrive_xl_v40', exact: true }).click();
  await expect(page).toHaveURL(/method=autodrive_xl_v40.*#xl$/);
  await expect(page.locator('article#xl')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
});

// The account button is injected by the sealed Pages build after sign-in.
async function expectToolbar(page, themeId) {
  const controls = page.locator('.header-utilities');
  await expect(controls.locator('#studio-sign-out + [data-olivie-language-picker] + #' + themeId)).toBeVisible();
  const boxes = await controls.locator(':scope > *').evaluateAll(items => items.map(item => {
    const { left, right, top, height } = item.getBoundingClientRect();
    return { left, right, middle: top + height / 2 };
  }));
  expect(boxes).toHaveLength(3);
  for (let i = 1; i < boxes.length; i++) {
    expect(boxes[i].left).toBeGreaterThanOrEqual(boxes[i - 1].right - 1);
    expect(Math.abs(boxes[i].middle - boxes[i - 1].middle)).toBeLessThan(3);
  }
  expect(boxes[2].right).toBeLessThanOrEqual(await page.evaluate(() => innerWidth + 1));
}

test('signed-in ledger links open individual book explanations in both languages', async ({ page }) => {
  await page.goto('index.html?lang=en');
  await page.locator('#username').fill(process.env.STUDIO_ACCESS_USER || 'trading');
  await page.locator('#password').fill(process.env.STUDIO_ACCESS_PASSWORD);
  await page.locator('#submit').click();
  await expectToolbar(page, 'theme-toggle-btn');
  await expect(page.locator('#mid-inventory-canvas')).toHaveCount(0);
  await page.locator('[data-studio-scope="all"]').click();
  const rows = page.locator('#studio-overall-tbody tr[data-studio-row-id]');
  await expect(rows).toHaveCount(95);
  const daily = page.locator('#studio-method-pnl');
  await expect(daily.locator('[data-pnl-view="curves"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(daily.locator('[data-curve-svg] path[data-points]').first()).toBeVisible();
  for (const row of await rows.evaluateAll(items => items.map(item => {
    const link = item.querySelector('a.method-book-link');
    const url = new URL(link.href);
    return [item.dataset.studioRowId, url.pathname, url.searchParams.get('method'), url.hash, link.textContent.trim()];
  }))) {
    expect(row[1]).toMatch(/\/book\.html$/);
    expect(row[2]).toBe(row[0]);
    expect(row[3]).toMatch(/^#[a-z0-9-]+$/);
    expect(row[4]).toBeTruthy();
  }
  await page.locator('tr[data-studio-row-id="lb1d_patch_tsmixer"] a.method-book-link').click();
  const variant = page.locator('[data-book-variant="lb1d_patch_tsmixer"]');
  await expect(variant).toBeVisible();
  const detailedFigure = page.locator('olivie-book-atlas[data-method="lb1d_patch_tsmixer"] img');
  await detailedFigure.scrollIntoViewIfNeeded();
  await expect.poll(() => detailedFigure.evaluate(img => img.naturalWidth)).toBeGreaterThan(600);
  await expect(variant).toContainText(/patch/i);
  await expectToolbar(page, 'book-theme-toggle');
  await page.locator('[data-olivie-language-picker] select').selectOption('ru');
  await expect(variant).toContainText(/[А-Яа-яЁё]/);
  await expectToolbar(page, 'book-theme-toggle');
  await page.reload();
  await expect(variant).toBeVisible();
  await expect(variant).toContainText(/[А-Яа-яЁё]/);
});

test('signed-in deep links load the interactive library pipeline and the comparison chart', async ({ page }) => {
  await page.goto('index.html?lang=en#architecture');
  await page.locator('#username').fill(process.env.STUDIO_ACCESS_USER || 'trading');
  await page.locator('#password').fill(process.env.STUDIO_ACCESS_PASSWORD);
  await page.locator('#submit').click();
  const pipeline = page.locator('#panel-architecture olivie-library-pipeline');
  await pipeline.locator('[data-stage="execution"]').click();
  await expect(pipeline.locator('[data-stage="execution"]')).toHaveAttribute('aria-selected', 'true');
  await expect(pipeline.getByRole('tabpanel').locator('dd')).toHaveCount(2);
  await page.goto('index.html?lang=en#benchmarks');
  const chart = page.locator('#benchmark-method-pnl');
  await expect(chart.locator('[data-curve-svg] path[data-points]').first()).toBeVisible();
  await chart.locator('[data-pnl-view="bars"]').click();
  await expect(chart.locator('[data-pnl-id]')).toHaveCount(95);
  await page.locator('#benchmark-search-input').fill('Adaptive Execution XL');
  await expect(chart.locator('[data-pnl-id]').first()).toContainText(/Adaptive Execution XL/i);
});
