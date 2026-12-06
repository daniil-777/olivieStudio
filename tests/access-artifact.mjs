import assert from 'node:assert/strict';
import { createDecipheriv, pbkdf2Sync } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';

const plain = fileURLToPath(new URL('../build/olivieStudio/', import.meta.url));
const guarded = join(plain, '../protected/olivieStudio');
const worker = await readFile(join(guarded, 'access-worker.js'), 'utf8');
const config = JSON.parse(worker.match(/^const config = (.+);$/m)[1]);
const password = process.env.STUDIO_ACCESS_PASSWORD;
assert.ok(password, 'Set the test credential in STUDIO_ACCESS_PASSWORD.');
const key = pbkdf2Sync(JSON.stringify([process.env.STUDIO_ACCESS_USER || 'trading', password]),
  Buffer.from(config.salt, 'base64'), config.iterations, 32, 'sha256');
const publicAssets = new Set(['.nojekyll', 'favicon.svg', 'apple-touch-icon.png']);

async function files(root) {
  return (await readdir(root, { recursive: true, withFileTypes: true }))
    .filter(entry => entry.isFile()).map(entry => relative(root, join(entry.parentPath, entry.name)).split('\\').join('/')).sort();
}
function open(path, payload) {
  const decipher = createDecipheriv('aes-256-gcm', key, payload.subarray(0, 12));
  decipher.setAAD(Buffer.from(path));
  decipher.setAuthTag(payload.subarray(-16));
  return Buffer.concat([decipher.update(payload.subarray(12, -16)), decipher.final()]);
}

test('every application file is encrypted and only sign-in assets are public', async () => {
  const expected = (await files(plain)).filter(path => !publicAssets.has(path));
  assert.deepEqual(config.paths, expected);
  const shells = expected.filter(path => path.endsWith('.html'));
  const publicFiles = (await files(guarded)).filter(path => !path.startsWith('vault/'));
  assert.deepEqual(publicFiles, [...publicAssets, ...shells, 'access-worker.js', 'access/channel.js',
    'access/login.css', 'access/login.js', 'access/session.css', 'access/session.js'].sort());
  for (const path of expected) {
    const payload = await readFile(join(guarded, 'vault', config.release, path + '.bin'));
    const original = await readFile(join(plain, path));
    const decrypted = gunzipSync(open(path, payload));
    if (!path.endsWith('.html')) assert.deepEqual(decrypted, original, path);
    else {
      assert.match(decrypted.toString(), /access\/session\.js/);
      const shell = await readFile(join(guarded, path), 'utf8');
      assert.match(shell, /id="sign-in"/);
      assert.doesNotMatch(shell, /id="panel-studio"|article\.model-card|static\/book-data\.js/);
    }
  }
});

test('the credential proof rejects a different asset name and altered ciphertext', () => {
  const proof = Buffer.from(config.proof, 'base64');
  assert.equal(open('studio-access', proof).toString(), 'Olivie Studio');
  assert.throws(() => open('static/app.js', proof));
  proof[12] ^= 1;
  assert.throws(() => open('studio-access', proof));
});
