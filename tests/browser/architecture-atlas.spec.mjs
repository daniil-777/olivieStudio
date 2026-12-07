import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

const staticRoot = new URL('../../site/static/', import.meta.url);
const index = JSON.parse(await readFile(new URL('media/method-atlas/index.json', staticRoot)));
const id = 'lb1d_adi_prony';
const diagram = index.methods[id];

async function expectReservedDimensions(figure) {
  const image = figure.locator('img');
  await image.scrollIntoViewIfNeeded();
  const size = await image.evaluate(async img => {
    await img.decode();
    return {
      reserved: [Number(img.getAttribute('width')), Number(img.getAttribute('height'))],
      natural: [img.naturalWidth, img.naturalHeight],
    };
  });
  expect(size.natural[0]).toBeGreaterThan(600);
  expect(size.reserved).toEqual(size.natural);
}

test('the atlas opens the exact variant, switches edition, and shows a scalable diagram', async ({ page }) => {
  const data = JSON.parse(await readFile(new URL('locales/ru/book.json', staticRoot)));
  const slug = data.method_variants[id].slug;
  await page.goto('book.html?lang=en&method=' + id + '#' + slug);
  const figure = page.locator('article#' + slug + ' olivie-book-atlas figure');
  await expect(figure).toHaveAttribute('data-diagram', diagram);
  await expect(figure.locator('figcaption strong')).toHaveText(index.diagrams[diagram].title[0]);
  await expectReservedDimensions(figure);
  await expect(figure.getByRole('link', { name: 'ADIPronyModel' })).toBeVisible();
  await page.locator('[data-olivie-language-picker] select').selectOption('ru');
  await expect(figure.locator('img')).toHaveAttribute('src', new RegExp('/ru/' + diagram + '\\.svg$'));
  await expect(figure.locator('figcaption strong')).toHaveText(index.diagrams[diagram].title[1]);
  await expectReservedDimensions(figure);
  await figure.getByRole('button').click();
  const modalImage = page.locator('#lightbox-svg-img');
  await expect(modalImage).toBeVisible();
  await expect(modalImage).toHaveAttribute('src', new RegExp('/ru/' + diagram + '\\.svg$'));
  if (await page.evaluate(() => innerWidth <= 740)) {
    await expect.poll(() => modalImage.evaluate(img => img.getBoundingClientRect().width)).toBeGreaterThanOrEqual(1200);
  }
});

test('the book can open every SDK architecture directly and retain the selected model across languages', async ({ page }) => {
  const target = index.sdk_models.kramers_langevin_de;
  await page.goto('book.html?lang=en&architecture=' + target + '#chapter-0-foundations');
  const gallery = page.locator('olivie-book-atlas[browse]');
  const select = gallery.getByRole('combobox');
  await expect(select).toHaveValue(target);
  const offered = await select.locator('option').evaluateAll(options => options.map(option => option.value));
  expect(new Set(offered)).toEqual(new Set(Object.keys(index.diagrams)));
  await select.selectOption(index.sdk_models.z2_antisym_gbdt);
  await expect(gallery.locator('figure')).toHaveAttribute('data-diagram', index.sdk_models.z2_antisym_gbdt);
  await page.locator('[data-olivie-language-picker] select').selectOption('ru');
  await expect(select).toHaveValue(index.sdk_models.z2_antisym_gbdt);
  await expect(select).toHaveAccessibleName('Выберите схему');
  await expect(gallery.locator('img')).toHaveAttribute('src', /\/ru\/sdk-z2-antisym-gbdt\.svg$/);
  await expectReservedDimensions(gallery.locator('figure'));
});
