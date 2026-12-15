// Checks every internal href/src in dist/ resolves to a built file. Exits 1 on any broken link.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } };
walk(dist);

const resolve = (href) => {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean) return true;
  const p = join(dist, clean);
  if (extname(clean)) return existsSync(p);
  return existsSync(join(p, 'index.html')) || existsSync(p + '.html');
};

let broken = 0, checked = 0;
for (const f of files.filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(f, 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|#)/.test(url)) continue;
    checked++;
    if (!resolve(url)) { broken++; console.error(`BROKEN ${url} in ${f.replace(dist, '')}`); }
  }
}
console.log(`${checked} internal links checked, ${broken} broken.`);
process.exit(broken ? 1 : 0);
