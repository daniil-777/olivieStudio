import { createCipheriv, pbkdf2Sync, randomBytes } from 'node:crypto';
import { cp, mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

// Pages serves static files. Only the sign-in screen, its assets, and
// authenticated ciphertext belong in the public artifact.
const password = process.env.STUDIO_ACCESS_PASSWORD;
if (!password) throw new Error('Set STUDIO_ACCESS_PASSWORD before building the protected site.');
const user = process.env.STUDIO_ACCESS_USER || 'trading';
const source = fileURLToPath(new URL('../build/olivieStudio/', import.meta.url));
const access = fileURLToPath(new URL('../access/', import.meta.url));
const destination = join(source, '../protected/olivieStudio');
await mkdir(dirname(destination), { recursive: true });
const output = await mkdtemp(join(dirname(destination), 'staging-'));
const release = randomBytes(12).toString('hex');
const salt = randomBytes(16);
const iterations = 600_000;
const key = pbkdf2Sync(JSON.stringify([user, password]), salt, iterations, 32, 'sha256');

// A fresh nonce per file and its path as associated data bind the response
// to the URL at which a signed-in browser will interpret it.
function encrypt(path, bytes) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  cipher.setAAD(Buffer.from(path));
  return Buffer.concat([iv, cipher.update(bytes), cipher.final(), cipher.getAuthTag()]);
}

try {
  const shell = await readFile(join(access, 'login.html'), 'utf8');
  const paths = [];
  await mkdir(join(output, 'access'));
  for (const file of ['login.js', 'login.css', 'session.js', 'session.css', 'channel.js']) {
    await cp(join(access, file), join(output, 'access', file));
  }
  for (const entry of await readdir(source, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const from = join(entry.parentPath, entry.name);
    const path = relative(source, from).split('\\').join('/');
    if (['.nojekyll', 'favicon.svg', 'apple-touch-icon.png'].includes(path)) {
      await cp(from, join(output, path));
      continue;
    }
    let bytes = await readFile(from);
    if (path.endsWith('.html')) {
      const prefix = '../'.repeat(path.split('/').length - 1) || './';
      const session = `<link rel="stylesheet" href="${prefix}access/session.css"><script type="module" src="${prefix}access/session.js"></script>`;
      bytes = Buffer.from(bytes.toString().replace('</head>', session + '</head>'));
      await mkdir(dirname(join(output, path)), { recursive: true });
      await writeFile(join(output, path), shell.replaceAll('{{ROOT}}', prefix));
    }
    const encrypted = join(output, 'vault', release, path + '.bin');
    await mkdir(dirname(encrypted), { recursive: true });
    await writeFile(encrypted, encrypt(path, gzipSync(bytes)));
    paths.push(path);
  }
  const config = { release, iterations, salt: salt.toString('base64'),
    proof: encrypt('studio-access', Buffer.from('Olivie Studio')).toString('base64'), paths: paths.sort() };
  const worker = await readFile(join(access, 'worker.js'), 'utf8');
  await writeFile(join(output, 'access-worker.js'), worker.replace('/* RELEASE_CONFIG */ null', JSON.stringify(config)));
  await rm(destination, { recursive: true, force: true });
  await rename(output, destination);
  console.log(`Protected ${paths.length} Studio files for GitHub Pages.`);
} finally {
  key.fill(0);
  await rm(output, { recursive: true, force: true });
}
