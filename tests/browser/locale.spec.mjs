import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

async function changeLanguage(page, value) {
  await page.locator('[data-olivie-language-picker] select').selectOption(value);
  await expect(page.locator('html')).toHaveAttribute('lang', value);
  await expect(page.locator('[data-olivie-language-picker] select')).toHaveAccessibleName(
    value === 'ru' ? 'Язык интерфейса' : 'Interface language'
  );
}

async function openTab(page, id) {
  const desktop = page.locator('#tab-btn-' + id);
  const button = await desktop.isVisible() ? desktop : page.locator('[data-mobile-tab="' + id + '"]');
  await button.click();
  await expect(page.locator('#panel-' + id)).toBeVisible();
}

test('changing language preserves a replay, user text and an active scratch fit', async ({ page }) => {
  await page.goto('./?lang=en');
  await expect(page.locator('#exec-state-badge')).toHaveText('Complete');
  await openTab(page, 'forecast');
  await page.locator('#forecast-text-input').fill('My input 123.45 — мой текст');
  await openTab(page, 'studio');
  const previous = await page.locator('#kpi-sum4').innerText();
  await page.evaluate(() => { window.__studioLanguageTest = 'same session'; });
  await changeLanguage(page, 'ru');
  await expect(page.locator('#exec-state-badge')).toHaveText('Готово');
  await expect(page.locator('#run-studio-btn')).toContainText('Запустить модель');
  await expect(page.locator('#exec-status-message')).toContainText('Сессия');
  await expect(page.locator('#kpi-sum4')).toHaveText(previous.replace('.', ','));
  await expect(page.locator('#forecast-text-input')).toHaveValue('My input 123.45 — мой текст');
  await expect(page.locator('#top-methods-book-link')).toHaveAttribute('href', /book\.html\?lang=ru/);
  await expect(page.locator('#scenario-kpi-grid .kpi-tag-blue')).toHaveText('Выбранный день');
  await openTab(page, 'benchmarks');
  await expect(page.locator('.honesty-disclosure-strip')).toContainText('26 ежемесячных сессий');
  await expect(page.locator('.honesty-disclosure-strip')).toContainText('1 февраля 2023 года');
  await expect(page.locator('#benchmarks-tbody .pnl-report-period').first()).toHaveText(/26 дней|Два дня/);
  await openTab(page, 'finetune');
  await page.locator('[data-ft-initialization="zero"]').click();
  await page.locator('#finetune-training-budget').selectOption('5000');
  await page.locator('#run-finetune-btn').click();
  await expect(page.locator('#ft-exec-badge')).toHaveText('Обучение');
  await changeLanguage(page, 'en');
  await expect(page.locator('#panel-finetune')).toBeVisible();
  await expect(page.locator('#finetune-training-budget')).toHaveValue('5000');
  await expect(page.locator('#ft-exec-badge')).toHaveText('Complete', { timeout: 30_000 });
  await expect(page.locator('#ft-fit-work')).toContainText('fit rows');
  expect(await page.evaluate(() => window.__studioLanguageTest)).toBe('same session');
  await changeLanguage(page, 'ru');
  await expect(page.locator('#ft-exec-badge')).toHaveText('Готово');
  await expect(page.locator('#ft-fit-work')).toContainText('Строк для обучения');
  await expect(page.locator('#ft-bundle-sha-badge')).toContainText(/[a-f0-9]{8}/);
  await openTab(page, 'studio');
  await expect(page.locator('#forecast-text-input')).toHaveValue('My input 123.45 — мой текст');
  await changeLanguage(page, 'en');
  await expect(page.locator('#kpi-sum4')).toHaveText(previous);
});

async function csv(page) {
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#download').click()]);
  return [download.suggestedFilename(), await readFile(await download.path(), 'utf8')];
}

test('secondary market lab and the fifty-method guide use the same language', async ({ page }) => {
  await page.goto('lab/?lang=en');
  await page.locator('#regime').selectOption('range');
  await page.locator('#policy').selectOption('band');
  await page.locator('#seed').fill('119');
  await page.locator('#settings button').click();
  const english = await csv(page);
  await changeLanguage(page, 'ru');
  await expect(page.locator('h1')).toHaveText('Рыночная лаборатория');
  await expect(page.locator('#status')).toContainText('Зерно генератора 119');
  await expect(page.locator('#regime')).toHaveValue('range');
  await page.locator('#series').selectOption('positions');
  await expect(page.locator('#chart')).toHaveAccessibleName(/Позиция.*от.*до.*CSV/);
  expect(await csv(page)).toEqual(english);
  const fits = await page.evaluate(() => {
    const picker = document.querySelector('[data-olivie-language-picker] select').getBoundingClientRect();
    return picker.right <= innerWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1;
  });
  expect(fits).toBe(true);
  await page.getByRole('link', { name: 'Справочник методов' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('#method-list article')).toHaveCount(50);
  await page.locator('#query').fill('гребневая');
  await expect(page.locator('#method-list article:visible')).toHaveCount(1);
  await expect(page.locator('#match-count')).toHaveText('Показано методов — 1 из 50');
  await page.goto('lab/book.html?lang=en#ridge');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('#ridge')).toContainText('Ridge regression');
  expect(new URL(page.url()).hash).toEqual('#ridge');
});

test('Russian architecture labels fit their diagram and model lookups preserve the equation', async ({ page }) => {
  await page.goto('./?lang=ru');
  await expect(page.getByRole('combobox', {name:'Рекомендуемая модель'})).toHaveValue('auto_best');
  await expect(page.locator('#selection-rationale-text')).toHaveCount(0);
  await openTab(page, 'architecture');
  const diagram = page.locator('.arch-pipeline-svg');
  await expect(diagram).toHaveAccessibleName('Схема архитектуры быстрого сервера Olivie');
  const overflowing = await diagram.evaluate(svg => {
    let right = 0;
    const labels = [];
    for (const node of svg.children) {
      if (node.tagName === 'rect') right = Number(node.getAttribute('x')) + Number(node.getAttribute('width'));
      if (node.tagName === 'text') {
        const box = node.getBBox();
        if (box.x + box.width > right) labels.push(node.textContent);
      }
    }
    return labels;
  });
  expect(overflowing).toEqual([]);
  await openTab(page, 'benchmarks');
  const search = page.locator('#benchmark-search-input');
  await search.fill('эталон');
  const row = page.locator('#benchmarks-tbody tr[data-row-id]').first();
  await expect(row).toBeVisible();
  await row.locator('.arch-pill-btn').click();
  const modal = page.locator('#caveat-dialog-body');
  await expect(modal).toBeVisible();
  await expect(modal).toContainText('Источники метода');
  await expect(modal.locator('.modal-stage-title').first()).toContainText(/[А-Яа-я]/);
  const equation = await modal.locator('.modal-equation-box').textContent();
  const destination = modal.locator('#modal-open-book-chapter-link');
  await expect.poll(() => destination.evaluate(link => new URL(link.href).searchParams.get('lang'))).toBe('ru');
  const url = new URL(await destination.evaluate(link => link.href));
  expect(url.pathname).toMatch(/\/book\.html$/);
  expect(url.searchParams.get('method')).toBe(await row.getAttribute('data-row-id'));
  expect(url.hash).toMatch(/^#[a-z0-9-]+$/);
  await page.evaluate(() => window.OlivieI18n.setLocale('en'));
  await expect(modal).toContainText('Method Provenance Notes');
  await expect(modal.locator('.modal-equation-box')).toHaveText(equation);
  await expect(search).toHaveValue('эталон');
});
