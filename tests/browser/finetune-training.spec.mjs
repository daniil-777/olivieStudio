import { expect, test } from '@playwright/test';

test('training mode fills its field and the lab shows measured training loss in both languages', async ({ page }) => {
  await page.goto('./?lang=en#finetune');
  const lab = page.locator('#panel-finetune');
  await expect(lab).toBeVisible();
  const mode = lab.getByRole('combobox', { name: 'Training mode', exact: true });
  const approach = lab.locator('.ft-start-list');
  const [field, choices] = await Promise.all([mode.boundingBox(), approach.boundingBox()]);
  expect(field.y).toBeGreaterThanOrEqual(choices.y + choices.height);
  expect(Math.abs(field.width - choices.width)).toBeLessThan(2);
  expect(field.height).toBeGreaterThanOrEqual(44);
  const border = await mode.evaluate(el => ({
    width: parseFloat(getComputedStyle(el).borderTopWidth),
    color: getComputedStyle(el).borderTopColor,
    blue: getComputedStyle(document.querySelector('.ft-start-option')).borderTopColor,
  }));
  expect(border.width).toBeGreaterThanOrEqual(2);
  expect(border.color).toBe(border.blue);
  const scratch = lab.locator('[data-ft-initialization=zero]');
  await scratch.focus();
  await page.keyboard.press('Tab');
  await expect(mode).toBeFocused();
  await expect(lab.getByRole('heading', { name: 'Fit & Selection Diagnostics' })).toHaveCount(0);

  const panel = lab.locator('#ft-training-loss');
  const chart = panel.locator('#ft-loss-plot');
  const badge = lab.locator('#ft-exec-badge');
  const progress = lab.getByRole('progressbar');
  await expect(badge).toHaveText('Complete');
  await expect(panel).toContainText('Ridge regression solves');
  await expect(panel.locator('dt')).toHaveText(['Starting prior', 'Fitted coefficients']);
  await expect(chart).toBeHidden();
  const warmLosses = await page.evaluate(() => window.OlivieFinetuneUI.getState().trainingLoss.points.map(
    point => new Intl.NumberFormat('en-US', { maximumSignificantDigits: 5 }).format(point.loss)));
  await expect(panel.locator('dd')).toHaveText(warmLosses);
  await expect(lab.locator('#finetune-news-lab-card')).toBeVisible();
  await expect(progress).toHaveAccessibleName('Training progress');

  await scratch.click();
  await expect(panel).toBeHidden();
  await expect(progress).toHaveAttribute('aria-valuenow', '0');
  await lab.locator('#finetune-training-budget').selectOption('5000');
  await lab.locator('#run-finetune-btn').click();
  await expect(chart).toBeVisible();
  await expect(chart).toHaveAccessibleName(/optimizer updates/);
  await expect(badge).toHaveText('Training');
  const live = await page.evaluate(() => {
    const { trainingLoss, scratchRun } = window.OlivieFinetuneUI.getState();
    return {
      displayed: Number(document.getElementById('ft-fit-progress').getAttribute('aria-valuenow')),
      elapsed: Math.round(100 * scratchRun.elapsedMs / scratchRun.budgetMs),
      steps: trainingLoss.points.at(-1).step,
    };
  });
  expect(live.displayed).toBe(live.elapsed);
  expect(live.steps).toBeGreaterThan(0);
  await page.locator('[data-olivie-language-picker] select').selectOption('ru');
  await expect(panel).toContainText('Потери при обучении');
  await expect(chart).toHaveAccessibleName(/Шагов оптимизатора/);
  await expect(progress).toHaveAccessibleName('Ход обучения');
  await expect(badge).toHaveText('Готово', { timeout: 25_000 });
  const final = await page.evaluate(() => {
    const fit = window.OlivieFinetuneUI.getState().lastFinetuneResult;
    const points = fit.training_metrics.training_loss.points;
    const format = new Intl.NumberFormat('ru-RU', { maximumSignificantDigits: 5 });
    const steps = new Intl.NumberFormat('ru-RU');
    return {
      values: [format.format(points[0].loss), format.format(points.at(-1).loss), steps.format(fit.fit_work.optimizer_steps)],
      selected: steps.format(fit.fit_work.selected_step),
    };
  });
  await expect(panel.locator('dd')).toHaveText(final.values);
  await expect(panel.locator('#ft-loss-selected')).toContainText(final.selected);
  await expect(progress).toHaveAttribute('aria-valuenow', '100');
  const bounds = await panel.boundingBox();
  expect(bounds.x).toBeGreaterThanOrEqual(0);
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(page.viewportSize().width + 1);
  await lab.locator('#finetune-training-budget').selectOption('120000');
  await expect(panel).toBeHidden();
});
