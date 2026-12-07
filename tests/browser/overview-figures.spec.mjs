import { expect, test } from '@playwright/test';

test('the SDK architecture follows the locale and viewport', async ({ page }) => {
  await page.goto('./?lang=ru');
  await expect(page.locator('olivie-overview-figure[kind="scenario-pnl"]')).toHaveCount(0);
  const compact = await page.evaluate(() => matchMedia('(max-width: 740px)').matches);
  const imagePath = (name, locale) => new RegExp('/' + locale + '/' + name + (compact ? '-mobile' : '') + '\\.svg$');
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
  await expect(architecture.locator('[data-xl]')).toHaveAttribute('href', /book\.html\?lang=en#xl$/);
  await expect.poll(() => architecture.locator('img').evaluate(img => img.naturalWidth)).toBe(compact ? 394 : 1032);
});
