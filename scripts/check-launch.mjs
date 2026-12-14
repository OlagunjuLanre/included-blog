// Fails while any stand-in from the design kit would ship (kit brief: "Placeholders that must not ship").
// Run before publishing: npm run check:launch
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const problems = [];
for (const dir of ['src/content/articles', 'src/content/stories', 'src/content/school-life', 'src/content/fitness'])
for (const f of await readdir(dir).catch(() => [])) {
  const text = await readFile(join(dir, f), 'utf8');
  if (/^placeholder:\s*true/m.test(text)) problems.push(`${dir}/${f}: example post (placeholder: true)`);
  if (/\[(?:SOURCE|PAPER OR BOOK TITLE|Example)/.test(text)) problems.push(`${dir}/${f}: still has a [placeholder] to fill in`);
  if (/^reviewedBy:/m.test(text) === false && /^pillar:\s*assessment-and-diagnosis/m.test(text))
    problems.push(`${dir}/${f}: assessment article without reviewedBy (PRD asks for expert review)`);
}
const flags = [
  ['src/lib/help.ts', /helpIsPlaceholder = true/, 'Where to get help routes not researched yet'],
  ['src/pages/about.astro', /aboutIsPlaceholder = true/, 'About page story not written yet'],
  ['src/pages/privacy.astro', /privacyIsPlaceholder = true/, 'Privacy policy still a draft'],
];
for (const [file, re, why] of flags) if (re.test(await readFile(file, 'utf8'))) problems.push(`${file}: ${why}`);

const site = await readFile('src/lib/site.ts', 'utf8');
if (/linkedin: ''/.test(site)) problems.push('src/lib/site.ts: LinkedIn link missing');
if (/includedUrl: ''/.test(site)) problems.push('src/lib/site.ts: includEd link missing');

// Search engines read /robots.txt first. Add it once the final domain is set, pointing at /sitemap-index.xml.
if (!(await readdir('public')).includes('robots.txt'))
  problems.push('public/robots.txt: missing (allow everything and give the sitemap address on the final domain)');

for (const v of ['SITE_URL', 'PUBLIC_BUTTONDOWN_USERNAME', 'PUBLIC_CONTACT_ACTION'])
  if (!process.env[v]) problems.push(`environment: ${v} is not set`);

if (problems.length) {
  console.error(`Not ready to launch. ${problems.length} thing(s) left:\n- ` + problems.join('\n- '));
  process.exit(1);
}
console.log('Ready to launch: no placeholders left.');
