import { cp, mkdir, rm } from 'node:fs/promises';

// Match the repository subpath used by GitHub Pages when serving this build locally.
const output = new URL('../build/olivieStudio/', import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(new URL('../site/', import.meta.url), output, { recursive: true });
await cp(new URL('../public-demo/', import.meta.url), new URL('lab/', output), { recursive: true });
