import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('starter manifest points at built page and background resources', async () => {
  const manifest = JSON.parse(await readFile(new URL('../shidan.extension.json', import.meta.url), 'utf8'));
  assert.equal(manifest.views.index.runtime, 'isolated-web');
  assert.equal(manifest.views.index.entry, 'ui/index.html');
  assert.equal(manifest.background.entry, 'background/main.js');
  assert.equal(manifest.contributes[0].slot, 'chat.sidebar');
});
