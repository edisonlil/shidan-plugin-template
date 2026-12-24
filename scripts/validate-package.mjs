import { constants } from 'node:fs';
import { open, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Script } from 'node:vm';

const root = resolve(process.argv[2] ?? 'dist');
async function read(path) {
  if (path.split('/').includes('..') || path.startsWith('/') || path.includes('\\')) throw new Error(`Unsafe path: ${path}`);
  const handle = await open(resolve(root, ...path.split('/')), constants.O_RDONLY | constants.O_NOFOLLOW);
  try { return await handle.readFile(); } finally { await handle.close(); }
}

try {
  const manifest = JSON.parse(await readFile(resolve(root, 'shidan.extension.json'), 'utf8'));
  if (manifest.manifestVersion !== 1 || !manifest.id || !manifest.background?.entry ||
    Object.values(manifest.views ?? {}).some(view => view.runtime !== 'isolated-web')) {
    throw new Error('Expected a Shidan v1 package with an isolated Web UI and JavaScript background.');
  }
  const background = await read(manifest.background.entry);
  new Script(background.toString('utf8'), { filename: manifest.background.entry });
  for (const view of Object.values(manifest.views)) await read(view.entry);
  process.stdout.write(`PASS ${manifest.id}@${manifest.version}: ${Object.keys(manifest.views).length} views\n`);
} catch (error) {
  process.stderr.write(`Package validation failed: ${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
}
