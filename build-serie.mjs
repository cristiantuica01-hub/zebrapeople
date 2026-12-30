// build-serie.mjs — genereaza articolele seriei „Un proces de recrutare mai bun” (Resurse pentru angajatori).
//
// Rulare: node build-serie.mjs && node build-chrome.mjs
//
// Sursa: data/serie-proces-recrutare.json (datele seriei si ale fiecarui articol) + textul fiecarui articol in
// data/serie-proces-recrutare/*.html. Fiecare articol se scrie in <url>/index.html (ex. /resurse/angajatori/definirea-rolului-in-recrutare/).
// Meniul, footerul si formularul se completeaza apoi de build-chrome.mjs (marcajele zp:*).
//
// Titlul se afiseaza pe doua randuri (decis 30 dec 2026): „Un proces de recrutare mai bun.” / „Partea N – <subiect>”.
// Numerele partilor se scriu fara 0 in fata (1, nu 01).
// La final: articolele similare = pana la 3 parti publicate ale seriei, cele mai apropiate de articolul curent. Partile nepublicate apar doar ca numar in banda seriei.
//
// Previzualizare: node build-serie.mjs --preview && node build-chrome.mjs scrie test-serie-articol.html (noindex), unde
// articolele similare includ si partile din „planificate” (titluri provizorii, fara link).
// Scriptul nu rescrie texte.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SITE = 'https://www.zebrapeople.ro';
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/serie-proces-recrutare.json'), 'utf8'));
const articole = [...data.articole].sort((a, b) => a.nr - b.nr);
const PREVIEW = process.argv.includes('--preview');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const dataRo = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${LUNI[m - 1]} ${y}`; };
const abs = (u) => SITE + u;
const parte = (a) => `Partea ${a.nr} – ${a.subiect}`;
// Titlul pe doua randuri; fiecare rand e un bloc (CSS .zp-title2)
const titlu2 = (a) => `<span class="zp-title2__serie">${esc(data.serie)}.</span> <span class="zp-title2__parte">${esc(parte(a))}</span>`;

function seriesSteps(curent) {
  const items = [];
  for (let n = 1; n <= data.total; n++) {
    const art = articole.find((a) => a.nr === n);
    const label = n;
    if (art && n === curent.nr) items.push(`<li><span class="zp-art__step is-current" aria-current="step"><span class="zp-visually-hidden">Partea </span>${label}</span></li>`);
    else if (art) items.push(`<li><a class="zp-art__step is-link" href="${art.url}" title="${esc(art.titlu)}"><span class="zp-visually-hidden">Partea </span>${label}</a></li>`);
    else items.push(`<li><span class="zp-art__step"><span class="zp-visually-hidden">Partea </span>${label}</span></li>`);
  }
  return items.join('\n            ');
}

function related(art) {
  const planificate = PREVIEW ? (data.planificate || []).filter((p) => !articole.some((a) => a.nr === p.nr)) : [];
  // Maximum 3 (un rand complet): partile cele mai apropiate de articolul curent, la egalitate cea urmatoare; apoi in ordinea seriei
  const altele = [...articole, ...planificate].filter((a) => a.nr !== art.nr)
    .sort((a, b) => Math.abs(a.nr - art.nr) - Math.abs(b.nr - art.nr) || b.nr - a.nr)
    .slice(0, 3)
    .sort((a, b) => a.nr - b.nr);
  // Acelasi card ca pe resurse-angajatori.html: miniatura, titlul pe doua randuri, rezumat; cate 3 pe rand
  const card = (a) => {
    const inner = `
            <div class="zp-rcard__media"><img class="zp-rcard__img" src="${a.imagine}" alt="" width="1200" height="800" loading="lazy" decoding="async"></div>
            <div class="zp-rcard__body">
              <h3 class="zp-rcard__title zp-title2">${titlu2(a)}</h3>
              <p class="zp-rcard__text">${esc(a.descriere)}</p>
            </div>`;
    return a.url
      ? `\n          <li><a class="zp-rcard" href="${a.url}">${inner}\n          </a></li>`
      : `\n          <li><div class="zp-rcard">${inner}\n          </div></li>`;
  };
  const lista = altele.length ? `
      <h2 class="zp-art__related-title" id="serie-titlu">${esc(data.serie)}</h2>
      <ul class="zp-rl__cards zp-rl__cards--3">${altele.map(card).join('')}
      </ul>` : '';
  return `
    <nav class="zp-container zp-art__related"${altele.length ? ' aria-labelledby="serie-titlu"' : ' aria-label="Resurse"'}>${lista}
      <a class="zp-link-arrow zp-art__back" href="${data.categorieUrl}">Toate resursele pentru angajatori <span class="zp-link-arrow__icon" aria-hidden="true">→</span></a>
    </nav>`;
}

function page(art) {
  const url = abs(art.url);
  const continut = fs.readFileSync(path.join(ROOT, art.continut), 'utf8').trim().replace(/\n/g, '\n        ');
  const r = art.resursa;
  const a = data.autor;

  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: art.titlu,
      description: art.metaDescription,
      image: abs(art.imagine),
      datePublished: art.data,
      dateModified: art.dataModificare || art.data,
      inLanguage: 'ro',
      url,
      mainEntityOfPage: url,
      author: { '@type': 'Person', name: a.nume, jobTitle: a.rol, url: abs(a.url) },
      publisher: { '@id': `${SITE}/#organization`, '@type': 'EmploymentAgency', name: 'Zebra People', url: `${SITE}/` },
      isPartOf: { '@type': 'CreativeWorkSeries', name: data.serie },
      position: art.nr,
      associatedMedia: { '@type': 'DigitalDocument', name: r.titlu, encodingFormat: 'application/pdf', url: abs(r.fisier) },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Acasă', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: data.categorie, item: abs(data.categorieUrl) },
        { '@type': 'ListItem', position: 3, name: art.titlu, item: url },
      ],
    },
  ];

  return `<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>${esc(art.metaTitle)}</title>
  <meta name="description" content="${esc(art.metaDescription)}">
  <meta name="robots" content="${PREVIEW ? 'noindex, nofollow' : 'index, follow'}">
  <meta name="author" content="${esc(a.nume)}">${PREVIEW ? '' : `
  <link rel="canonical" href="${url}">`}

  <meta property="og:type" content="article">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(art.titlu)}">
  <meta property="og:description" content="${esc(art.metaDescription)}">
  <meta property="og:image" content="${abs(art.imagine)}">
  <meta property="og:image:width" content="${art.imagineLatime}">
  <meta property="og:image:height" content="${art.imagineInaltime}">
  <meta property="og:locale" content="ro_RO">
  <meta property="article:published_time" content="${art.data}">
  <meta property="article:author" content="${esc(a.nume)}">
  <meta property="article:section" content="${esc(data.categorie)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(art.titlu)}">
  <meta name="twitter:description" content="${esc(art.metaDescription)}">
  <meta name="twitter:image" content="${abs(art.imagine)}">

  <!-- zp:head -->
  <!-- /zp:head -->

  <script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
  </script>
</head>
<body class="zp">

<!-- zp:nav -->
<!-- /zp:nav -->

<main id="continut">
  <!-- Generat de build-serie.mjs din data/serie-proces-recrutare.json. Nu edita aici: modificarile se pierd la urmatoarea rulare. -->
  <article class="zp-art">
    <header class="zp-container zp-art__head">
      <nav class="zp-art__crumbs" aria-label="Breadcrumb">
        <ol>
          <li><a href="${data.categorieUrl}">${esc(data.categorie)}</a></li>
          <li><span aria-current="page">${esc(data.serie)}</span></li>
        </ol>
      </nav>
      <h1 class="zp-art__title zp-title2">${titlu2(art)}</h1>
      <div class="zp-art__series">
        <span class="zp-art__series-label">Partea ${art.nr} din ${data.total}</span>
        <ol class="zp-art__steps" aria-label="Articolele seriei, ${art.nr} din ${data.total}">
            ${seriesSteps(art)}
        </ol>
      </div>
      <div class="zp-art__meta">
        <img class="zp-art__avatar" src="${a.foto}" alt="" width="44" height="44">
        <p class="zp-art__byline"><a href="${a.url}">${esc(a.nume)}</a><span>${esc(a.rol)}</span></p>
        <time class="zp-art__date" datetime="${art.data}">${dataRo(art.data)}</time>
      </div>
    </header>

    <figure class="zp-container zp-art__hero">
      <img src="${art.imagine}" alt="${esc(art.imagineAlt)}" width="${art.imagineLatime}" height="${art.imagineInaltime}" fetchpriority="high" decoding="async">
    </figure>

    <div class="zp-container zp-art__body">
      <div class="zp-art__prose">
        ${continut}
      </div>
    </div>

    <section class="zp-container zp-art__res" id="resursa" aria-labelledby="resursa-titlu">
      <div class="zp-art__res-card">
        <a class="zp-art__res-preview" href="${r.fisier}" download="${esc(r.numeDescarcare)}" tabindex="-1" aria-hidden="true">
          <img src="${r.previzualizare}" alt="" width="509" height="720" loading="lazy" decoding="async">
        </a>
        <div class="zp-art__res-body">
          <h2 class="zp-art__res-title" id="resursa-titlu">${esc(r.titlu)}</h2>
          ${r.paragrafe.map((p) => `<p>${esc(p)}</p>`).join('\n          ')}
          <ul class="zp-art__res-meta" aria-label="Detalii document">
            <li>${esc(r.format)}</li>
            <li>${r.pagini} pagini</li>
          </ul>
          <a class="zp-btn zp-btn--primary zp-art__res-btn" href="${r.fisier}" download="${esc(r.numeDescarcare)}">${esc(r.buton)} <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
${related(art)}
  </article>
</main>

<!-- zp:footer -->
<!-- /zp:footer -->

<!-- zp:form -->
<!-- /zp:form -->

</body>
</html>
`;
}

if (PREVIEW) {
  // O singura pagina de test, cu primul articol si articolele similare provizorii
  fs.writeFileSync(path.join(ROOT, 'test-serie-articol.html'), page(articole[0]));
  console.log('scris: test-serie-articol.html (previzualizare, noindex)');
} else {
  for (const art of articole) {
    const out = path.join(ROOT, art.url.replace(/^\//, ''), 'index.html');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, page(art));
    console.log(`scris: ${path.relative(ROOT, out)}`);
  }
}
