import { expect, test } from '@playwright/test';

const user = process.env.STUDIO_ACCESS_USER || 'trading';
const password = process.env.STUDIO_ACCESS_PASSWORD;
if (!password) throw new Error('Set STUDIO_ACCESS_PASSWORD for the protected browser tests.');

async function enter(page, username = user, secret = password) {
  await page.locator('#username').fill(username);
  await page.locator('#password').fill(secret);
  await page.locator('#submit').click();
}

test('direct links require the login and data and code are absent from the public origin', async ({ page, request }) => {
  for (const path of ['./', 'index.html#finetune', 'book.html?lang=ru#xl', 'lab/', 'lab/book.html', 'static/index.html', 'static/book.html']) {
    await page.goto(path);
    await expect(page.locator('#sign-in')).toBeVisible();
    await expect(page.locator('#panel-studio, #book-main-stream')).toHaveCount(0);
  }
  for (const path of ['static/app.js', 'static/data/benchmarks.json', 'static/locales/ru/book.json', 'lab/market.mjs']) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
  const status = await page.evaluate(async () => (await fetch('../static/data/models.json')).status);
  expect([401, 404]).toContain(status);
});

test('sign-in rejects incorrect credentials and preserves a Russian book deep link and session', async ({ page }, info) => {
  await page.goto('book.html?lang=ru#xl');
  await expect(page.getByRole('heading', { name: 'Вход в студию' })).toBeVisible();
  await expect(page.locator('#submit')).toBeEnabled();
  await info.attach('Olivie sign-in', { body: await page.screenshot(), contentType: 'image/png' });
  await enter(page, 'incorrect-account');
  await expect(page.getByRole('alert')).toHaveText('Неверный логин или пароль.');
  await enter(page, user, 'incorrect-password');
  await expect(page.locator('#password')).toBeFocused();
  await enter(page);
  await expect(page.locator('article.model-card')).toHaveCount(50);
  await expect(page.locator('article#xl')).toBeInViewport();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await page.reload();
  await expect(page.locator('#studio-sign-out')).toHaveAccessibleName('Выйти');
  await expect(page.locator('article.model-card')).toHaveCount(50);
  const figure = page.locator('article#xl .diagram-canvas-btn img').first();
  await figure.scrollIntoViewIfNeeded();
  await expect.poll(() => figure.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
});

test('the signed-in worker runs a replay and training choices, and sign-out closes both tabs', async ({ page, context }, info) => {
  await page.goto('index.html?lang=en#studio');
  await enter(page);
  await expect(page.locator('#exec-state-badge')).toHaveText('Complete');
  await expect(page.locator('#kpi-base')).toContainText('BTC');
  const ranks = page.locator('#studio-overall-tbody > tr');
  await expect(ranks).toHaveCount(95);
  await expect(ranks.first().locator('td').first()).toHaveText('1');
  await page.locator('[data-studio-scope="top15"]').click();
  await expect(ranks).toHaveCount(15);
  await expect(page.locator('#studio-overall-count-pill')).toHaveText('Top 15');
  await page.locator('[data-studio-scope="all"]').click();
  await expect(ranks).toHaveCount(95);
  await page.locator('[data-studio-sort="name"]').click();
  await expect(ranks.first().locator('td').first()).toHaveText('1');
  await page.goto('index.html?lang=en#finetune');
  const choices = page.locator('.ft-start-list > li');
  await expect(choices).toHaveCount(2);
  const first = choices.first().locator('button');
  const second = choices.last().locator('button');
  await expect(first).toHaveAccessibleName(/Fine-tune from a prior/);
  await expect(first).toHaveAttribute('aria-pressed', 'true');
  await second.click();
  await expect(second).toHaveAttribute('aria-pressed', 'true');
  await expect(first).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByLabel('Training mode', {exact: true})).toHaveValue('1_single_day');
  await expect(page.locator('#finetune-mode-select option')).toHaveCount(4);
  await expect(page.locator('#finetune-news-lab-card')).toBeHidden();
  await expect(page.locator('#finetune-training-budget')).toHaveValue('120000');
  for (const option of [first, second]) await expect(option).toHaveCSS('border-top-color', 'rgb(26, 115, 232)');
  const a = await first.boundingBox();
  const b = await second.boundingBox();
  expect(b.y).toBeGreaterThanOrEqual(a.y + a.height);
  await info.attach('Outlined training choices', { body: await page.locator('#finetune-modes-card').screenshot(), contentType: 'image/png' });
  await page.locator('#finetune-training-budget').selectOption('5000');
  await page.locator('#run-finetune-btn').click();
  await expect(page.locator('#ft-exec-badge')).toHaveText('Complete', { timeout: 30_000 });
  await expect(page.locator('#ft-fit-work')).toContainText('Float64 momentum SGD');
  await first.click();
  await expect(page.locator('#ft-scratch-options')).toBeHidden();
  const other = await context.newPage();
  await other.goto('static/index.html?lang=en#optimizer');
  await expect(other).toHaveURL(/\/olivieStudio\/index\.html\?lang=en#optimizer$/);
  await expect(other.locator('#panel-optimizer')).toBeVisible();
  await other.goto('lab/');
  await expect(other.locator('#accounts tr')).toHaveCount(4);
  await other.getByRole('navigation').getByText('Method guide').click();
  await expect(other.locator('#method-list article')).toHaveCount(50);
  await expect(other.locator('#studio-sign-out')).toBeVisible();
  await other.locator('#studio-sign-out').click();
  await expect(other.locator('#sign-in')).toBeVisible();
  await expect(page.locator('#sign-in')).toBeVisible();
  await page.goBack();
  await expect(page.locator('#sign-in')).toBeVisible();
});
