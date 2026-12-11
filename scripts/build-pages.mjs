import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Match the repository subpath used by GitHub Pages when serving this build locally.
const output = new URL('../build/olivieStudio/', import.meta.url);
const outputDir = fileURLToPath(output);

// Layer 1: Self-destructing cleanup Service Worker replacing the retired password-gate worker.
// Intentionally registers NO fetch listener so it never intercepts or blocks any asset.
const SELF_DESTRUCT_ACCESS_WORKER = `/* Self-destructing cleanup worker replacing the retired Olivie Studio password-gate Service Worker.
 * Intentionally registers NO fetch listener so it never intercepts or blocks any asset. */
'use strict';

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    try {
      const scopePath = new URL(self.registration.scope).pathname;
      if (typeof indexedDB !== 'undefined' && typeof indexedDB.deleteDatabase === 'function') {
        await new Promise(resolve => {
          const req = indexedDB.deleteDatabase('olivie-access:' + scopePath);
          req.onsuccess = req.onerror = req.onblocked = () => resolve();
        });
      }
    } catch (_err) {}
    try {
      if (typeof caches !== 'undefined' && typeof caches.keys === 'function') {
        const names = await caches.keys();
        await Promise.all(names.map(name => caches.delete(name)));
      }
    } catch (_err) {}
    let windowClients = [];
    try {
      await self.clients.claim();
      windowClients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    } catch (_err) {}
    try {
      await self.registration.unregister();
    } catch (_err) {}
    for (const client of windowClients) {
      try {
        if (typeof client.navigate === 'function') await client.navigate(client.url);
      } catch (_err) {}
    }
  })());
});
`;

// Layer 2: Inline head script (never intercepted by a legacy Service Worker) that immediately
// evicts any lingering access-worker.js registration and reloads once for returning visitors.
// For brand-new visitors with no access-worker.js registered, this is a zero-cost no-op.
export const LEGACY_SW_CLEANUP_SNIPPET =
  '\n  <script data-olivie-legacy-sw-cleanup="v320">' +
  '(function(){try{if(!("serviceWorker"in navigator)||typeof navigator.serviceWorker.getRegistrations!=="function")return;' +
  'navigator.serviceWorker.getRegistrations().then(function(regs){' +
  'var legacy=regs.filter(function(r){return [r.active,r.waiting,r.installing].some(function(w){return w&&typeof w.scriptURL==="string"&&w.scriptURL.indexOf("access-worker.js")!==-1;});});' +
  'if(!legacy.length)return;' +
  'var scopes=legacy.map(function(r){try{return new URL(r.scope).pathname;}catch(_e){return "";}}).filter(Boolean);' +
  'Promise.all(legacy.map(function(r){return r.unregister().catch(function(){return false;});})).then(function(){' +
  'scopes.forEach(function(p){try{if(typeof indexedDB!=="undefined")indexedDB.deleteDatabase("olivie-access:"+p);}catch(_e){}});' +
  'try{if(typeof caches!=="undefined"&&typeof caches.keys==="function"){caches.keys().then(function(ks){ks.forEach(function(k){caches.delete(k);});});}}catch(_e){}' +
  'try{if(!sessionStorage.getItem("olivie_legacy_sw_cleared_v320")){sessionStorage.setItem("olivie_legacy_sw_cleared_v320","1");location.reload();}}catch(_e){location.reload();}' +
  '});}).catch(function(){});}catch(_e){}})();</script>';

function injectLegacySwCleanup(html) {
  if (html.includes('data-olivie-legacy-sw-cleanup')) return html;
  const charsetRe = /<meta\s+charset=["']?[^"'>]+["']?\s*\/?>/i;
  if (charsetRe.test(html)) {
    return html.replace(charsetRe, match => match + LEGACY_SW_CLEANUP_SNIPPET);
  }
  const headRe = /<head[^>]*>/i;
  if (headRe.test(html)) {
    return html.replace(headRe, match => match + LEGACY_SW_CLEANUP_SNIPPET);
  }
  return LEGACY_SW_CLEANUP_SNIPPET + html;
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(new URL('../site/', import.meta.url), output, { recursive: true });
await cp(new URL('../public-demo/', import.meta.url), new URL('lab/', output), { recursive: true });

// Ensure .nojekyll exists for GitHub Pages static delivery.
await writeFile(new URL('.nojekyll', output), '');

// Emit self-destructing cleanup access-worker.js at the root scope (/olivieStudio/access-worker.js).
await writeFile(new URL('access-worker.js', output), SELF_DESTRUCT_ACCESS_WORKER, 'utf8');

// Inject inline legacy-SW cleanup script into every built HTML page.
for (const entry of await readdir(outputDir, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.toLowerCase().endsWith('.html')) continue;
  const fullPath = join(entry.parentPath, entry.name);
  const raw = await readFile(fullPath, 'utf8');
  await writeFile(fullPath, injectLegacySwCleanup(raw), 'utf8');
}
