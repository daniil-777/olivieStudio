import { expect, test as base } from '@playwright/test';

const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (response.url().startsWith(baseURL) && response.status() >= 400) {
        errors.push(response.status() + ' ' + response.url());
      }
    });
    await use(page);
    expect(errors, 'browser exceptions and missing assets in Multi-Agent Studio').toEqual([]);
  },
});

async function openAgentsTab(page, lang = 'en') {
  await page.goto(`index.html?lang=${lang}#agents`);
  await expect(page.locator('#panel-agents')).toBeVisible();
  await expect(page.locator('#agents-run-btn')).toBeVisible();
  await expect(page.locator('.agents-kpi-tile')).toHaveCount(6);
}

test('Multi-Agent Studio loads traces, runs Byzantine stress test, inspects spans/messages/tools/governance, and exports JSON', async ({ page }) => {
  await openAgentsTab(page, 'en');

  // Interactive topology SVG graph & node click updates inspector
  await expect(page.locator('.agents-graph-svg .agents-graph-node').first()).toBeVisible();
  await page.locator('.agents-graph-svg .agents-graph-node').first().click();
  await expect(page.locator('.agents-inspector-pre')).toContainText('"node"');

  // Switch to Byzantine 250x Outlier Quarantine preset and verify quarantine telemetry
  await page.locator('#agents-preset-select').selectOption('byzantine_stress_shield');
  await expect(page.locator('#panel-agents')).toContainText('byzantine');
  await expect(page.locator('.agents-kpi-tile').nth(3)).toContainText('0.00e+00');
  await expect(page.locator('.agents-kpi-tile').nth(4)).toContainText('PASS 4 / 4');

  // OTel Waterfall span click
  await page.locator('[data-agents-subtab="waterfall"]').click();
  await expect(page.locator('.agents-span-row').first()).toBeVisible();
  await page.locator('.agents-span-row').nth(1).click();
  await expect(page.locator('.agents-inspector-pre')).toContainText('"span_id"');

  // Message Bus filtering & payload inspection
  await page.locator('[data-agents-subtab="messages"]').click();
  await expect(page.locator('.agents-msg-card').first()).toBeVisible();
  await page.locator('.agents-msg-card').first().click();
  await expect(page.locator('.agents-inspector-pre')).toContainText('"envelope_id"');
  await page.locator('#agents-msg-search').fill('consensus');
  await expect(page.locator('.agents-msg-card').first()).toContainText('consensus');

  // Consensus & Specialists table shows quarantined fraction for rogue kramers_de_agent
  await page.locator('[data-agents-subtab="consensus"]').click();
  await expect(page.locator('.agents-table').first().locator('tbody tr')).toHaveCount(4);
  await expect(page.locator('.agents-table').first()).toContainText('kramers_de_agent');

  // Tool Calls inspector
  await page.locator('[data-agents-subtab="tools"]').click();
  await expect(page.locator('.agents-tool-card').first()).toBeVisible();
  await page.locator('.agents-tool-card').first().click();
  await expect(page.locator('.agents-inspector-pre')).toContainText('"tool_name"');

  // Governance Council & Claim Verification table
  await page.locator('[data-agents-subtab="governance"]').click();
  await expect(page.locator('.agents-council-card')).toHaveCount(4);
  await expect(page.locator('#panel-agents')).toContainText('PASS (0 violations)');

  // Export Trace JSON downloads valid structured trace
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('#agents-export-btn').click(),
  ]);
  expect(download.suggestedFilename()).toMatch(/^olivie-agent-trace-.*\.json$/);
  const stream = await download.createReadStream();
  const chunks = [];
  for await (const c of stream) chunks.push(c);
  const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  expect(parsed.audit_passed).toBe(true);
  expect(parsed.z2_swap_err).toBe(0);
  expect(parsed.spans.length).toBeGreaterThanOrEqual(8);

  // Zero horizontal overflow on both desktop and mobile viewports
  const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  expect(fits).toBe(true);
});

test('Multi-Agent Studio translates cleanly to Russian without horizontal overflow', async ({ page }) => {
  await openAgentsTab(page, 'ru');
  await expect(page.locator('#panel-agents')).toContainText('Мультиагентная студия и отладчик трасс');
  await expect(page.locator('#agents-run-btn')).toContainText('Запустить команду агентов');
  await page.locator('[data-agents-subtab="governance"]').click();
  await expect(page.locator('#panel-agents')).toContainText('ПРОЙДЕН (0 нарушений)');
  const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  expect(fits).toBe(true);
});
