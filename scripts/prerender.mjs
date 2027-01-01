import { readFile, writeFile } from 'node:fs/promises';
import prerender from '../.prerender/prerender.cjs';

const EMPTY_ROOT = '<div id="root"></div>';

for (const { path, file } of prerender.PAGES) {
  const target = new URL(`../dist/${file}`, import.meta.url);
  const html = await readFile(target, 'utf8');
  if (!html.includes(EMPTY_ROOT)) {
    throw new Error(`${file} has no empty root to fill`);
  }
  await writeFile(target, html.replace(EMPTY_ROOT, () => `<div id="root">${prerender.render(path)}</div>`));
}
