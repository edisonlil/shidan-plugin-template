import { copyFile, mkdir, rm } from 'node:fs/promises';

await mkdir('dist/background', { recursive: true });
await rm('dist/shidan.extension.json', { force: true });
await copyFile('shidan.extension.json', 'dist/shidan.extension.json');
await copyFile('src/background/main.js', 'dist/background/main.js');
