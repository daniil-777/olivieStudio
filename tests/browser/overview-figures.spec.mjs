import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test('the overview chart and architecture follow the locale, viewport and archived accounts', async ({ page }) => {
  await page.goto('./?lang=en');
  const figure = page.locator('olivie-overview-figure[kind="scenario-pnl"]');
  const chartImage = figure.locator('img');
  await chartImage.scrollIntoViewIfNeeded();
  const compact = await page.evaluate(() => matchMedia('(max-width: 740px)').matches);
  const imagePath = (name, locale) => new RegExp('/' + locale + '/' + name + (compact ? '-mobile' : '') + '\\.svg$');
  await expect.poll(() => chartImage.evaluate(img => img.currentSrc)).toMatch(imagePath('scenario-pnl', 'en'));
  await expect.poll(() => chartImage.evaluate(img => img.naturalWidth)).toBe(compact ? 394 : 1032);
  expect(await figure.evaluate(el => Boolean(el.compareDocumentPosition(document.querySelector('#studio-overall-results-card')) & Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
  await figure.locator('summary').click();
  const table = figure.locator('table');
  await expect(table.locator('tbody tr')).toHaveCount(7);
  await expect(table.locator('td')).toHaveCount(28);
  const xl = table.locator('tr').filter({ has: page.getByRole('rowheader', { name: /^(Adaptive Execution|Адаптивное исполнение) XL$/i }) });
  await expect(xl.locator('td').nth(2)).toHaveText('-0.4192');
  await expect(xl.locator('td').nth(2)).toHaveAttribute('title', '-0.41918593503764934 BTC');
  const download = await Promise.all([
    page.waitForEvent('download'),
    figure.getByRole('link', { name: 'Download exact values (CSV)' }).click(),
  ]).then(([file]) => file);
  expect(download.suggestedFilename()).toBe('scenario-pnl.csv');
  const data = await readFile(await download.path(), 'utf8');
  expect(data.trim().split('\n')).toHaveLength(29);
  expect(data).toContain('tier-XL,longer_delay,0.50,50,-0.41918593503764934');

  await page.locator('[data-olivie-language-picker] select').first().selectOption('ru');
  await expect.poll(() => chartImage.evaluate(img => img.currentSrc)).toMatch(imagePath('scenario-pnl', 'ru'));
  await expect(table.getByRole('columnheader', { name: /Высокие комиссии.*1,75/ })).toBeVisible();
  await expect(xl.locator('td').nth(2)).toHaveText('-0,4192');
  await expect(figure.locator('details')).toHaveAttribute('open', '');
  await expect(figure.locator('[data-full]')).toHaveAttribute('href', /\/ru\/scenario-pnl\.svg$/);
  expect(await figure.evaluate(el => el.getBoundingClientRect().right <= innerWidth + 1)).toBe(true);

  const desktopTab = page.locator('#tab-btn-architecture');
  await (await desktopTab.isVisible() ? desktopTab : page.locator('[data-mobile-tab="architecture"]')).click();
  await page.locator('#panel-architecture .pipeline-full > summary').click();
  const architecture = page.locator('olivie-overview-figure[kind="sdk-architecture"]');
  await architecture.locator('img').scrollIntoViewIfNeeded();
  await expect.poll(() => architecture.locator('img').evaluate(img => img.currentSrc)).toMatch(imagePath('sdk-architecture', 'ru'));
  await expect(architecture.locator('img')).toHaveAttribute('alt', /калибр|ожидаемую доходность/);
  await expect(architecture.locator('[data-source]')).toHaveAccessibleName('Исходный код SDK');
  await expect(architecture.locator('[data-source]')).toHaveAttribute('href', /tree\/main\/src\/trading_olivie$/);
  await expect(architecture.locator('[data-xl]')).toHaveAttribute('href', /book\.html\?lang=ru#xl$/);
  await expect(architecture.locator('img')).toHaveAttribute('alt', /реестру моделей.*Обучение, подбор, экспорт/);
  await page.locator('[data-olivie-language-picker] select').first().selectOption('en');
  await expect.poll(() => architecture.locator('img').evaluate(img => img.currentSrc)).toMatch(imagePath('sdk-architecture', 'en'));
  const studioTab = page.locator('#tab-btn-studio');
  await (await studioTab.isVisible() ? studioTab : page.locator('[data-mobile-tab="studio"]')).click();
  await expect(xl.locator('td').nth(2)).toHaveText('-0.4192');
  await expect(architecture.locator('[data-xl]')).toHaveAttribute('href', /book\.html\?lang=en#xl$/);
  await expect(figure.locator('details')).toHaveAttribute('open', '');
});
