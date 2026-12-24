/* Builds every page that has its own address for search engines:
     /zh/  Chinese version of index.html  (texts from i18n.js)
     /<slug>/  topic pages                (texts from tools/topics.mjs)
     /zh/<slug>/  Chinese topic pages     (texts from tools/topics-zh.mjs)
     sitemap.xml
   Run after every change to index.html, i18n.js, topics.mjs or topics-zh.mjs,
   with the local server running:   node tools/build-pages.mjs */
import { createRequire } from 'module';
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { topics } from './topics.mjs';
import { topicsZh } from './topics-zh.mjs';

const require = createRequire(new URL('../../CBX Video/_tools/package.json', import.meta.url));
const puppeteer = require('puppeteer');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const LOCAL = 'http://localhost:3000';
const SITE = 'https://www.cbxgermany.de';
const read = f => readFileSync(join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const write = (dir, html) => { mkdirSync(join(ROOT, dir), { recursive: true }); writeFileSync(join(ROOT, dir, 'index.html'), html); console.log('built /' + dir + '/'); };
const absolute = h => h.replace(/\b(href|src|poster|data-src|data-poster)="(?!https?:|\/|#|mailto:|tel:|data:)/g, '$1="/');
const NOTE = '<!-- Built by tools/build-pages.mjs. Do not edit here. -->';

function setHead(html, { title, description, path, locale }) {
  const meta = (attr, name, value) => { html = html.replace(new RegExp(`(<meta ${attr}="${name}" content=")[^"]*`), (_, a) => a + value); };
  html = html.replace(/<title>[^<]*/, () => '<title>' + title);
  meta('name', 'description', description);
  html = html.replace(/<meta name="keywords"[^>]*>\n?/, '');
  meta('property', 'og:title', title); meta('property', 'og:description', description);
  meta('name', 'twitter:title', title); meta('name', 'twitter:description', description);
  meta('property', 'og:url', SITE + path);
  if (locale) meta('property', 'og:locale', locale);
  return html.replace(/(<link rel="canonical" href=")[^"]*/, (_, a) => a + SITE + path);
}
const jsonLd = (html, data) => html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">\n${JSON.stringify(data)}\n</script>`);
const org = { '@type': 'Organization', name: 'CBX Germany', url: SITE + '/', email: 'info@cbxgermany.de', logo: SITE + '/apple-touch-icon.png',
  sameAs: ['https://www.linkedin.com/company/cbx-germany/', 'https://www.instagram.com/cbxagency/'] };

/* ---------- language versions ---------- */
const versions = [
  { from: 'index.html', lang: 'zh', dir: 'zh', htmlLang: 'zh-CN', back: '/', locale: 'zh_CN',
    title: '亚洲品牌的 Meta 广告与欧洲零售对接 · CBX Germany',
    description: 'CBX Germany 为亚洲品牌在欧洲投放 Meta 广告，为您的网店带来客户，并为您对接德国、奥地利和瑞士的零售合作伙伴。',
    alts: {}, links: Object.fromEntries(topicsZh.map(t => [`/${t.slug}/`, `/zh/${t.slug}/`])) },
];

const browser = await puppeteer.launch({ headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--no-sandbox', '--lang=en-US'] });
for (const v of versions) {
  const page = await browser.newPage();
  await page.setRequestInterception(true);
  page.on('request', r => /\/script\.js|\.(mp4|jpg|png|woff2)$/.test(r.url()) ? r.abort() : r.continue()); // plain DOM, before script.js changes it
  await page.goto(`${LOCAL}/${v.from}`, { waitUntil: 'load' });
  const left = await page.evaluate(({ lang, alts, links, back }) => {
    const texts = () => [...document.querySelectorAll('main *, footer *, dialog *')].filter(e => !e.closest('svg,.logo,script') && [...e.childNodes].some(n => n.nodeType === 3 && /[A-Za-z]{3}/.test(n.nodeValue)));
    const before = new Map(texts().map(e => [e, e.innerHTML]));
    window.CBX_I18N.set(lang);
    document.querySelectorAll('img[alt]').forEach(i => { if (alts[i.alt]) i.alt = alts[i.alt]; });
    document.querySelectorAll('a[href]').forEach(a => { const h = a.getAttribute('href'); if (links[h]) a.setAttribute('href', links[h]); });
    const t = document.querySelector('a[data-lang-toggle]'); t.setAttribute('href', back); t.setAttribute('hreflang', 'en');
    const self = document.querySelectorAll('a[aria-current="page"]'); self.forEach(a => a.setAttribute('href', '/zh/'));
    return [...before].filter(([e, h]) => e.isConnected && e.innerHTML === h).map(([, h]) => h.trim());
  }, v);
  let html = await page.content();
  await page.close();
  html = html.replace(/<script>try\{[\s\S]*?<\/script>\n?/, ''); // redirect belongs to the English page only
  html = html.replace(/<html[^>]*>/, `<html lang="${v.htmlLang}">\n${NOTE}`);
  html = setHead(absolute(html), { ...v, path: `/${v.dir}/` });
  html = jsonLd(html, { '@context': 'https://schema.org', ...org, description: v.description });
  write(v.dir, html);
  if (left.length) console.log(`  unchanged texts (${v.lang}):`, [...new Set(left)].join(' | '));
}
await browser.close();

/* ---------- topic pages: header, contact form and footer come from the home page of the same language ---------- */
const languages = [
  { topics, base: '/', other: '/zh/', from: 'index.html', htmlLang: 'en', locale: 'en_US',
    text: { skip: 'Skip to content', contact: 'Contact us', how: 'How we work',
      menu: { options: 'What we do', retail: 'Retail', creators: 'UGC creators', contact: 'Contact', foot: 'Asia to Europe' } } },
  { topics: topicsZh, base: '/zh/', other: '/', from: 'zh/index.html', htmlLang: 'zh-CN', locale: 'zh_CN',
    text: { skip: '跳到正文', contact: '联系我们', how: '我们如何工作',
      menu: { options: '我们的服务', retail: '线下零售', creators: 'UGC达人', contact: '联系我们', foot: '从亚洲到欧洲' } } },
];
if (topics.map(t => t.slug).join() !== topicsZh.map(t => t.slug).join()) throw new Error('topics.mjs and topics-zh.mjs need the same slugs in the same order');

for (const { topics, base, other, from, htmlLang, locale, text } of languages) {
  const home = absolute(read(from));
  const cut = (a, b) => { const i = home.indexOf(a), j = home.indexOf(b, i); if (i < 0 || j < 0) throw new Error('missing ' + a); return home.slice(i, j + b.length); };
  let head = cut('<!DOCTYPE', '</head>').replace(NOTE + '\n', '').replace(NOTE, '')
    .replace(/<script>try\{[\s\S]*?<\/script>\n?/, '').replace(/<link rel="alternate"[^>]*>\n?/g, '');
  if (base === '/') head = head.replace(/<script src="\/i18n\.js"[^>]*><\/script>\n?/, ''); // Chinese pages need it for form messages and the language choice
  const header = cut('<header', '</header>').replace(/href="#(ads|retail)"/g, (_, a) => `href="${base}#${a}"`).replace(/(<a class="logo" href=")[^"]*/, (_, a) => a + base);
  const contact = cut('<section class="contact4', '</section>');
  const footer = cut('<footer', '</footer>').replace(/ aria-current="page"/g, '');
  const dialog = cut('<dialog class="modal" id="wechat"', '</dialog>') + '\n\n' + cut('<dialog class="modal" id="whatsapp"', '</dialog>');
  const m = text.menu;
  const menu = `<div class="menu" id="menu">
  <a href="${base}#options">${m.options}</a>
  <a href="${base}#retail">${m.retail}</a>
${topics.map(t => `  <a href="${base}${t.slug}/">${t.nav}</a>`).join('\n')}
  <a href="/creators.html">${m.creators}</a>
  <a href="#contact">${m.contact}</a>
  <div class="menu__foot">
    <span class="label">info@cbxgermany.de</span>
    <span class="label">${m.foot}</span>
  </div>
</div>`;

  for (const t of topics) {
    const path = `${base}${t.slug}/`;
    const alternates = [['en', '/'], ['zh-CN', '/zh/'], ['x-default', '/']].map(([l, b]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${b}${t.slug}/">`).join('\n');
    let h = setHead(head, { ...t, path, locale }).replace(/<html[^>]*>\s*/, `<html lang="${htmlLang}">\n${NOTE}\n`)
      .replace(/<link rel="canonical"[^>]*>/, c => c + '\n' + alternates);
    h = jsonLd(h, { '@context': 'https://schema.org', '@type': 'Service', name: t.service, serviceType: t.service, url: SITE + path, description: t.description, areaServed: { '@type': 'Country', name: 'Germany' }, provider: org });
    const mark = s => s.split(`href="${path}"`).join(`href="${path}" aria-current="page"`);
    write(path.slice(1, -1), `${h}
<body>
<a class="skip-link" href="#main">${text.skip}</a>

${header.replace(/(<a class="lang-toggle" href=")[^"]*/, (_, a) => a + other + t.slug + '/')}
${mark(menu)}

<main id="main">

  <section class="thero scene scene--ink${t.media ? '' : ' thero--text'}" id="top" aria-labelledby="hero-title">
    <div class="wrap thero__grid">
      <div class="thero__text">
        <h1 class="display" id="hero-title">${t.h1}</h1>
        <p class="lead">${t.lead}</p>
        <div class="hero4__actions">
          <a class="btn btn--solid" href="#contact">${text.contact}</a>
          <a class="process-link" href="#services">${text.how}</a>
        </div>
      </div>${t.media ? `\n      <div class="thero__media">${t.media}</div>` : ''}
    </div>
  </section>
${t.body}

  ${contact.replace(`<option value="${t.form}"`, `<option value="${t.form}" selected`)}

</main>

${mark(footer)}

${dialog}

</body>
</html>
`);
  }
}

/* ---------- sitemap ---------- */
const urls = ['/', '/zh/', ...topics.map(t => `/${t.slug}/`), ...topicsZh.map(t => `/zh/${t.slug}/`), '/creators.html',
  ...readdirSync(join(ROOT, 'creators')).filter(f => f.endsWith('.html')).map(f => '/creators/' + f)];
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`sitemap.xml with ${urls.length} addresses`);
