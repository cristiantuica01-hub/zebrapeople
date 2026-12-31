// build-jobs.mjs — toate listele de joburi, dintr-o singura sursa.
//
// Rulare: node build-jobs.mjs        (dupa orice schimbare la un job; apoi node build-chrome.mjs, daca s-a schimbat meniul)
//         node build-jobs.mjs --check (doar verifica, nu scrie nimic)
//
// SURSA: fiecare pagina job-*.html (RO) are in <head> blocul
//   <!-- zp:job --><script type="application/json" id="zp-job">{…}</script><!-- /zp:job -->
// cu campurile (JSON valid, fara comentarii):
//   status            "activ" | "arhivat"   — singura definitie a unui job activ
//   titluScurt        titlul din liste; null = titlul oficial (H1-ul paginii, identic cu titlul din schema JobPosting)
//   industrie         industria, exact ca in anuntul original
//   industrieAfisata  eticheta afisata in interfata romaneasca, daca difera de original; altfel null
//   domeniu           "sales" | "finance" | "executive" | "altele" — gruparea mare (data-category pe homepage)
//   departament       departamentul real, in romana, afisat in tabelul de pe joburi.html (ex. "Vânzări", "IT", "Resurse umane")
//   mod               "La sediu" | "Hibrid" | "Remote" | "Pe teren" | null (null = nu e confirmat in anunt, nu se afiseaza)
//   locatie           locatia scurta din liste
// Datele de publicare nu conteaza pentru liste (decis de Cristian, 29 dec 2026); datePosted ramane doar in schema JobPosting.
// La un job arhivat ajung status si industrie.
//
// SELECTIA DE PE HOMEPAGE: data/joburi-homepage.json, lista ordonata de slug-uri (job-<slug>.html), maximum 6.
// E editoriala: nu se schimba singura dupa data.
//
// CE GENEREAZA (continutul dintre marcaje e rescris la fiecare rulare):
//   index.html     zp:jobs-home      — cele 6 joburi selectate (si banda de sub hero, care le citeste din JS)
//   joburi.html    zp:jobs-catalog (tabelul), zp:jobs-schema
//   job-*.html     zp:robots, zp:job-back, zp:job-sidebar, zp:job-archived, zp:job-tag, zp:job-apply, zp:job-more, zp:job-sticky;
//                  la arhivat: noindex, schema JobPosting scoasa, blocul de aplicare ascuns
//   sitemap.xml    zp:jobs-sitemap   — catalogul si joburile active
//
// UN JOB NOU: copiezi o pagina job-*.html activa, schimbi anuntul, schema si blocul zp-job, rulezi scriptul.
// ARHIVARE: "status": "arhivat" in blocul paginii, apoi rulezi scriptul. Pagina ramane accesibila prin link direct.
// Paginile en-job-*.html nu sunt atinse (versiunea EN vine separat).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SITE = 'https://www.zebrapeople.ro';
const CHECK = process.argv.includes('--check');
const MAX_HOME = 6;

const DOMAINS = { sales: 'Sales & marketing', finance: 'Financiar', executive: 'Management', altele: 'Altele' };
const MODES = ['La sediu', 'Hibrid', 'Remote', 'Pe teren'];

const errors = [];
const warnings = [];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const decode = (s) => String(s)
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

function blockRe(name) {
  return new RegExp(`(<!-- ${name} -->)[\\s\\S]*?(<!-- /${name} -->)`);
}
function setBlock(html, name, content, file) {
  const re = blockRe(name);
  if (!re.test(html)) { errors.push(`${file}: lipseste marcajul <!-- ${name} -->`); return html; }
  return html.replace(re, (_, open, close) => `${open}\n${content}${content ? '\n' : ''}${close}`);
}

// ---------- 1. Citirea surselor ----------
const files = fs.readdirSync(ROOT).filter((f) => /^job-.+\.html$/.test(f)).sort();
const jobs = [];

for (const file of files) {
  const html = read(file);
  const slug = file.slice(4, -5);
  const url = `${SITE}/${file}`;
  const m = html.match(/<script type="application\/json" id="zp-job">([\s\S]*?)<\/script>/);
  if (!m) { errors.push(`${file}: lipseste blocul zp-job`); continue; }
  let meta;
  try { meta = JSON.parse(m[1]); } catch (e) { errors.push(`${file}: blocul zp-job nu e JSON valid (${e.message})`); continue; }

  const h1m = html.match(/<h1 class="job-title-h">([\s\S]*?)<\/h1>/);
  const title = h1m ? decode(h1m[1]) : '';
  if (!title) errors.push(`${file}: lipseste H1-ul (titlul oficial)`);

  let posting = null;
  for (const s of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const d = JSON.parse(s[1]); if (d['@type'] === 'JobPosting') posting = d; } catch (e) { errors.push(`${file}: JSON-LD invalid (${e.message})`); }
  }

  const apply = html.match(/<a href="(mailto:[^"]+)" class="zp-btn zp-btn--primary job-form-btn">\s*([^<]*?)\s*</);
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  const ogUrl = (html.match(/<meta property="og:url" content="([^"]+)"/) || [])[1];

  const job = {
    file, slug, url, title,
    status: meta.status,
    short: meta.titluScurt || title,
    industry: meta.industrie || '',
    industryShown: meta.industrieAfisata || meta.industrie || '',
    domain: meta.domeniu, department: meta.departament, mode: meta.mod ?? null, location: meta.locatie,
    date: posting && posting.datePosted,
    posting, canonical, ogUrl,
    applyHref: apply && apply[1], applyLabel: apply && apply[2],
  };

  // ---------- 2. Verificari ----------
  if (!['activ', 'arhivat'].includes(job.status)) errors.push(`${file}: status necunoscut „${job.status}” (activ | arhivat)`);
  if (canonical !== url) errors.push(`${file}: canonical „${canonical}”, trebuie ${url}`);
  if (ogUrl && ogUrl !== url) warnings.push(`${file}: og:url „${ogUrl}” difera de canonical`);
  if (job.status === 'activ') {
    for (const k of ['titluScurt', 'industrie', 'industrieAfisata', 'domeniu', 'departament', 'mod', 'locatie']) {
      if (!(k in meta)) errors.push(`${file}: lipseste campul „${k}” din zp-job`);
    }
    if (!DOMAINS[job.domain]) errors.push(`${file}: domeniu necunoscut „${job.domain}”`);
    if (job.mode !== null && !MODES.includes(job.mode)) errors.push(`${file}: mod de lucru necunoscut „${job.mode}” (${MODES.join(' | ')} | null)`);
    if (!job.department) errors.push(`${file}: lipseste departamentul`);
    if (!job.location) errors.push(`${file}: lipseste locatia`);
    if (!job.industry) errors.push(`${file}: lipseste industria`);
    if (!job.applyHref) errors.push(`${file}: nu gasesc butonul de aplicare (mailto) din blocul de jos`);
    if (!posting) errors.push(`${file}: job activ fara schema JobPosting`);
    else {
      if (decode(posting.title || '') !== title) warnings.push(`${file}: titlul din schema („${posting.title}”) difera de H1 („${title}”)`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(posting.datePosted || '')) errors.push(`${file}: datePosted lipseste sau nu e AAAA-LL-ZZ`);
      if (!posting.description) errors.push(`${file}: schema fara description`);
      if (!posting.hiringOrganization || !posting.hiringOrganization.name) errors.push(`${file}: schema fara hiringOrganization`);
      const remote = posting.jobLocationType === 'TELECOMMUTE';
      if (remote && !posting.applicantLocationRequirements) errors.push(`${file}: job remote fara applicantLocationRequirements`);
      if (!remote && !posting.jobLocation) errors.push(`${file}: schema fara jobLocation`);
      if (posting.url && posting.url !== url) warnings.push(`${file}: url-ul din schema difera de canonical`);
      [].concat(posting.jobLocation || []).forEach((l) => {
        if (!l.address || !l.address.addressCountry) warnings.push(`${file}: o adresa din jobLocation nu are addressCountry`);
      });
    }
  }
  jobs.push(job);
}

const active = jobs.filter((j) => j.status === 'activ');
const archived = jobs.filter((j) => j.status === 'arhivat');

// Ordinea din catalog si din listele laterale: comerciale, financiare, de conducere, celelalte; in fiecare grup, alfabetic.
const order = Object.keys(DOMAINS);
active.sort((a, b) =>
  order.indexOf(a.domain) - order.indexOf(b.domain) ||
  a.short.localeCompare(b.short, 'ro'));

// Selectia de pe homepage
let featured = [];
try {
  const data = JSON.parse(read('data/joburi-homepage.json'));
  const list = Array.isArray(data.joburi) ? data.joburi : [];
  if (list.length > MAX_HOME) errors.push(`data/joburi-homepage.json: ${list.length} joburi, maximum ${MAX_HOME}`);
  const seen = new Set();
  for (const slug of list) {
    if (seen.has(slug)) { errors.push(`data/joburi-homepage.json: „${slug}” apare de doua ori`); continue; }
    seen.add(slug);
    const job = jobs.find((j) => j.slug === slug);
    if (!job) errors.push(`data/joburi-homepage.json: nu exista job-${slug}.html`);
    else if (job.status !== 'activ') errors.push(`data/joburi-homepage.json: job-${slug}.html e arhivat`);
    else featured.push(job);
  }
} catch (e) { errors.push(`data/joburi-homepage.json: ${e.message}`); }

if (errors.length) {
  console.error('Oprit, nu am scris nimic:\n  ' + errors.join('\n  '));
  process.exit(1);
}

// ---------- 3. Fragmente ----------
const metaLine = (j) => [j.mode, j.location].filter(Boolean).join(' · ');

function card(j, current) {
  return `<a class="job-card" href="/${j.file}"${current ? ' aria-current="page"' : ''} data-zp-job-link>` +
    `<span class="job-card__title">${esc(j.short)}</span>` +
    `<span class="job-card__industry">${esc(j.industryShown)}</span>` +
    `<span class="job-card__meta">${esc(metaLine(j))}</span></a>`;
}

function sidebar(currentFile) {
  return [
    '        <p class="job-sidebar__heading">Joburi active</p>',
    '        <ul class="job-cards">',
    ...active.map((j) => `          <li>${card(j, j.file === currentFile)}</li>`),
    '        </ul>',
  ].join('\n');
}

// Catalogul (29 dec 2026, modelul „Open positions” dat de Cristian): tabel Poziție / Locație / Departament / Mod de lucru;
// tot randul e link spre pagina jobului (acolo: lista in stanga, detaliile in dreapta)
// Titlul din tabel (31 dec 2026, cerut de Cristian): partea de dupa prima liniuta („— Regiunea Sud-Est”) sta intr-un span
// separat, ascuns pe telefon (zp-jobtable__extra in site.css); pe desktop titlul se vede intreg, ca inainte.
// Exceptii, pe fisierul jobului: un text = titlul de pe telefon; null = titlul se vede intreg si pe telefon.
const MOBILE_TITLE = {
  'job-business-development-manager.html': 'Business Development Manager (Renewables)',
  'job-hr-software-consultant.html': null, // „German Speaker” e cerinta eliminatorie, ramane in titlu
};
function posTitle(t, file) {
  const fix = (s) => esc(s).replace(/-/g, '&#8209;');
  if (file in MOBILE_TITLE) {
    const mob = MOBILE_TITLE[file];
    return mob === null ? fix(t) : `<span class="zp-jobtable__full">${fix(t)}</span><span class="zp-jobtable__mob">${fix(mob)}</span>`;
  }
  const m = t.match(/^(.+?)(\s+[—–-]\s+.+)$/);
  return m ? `<span class="zp-jobtable__name">${fix(m[1])}</span><span class="zp-jobtable__extra">${fix(m[2])}</span>` : fix(t);
}

function catalogTable() {
  // Joburile din acelasi departament stau impreuna: departamentele in ordinea primei aparitii in lista generala, apoi titlul
  const deps = [...new Set(active.map((j) => j.department))];
  const rows = [...active].sort((a, b) => deps.indexOf(a.department) - deps.indexOf(b.department) || a.short.localeCompare(b.short, 'ro'));
  return [
    '      <table class="zp-jobtable">',
    '        <thead><tr><th scope="col">Poziție</th><th scope="col">Locație</th><th scope="col">Departament</th><th scope="col">Mod de lucru</th></tr></thead>',
    '        <tbody>',
    ...rows.map((j) =>
      `          <tr><td class="zp-jobtable__pos"><a class="zp-jobtable__link" href="/${j.file}">${posTitle(j.short, j.file)}</a></td>` +
      `<td>${esc(j.location)}</td><td>${esc(j.department)}</td><td>${j.mode ? `<span class="zp-jobtable__mode">${esc(j.mode)}</span>` : '<span class="zp-jobtable__na">—</span>'}</td></tr>`),
    '        </tbody>',
    '      </table>',
  ].join('\n');
}

const homeRows = featured.map((j) =>
  `        <li data-category="${j.domain}"><a class="zp-job" href="/${j.file}"><span class="zp-job__body"><span class="zp-job__title">${esc(j.short)}</span><span class="zp-job__meta">${esc(metaLine(j))}</span></span><span class="zp-job__arrow" aria-hidden="true">↗</span></a></li>`).join('\n');

const itemList = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Joburi active',
  numberOfItems: active.length,
  itemListElement: active.map((j, i) => ({ '@type': 'ListItem', position: i + 1, url: j.url, name: j.title })),
};

// „Joburi recomandate” (31 dec 2026, cerut de Cristian): pe mobil, dupa blocul de aplicare, o banda care se misca lent,
// ca „Joburi active” de pe Acasa (clasele zp-jobstrip, miscarea din site.js prin data-zp-strip). Contine celelalte joburi
// active, intai cele din acelasi domeniu. De la 960px e ascunsa: acolo lista din stanga face acelasi lucru.
// Butonul „Vezi toate joburile active” ramane sub banda.
// Banda se poate trage cu degetul si se opreste la atingere (zpStripSwipe in site.js, 31 dec 2026).
function recsStrip(j) {
  const altele = active.filter((x) => x.file !== j.file)
    .sort((a, b) => (a.domain === j.domain ? 0 : 1) - (b.domain === j.domain ? 0 : 1));
  const more = '          <a class="zp-btn zp-btn--secondary job-more" href="/joburi.html">Vezi toate joburile active</a>';
  if (!altele.length) return more.replace(/^ {2}/, '');
  return [
    '        <section class="zp-jobstrip job-recs" aria-labelledby="job-recs-title" data-zp-strip>',
    '          <div class="zp-container zp-jobstrip__head">',
    '            <h2 class="zp-jobstrip__title" id="job-recs-title">Joburi recomandate</h2>',
    '          </div>',
    '          <div class="zp-jobstrip__viewport" data-zp-jobstrip-viewport>',
    '            <ul class="zp-jobstrip__track" data-zp-jobstrip-track>',
    ...altele.map((x) =>
      '              <li><article class="zp-jobcard">' +
      `<p class="zp-jobcard__domain">${esc(x.department)}</p>` +
      `<h3 class="zp-jobcard__title">${esc(x.short)}</h3>` +
      `<p class="zp-jobcard__place">${esc(x.location || '\u00a0')}</p>` +
      `<a class="zp-jobcard__link" href="/${x.file}" aria-label="Vezi rolul: ${esc(x.short)}">Vezi rolul <span class="zp-jobcard__arrow" aria-hidden="true">→</span></a>` +
      '</article></li>'),
    '            </ul>',
    '          </div>',
    '          <div class="zp-container zp-jobstrip__foot">',
    more,
    '          </div>',
    '        </section>',
  ].join('\n');
}

// ---------- 4. Scriere ----------
const changed = [];
function write(file, html) {
  if (html !== read(file)) { changed.push(file); if (!CHECK) fs.writeFileSync(path.join(ROOT, file), html); }
}

for (const j of jobs) {
  let h = read(j.file);
  const isActive = j.status === 'activ';
  h = setBlock(h, 'zp:robots', `  <meta name="robots" content="${isActive ? 'index, follow' : 'noindex, follow'}">`, j.file);
  h = setBlock(h, 'zp:job-back', '    <a class="job-back" href="/joburi.html"><span class="job-back__arrow" aria-hidden="true">←</span> Toate joburile</a>', j.file);
  h = setBlock(h, 'zp:job-sidebar', sidebar(j.file), j.file);
  h = setBlock(h, 'zp:job-tag', j.industryShown ? `          <div class="job-company-tag">${esc(j.industryShown)}</div>` : '', j.file);
  h = setBlock(h, 'zp:job-more', recsStrip(j), j.file);
  if (isActive) {
    h = setBlock(h, 'zp:job-archived', '', j.file);
    h = setBlock(h, 'zp:job-apply', [
      '          <div class="job-apply-top">',
      `            <a class="zp-btn zp-btn--primary job-apply-btn" href="${j.applyHref}" data-zp-apply-top>${esc(j.applyLabel)}</a>`,
      '          </div>',
    ].join('\n'), j.file);
    h = setBlock(h, 'zp:job-sticky', [
      '<div class="job-sticky" data-zp-sticky-apply>',
      `  <a class="zp-btn zp-btn--primary job-sticky__btn" href="${j.applyHref}">${esc(j.applyLabel)}</a>`,
      '</div>',
    ].join('\n'), j.file);
    h = h.replace(/<div class="job-form-block" data-zp-apply hidden>/, '<div class="job-form-block" data-zp-apply>');
  } else {
    h = setBlock(h, 'zp:job-archived', [
      '        <div class="job-closed" role="status">',
      '          <p class="job-closed__title">Acest rol nu mai este activ.</p>',
      '          <p class="job-closed__text">Explorează celelalte oportunități disponibile prin Zebra People.</p>',
      '          <a class="zp-btn zp-btn--primary" href="/joburi.html">Vezi joburile active</a>',
      '        </div>',
    ].join('\n'), j.file);
    h = setBlock(h, 'zp:job-apply', '', j.file);
    h = setBlock(h, 'zp:job-sticky', '', j.file);
    h = h.replace(/<div class="job-form-block" data-zp-apply>/, '<div class="job-form-block" data-zp-apply hidden>');
    // Un job arhivat nu mai are schema JobPosting (Google cere scoaterea ei cand postul s-a inchis)
    if (j.posting) {
      h = h.replace(/\n?<!-- zp:jobposting -->[\s\S]*?<!-- \/zp:jobposting -->/, '');
      h = h.replace(/\s*<script type="application\/ld\+json">\s*\{\s*"@context": "https:\/\/schema\.org",\s*"@type": "JobPosting"[\s\S]*?<\/script>/, '');
      warnings.push(`${j.file}: arhivat — schema JobPosting a fost scoasa`);
    }
  }
  write(j.file, h);
}

// Homepage
{
  let h = read('index.html');
  h = setBlock(h, 'zp:jobs-home', homeRows, 'index.html');
  write('index.html', h);
}

// Catalogul
{
  let h = read('joburi.html');
  h = setBlock(h, 'zp:jobs-catalog', active.length ? catalogTable() : '      <p class="zp-jobtable__empty">Momentan nu avem poziții active.</p>', 'joburi.html');
  h = setBlock(h, 'zp:jobs-schema', `  <script type="application/ld+json">\n${JSON.stringify(itemList, null, 2)}\n  </script>`, 'joburi.html');
  write('joburi.html', h);
}

// Sitemap: catalogul + joburile active; data lastmod existenta se pastreaza, URL-urile noi primesc data de azi
{
  let h = read('sitemap.xml');
  const lastmod = {};
  for (const m of h.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) lastmod[m[1]] = m[2];
  const today = new Date().toISOString().slice(0, 10);
  const urls = [`${SITE}/joburi.html`, ...active.map((j) => j.url)];
  const entries = urls.map((u) => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${lastmod[u] || today}</lastmod>\n  </url>`).join('\n');
  h = setBlock(h, 'zp:jobs-sitemap', entries, 'sitemap.xml');
  for (const j of archived) if (h.includes(`<loc>${j.url}</loc>`)) errors.push(`sitemap.xml: jobul arhivat ${j.file} apare in afara blocului generat`);
  if (!errors.length) write('sitemap.xml', h);
}

if (errors.length) {
  console.error('Erori:\n  ' + errors.join('\n  '));
  process.exit(1);
}

// ---------- 5. Raport ----------
console.log(`${active.length} joburi active, ${archived.length} arhivate. Homepage: ${featured.length} (${featured.map((j) => j.slug).join(', ')}).`);
if (warnings.length) console.log('Atentionari:\n  ' + warnings.join('\n  '));
console.log(CHECK ? `--check: s-ar schimba ${changed.length} fisiere${changed.length ? ': ' + changed.join(', ') : ''}` : `Scrise: ${changed.length ? changed.join(', ') : 'nimic nou'}`);
