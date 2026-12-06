/* The build supplies a fresh salt, credential proof, and encrypted asset
 * directory for every deployment. The password is never sent to the host. */
const config = /* RELEASE_CONFIG */ null;
const scope = self.registration.scope;
const root = new URL(scope);
const paths = new Set(config.paths);
const utf8 = new TextEncoder();
const bytes = value => Uint8Array.from(atob(value), character => character.charCodeAt(0));
const types = {
  html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8',
  js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8',
  json: 'application/json', svg: 'image/svg+xml', png: 'image/png',
};
const lifetime = 8 * 60 * 60 * 1000;

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

let dbPromise;
function database() {
  if (!dbPromise) dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open('olivie-access:' + root.pathname, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('session');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => { dbPromise = undefined; reject(request.error); };
  });
  return dbPromise;
}

async function sessionRecord(mode, action) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('session', mode);
    const request = action(tx.objectStore('session'));
    tx.oncomplete = () => resolve(request.result);
    tx.onabort = () => reject(tx.error || new Error('Session storage is unavailable.'));
  });
}

let saved;
async function session() {
  saved ??= sessionRecord('readonly', store => store.get('active')).catch(error => {
    saved = undefined;
    throw error;
  });
  const record = await saved;
  return record?.release === config.release && record.expires > Date.now() ? record : null;
}

function decrypt(key, path, data) {
  return crypto.subtle.decrypt({
    name: 'AES-GCM', iv: data.subarray(0, 12), additionalData: utf8.encode(path),
  }, key, data.subarray(12));
}

async function signIn(username, password) {
  const material = await crypto.subtle.importKey('raw', utf8.encode(JSON.stringify([username, password])),
    'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({
    name: 'PBKDF2', salt: bytes(config.salt), iterations: config.iterations, hash: 'SHA-256',
  }, material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  try {
    await decrypt(key, 'studio-access', bytes(config.proof));
  } catch (error) {
    if (error.name === 'OperationError') return { error: 'credentials' };
    throw error;
  }
  const record = { release: config.release, expires: Date.now() + lifetime, key };
  await sessionRecord('readwrite', store => store.put(record, 'active'));
  saved = Promise.resolve(record);
  return { expires: record.expires };
}

async function signOut() {
  await sessionRecord('readwrite', store => store.delete('active'));
  saved = Promise.resolve(null);
  for (const client of await self.clients.matchAll({ type: 'window' })) {
    if (client.url.startsWith(scope)) client.postMessage({ type: 'olivie-signed-out' });
  }
  return {};
}

// Serialize sign-in and sign-out so a slow derivation cannot reinstate a
// session after the user has signed out in another tab.
let pending = Promise.resolve();
self.addEventListener('message', event => {
  const port = event.ports[0];
  if (!port || !event.source?.url?.startsWith(scope)) return;
  const { action, username, password } = event.data || {};
  pending = pending.then(async () => {
    if (action === 'sign-in') return signIn(username, password);
    if (action === 'sign-out') return signOut();
    if (action === 'status') return { expires: (await session())?.expires || 0 };
    return { error: 'unsupported' };
  }).then(result => port.postMessage(result), () => port.postMessage({ error: 'unavailable' }));
  event.waitUntil(pending);
});

async function serve(request, path) {
  const record = await session().catch(() => null);
  if (!record) {
    if (path.endsWith('.html')) return fetch(request, { cache: 'no-store' });
    return new Response(null, { status: 401, headers: { 'Cache-Control': 'no-store' } });
  }
  // Old exported /static/*.html links use the canonical document asset base.
  if (request.mode === 'navigate' && (path === 'static/index.html' || path === 'static/book.html')) {
    const destination = new URL(path.slice(7), root);
    destination.search = new URL(request.url).search;
    return Response.redirect(destination);
  }
  const resource = await fetch(new URL('vault/' + config.release + '/' + path + '.bin', root));
  if (!resource.ok) {
    // A visitor with an old worker may arrive during a new deployment.
    if (resource.status === 404 && request.mode === 'navigate') {
      await signOut();
      await self.registration.update().catch(() => {});
      return fetch(request, { cache: 'no-store' });
    }
    return new Response(null, { status: resource.status });
  }
  const decrypted = await decrypt(record.key, path, new Uint8Array(await resource.arrayBuffer()));
  const body = request.method === 'HEAD' ? null : new Blob([decrypted]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(body, { headers: {
    'Content-Type': types[path.split('.').pop()] || 'application/octet-stream',
    'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff',
  } });
}

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname) ||
      !['GET', 'HEAD'].includes(event.request.method)) return;
  let path = url.pathname.slice(root.pathname.length);
  if (!path || path.endsWith('/')) path += 'index.html';
  if (paths.has(path)) event.respondWith(serve(event.request, path));
});
