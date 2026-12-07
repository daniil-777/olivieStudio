import { expect, test } from '@playwright/test';

const switchLanguage = (page, locale) => page.locator('[data-olivie-language-picker] select').first().selectOption(locale);

// Poll just the emitted edition state. Serializing the whole 50-card <html> subtree
// for Playwright's intermediate element previews stalls the Firefox rendering thread.
const expectEdition = (page, locale) => expect.poll(
  () => page.evaluate(() => document.documentElement.dataset.bookLanguage)
).toBe(locale);

async function figureBox(image) {
  return image.evaluate(async img => {
    if (!img.complete) await img.decode();
    return {
      reserved: [Number(img.getAttribute('width')), Number(img.getAttribute('height'))],
      natural: [img.naturalWidth, img.naturalHeight],
    };
  });
}

test('the Russian edition preserves a shared card link, its equations, and open questions', async ({ page }) => {
  await page.goto('book.html?lang=en#ridge');
  const card = page.locator('article#ridge');
  const title = card.locator('h2, h3').first();
  const englishTitle = await title.innerText();
  const equation = card.locator('.math-eq-scroll .math-display').first();
  const englishEquation = await equation.innerHTML();
  const question = card.locator('.js-qa-toggle').first();
  await question.click();
  await switchLanguage(page, 'ru');
  await expectEdition(page, 'ru');
  await expect(title).toContainText('Гребневая регрессия');
  expect(await equation.innerHTML()).toBe(englishEquation);
  await expect(card.locator('.js-qa-toggle').first()).toHaveAttribute('aria-expanded', 'true');
  await expect(card.locator('.js-qa-answer').first()).toContainText(/[А-Яа-я]/);
  const artboard = card.locator('.diagram-artboard').first();
  const figure = artboard.locator('.diagram-canvas-btn img');
  await figure.scrollIntoViewIfNeeded();
  const russianBox = await figureBox(figure);
  expect(russianBox.reserved).toEqual(russianBox.natural);
  await expect(page.locator('article.model-card')).toHaveCount(50);
  await expect(page).toHaveURL(/#ridge$/);

  await artboard.locator('.js-zoom-trigger').first().click();
  const image = page.locator('#lightbox-svg-img');
  await expect(image).toHaveAttribute('src', /book_cards\/ru\/ridge\.svg$/);
  await expect.poll(() => image.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await page.locator('#lightbox-close-btn').click();
  await switchLanguage(page, 'en');
  await expectEdition(page, 'en');
  await expect(title).toHaveText(englishTitle);
  await figure.scrollIntoViewIfNeeded();
  const englishBox = await figureBox(figure);
  expect(englishBox.reserved).toEqual(englishBox.natural);
  await expect(card.locator('.js-qa-toggle').first()).toHaveAttribute('aria-expanded', 'true');
});

test('a direct Russian link opens the complete evidence tables and searches the translated methods', async ({ page }) => {
  await page.goto('book.html?lang=ru#chapter-g0-master-playbook-tables');
  await expectEdition(page, 'ru');
  const chapter = page.locator('#chapter-g0-master-playbook-tables');
  const worked = chapter.locator('#playbook-worked-tbody tr');
  const failed = chapter.locator('#playbook-failed-tbody tr');
  await expect(worked).toHaveCount(28);
  await expect(failed).toHaveCount(20);
  await expect(worked.first()).toContainText('гребневой регрессии');
  const input = chapter.locator('#playbook-keyword-input');
  await input.fill('гребневой');
  await expect(chapter.locator('#playbook-worked-tbody tr:visible').first()).toContainText('регрессии');
  await expect.poll(() => chapter.locator('#playbook-worked-tbody tr:visible').count()).toBeLessThan(28);
});

test('Russian general chapters, question controls and evidence filters follow reader navigation', async ({ page }) => {
  const chapters = ['chapter-g0-master-playbook-tables', 'chapter-g1-what-worked-math', 'chapter-g2-algorithms-and-nns'];
  await page.goto('book.html?lang=ru#' + chapters[0]);
  await expectEdition(page, 'ru');
  const evidence = page.locator('#' + chapters[0]);
  const domain = evidence.getByRole('button', { name: /Математика и симметрия/ });
  await domain.click();
  await expect(domain).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(() => evidence.locator('tr.playbook-row:visible').count()).toBe(7);
  await expect(evidence.locator('#playbook-filter-status')).toContainText(/[А-Яа-я]/);
  for (let i = 1; i < chapters.length; i += 1) {
    const previous = page.locator('#' + chapters[i - 1]);
    const link = previous.locator('a[href="#' + chapters[i] + '"]').last();
    await expect(link).toHaveText(/[А-Яа-я]/);
    await link.click();
    await expect(page).toHaveURL(new RegExp('#' + chapters[i] + '$'));
  }
  const current = page.locator('#' + chapters[2]);
  const question = current.locator('.qa-card').first();
  await expect(question.locator('.qa-q-badge')).toHaveText('Вопрос 1');
  await question.locator('.js-qa-toggle').click();
  await expect(question.locator('.js-qa-answer')).toBeVisible();
  await expect(question.locator('.js-qa-answer')).toContainText(/[А-Яа-я]/);
  await page.goBack();
  await expect(page).toHaveURL(new RegExp('#' + chapters[1] + '$'));
  await page.goForward();
  await expect(page).toHaveURL(new RegExp('#' + chapters[2] + '$'));
  await expect(question.locator('.js-qa-toggle')).toHaveAttribute('aria-expanded', 'true');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});
test('the Foundations package map stays open when readers switch editions', async ({ page }) => {
  await page.goto('book.html?lang=en#chapter-0-foundations');
  const map = page.locator('#chapter-0-foundations .book-library-map');
  await map.locator(':scope > summary').click();
  const pipeline = map.locator('olivie-library-pipeline');
  await pipeline.locator('[data-stage="policy"]').click();
  await expect(pipeline.locator('[data-stage="policy"]')).toHaveAttribute('aria-selected', 'true');
  await pipeline.locator('.pipeline-full > summary').click();
  const figure = map.locator('olivie-overview-figure[kind="sdk-architecture"] img');
  await figure.scrollIntoViewIfNeeded();
  await expect.poll(() => figure.evaluate(img => img.currentSrc)).toMatch(/\/en\/sdk-architecture(?:-mobile)?\.svg$/);
  await page.locator('[data-olivie-language-picker] select').selectOption('ru');
  await expect(map.locator(':scope > summary')).toHaveText('Как устроена библиотека tradingOlivie');
  await expect(pipeline.locator('[data-stage="policy"]')).toHaveAttribute('aria-selected', 'true');
  await expect(pipeline.locator('.pipeline-full')).toHaveAttribute('open', '');
  await expect(map).toHaveAttribute('open', '');
  await expect.poll(() => figure.evaluate(img => img.currentSrc)).toMatch(/\/ru\/sdk-architecture(?:-mobile)?\.svg$/);
});
