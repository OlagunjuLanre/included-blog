// Copy rules from the kit brief that a machine can check. Run: npm run check:copy
import { readdir, readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

async function* walk(d) {
  for (const e of await readdir(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (['.astro', '.md', '.mdx', '.ts'].includes(extname(p))) yield p;
  }
}
const rules = [
  [/\bEducational Psychologist\b/, 'Olivia is never "Educational Psychologist" (protected title in the UK)'],
  [/\b(?:Included|INCLUDED|IncludEd|includeD)\b/, 'Write the name includEd: lower-case i, capital E'],
  [/font-style:\s*italic/, 'No italics'],
  [/text-transform:\s*uppercase/, 'No ALL CAPS'],
  [/text-align:\s*justify/, 'Never justified text'],
  [/[–—]/, 'No em or en dashes in copy'],
  [/\bsuffers? from\b/i, 'Avoid deficit language ("suffers from")'],
];
const problems = [];
for await (const file of walk('src')) {
  const lines = (await readFile(file, 'utf8')).split('\n');
  lines.forEach((line, i) => {
    for (const [re, why] of rules) if (re.test(line) && !/^\s*(\/\/|\*)/.test(line)) problems.push(`${file}:${i + 1}: ${why}\n    ${line.trim()}`);
  });
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('Copy rules pass.');
