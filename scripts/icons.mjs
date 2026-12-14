// Builds the favicon, touch icon and default link-preview image from the includEd logo files.
import sharp from 'sharp';
import { readFile, copyFile } from 'node:fs/promises';

const mark = await readFile('public/logos/includEd-mark.svg');
const logo = await readFile('public/logos/includEd-logo.svg');
await copyFile('public/logos/includEd-mark.svg', 'public/favicon.svg');


async function icon(size, file) {
  const inner = Math.round(size * 0.8);
  const markPng = await sharp(mark, { density: 600 }).resize(inner, inner).png().toBuffer();
  const pad = Math.round((size - inner) / 2);
  await sharp({ create: { width: size, height: size, channels: 4, background: '#fbf8ef' } })
    .composite([{ input: markPng, top: pad, left: pad }])
    .png()
    .toFile(file);
}
await icon(32, 'public/favicon-32.png');
await icon(180, 'public/apple-touch-icon.png');

// 1200 x 630 link preview: paper ground, logo, a saffron sun, the tagline in the body font's fallback.
const logoPng = await sharp(logo, { density: 600 }).resize({ width: 560 }).png().toBuffer();
const art = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#fbf8ef"/>
  <rect x="0" y="560" width="1200" height="70" fill="#2d5a3d"/>
  <circle cx="1010" cy="250" r="150" fill="#e8a93a"/>
  <rect x="80" y="400" width="420" height="22" rx="11" fill="#2d5a3d"/>
  <rect x="80" y="444" width="300" height="22" rx="11" fill="#9a4f00"/>
</svg>`);
await sharp(art).composite([{ input: logoPng, top: 120, left: 64 }]).png({ compressionLevel: 9 }).toFile('public/og-default.png');
console.log('icons written');
