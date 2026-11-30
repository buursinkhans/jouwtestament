// Brand assets from the logo "Twee bladen" (chosen by the owner 2026-11-30).
// Writes favicon.svg, favicon.ico, apple-touch-icon.png, logo.png and og-image.png to public/.
// Run from the project root after changing the mark: node design/logo/generate-assets.mjs
// The share image is rendered with Chrome so it uses the site fonts. Set CHROME_PATH if
// Chrome is installed somewhere else.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const INK = '#15363a', ACCENT = '#a33f2b', PAPER = '#f7f2ea', MUTED = '#4d6360';
const CHROME = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';

// Keep in sync with src/components/layout/LogoMark.astro
const mark = `<path d="M46 90C22 90 8 74 8 48V38C30 38 46 55 46 78Z" fill="${INK}"/>
  <path d="M54 90V50C54 26 69 10 92 10V44C92 72 77 90 54 90Z" fill="${ACCENT}"/>`;

// Icons get a light background, so the dark leaf stays visible on dark browser tabs.
const icon = (radius, scale) => {
  const offset = (100 - 100 * scale) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">
  <rect width="100" height="100" rx="${radius}" fill="${PAPER}"/>
  <g transform="translate(${offset} ${offset}) scale(${scale})">${mark}</g>
</svg>
`;
};

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

fs.writeFileSync('public/favicon.svg', icon(22, 0.92));
// iOS rounds the corners itself: square background and more room around the mark
fs.writeFileSync('public/apple-touch-icon.png', await png(icon(0, 0.76), 180));
fs.writeFileSync('public/logo.png', await png(icon(22, 0.8), 512));

// favicon.ico with PNG-encoded images (16, 32, 48)
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => png(icon(22, 0.96), s)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(images[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += images[i].length;
});
fs.writeFileSync('public/favicon.ico', Buffer.concat([header, ...images]));

// Share image 1200x630
const font = (name) => fs.readFileSync(`public/home-editorial/${name}`).toString('base64');
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Jakarta; src: url(data:font/woff2;base64,${font('jakarta.woff2')}); font-weight: 400 800; }
body { margin: 0; width: 1200px; height: 630px; background: ${PAPER}; color: ${INK}; font-family: Jakarta; overflow: hidden; }
main { padding: 130px 96px 0; }
.logo { display: flex; align-items: center; gap: 36px; font-size: 104px; font-weight: 500; letter-spacing: -.035em; line-height: 1; }
b { font-weight: 800; }
.slogan { margin: 64px 0 0; font-size: 44px; color: ${MUTED}; }
.domain { margin: 72px 0 0; font-size: 30px; font-weight: 700; }
</style><main>
<div class="logo"><svg viewBox="4 6 92 88" width="150" height="144">${mark}</svg><span>helder <b>nalaten</b></span></div>
<p class="slogan">Regel het nu. Maak het later makkelijker.</p>
<p class="domain">heldernalaten.nl</p>
</main>`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hn-og-'));
const page = path.join(tmp, 'og.html');
fs.writeFileSync(page, html);
execFileSync(CHROME, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${path.join(tmp, 'profile')}`,
  '--window-size=1200,630', '--virtual-time-budget=3000',
  `--screenshot=${path.resolve('public/og-image.png')}`, pathToFileURL(page).href,
], { stdio: 'ignore' });
console.log('brand assets written to public/');
