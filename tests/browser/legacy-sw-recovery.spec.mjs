import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';

const BUILD_DIR = fileURLToPath(new URL('../../build/olivieStudio/', import.meta.url));
const LEGACY_WORKER_PATH = fileURLToPath(new URL('../../access/worker.js', import.meta.url));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.pdf': 'application/pdf',
};

const MOCK_LEGACY_CONFIG = {
  release: 'legacy-v310-retired',
  salt: 'AAAAAAAAAAAAAAAAAAAAAA==',
  iterations: 1,
  proof: 'AAAAAAAAAAAAAAAAAAAAAA==',
  paths: [
    'index.html',
    'docs.html',
    'book.html',
    'static/styles.css',
    'static/app.js',
    'static/text-scale.js',
    'static/engine-worker.js',
    'static/docs.css',
    'static/docs-app.js',
  ],
};

test('returning visitor with zombie legacy access-worker.js auto-recovers to styled v3.2.0 Studio', async ({ page }) => {
  const legacyWorkerTemplate = await readFile(LEGACY_WORKER_PATH, 'utf8');
  const legacyWorkerSource = legacyWorkerTemplate.replace(
    '/* RELEASE_CONFIG */ null',
    JSON.stringify(MOCK_LEGACY_CONFIG)
  );

  let legacyMode = true;
  const server = http.createServer(async (req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    if (!reqUrl.pathname.startsWith('/olivieStudio/')) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const rel = reqUrl.pathname.slice('/olivieStudio/'.length);

    if (legacyMode && rel === 'install-legacy.html') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(`<!doctype html><html><head><meta charset="utf-8"></head><body>
        <script>
          window.__legacyReady = (async () => {
            const reg = await navigator.serviceWorker.register('./access-worker.js', { scope: './' });
            await navigator.serviceWorker.ready;
            if (!navigator.serviceWorker.controller) {
              await new Promise(resolve => {
                navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true });
                if (navigator.serviceWorker.controller) resolve();
              });
            }
            return reg.scope;
          })();
        </script>
      </body></html>`);
      return;
    }

    if (legacyMode && rel === 'access-worker.js') {
      res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(legacyWorkerSource);
      return;
    }

    const mapped = (!rel || rel.endsWith('/')) ? rel + 'index.html' : rel;
    const safeRel = normalize(mapped).replace(/^(\.\.(\/|\\|$))+/, '');
    const fullPath = join(BUILD_DIR, safeRel);
    try {
      const body = await readFile(fullPath);
      const mime = MIME[extname(fullPath).toLowerCase()] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': 'no-store' });
      res.end(body);
    } catch {
      res.writeHead(404, { 'Cache-Control': 'no-store' });
      res.end('Not found');
    }
  });

  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const origin = `http://127.0.0.1:${port}`;

  try {
    // Phase 1: Install the REAL legacy signed-out access-worker.js and prove it blocks CSS with 401.
    await page.goto(`${origin}/olivieStudio/install-legacy.html`);
    await page.evaluate(() => window.__legacyReady);
    const blockedCssStatus = await page.evaluate(async () => {
      const resp = await fetch('./static/styles.css', { cache: 'no-store' });
      return resp.status;
    });
    expect(blockedCssStatus, 'signed-out legacy access-worker.js reproduces the 401 CSS block').toBe(401);

    // Phase 2: Switch server to the new open-access v3.2.0 build (with cleanup worker + inline script).
    legacyMode = false;

    const cssStatuses = [];
    page.on('response', response => {
      if (response.url().endsWith('/olivieStudio/static/styles.css')) {
        cssStatuses.push(response.status());
      }
    });

    await page.goto(`${origin}/olivieStudio/`);

    // Returning visitor must automatically self-heal without manual reload/cache clear.
    await expect(page.locator('#app-version-chip')).toHaveText('v3.2.0', { timeout: 20_000 });
    await expect(page.locator('#engine-status-text')).toContainText('WebWorker', { timeout: 20_000 });
    await expect(page.locator('#exec-state-badge')).toHaveText('Complete', { timeout: 20_000 });

    // Legacy access-worker.js must be completely evicted (0 registrations).
    await expect.poll(async () => page.evaluate(async () => {
      const regs = await navigator.serviceWorker.getRegistrations();
      return regs.length;
    })).toBe(0);

    // Real Material 3 CSS must be loaded (HTTP 200) and applied to .top-app-bar.
    expect(cssStatuses).toContain(200);
    const styleCheck = await page.evaluate(() => {
      const bar = document.querySelector('.top-app-bar');
      const cs = bar ? getComputedStyle(bar) : null;
      const hasStylesCss = Array.from(document.styleSheets).some(s => (s.href || '').includes('styles.css'));
      return {
        hasStylesCss,
        bg: cs ? cs.backgroundColor : '',
        borderBottom: cs ? cs.borderBottomStyle : '',
        bodyBg: getComputedStyle(document.body).backgroundColor,
      };
    });
    expect(styleCheck.hasStylesCss).toBe(true);
    expect(styleCheck.bg).not.toBe('rgba(0, 0, 0, 0)');
    expect(styleCheck.borderBottom).toBe('solid');
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
