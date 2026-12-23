/* Builds every page that has its own address for search engines:
     /de/  German version of index.html   (texts from i18n-de.js)
     /zh/  Chinese version of asia.html   (texts from i18n.js)
     /<slug>/  topic pages                (texts from tools/topics.mjs)
     sitemap.xml
   Run after every change to index.html, asia.html, i18n.js, i18n-de.js or topics.mjs,
   with the local server running:   node tools/build-pages.mjs */
import { createRequire } from 'module';
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { topics } from './topics.mjs';

const require = createRequire(new URL('../../CBX Video/_tools/package.json', import.meta.url));
const puppeteer = require('puppeteer');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const LOCAL = 'http://localhost:3000';
const SITE = 'https://www.cbxgermany.de';
const read = f => readFileSync(join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const write = (dir, html) => { mkdirSync(join(ROOT, dir), { recursive: true }); writeFileSync(join(ROOT, dir, 'index.html'), html); console.log('built /' + dir + '/'); };
const absolute = h => h.replace(/\b(href|src|poster|data-src)="(?!https?:|\/|#|mailto:|tel:|data:)/g, '$1="/');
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
const org = { '@type': 'Organization', name: 'CBX Germany', url: SITE + '/', email: 'info@cbxgermany.de', logo: SITE + '/apple-touch-icon.png' };

/* ---------- language versions ---------- */
const versions = [
  { from: 'index.html', lang: 'de', dir: 'de', htmlLang: 'de', back: '/', locale: 'de_DE',
    title: 'Meta und TikTok Ads für den Start in Deutschland · CBX Germany',
    description: 'Wir planen und steuern Meta und TikTok Ads für Konsumgütermarken, die in Deutschland und Europa starten. Mit Verkaufsmessung und Vorbereitung auf den Einzelhandel.',
    alts: {
      'Creator Sophie Hippe holds a face cream up to the camera': 'Creatorin Sophie Hippe hält eine Gesichtscreme in die Kamera',
      'Two phones showing drink ads on Meta and TikTok': 'Zwei Smartphones mit Getränkeanzeigen auf Meta und TikTok',
      'Creator Selina Berthold with a skincare bottle and text on screen': 'Creatorin Selina Berthold mit einem Pflegeprodukt und Texteinblendung',
      'WhatsApp QR code for CBX Germany': 'WhatsApp QR Code von CBX Germany',
    },
    links: { '/meta-ads-agency-germany/': '#ads', '/tiktok-ads-agency-germany/': '#ads', '/germany-market-entry/': '#retail' } },
  { from: 'asia.html', lang: 'zh', dir: 'zh', htmlLang: 'zh-CN', back: '/asia.html', locale: 'zh_CN',
    title: '亚洲品牌进入欧洲市场与 Meta 广告投放 · CBX Germany',
    description: 'CBX Germany 为进入欧洲的亚洲品牌投放 Meta 和 TikTok 广告。我们跟踪店铺销售额，验证市场需求，并帮助品牌为进入线下零售做好准备。',
    alts: {}, links: {} },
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
    document.querySelectorAll('.footer__topics').forEach(e => e.remove()); // topic pages exist in English only
    window.CBX_I18N.set(lang);
    document.querySelectorAll('img[alt]').forEach(i => { if (alts[i.alt]) i.alt = alts[i.alt]; });
    document.querySelectorAll('a[href]').forEach(a => { const h = a.getAttribute('href'); if (links[h]) a.setAttribute('href', links[h]); });
    const t = document.querySelector('a[data-lang-toggle]'); t.setAttribute('href', back); t.setAttribute('hreflang', 'en');
    const self = document.querySelectorAll('a[aria-current="page"]'); self.forEach(a => a.setAttribute('href', location.pathname.includes('asia') ? '/zh/' : '/de/'));
    return [...before].filter(([e, h]) => e.isConnected && e.innerHTML === h).map(([, h]) => h.trim().slice(0, 90));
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

/* ---------- topic pages: header, contact form and footer come from index.html ---------- */
const home = absolute(read('index.html'));
const cut = (a, b) => { const i = home.indexOf(a), j = home.indexOf(b, i); if (i < 0 || j < 0) throw new Error('missing ' + a); return home.slice(i, j + b.length); };
const head = cut('<!DOCTYPE', '</head>')
  .replace(/<script>try\{[\s\S]*?<\/script>\n?/, '').replace(/<link rel="alternate"[^>]*>\n?/g, '').replace(/<script src="\/i18n-de\.js"[^>]*><\/script>\n?/, '');
const header = cut('<header', '</header>').replace(/ aria-current="page"/g, '').replace(/\s*<a class="(?:lang-toggle|region-switch)"[\s\S]*?<\/a>/g, '');
const contact = cut('<section class="contact4', '</section>');
const footer = cut('<footer', '</footer>').replace(/ aria-current="page"/g, '');
const dialog = cut('<dialog class="modal" id="whatsapp"', '</dialog>');
const menu = `<div class="menu" id="menu">
  <a href="/">Europe</a>
  <a href="/asia.html">Asia</a>
${topics.map(t => `  <a href="/${t.slug}/">${t.nav}</a>`).join('\n')}
  <a href="/creators.html">UGC creators</a>
  <a href="#contact">Contact</a>
  <div class="menu__foot">
    <span class="label">info@cbxgermany.de</span>
    <span class="label">Made for Germany</span>
  </div>
</div>`;

for (const t of topics) {
  const path = `/${t.slug}/`;
  let h = setHead(head, { ...t, path }).replace(/<html[^>]*>/, `<html lang="en">\n${NOTE}`);
  h = jsonLd(h, { '@context': 'https://schema.org', '@type': 'Service', name: t.service, serviceType: t.service, url: SITE + path, description: t.description, areaServed: { '@type': 'Country', name: 'Germany' }, provider: org });
  const mark = s => s.split(`href="${path}"`).join(`href="${path}" aria-current="page"`);
  write(t.slug, `${h}
<body>
<a class="skip-link" href="#main">Skip to content</a>

${header}
${mark(menu)}

<main id="main">

  <section class="thero scene scene--ink${t.media ? '' : ' thero--text'}" id="top" aria-labelledby="hero-title">
    <div class="wrap thero__grid">
      <div class="thero__text">
        <h1 class="display" id="hero-title">${t.h1}</h1>
        <p class="lead">${t.lead}</p>
        <div class="hero4__actions">
          <a class="btn btn--solid" href="#contact">Contact us</a>
          <a class="process-link" href="#services">How we work</a>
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

/* ---------- sitemap ---------- */
const urls = ['/', '/de/', '/asia.html', '/zh/', ...topics.map(t => `/${t.slug}/`), '/creators.html',
  ...readdirSync(join(ROOT, 'creators')).filter(f => f.endsWith('.html')).map(f => '/creators/' + f)];
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`sitemap.xml with ${urls.length} addresses`);
