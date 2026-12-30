// Fails on broken internal links, missing assets/anchors or retired wording.
const fs = require('fs');
const dir = 'public', bad = [];
const pages = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
const retired = /booking system|online booking|Google Business Profile|website (design|build)|local SEO|barbershop|salon|restaurant|Ongoing Care/i;
for (const f of pages) {
  const h = fs.readFileSync(`${dir}/${f}`, 'utf8');
  if (retired.test(h)) bad.push(`${f}: retired wording "${h.match(retired)[0]}"`);
  if ((h.match(/<h1[\s>]/g) || []).length !== 1) bad.push(`${f}: needs exactly one h1`);
  for (const [,u] of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(u)) continue;
    const [file, hash] = u.split('#'), target = file.replace(/^\//,'') || (file ? 'index.html' : f);
    if (!fs.existsSync(`${dir}/${target}`)) bad.push(`${f}: broken link ${u}`);
    else if (hash && !fs.readFileSync(`${dir}/${target}`,'utf8').includes(`id="${hash}"`)) bad.push(`${f}: missing anchor ${u}`);
  }
}
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`Checked ${pages.length} pages: links, anchors, headings and wording OK`);
