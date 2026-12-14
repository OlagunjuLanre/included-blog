// Builds the favicon, touch icon, link-preview image and photo sizes from Olivia Eze's brand files
// in design/olivia-eze (the design handoff). Run: npm run icons
import sharp from 'sharp';
import { readFile, copyFile, mkdir } from 'node:fs/promises';

const kit = 'design/olivia-eze';
await copyFile(`${kit}/logo/olivia-eze-favicon.svg`, 'public/favicon.svg');

// Cream OE on a green disc.
const favicon = await readFile(`${kit}/logo/olivia-eze-favicon.svg`);
await sharp(favicon, { density: 300 }).resize(32, 32).png().toFile('public/favicon-32.png');
// iOS fills transparency with black, so the touch icon sits on paper.
const disc = await sharp(favicon, { density: 600 }).resize(160, 160).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#fbf8ef' } })
  .composite([{ input: disc, top: 10, left: 10 }])
  .png()
  .toFile('public/apple-touch-icon.png');

// 1200 x 630 link preview: the stacked logo on paper, with a green band along the foot.
const stacked = await readFile(`${kit}/logo/olivia-eze-logo-stacked-green.svg`);
const logoPng = await sharp(stacked, { density: 600 }).resize({ height: 380 }).png().toBuffer();
const { width: lw = 0 } = await sharp(logoPng).metadata();
const ground = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#fbf8ef"/>
  <rect x="0" y="574" width="1200" height="56" fill="#2d5a3d"/>
</svg>`);
await sharp(ground)
  .composite([{ input: logoPng, top: 90, left: Math.round((1200 - lw) / 2) }])
  .png({ compressionLevel: 9 })
  .toFile('public/og-default.png');

// Olivia's photo: 72px in the author box and 140px on the home page, at 2x for sharp screens.
await mkdir('public/images', { recursive: true });
const photo = `${kit}/assets/olivia-photo-square.jpg`;
for (const size of [144, 280]) {
  await sharp(photo).resize(size, size).webp({ quality: 82 }).toFile(`public/images/olivia-eze-${size}.webp`);
}
console.log('icons and photos written');
