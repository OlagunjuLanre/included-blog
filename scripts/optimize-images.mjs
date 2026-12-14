// Shrinks pictures uploaded through Pages CMS in the built site (dist/uploads), so a phone photo
// doesn't slow the page on Nigerian mobile data (PRD: under 2.5 s on 4G). The originals in the repo stay as they are.
import sharp from 'sharp';
import { readdir, stat, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const dir = 'dist/uploads';
const MAX_WIDTH = 1600;
let files = [];
try { files = await readdir(dir); } catch { process.exit(0); }
for (const name of files) {
  const ext = extname(name).toLowerCase();
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;
  const path = join(dir, name);
  const before = (await stat(path)).size;
  let img = sharp(path, { failOn: 'none' }).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true });
  img = ext === '.png' ? img.png({ compressionLevel: 9, palette: true }) : ext === '.webp' ? img.webp({ quality: 75 }) : img.jpeg({ quality: 75, mozjpeg: true });
  const out = await img.toBuffer();
  if (out.length < before) await writeFile(path, out);
  console.log(`${name}: ${Math.round(before / 1024)} KB -> ${Math.round(Math.min(out.length, before) / 1024)} KB`);
}
