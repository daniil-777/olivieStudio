import { expect, test } from '@playwright/test';

async function downloadReport(page) {
  const pending = page.waitForEvent('download');
  await page.locator('#opt-download').click();
  const stream = await (await pending).createReadStream();
  const chunks = [];
  for await (const chunk of stream) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

test('the account selector ranks comparable methods and keeps later sessions separate', async ({ page }) => {
  await page.goto('index.html?lang=en#optimizer');
  await page.locator('#opt-submit').click();
  await expect(page.locator('#opt-results h2')).toContainText('MoodTrajectoryHJB');
  const report = await downloadReport(page);
  expect(report.winner).toBe('dv_4_ablate_no_toxic_hurdle');
  expect(report.ranked).toHaveLength(27);
  expect(report.later).toHaveLength(14);
  expect(report.config.scenarios).toHaveLength(4);
  expect(report.adaptive.history.length).toBeGreaterThan(0);
  expect(report.adaptive.history.every(point => point.asOf < point.day)).toBe(true);

  await page.locator('#opt-calendar').selectOption('task');
  await expect(page.locator('#opt-results h2')).toHaveCount(0);
  for (const checkbox of await page.locator('[name="opt-sc"]').all()) await checkbox.uncheck();
  await page.locator('#opt-submit').click();
  await expect(page.locator('#opt-status')).toContainText('at least one');
});

test('the forecast grid filters real trials and retains its selection when the language changes', async ({ page }) => {
  await page.goto('index.html?lang=en#optimizer');
  await page.locator('[data-opt-mode="forecasts"]').click();
  await page.locator('#opt-family').selectOption('static');
  await page.locator('#opt-bank').selectOption('flow');
  await page.locator('#opt-horizon').selectOption('15');
  await page.locator('#opt-submit').click();
  await expect(page.locator('#opt-results h2')).toContainText('Static ridge regression');
  await expect(page.locator('#opt-results')).toContainText('Compared 2 settings');

  await page.locator('[data-olivie-language-picker] select').first().selectOption('ru');
  await expect(page.locator('#opt-results h2')).toContainText('Статическая гребневая регрессия');
  await expect(page.locator('#opt-bank')).toHaveValue('flow');
  await page.locator('[data-opt-mode="native"]').click();
  await expect(page.locator('#opt-connect')).toBeVisible();
  await expect(page.locator('#opt-submit')).toBeDisabled();
});
