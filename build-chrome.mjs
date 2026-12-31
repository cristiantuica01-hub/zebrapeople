// build-chrome.mjs — sincronizeaza partile comune ale site-ului.
//
// Rulare: node build-chrome.mjs
//
// In fiecare pagina .html din radacina, continutul dintre marcaje
//   <!-- zp:head -->…<!-- /zp:head -->       <- partials/head-common.html
//   <!-- zp:assets -->…<!-- /zp:assets -->   <- partials/head-assets.html (pagini vechi)
//   <!-- zp:nav -->…<!-- /zp:nav -->         <- partials/nav.html
//   <!-- zp:footer -->…<!-- /zp:footer -->   <- partials/footer.html
//   <!-- zp:form -->…<!-- /zp:form -->       <- partials/form-angajare.html
//   <!-- zp:contact-form -->…<!-- /zp:contact-form --> <- partials/form-contact.html (pagina Contact)
//   <!-- zp:framework -->…<!-- /zp:framework --> <- partials/framework.html
//   <!-- zp:faq-schema -->…<!-- /zp:faq-schema -->  <- generat din FAQ-ul vizibil
//   <!-- zp:crumbs-schema -->…<!-- /zp:crumbs-schema -->  <- traseul paginii (BreadcrumbList), din CRUMBS; pus inainte de </head> daca lipseste
// e inlocuit. In paginile en-job-*.html, meniul, footerul si formularul vin din partials/en/. Paginile fara marcaje nu sunt atinse.
//
// Scriptul nu rescrie texte. Raporteaza doar raspunsurile FAQ care ies din interval: 40–60 de cuvinte, 25–40 in articolele din /resurse/.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));

// ID-ul formularului Formspree pentru "Vreau să angajez" si pentru formularul de pe pagina Contact. Gol = formularele nu trimit.
const FORMSPREE_ID = 'myejvkdy';

const BLOCKS = {
  head: 'partials/head-common.html',
  assets: 'partials/head-assets.html', // doar CSS + JS, pe paginile vechi
  nav: 'partials/nav.html',
  footer: 'partials/footer.html',
  form: 'partials/form-angajare.html',
  'contact-form': 'partials/form-contact.html',
  framework: 'partials/framework.html', // cele 4 carduri „Cum lucrăm – Zebra Framework” (textul de pe homepage)
  // TEST (31 dec 2026): sectiunile inspirate din alachrsolutions.com — fiecare e o componenta separata, usor de scos
  'test-co-analiza': 'partials/test-co-analiza.html',
  'test-co-automatizari': 'partials/test-co-automatizari.html',
  'test-co-training': 'partials/test-co-training.html',
  'test-sol-potrivire': 'partials/test-sol-potrivire.html',
};

// Paginile de joburi in engleza (en-job-*.html) primesc meniul, footerul si formularul in engleza (29 dec 2026).
const BLOCKS_EN = {
  nav: 'partials/en/nav.html',
  footer: 'partials/en/footer.html',
  form: 'partials/en/form-angajare.html',
};
const isEnJob = (f) => f.startsWith('en-job-');

const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\s+$/, '');

// Versiunea EN (28 dec 2026): perechile RO -> EN din i18n/pages.json (generate de build-en.mjs) si perechile de joburi
// job-X.html -> en-job-X.html. Comutatorul de limba din meniu ({{LANG_ALT}}) duce la pereche, altfel la /en/.
// Paginile cu pereche in i18n/pages.json primesc si legaturile hreflang in head.
const SITE = 'https://www.zebrapeople.ro';
const EN_PAGES = Object.fromEntries(Object.entries(JSON.parse(read('i18n/pages.json'))).filter(([k]) => !k.startsWith('_')));
const JOB_EN = { 'job-inginer-ofertare.html': 'en-job-tender-engineer.html' };
const JOB_RO = Object.fromEntries(Object.entries(JOB_EN).map(([ro, en]) => [en, ro]));
const urlOf = (f) => '/' + f.replace(/(^|\/)index\.html$/, '$1');
const exists = (f) => fs.existsSync(path.join(ROOT, f));
// Perechea [ro, en] a unei pagini de job, daca ambele exista
function jobPair(file) {
  if (file.startsWith('job-')) { const en = JOB_EN[file] || 'en-' + file; return exists(en) ? [file, en] : null; }
  if (isEnJob(file)) { const ro = JOB_RO[file] || file.slice(3); return exists(ro) ? [ro, file] : null; }
  return null;
}
function langAlt(file) {
  if (EN_PAGES[file]) return urlOf(EN_PAGES[file]);
  const pair = jobPair(file);
  if (isEnJob(file)) return pair ? '/' + pair[0] : '/';
  if (pair) return '/' + pair[1];
  return '/en/';
}
function hreflang(file) {
  const pair = EN_PAGES[file] ? [file, EN_PAGES[file]] : jobPair(file);
  if (!pair) return '';
  const ro = SITE + urlOf(pair[0]), en = SITE + urlOf(pair[1]);
  return `\n  <link rel="alternate" hreflang="ro" href="${ro}">\n  <link rel="alternate" hreflang="en" href="${en}">\n  <link rel="alternate" hreflang="x-default" href="${ro}">`;
}

function partial(name, file) {
  let html = read((isEnJob(file) && BLOCKS_EN[name]) || BLOCKS[name]);
  if (name === 'nav') {
    // Marcheaza pagina curenta in meniu (desktop + mobil)
    html = html.split(`href="/${file}"`).join(`href="/${file}" aria-current="page"`);
    html = html.split('{{LANG_ALT}}').join(langAlt(file));
  }
  if (name === 'head') html += hreflang(file);
  if (name === 'assets' && jobPair(file)) html += hreflang(file); // paginile de joburi nu au blocul head
  if (name === 'form' || name === 'contact-form') {
    html = html
      .replace('data-formspree-id=""', `data-formspree-id="${FORMSPREE_ID}"`)
      .replace('action="https://formspree.io/f/"', `action="https://formspree.io/f/${FORMSPREE_ID}"`);
  }
  if (name === 'form') {
    if (file === 'consultanta-recrutare.html') {
      // Acelasi formular; pe consultanta campul de rol se afiseaza altfel si cererea poarta sursa (brief, pagina Consultanță)
      html = html
        .replace('<label for="zp-rol">Rolul căutat</label>', '<label for="zp-rol">Ce vrei să îmbunătățești?</label>')
        .replace('<input type="hidden" name="_subject"', '<input type="hidden" name="sursa" value="consultanta">\n      <input type="hidden" name="_subject"');
    }
  }
  return html;
}

const decode = (s) => s
  .replace(/<\/p>\s*<p[^>]*>/g, ' ')
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ')
  .replace(/&amp;/g, '&')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ')
  .trim();

function faqSchema(html, file, warnings) {
  const items = [];
  const re = /<details class="zp-faq__item"[^>]*>\s*<summary class="zp-faq__q"[^>]*>\s*<span>([\s\S]*?)<\/span>[\s\S]*?<\/summary>\s*<div class="zp-faq__a"[^>]*>([\s\S]*?)<\/div>\s*<\/details>/g;
  let m;
  while ((m = re.exec(html))) {
    const q = decode(m[1]);
    const a = decode(m[2]);
    const words = a.split(' ').filter(Boolean).length;
    // Articolele din /resurse/ au raspunsuri de 25–40 de cuvinte; restul paginilor, 40–60 (standard stabilit de Cristian, 31 dec 2026)
    const [min, max] = file.startsWith('resurse/') || file === 'test-serie-articol.html' ? [25, 40] : [40, 60];
    if (words < min || words > max) warnings.push(`${file}: răspuns de ${words} cuvinte (interval ${min}–${max}) — „${q}”`);
    items.push({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } });
  }
  if (!items.length) return null;
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items };
  return `<script type="application/ld+json">\n${JSON.stringify(ld, null, 2)}\n</script>`;
}

// Traseul paginii pentru schema BreadcrumbList (31 dec 2026, alinierea cu alachrsolutions.com). „Acasă” se adauga automat,
// iar ultimul element e pagina curenta. Denumirile urmeaza meniul. Expertiza nu are pagina proprie, deci nu apare in traseu.
// Joburile primesc Acasă › Joburi › <titlul jobului din h1>. Articolele din /resurse/ au traseul lor, din build-serie.mjs.
const CRUMBS = {
  'solutii.html': [['Soluții']],
  'recrutare-success-fee.html': [['Soluții', '/solutii.html'], ['Success fee']],
  'fractional-recruiting.html': [['Soluții', '/solutii.html'], ['Recrutare fracțională']],
  'consultanta-recrutare.html': [['Soluții', '/solutii.html'], ['Consultanță în recrutare']],
  'recrutare-sales.html': [['Sales & business development']],
  'recrutare-finance.html': [['Financiar & contabilitate']],
  'executive-search.html': [['Executive Search']],
  'despre.html': [['Despre']],
  'contact.html': [['Contact']],
  'joburi.html': [['Joburi']],
  'resurse.html': [['Resurse']],
  'resurse-angajatori.html': [['Resurse', '/resurse.html'], ['Resurse pentru angajatori']],
  'resurse-candidati.html': [['Resurse', '/resurse.html'], ['Resurse pentru candidați']],
};
function crumbsSchema(html, file) {
  let trail = CRUMBS[file];
  const en = isEnJob(file);
  if (!trail && (file.startsWith('job-') || en)) {
    const h1 = decode((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '');
    if (h1) trail = [[en ? 'Jobs' : 'Joburi', en ? '/en/jobs.html' : '/joburi.html'], [h1]];
  }
  if (!trail) return null;
  const items = [[en ? 'Home' : 'Acasă', en ? '/en/' : '/'], ...trail].map(([name, p], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: SITE + (p || urlOf(file)),
  }));
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items };
  return `  <script type="application/ld+json">\n${JSON.stringify(ld, null, 2)}\n  </script>`;
}

// Paginile din radacina + articolele din /resurse/ (generate de build-serie.mjs, ex. resurse/angajatori/<slug>/index.html)
const listHtml = (dir) => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((d) => {
  const p = path.posix.join(dir, d.name);
  return d.isDirectory() ? listHtml(p) : d.name.endsWith('.html') ? [p] : [];
});
const pages = [
  ...fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')),
  ...(exists('resurse') ? listHtml('resurse') : []),
];
const warnings = [];
let touched = 0;

for (const file of pages) {
  const full = path.join(ROOT, file);
  const before = fs.readFileSync(full, 'utf8');
  if (!before.includes('<!-- zp:')) continue;

  let html = before;
  for (const name of Object.keys(BLOCKS)) {
    const re = new RegExp(`(<!-- zp:${name} -->)[\\s\\S]*?(<!-- /zp:${name} -->)`, 'g');
    html = html.replace(re, (_, open, close) => `${open}\n${partial(name, file)}\n${close}`);
  }

  if (html.includes('<!-- zp:faq-schema -->')) {
    const ld = faqSchema(html, file, warnings);
    html = html.replace(
      /(<!-- zp:faq-schema -->)[\s\S]*?(<!-- \/zp:faq-schema -->)/,
      (_, open, close) => `${open}\n${ld ?? ''}\n${close}`,
    );
  }

  const crumbs = crumbsSchema(html, file);
  if (crumbs) {
    if (html.includes('<!-- zp:crumbs-schema -->')) {
      html = html.replace(/(<!-- zp:crumbs-schema -->)[\s\S]*?(<!-- \/zp:crumbs-schema -->)/, (_, open, close) => `${open}\n${crumbs}\n  ${close}`);
    } else {
      html = html.replace('</head>', `  <!-- zp:crumbs-schema -->\n${crumbs}\n  <!-- /zp:crumbs-schema -->\n</head>`);
    }
  }

  if (html !== before) {
    fs.writeFileSync(full, html);
    touched++;
    console.log(`actualizat: ${file}`);
  }
}

console.log(`${touched} pagini actualizate.`);
if (!FORMSPREE_ID) console.log('Atenție: FORMSPREE_ID e gol — formularele „Vreau să angajez” și Contact nu trimit.');
if (warnings.length) {
  console.log('\nRăspunsuri FAQ în afara intervalului (doar raport, textul nu se schimbă):');
  for (const w of warnings) console.log('  - ' + w);
}
