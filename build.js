// Builds public/*.html from src/pages (and src/insights). No dependencies: `npm run build`.
const fs = require('fs'), path = require('path');
const SITE = 'https://www.burdenadvisory.com';
const NAV = [['index.html','Home'],['services.html','Services'],['industries.html','Industries'],['about.html','About'],['insights.html','Insights'],['contact.html','Contact']];
const VALUE = 'We help small businesses modernize their Microsoft technology environment, streamline operations through automation and adopt AI responsibly.';
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');

// Each source file starts with <!--{ json }--> holding title, description and scripts.
function read(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^<!--(\{[\s\S]*?\})-->\n/);
  if (!m) throw new Error(`${file}: missing <!--{...}--> header`);
  return { ...JSON.parse(m[1]), body: raw.slice(m[0].length) };
}

const org = {
  '@context': 'https://schema.org', '@type': 'ProfessionalService',
  name: 'Burden Advisory', legalName: 'Burden Enterprises, LLC', url: SITE + '/',
  slogan: 'Better technology. Smarter operations.', description: VALUE,
  logo: SITE + '/assets/brand/avatar.svg', image: SITE + '/assets/images/og-home.jpg',
  address: { '@type': 'PostalAddress', addressLocality: 'Columbia', addressRegion: 'MD', addressCountry: 'US' },
  areaServed: { '@type': 'State', name: 'Maryland' },
  founder: { '@type': 'Person', name: 'Cameron Burden' },
  knowsAbout: ['Microsoft 365','Power Platform','Business process automation','AI readiness','Technology governance']
};

function layout(file, p) {
  const url = SITE + '/' + (file === 'index.html' ? '' : file);
  const current = p.nav || file;
  const links = NAV.map(([h,t]) => `<a href="${h}"${h===current?' aria-current="page"':''}>${t}</a>`).join('');
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#101315">
<meta property="og:type" content="${p.date?'article':'website'}">
<meta property="og:site_name" content="Burden Advisory">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/images/og-home.jpg">
<meta property="og:image:alt" content="Burden Advisory, Technology and AI Consulting. Better technology. Smarter operations.">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="assets/brand/favicon.svg">
<link rel="preload" href="assets/fonts/eb-garamond-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/site.css">
<script type="application/ld+json">${JSON.stringify(org)}</script>
<script>document.documentElement.className='js'</script>
</head><body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="in"><b><a href="index.html"><img src="assets/brand/mark-cream.svg" alt="" width="19" height="25">Burden Advisory</a></b>
<nav id="nav" aria-label="Main">${links}</nav>
<a class="btn" href="contact.html">Book a consultation</a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button></div></header>
<main id="main">
${p.body}</main>
<footer><div class="in"><div class="cols"><div><b>Burden Advisory &middot; Technology &amp; AI Consulting</b><p>${VALUE}</p></div><nav aria-label="Footer">${links}</nav></div>
<div class="legal"><span>&copy; 2026 Burden Enterprises, LLC, doing business as Burden Advisory</span><span><a href="privacy.html">Privacy</a> &middot; Columbia, Maryland</span></div></div></footer>
${['nav', ...(p.scripts||[])].map(s=>`<script src="assets/js/${s}.js"></script>`).join('\n')}
</body></html>
`;
}

const pages = {};
for (const f of fs.readdirSync('src/pages').filter(f=>f.endsWith('.html'))) pages[f] = read(path.join('src/pages', f));

// Articles: any .html in src/insights with a title, description, topic and real publish date.
const articles = fs.readdirSync('src/insights').filter(f=>f.endsWith('.html') && !f.startsWith('_'))
  .map(f => ({ file: 'insight-' + f, ...read(path.join('src/insights', f)) }))
  .sort((a,b) => b.date.localeCompare(a.date));
for (const a of articles) {
  for (const k of ['title','description','topic','date']) if (!a[k]) throw new Error(`${a.file}: missing ${k}`);
  pages[a.file] = { ...a, nav: 'insights.html', body: `<article class="band"><div class="in"><h1>${esc(a.title)}</h1><p class="lead">${esc(a.topic)} &middot; <time datetime="${a.date}">${a.date}</time></p>\n<div class="lead">${a.body}</div></div></article>\n` };
}
const list = articles.length
  ? `<div class="grid">${articles.map(a=>`<article class="cell"><h3>${esc(a.title)}</h3><p>${esc(a.description)}</p><a href="${a.file}">Read article</a></article>`).join('')}</div>`
  : '<p class="notice">No articles are published yet. These are the topics planned.</p>';
pages['insights.html'].body = pages['insights.html'].body.replace('<!--ARTICLES-->', list);

for (const [file, p] of Object.entries(pages)) {
  let html = layout(file, p);
  if (file === '404.html') html = html.replace(/(href|src)="(?!https?:|#|\/)/g, '$1="/');
  fs.writeFileSync(path.join('public', file), html);
}
fs.writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(pages).filter(f=>!pages[f].noindex).map(f=>`  <url><loc>${SITE}/${f==='index.html'?'':f}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`Built ${Object.keys(pages).length} pages`);
