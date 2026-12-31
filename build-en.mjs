// build-en.mjs — genereaza versiunea EN a site-ului din paginile romanesti (28 dec 2026).
//
// Rulare:  node build-en.mjs            genereaza paginile din en/ si raporteaza textele netraduse
//          node build-en.mjs --missing  in plus, adauga textele netraduse in i18n/en/<pagina>.json, cu valoare goala
//
// Cum functioneaza:
//   - perechile RO -> EN sunt in i18n/pages.json (cheia: pagina romaneasca, valoarea: fisierul din en/);
//   - textele se traduc din i18n/en/<pagina-ro>.json, cu rezerva comuna i18n/en/_common.json:
//       { "raw": [["html ro", "html en"], ...],   inlocuiri exacte de HTML, aplicate primele (fraze cu taguri in interior,
//                                                    sectiuni scoase din EN: valoarea "" sterge fragmentul)
//         "t":   { "text ro": "text en", ... } }   noduri de text si atribute (alt, aria-label, title, meta description...)
//     Cheia e textul romanesc exact cum apare in HTML, cu spatiile multiple comprimate. Valoarea goala = netradus.
//   - meniul, footerul, formularele si cardurile Zebra Framework vin din partials/en/;
//   - linkurile spre paginile cu pereche duc la versiunea EN; joburile spre en-job-*.html, daca exista;
//   - FAQ-ul primeste schema FAQPage generata din textul tradus, ca la build-chrome.mjs.
// Cand se schimba o pagina romaneasca: node build-en.mjs --missing, se traduc cheile noi, apoi node build-en.mjs.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SITE = 'https://www.zebrapeople.ro';
// Acelasi ID ca in build-chrome.mjs, citit de acolo ca sa existe o singura sursa (30 dec 2026)
const FORMSPREE_ID = (fs.readFileSync(path.join(ROOT, 'build-chrome.mjs'), 'utf8').match(/^const FORMSPREE_ID = '([^']*)'/m) || [])[1] || '';
const WRITE_MISSING = process.argv.includes('--missing');

const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const readJSON = (p, fallback) => (fs.existsSync(path.join(ROOT, p)) ? JSON.parse(read(p)) : fallback);
const PAGES = Object.fromEntries(Object.entries(readJSON('i18n/pages.json', {})).filter(([k]) => !k.startsWith('_')));
const JOB_EN = { 'job-inginer-ofertare.html': 'en-job-tender-engineer.html' };
const urlOf = (f) => '/' + f.replace(/(^|\/)index\.html$/, '$1');
const collapse = (s) => s.replace(/\s+/g, ' ').trim();
const hasLetter = (s) => /\p{L}/u.test(s);

// Link romanesc -> link EN (relativ la radacina sau absolut pe domeniu). Restul ramane neschimbat.
function mapHref(href) {
  let prefix = '';
  if (href.startsWith(SITE)) { prefix = SITE; href = href.slice(SITE.length) || '/'; }
  if (!href.startsWith('/') || href.startsWith('//')) return prefix + href;
  const m = href.match(/^\/([^#?]*)([#?].*)?$/);
  if (!m) return prefix + href;
  const file = m[1] === '' ? 'index.html' : m[1];
  const rest = m[2] || '';
  if (PAGES[file]) return prefix + urlOf(PAGES[file]) + rest;
  const job = JOB_EN[file] || (file.startsWith('job-') ? 'en-' + file : null);
  if (job && fs.existsSync(path.join(ROOT, job))) return prefix + '/' + job + rest;
  return prefix + href;
}

const BLOCKS = {
  head: null, // ramane head-common, plus hreflang
  nav: 'partials/en/nav.html',
  footer: 'partials/en/footer.html',
  form: 'partials/en/form-angajare.html',
  'contact-form': 'partials/en/form-contact.html',
  framework: 'partials/en/framework.html',
};

// Blocuri generate care se traduc pe loc, ca text obisnuit al paginii (vezi pasul 2)
// TEST (31 dec 2026): componentele test-* (partials/test-*.html) se traduc pe loc, ca restul paginii
const CONTENT_BLOCKS = new Set(['jobs-home', 'jobs-catalog', 'jobs-schema', 'crumbs-schema', 'test-co-analiza', 'test-co-automatizari', 'test-co-training', 'test-sol-potrivire']);

const ATTRS = ['alt', 'aria-label', 'title', 'placeholder', 'data-zp-msg-missing', 'data-zp-msg-invalid', 'data-zp-role-label', 'data-label'];
const META_TRANSLATE = /(?:name|property)="(?:description|og:title|og:description|og:image:alt|twitter:title|twitter:description|twitter:image:alt)"/;
const LD_SKIP = new Set(['@context', '@type', '@id', 'url', 'logo', 'image', 'sameAs', 'email', 'telephone', 'addressCountry', 'postalCode', 'inLanguage', 'priceCurrency', 'contentUrl', 'item', 'width', 'height']);

const decode = (s) => s
  .replace(/<\/p>\s*<p[^>]*>/g, ' ').replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&#8209;/g, '\u2011').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ').trim();

function faqSchema(html) {
  const items = [];
  const re = /<details class="zp-faq__item"[^>]*>\s*<summary class="zp-faq__q"[^>]*>\s*<span>([\s\S]*?)<\/span>[\s\S]*?<\/summary>\s*<div class="zp-faq__a"[^>]*>([\s\S]*?)<\/div>\s*<\/details>/g;
  let m;
  while ((m = re.exec(html))) items.push({ '@type': 'Question', name: decode(m[1]), acceptedAnswer: { '@type': 'Answer', text: decode(m[2]) } });
  if (!items.length) return '';
  return `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items }, null, 2)}\n</script>`;
}

const common = readJSON('i18n/en/_common.json', { raw: [], t: {} });
let totalMissing = 0;
const report = [];

for (const [roFile, enFile] of Object.entries(PAGES)) {
  const dictPath = `i18n/en/${roFile.replace(/\.html$/, '')}.json`;
  const dict = readJSON(dictPath, { raw: [], t: {} });
  dict.raw ||= []; dict.t ||= {};
  const missing = new Set();
  const tr = (key) => {
    const v = dict.t[key] ?? common.t[key];
    if (v === undefined || v === '') { missing.add(key); return null; }
    return v;
  };

  let html = read(roFile);

  // 1. Inlocuiri exacte de HTML (pagina, apoi comune)
  for (const [from, to] of [...dict.raw, ...(common.raw || [])]) {
    if (!html.includes(from)) { if (dict.raw.some(([f]) => f === from)) report.push(`${roFile}: fragmentul raw nu mai exista: ${collapse(from).slice(0, 70)}…`); continue; }
    html = html.split(from).join(to);
  }

  // 1b. Blocurile doar in romana (ex. sectiunea Resurse de pe Acasa, cu articole nepublicate in engleza) nu apar in EN
  html = html.replace(/[ \t]*<!-- zp:ro-only -->[\s\S]*?<!-- \/zp:ro-only -->\n*/g, '');

  // 2. Blocurile comune se scot din traducere (le inlocuim la final cu varianta EN). Blocurile generate care sunt continut
  //    de pagina (lista de joburi de pe homepage, scrisa de build-jobs.mjs) raman pe loc si se traduc ca restul paginii:
  //    texte din i18n/en/<pagina>.json, linkurile spre en-job-*.html.
  const held = [];
  html = html.replace(/(<!-- zp:([a-z-]+) -->)[\s\S]*?(<!-- \/zp:\2 -->)/g, (all, open, name, close) => {
    if (CONTENT_BLOCKS.has(name)) return all;
    held.push({ open, name, close, inner: all.slice(open.length, all.length - close.length) });
    return `\u0000BLOCK${held.length - 1}\u0000`;
  });

  // 3. Traducerea: noduri de text, atribute, JSON-LD
  const parts = html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>)/);
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (!p) continue;
    if (p.startsWith('<script')) {
      if (!/application\/ld\+json/.test(p)) continue;
      const open = p.slice(0, p.indexOf('>') + 1);
      const body = p.slice(open.length, -'</script>'.length);
      let data;
      try { data = JSON.parse(body); } catch { report.push(`${roFile}: JSON-LD invalid, lasat neschimbat`); continue; }
      const walk = (o, k) => {
        if (typeof o === 'string') {
          if (k === 'inLanguage') return o.replace(/^ro(-RO)?$/, 'en');
          if (o.startsWith(SITE) || o.startsWith('/')) return mapHref(o);
          if (LD_SKIP.has(k) || !hasLetter(o) || /^https?:/.test(o)) return o;
          return tr(collapse(o)) ?? o;
        }
        if (Array.isArray(o)) return o.map((x) => walk(x, k));
        if (o && typeof o === 'object') { for (const key of Object.keys(o)) o[key] = walk(o[key], key); return o; }
        return o;
      };
      const indent = (parts[i - 1] || '').match(/[ \t]*$/)[0];
      parts[i] = `${open}\n${JSON.stringify(walk(data, ''), null, 2).split('\n').map((l) => indent + '  ' + l).join('\n')}\n${indent}</script>`;
      continue;
    }
    if (p.startsWith('<style') || p.startsWith('<!--')) continue;
    if (p.startsWith('<')) {
      let tag = p;
      for (const a of ATTRS) {
        tag = tag.replace(new RegExp(`(\\s${a}=")([^"]*)(")`, 'g'), (all, o, v, c) => (hasLetter(v) ? o + (tr(collapse(v)) ?? v) + c : all));
      }
      if (/^<meta\b/.test(tag) && META_TRANSLATE.test(tag)) {
        tag = tag.replace(/(\scontent=")([^"]*)(")/, (all, o, v, c) => o + (tr(collapse(v)) ?? v) + c);
      }
      if (/^<option\b/.test(tag) || /^<input\b[^>]*type="(?:submit|button)"/.test(tag)) {
        tag = tag.replace(/(\svalue=")([^"]*)(")/, (all, o, v, c) => (hasLetter(v) ? o + (tr(collapse(v)) ?? v) + c : all));
      }
      tag = tag.replace(/(\s(?:href|content)=")([^"]*)(")/g, (all, o, v, c) => o + mapHref(v) + c);
      parts[i] = tag;
      continue;
    }
    if (p.includes('\u0000')) continue;
    if (!hasLetter(p)) continue;
    const key = collapse(p);
    const v = tr(key);
    if (v !== null) parts[i] = p.match(/^\s*/)[0] + v + p.match(/\s*$/)[0];
  }
  html = parts.join('');

  // 4. Blocurile comune in varianta EN
  html = html.replace(/\u0000BLOCK(\d+)\u0000/g, (_, n) => {
    const b = held[+n];
    let inner;
    if (b.name === 'head') {
      const ro = SITE + urlOf(roFile), en = SITE + urlOf(enFile);
      inner = '\n' + read('partials/head-common.html').replace(/\s+$/, '') +
        `\n  <link rel="alternate" hreflang="ro" href="${ro}">\n  <link rel="alternate" hreflang="en" href="${en}">\n  <link rel="alternate" hreflang="x-default" href="${ro}">\n`;
    } else if (b.name === 'assets') {
      inner = b.inner; // doar CSS + JS, la fel in ambele limbi
    } else if (b.name === 'faq-schema') {
      inner = '\n\u0000FAQ\u0000\n';
    } else if (BLOCKS[b.name]) {
      let part = read(BLOCKS[b.name]).replace(/\s+$/, '');
      if (b.name === 'nav') {
        part = part.split(`href="${urlOf(enFile)}"`).join(`href="${urlOf(enFile)}" aria-current="page"`);
        part = part.split('{{LANG_ALT}}').join(urlOf(roFile));
      }
      if (b.name === 'form' || b.name === 'contact-form') {
        part = part.replace('data-formspree-id=""', `data-formspree-id="${FORMSPREE_ID}"`).replace('action="https://formspree.io/f/"', `action="https://formspree.io/f/${FORMSPREE_ID}"`);
      }
      if (b.name === 'form' && roFile === 'consultanta-recrutare.html') {
        part = part.replace('<label for="zp-rol">Role you are hiring for</label>', '<label for="zp-rol">What would you like to improve?</label>')
          .replace('<input type="hidden" name="_subject"', '<input type="hidden" name="sursa" value="consultanta">\n      <input type="hidden" name="_subject"');
      }
      inner = '\n' + part + '\n';
    } else {
      inner = b.inner; report.push(`${roFile}: blocul zp:${b.name} nu are varianta EN`);
    }
    return b.open + inner + b.close;
  });
  html = html.replace('\u0000FAQ\u0000', faqSchema(html));

  // 5. Limba documentului
  html = html.replace(/<html lang="ro">/, '<html lang="en">').replace(/content="ro_RO"/g, 'content="en_GB"');

  const out = path.join(ROOT, enFile);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);

  // 6. Raport: texte netraduse si diacritice romanesti ramase in textul vizibil
  const visible = html.replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '')
    .replace(/<address[\s\S]*?<\/address>/g, '').replace(/<[^>]+>/g, ' ');
  const ro = (visible.match(/[^.!?\n]*[ăâîșțĂÂÎȘȚ][^.!?\n]*/g) || []).map(collapse).filter((s) => s && !/Șoseaua București Nord|Română|română/.test(s));
  totalMissing += missing.size;
  report.push(`${enFile}: ${missing.size} texte netraduse${ro.length ? `, ${ro.length} fragmente cu diacritice` : ''}`);

  if (WRITE_MISSING && missing.size) {
    for (const k of missing) if (!(k in dict.t)) dict.t[k] = '';
    fs.mkdirSync(path.join(ROOT, 'i18n/en'), { recursive: true });
    fs.writeFileSync(path.join(ROOT, dictPath), JSON.stringify(dict, null, 2) + '\n');
  }
}

console.log(report.join('\n'));
console.log(`\nTotal texte netraduse: ${totalMissing}${WRITE_MISSING ? ' (adaugate in i18n/en/*.json, cu valoare goala)' : ''}`);
