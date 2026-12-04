/**
 * Writes each career illustration as a standalone, scalable .svg into public/illustrations/.
 * Colours use CSS variables with built-in fallbacks, so the files look right when opened on their own.
 * Usage: npm run export:illustrations
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { SCENES, sceneSvg } from '../src/components/illustrations/scenes';

const dir = new URL('../public/illustrations/', import.meta.url);
mkdirSync(dir, { recursive: true });
for (const name of SCENES) {
  writeFileSync(new URL(`${name}.svg`, dir), sceneSvg(name) + '\n');
  console.log(`wrote public/illustrations/${name}.svg`);
}
