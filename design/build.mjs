#!/usr/bin/env node
/**
 * Fills the drawings and the page in design/source with the colours and fonts.
 * Drawings go to docs/images, once for light and once for dark. The page goes to
 * docs/index.html as a single file.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const read = (file) => readFileSync(join(here, file), 'utf8');
const themes = JSON.parse(read('tokens.json'));
const face = (family, weight, file) => `@font-face{font-family:'${family}';font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync(join(here, 'fonts', file)).toString('base64')}) format('woff2')}`;
const fonts = face('Stack Serif', 400, 'dm-serif-display-latin-400-normal.woff2')
  + face('Stack Sans', 400, 'ibm-plex-sans-latin-400-normal.woff2')
  + face('Stack Sans', 600, 'ibm-plex-sans-latin-600-normal.woff2');
const type = ".h{font-family:'Stack Serif',Georgia,serif}.t{font-family:'Stack Sans',system-ui,sans-serif}.b{font-weight:600}";
const fill = (drawing, value) => drawing.replace(/\{(\w+)\}/g, (whole, name) => (name in themes.light ? value(name) : whole));

for (const file of readdirSync(join(here, 'source')).filter((name) => name.endsWith('.svg'))) {
  for (const [theme, colours] of Object.entries(themes)) {
    if (file === 'share.svg' && theme === 'dark') continue; // sites show one picture to everyone
    const drawing = fill(read(`source/${file}`).replace('<!-- fonts -->', `<style>${fonts}${type}</style>`), (name) => colours[name]);
    writeFileSync(join(here, '../docs/images', file.replace('.svg', `-${theme}.svg`)), drawing);
  }
}

const colours = `:root{color-scheme:light dark;${Object.keys(themes.light).map((name) => `--${name}:light-dark(${themes.light[name]},${themes.dark[name]})`).join(';')}}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}`;
writeFileSync(join(here, '../docs/index.html'), read('source/index.html')
  .replace('/*fonts*/', () => fonts + type)
  .replace('/*colours*/', () => colours)
  .replace('/*results*/', () => read('source/results.json')));
