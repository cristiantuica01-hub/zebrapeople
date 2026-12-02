// Generator blog Zebra People
// Ruleaza: node build-blog.mjs
// Adauga un articol nou in ARTICOLE (cel mai recent primul) si ruleaza din nou.

import fs from 'fs';
import path from 'path';

const ROOT = path.dirname(new URL(import.meta.url).pathname);

// ─────────────────────────────────────────────────────────────
//  ARTICOLE — adauga aici. Cel mai recent primul.
//
//  slug      → numele fisierului: blog-<slug>.html
//  titlu     → titlul articolului
//  rezumat   → 1-2 fraze, apar in lista si in preview-ul de share
//  categorie → "candidati" sau "angajatori"
//  data      → "2026-08-05" (ISO, pentru sortare corecta)
//  dataText  → "5 august 2026" (ce se afiseaza)
//  continut  → HTML: <p>, <h2>, <ul><li>, <blockquote>
// ─────────────────────────────────────────────────────────────
const ARTICOLE = [
  {
    slug: 'ce-cauta-recrutorii-intr-un-cv',
    titlu: 'Ce caută de fapt recrutorii într-un CV',
    rezumat: 'Un CV bun nu e o listă de responsabilități, ci o dovadă de rezultate. Ce ne face să oprim scroll-ul la a treia secundă.',
    categorie: 'candidati',
    data: '2026-08-05',
    dataText: '5 august 2026',
    continut: `
<p>Petrecem în medie sub un minut cu fiecare CV la prima trecere. Nu e superficialitate — e volum. Iar în acel minut, câteva lucruri decid dacă profilul merge mai departe sau nu.</p>

<h2>Rezultate, nu responsabilități</h2>
<p>Cea mai frecventă greșeală e descrierea postului în locul realizărilor. „Responsabil de gestionarea echipei de vânzări" nu spune nimic — orice om pe acel rol ar fi scris la fel. „Am condus o echipă de 8 oameni și am crescut vânzările cu 34% în doi ani" spune tot.</p>
<p>Dacă nu ai cifre, folosește context: ce era înainte, ce ai schimbat, ce s-a întâmplat după.</p>

<h2>Primele cinci rânduri contează cel mai mult</h2>
<p>Un scurt paragraf la început, care spune cine ești profesional și ce cauți, economisește timp tuturor. Nu „profesionist dedicat și orientat spre rezultate" — asta scrie toată lumea. Mai degrabă: „Financial Controller cu 7 ani în producție, specializat în bugetare și raportare de grup. Caut un rol de Finance Manager într-o companie cu operațiuni internaționale."</p>

<h2>Golurile din CV nu sunt o problemă</h2>
<p>O pauză de un an nu descalifică pe nimeni. Ce ridică semne de întrebare e absența oricărei explicații. O linie — „pauză pentru creșterea copilului", „sabatic", „recalificare" — închide subiectul înainte să devină întrebare.</p>

<h2>Lungimea</h2>
<p>Două pagini sunt suficiente pentru majoritatea rolurilor. Peste zece ani de experiență justifică a treia. Ce a fost acum cincisprezece ani poate fi comprimat în două rânduri.</p>

<h2>Ce nu mai e nevoie să incluzi</h2>
<ul>
  <li>Data nașterii, starea civilă, fotografia — în multe piețe sunt chiar contraproductive</li>
  <li>„Referințe disponibile la cerere" — se subînțelege</li>
  <li>Competențe generice de tip „Microsoft Office" pentru roluri senior</li>
</ul>

<p>Un CV bun nu îți ia jobul — dar unul slab îți poate lua șansa de a ajunge la interviu, unde chiar contezi.</p>
`
  },
  {
    slug: 'cum-scurtezi-procesul-de-recrutare',
    titlu: 'De ce pierzi candidați buni: procesul e prea lung',
    rezumat: 'Cei mai buni candidați sunt pe piață două-trei săptămâni. Dacă procesul tău durează șase, nu concurezi pentru ei — doar îi vezi plecând.',
    categorie: 'angajatori',
    data: '2026-07-22',
    dataText: '22 iulie 2026',
    continut: `
<p>Cea mai frecventă cauză a unei recrutări eșuate nu e lipsa candidaților. E ritmul. Un candidat bun are, de regulă, trei procese în paralel — cine ajunge primul la ofertă câștigă.</p>

<h2>Unde se pierde timpul</h2>
<p>Rareori într-un singur loc. De obicei se acumulează:</p>
<ul>
  <li>Trei zile până se citesc CV-urile</li>
  <li>O săptămână până se găsește un slot pentru primul interviu</li>
  <li>Încă una pentru al doilea, cu alt decident</li>
  <li>Câteva zile de tăcere pentru „aliniere internă"</li>
  <li>O săptămână până se aprobă oferta</li>
</ul>
<p>Fiecare pas pare rezonabil. Împreună înseamnă o lună în care candidatul a semnat altundeva.</p>

<h2>Ce funcționează</h2>
<p><strong>Blochează sloturi din timp.</strong> Înainte să înceapă recrutarea, rezervă în calendar două ferestre pe săptămână pentru interviuri. Fără asta, fiecare programare devine o negociere de agende.</p>
<p><strong>Comasează etapele.</strong> Două interviuri de 45 de minute în aceeași zi, cu decidenți diferiți, sunt mai eficiente decât două întâlniri la o săptămână distanță — și pentru voi, și pentru candidat.</p>
<p><strong>Decide cine decide.</strong> Multe procese se blochează pentru că nu e clar cine dă verdictul final. Stabilește asta înainte de primul interviu.</p>
<p><strong>Răspunde în 48 de ore.</strong> Chiar și un „mai avem nevoie de câteva zile" ține candidatul angajat. Tăcerea e interpretată ca refuz.</p>

<h2>Costul real al întârzierii</h2>
<p>Un rol neocupat costă mai mult decât salariul economisit: muncă redistribuită, proiecte amânate, presiune pe echipa rămasă. Când calculezi așa, o zi în plus de proces nu mai pare gratuită.</p>

<p>Nu pledăm pentru decizii pripite. Un proces rapid și unul superficial nu sunt același lucru. Dar între o evaluare temeinică în două săptămâni și una la fel de temeinică în șase, diferența nu e calitatea — e câți candidați mai sunt disponibili la final.</p>
`
  }
];

// ─────────────────────────────────────────────────────────────
const CAT = {
  candidati:  { eticheta: 'Pentru candidați',  culoare: '#E321D7' },
  angajatori: { eticheta: 'Pentru angajatori', culoare: '#7C3AED' }
};

const chrome = JSON.parse(fs.readFileSync('/tmp/chrome.json', 'utf8'));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function head(titlu, descriere, url, extra = '') {
  return chrome.head
    .replace(/\n  <link rel="canonical" href="[^"]*">/, '')
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(titlu)} — Zebra People</title>\n  <link rel="canonical" href="https://www.zebrapeople.ro/${url}">`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(descriere)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="https://www.zebrapeople.ro/${url}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(titlu)} — Zebra People">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(descriere)}">`)
    .replace(/<meta property="og:type" content="[^"]*">/, `<meta property="og:type" content="article">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(titlu)} — Zebra People">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(descriere)}">`)
    .replace('</head>', `${extra}\n</head>`);
}

// navbar cu "Blog" evidentiat
const navBlog = chrome.nav
  .replace('style="color:#E321D7;">Joburi Active</a>', '>Joburi Active</a>')
  .replace('<a href="https://diviziamedicala.ro"', '<a href="blog.html" class="nav-link" style="color:#E321D7;">Blog</a>\n      <a href="https://diviziamedicala.ro"');
const mobBlog = chrome.mob
  .replace('style="font-size:16px;color:#E321D7;">Joburi Active</a>', 'style="font-size:16px;">Joburi Active</a>')
  .replace('<a href="https://diviziamedicala.ro"', '<a href="blog.html" class="nav-link mobile-close" style="font-size:16px;color:#E321D7;">Blog</a>\n    <a href="https://diviziamedicala.ro"');

const STIL = `
  <style>
    .blog-hero { max-width:760px; margin:0 auto 48px; text-align:center; }
    .blog-h1 { font-family:'Plus Jakarta Sans',sans-serif; font-size:clamp(30px,4.5vw,44px); font-weight:800; letter-spacing:-0.03em; color:#1A1A1A; margin-bottom:14px; line-height:1.1; }
    .blog-sub { font-size:16px; color:#71717A; line-height:1.7; }
    .blog-filters { display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-bottom:40px; }
    .blog-filter { font-family:'Inter',sans-serif; font-size:13px; font-weight:600; padding:8px 18px; border-radius:99px; border:1px solid #F0E6EF; background:#fff; color:#71717A; cursor:pointer; transition:border-color .2s, color .2s, background .2s; }
    .blog-filter:hover { border-color:#DBC0D8; color:#1A1A1A; }
    .blog-filter.active { background:#E321D7; border-color:#E321D7; color:#fff; }
    .blog-filter:focus-visible { outline:2px solid #E321D7; outline-offset:2px; }
    .blog-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(320px,1fr)); gap:20px; max-width:1060px; margin:0 auto; }
    .blog-card { display:flex; flex-direction:column; background:#fff; border:1px solid #F0E6EF; border-radius:16px; padding:28px; text-decoration:none; transition:transform .25s cubic-bezier(.34,1.56,.64,1), box-shadow .25s ease, border-color .2s; }
    .blog-card:hover { transform:translateY(-3px); border-color:#EBD5E9; box-shadow:0 8px 30px rgba(0,0,0,.06), 0 0 24px rgba(227,33,215,.05); }
    .blog-card:focus-visible { outline:2px solid #E321D7; outline-offset:3px; }
    .blog-cat { display:inline-block; align-self:flex-start; font-size:10.5px; font-weight:700; letter-spacing:.09em; text-transform:uppercase; padding:4px 10px; border-radius:5px; margin-bottom:14px; }
    .blog-card-title { font-family:'Plus Jakarta Sans',sans-serif; font-size:19px; font-weight:700; letter-spacing:-0.02em; color:#1A1A1A; line-height:1.32; margin-bottom:10px; }
    .blog-card-sum { font-size:14.5px; color:#71717A; line-height:1.65; margin-bottom:18px; flex:1; }
    .blog-date { font-size:12px; color:#A1A1AA; }
    .blog-empty { text-align:center; color:#A1A1AA; font-size:15px; padding:48px 0; grid-column:1/-1; }

    .art-wrap { max-width:720px; margin:0 auto; }
    .art-back { display:inline-flex; align-items:center; gap:7px; font-size:13px; font-weight:600; color:#71717A; text-decoration:none; margin-bottom:28px; transition:color .2s; }
    .art-back:hover { color:#E321D7; }
    .art-title { font-family:'Plus Jakarta Sans',sans-serif; font-size:clamp(27px,4vw,40px); font-weight:800; letter-spacing:-0.03em; color:#1A1A1A; line-height:1.14; margin:14px 0 16px; }
    .art-meta { font-size:13px; color:#A1A1AA; margin-bottom:30px; }
    .art-body { font-size:16.5px; color:#3F3F46; line-height:1.8; }
    .art-body p { margin-bottom:22px; }
    .art-body h2 { font-family:'Plus Jakarta Sans',sans-serif; font-size:21px; font-weight:700; letter-spacing:-0.02em; color:#1A1A1A; margin:38px 0 14px; }
    .art-body ul { list-style:none; margin:0 0 22px; display:flex; flex-direction:column; gap:9px; }
    .art-body ul li { display:flex; gap:11px; align-items:flex-start; }
    .art-body ul li::before { content:'→'; color:#E321D7; flex-shrink:0; }
    .art-body strong { color:#1A1A1A; font-weight:600; }
    .art-body blockquote { border-left:3px solid #E321D7; padding-left:20px; margin:0 0 22px; color:#71717A; font-style:italic; }
    .art-cta { margin-top:48px; background:#fff; border:1px solid #F0E6EF; border-radius:16px; padding:32px; text-align:center; }
    @media (max-width:768px) { .blog-grid { grid-template-columns:1fr; } .art-body { font-size:16px; } }
  </style>`;

function pagina(titlu, descriere, url, main, extraHead = '') {
  return `<!DOCTYPE html>
<html lang="ro" class="scroll-smooth">
${head(titlu, descriere, url, extraHead)}
<body>

${navBlog}

${mobBlog}
${main}

${chrome.foot}

${chrome.scr}
</body>
</html>
`;
}

// ── pagina de lista ──────────────────────────────────────────
const sortate = [...ARTICOLE].sort((a, b) => b.data.localeCompare(a.data));

const carduri = sortate.map(a => {
  const c = CAT[a.categorie];
  return `      <a href="blog-${a.slug}.html" class="blog-card" data-cat="${a.categorie}">
        <span class="blog-cat" style="background:${c.culoare}1A;color:${c.culoare};">${c.eticheta}</span>
        <h2 class="blog-card-title">${esc(a.titlu)}</h2>
        <p class="blog-card-sum">${esc(a.rezumat)}</p>
        <span class="blog-date">${a.dataText}</span>
      </a>`;
}).join('\n');

const lista = `
<main style="padding-top:120px;padding-bottom:80px;">
  <div style="max-width:1280px;margin:0 auto;padding:0 24px;">
    <div class="blog-hero">
      <h1 class="blog-h1">Blog</h1>
      <p class="blog-sub">Perspective despre recrutare, carieră și piața muncii din România — pentru candidați și pentru companii.</p>
    </div>

    <div class="blog-filters">
      <button class="blog-filter active" data-filter="toate">Toate</button>
      <button class="blog-filter" data-filter="candidati">Pentru candidați</button>
      <button class="blog-filter" data-filter="angajatori">Pentru angajatori</button>
    </div>

    <div class="blog-grid" id="blog-grid">
${carduri}
      <p class="blog-empty" id="blog-empty" style="display:none;">Nu există articole în această categorie deocamdată.</p>
    </div>
  </div>
</main>

<script>
  (function () {
    var btns = document.querySelectorAll('.blog-filter');
    var cards = document.querySelectorAll('.blog-card');
    var empty = document.getElementById('blog-empty');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        var f = b.getAttribute('data-filter');
        var n = 0;
        cards.forEach(function (c) {
          var show = f === 'toate' || c.getAttribute('data-cat') === f;
          c.style.display = show ? '' : 'none';
          if (show) n++;
        });
        empty.style.display = n === 0 ? '' : 'none';
      });
    });
  })();
</script>`;

fs.writeFileSync(path.join(ROOT, 'blog.html'),
  pagina('Blog', 'Perspective despre recrutare, carieră și piața muncii din România — de la echipa Zebra People.', 'blog.html', lista, STIL));
console.log('OK blog.html');

// ── paginile de articol ──────────────────────────────────────
for (const a of sortate) {
  const c = CAT[a.categorie];
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: a.titlu,
    description: a.rezumat,
    datePublished: a.data,
    author: { '@type': 'Organization', name: 'Zebra People' },
    publisher: { '@type': 'Organization', name: 'Zebra People' },
    mainEntityOfPage: `https://www.zebrapeople.ro/blog-${a.slug}.html`
  };
  const main = `
<main style="padding-top:120px;padding-bottom:80px;">
  <div style="max-width:1280px;margin:0 auto;padding:0 24px;">
    <article class="art-wrap">
      <a href="blog.html" class="art-back">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        Înapoi la blog
      </a>
      <span class="blog-cat" style="background:${c.culoare}1A;color:${c.culoare};">${c.eticheta}</span>
      <h1 class="art-title">${esc(a.titlu)}</h1>
      <div class="art-meta">${a.dataText}</div>
      <div class="art-body">${a.continut.trim()}</div>

      <div class="art-cta">
        <p style="font-family:'Plus Jakarta Sans',sans-serif;font-size:18px;font-weight:700;color:#1A1A1A;margin:0 0 8px;">Cauți următorul pas în carieră?</p>
        <p style="font-size:14.5px;color:#71717A;line-height:1.65;margin:0 0 20px;">Vezi rolurile pentru care recrutăm în acest moment.</p>
        <a href="index.html#joburi-active" class="btn-primary" style="justify-content:center;">Joburi active</a>
      </div>
    </article>
  </div>
</main>`;
  fs.writeFileSync(path.join(ROOT, `blog-${a.slug}.html`),
    pagina(a.titlu, a.rezumat, `blog-${a.slug}.html`, main,
      `${STIL}\n  <script type="application/ld+json">${JSON.stringify(ld)}</script>`));
  console.log(`OK blog-${a.slug}.html`);
}

console.log(`\n${sortate.length} articole + pagina de lista`);
