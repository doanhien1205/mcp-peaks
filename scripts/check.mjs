// Checks that the data files are consistent with each other. Run: node scripts/check.mjs
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (name) => readFileSync(new URL(name, root), 'utf8');
const problems = [];

const servers = JSON.parse(read('data.json'));
const names = new Set();
servers.forEach((s, i) => {
  if (!s.n || !s.u || !s.c || !s.d) problems.push(`data.json #${i}: missing name, url, category or description`);
  if (names.has(s.n)) problems.push(`data.json: duplicate server ${s.n}`);
  names.add(s.n);
});

const window = {};
new Function('window', read('i18n.js'))(window);
const { CATS, I18N } = window;
const used = new Set(servers.map((s) => s.c));
for (const c of used) if (!CATS.includes(c)) problems.push(`category "${c}" is missing from CATS in i18n.js`);

const [, enStrings] = I18N.en;
for (const [lang, [name, strings, cats]] of Object.entries(I18N)) {
  if (!name) problems.push(`${lang}: missing language name`);
  if (strings.length !== enStrings.length) problems.push(`${lang}: ${strings.length} interface strings, expected ${enStrings.length}`);
  if (cats.length !== CATS.length) problems.push(`${lang}: ${cats.length} category names, expected ${CATS.length}`);
  strings.forEach((s, i) => {
    for (const ph of enStrings[i].match(/\{\w+\}/g) || []) {
      if (!s.includes(ph)) problems.push(`${lang}: string ${i} lost the placeholder ${ph}`);
    }
  });
  if (lang === 'en') continue;
  const desc = JSON.parse(read(`desc-${lang}.json`));
  if (desc.length !== servers.length) problems.push(`desc-${lang}.json: ${desc.length} descriptions, expected ${servers.length}`);
  desc.forEach((d, i) => { if (typeof d !== 'string' || !d.trim()) problems.push(`desc-${lang}.json #${i}: empty`); });
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`OK: ${servers.length} servers, ${CATS.length} categories, ${Object.keys(I18N).length} languages`);
