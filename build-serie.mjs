// build-serie.mjs — genereaza articolele seriei „Un proces de recrutare mai bun” (Resurse pentru angajatori).
//
// Rulare: node build-serie.mjs && node build-chrome.mjs
//
// Sursa: data/serie-proces-recrutare.json (datele seriei si ale fiecarui articol) + textul fiecarui articol in
// data/serie-proces-recrutare/*.html. Fiecare articol se scrie in <url>/index.html (ex. /resurse/angajatori/definirea-rolului-in-recrutare/).
// Meniul, footerul si formularul se completeaza apoi de build-chrome.mjs (marcajele zp:*).
//
// Titlul se afiseaza pe doua randuri (decis 30 dec 2026): „Un proces de recrutare mai bun, partea N.” / „<subiect>”.
// Numerele partilor se scriu fara 0 in fata (1, nu 01).
// La final: articolele similare = pana la 3 parti publicate ale seriei, cele mai apropiate de articolul curent. Partile nepublicate apar doar ca numar in banda seriei.
//
// „Pe scurt” (art.peScurt, 35–45 de cuvinte) sus, „Surse” (art.surse: [{nume, url}], doar unde citam date) si „Întrebări frecvente” (art.intrebari: [{q, a}]) jos; schema FAQPage o
// genereaza build-chrome.mjs din intrebarile vizibile (31 dec 2026, alinierea cu alachrsolutions.com).
// Previzualizare: node build-serie.mjs --preview && node build-chrome.mjs scrie test-serie-articol.html (noindex), unde
// articolele similare includ si partile din „planificate” (titluri provizorii, fara link).
// Scriptul nu rescrie texte.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
// Iconita LinkedIn langa numele autorului (31 dec 2026), daca autorul are „linkedin” in date
const liIcon = (a) => (a.linkedin ? `<a class="zp-art__li" href="${a.linkedin}" target="_blank" rel="noopener" aria-label="${a.nume} pe LinkedIn (se deschide într-o filă nouă)"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg></a>` : '');
// Linkurile externe din CTA (ex. Calendly, din 31 dec 2026) se deschid intr-o fila noua
const ext = (u) => (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '');
const SITE = 'https://www.zebrapeople.ro';
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/serie-proces-recrutare.json'), 'utf8'));
const articole = [...data.articole].sort((a, b) => a.nr - b.nr);
// Resurse pentru candidați (din 30 dec 2026): articole independente, fara serie si fara resursa descarcabila.
// Aceeasi pagina de articol, fara timeline/resursa; intra in listele de pe Acasa, resurse.html si resurse-candidati.html.
const candFile = path.join(ROOT, 'data/articole-candidati.json');
const cand = fs.existsSync(candFile) ? JSON.parse(fs.readFileSync(candFile, 'utf8')) : { articole: [] };
const candidati = cand.articole.map((a) => ({ ...a, tip: 'candidati' }));
const eCand = (a) => a.tip === 'candidati';
const ctx = (a) => eCand(a) ? { categorie: cand.categorie, categorieUrl: cand.categorieUrl } : { categorie: data.categorie, categorieUrl: data.categorieUrl };
// Toate articolele publicate, cel mai nou primul; la aceeasi data, articolele pentru candidati (publicate dupa serie) sunt primele
const toateArticolele = () => [...articole, ...candidati].sort((a, b) =>
  b.data.localeCompare(a.data) || (eCand(b) - eCand(a)) || ((b.nr || 0) - (a.nr || 0)));
const PREVIEW = process.argv.some((x) => x === '--preview' || x.startsWith('--preview='));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const dataRo = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${LUNI[m - 1]} ${y}`; };
const abs = (u) => SITE + u;
// Fraza de incheiere: „incheiereLink” {text, nr} leaga textul de partea anuntata, doar dupa ce aceasta e publicata
const incheiere = (a) => {
  const l = a.incheiereLink, t = esc(a.incheiere);
  const tinta = l && data.articole.find((x) => x.nr === l.nr);
  return tinta && t.includes(esc(l.text)) ? t.replace(esc(l.text), `<a href="${tinta.url}">${esc(l.text)}</a>`) : t;
};
// Incadrarea pozei (object-position), pentru poze verticale sau cu subiectul descentrat: camp optional „imaginePozitie”
const poz = (a) => a.imaginePozitie ? ` style="object-position: ${esc(a.imaginePozitie)}"` : '';
const MIME_DOC = { '.pdf': 'application/pdf', '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };
// Titlul pe doua randuri (Cristian, 30 dec 2026): „Un proces de recrutare mai bun, partea N.” / „<subiect>”; fiecare rand e un bloc (CSS .zp-title2)
// Titlul pe doua randuri, „Partea N” primul (storyline; decis 30 dec 2026): „Partea 1. Un proces de recrutare mai bun.” / „Definirea rolului” (cu punct, ca sa se vada unde se termina randul 1)
const titlu2 = (a) => `<span class="zp-title2__serie">Partea ${a.nr}. ${esc(data.serie)}.</span> <span class="zp-title2__parte">${esc(a.subiect)}</span>`;

// Titlul pe doua randuri pentru orice articol: seria („Partea N. …” / subiect) sau articolul pentru candidati (titluRand1 / titluRand2).
// Fara titluRand2, articolul pentru candidati are un singur titlu (si pe Acasa nu are eticheta gri), ca „10 lucruri…” (30 dec 2026)
const titluHtml = (a) => eCand(a)
  ? (a.titluRand2 ? `<span class="zp-title2__serie">${esc(a.titluRand1)}</span> <span class="zp-title2__parte">${esc(a.titluRand2)}</span>` : esc(a.titluRand1 || a.titlu))
  : titlu2(a);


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

// Ultimul articol (camp „serieCompleta”): in locul articolelor similare, lista compacta a celor 5 parti, fiecare cu resursa ei,
// apoi un CTA discret (camp „cta”); dupa ele, jos de tot, tot cele 3 carduri ca la celelalte articole (cerut de Cristian, 30 dec 2026).
// TEST (30 dec 2026, cerut de Cristian): in --preview, lista „Seria completă” sta imediat dupa poza, in toate articolele,
// iar la finalul fiecarui articol de resurse vine CTA-ul comun (data.ctaArticol), inainte de articolele similare.
// Tot in test: fara banda „Partea N din 5” de sub titlu (pasii sunt in panou) si fara randul „Resursă gratuită” (casete subtiri).
// Aprobat de Cristian pe 30 dec 2026 si trecut pe toate articolele (nu mai e doar in --preview).
const LAYOUT_TEST = true;
// TEST (30 dec 2026, cerut de Cristian): sub titlu, ca inainte: „Scris de Cristian Tuica”, rolul,
// si in loc de data, timpul de citire (≈200 de cuvinte pe minut, rotunjit in sus).
function minuteCitire(html) {
  const cuvinte = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const n = Math.max(1, Math.ceil(cuvinte / 200));
  return n === 1 ? '1 minut de citit' : `${n}${n % 100 >= 20 || n % 100 === 0 ? ' de' : ''} minute de citit`;
}
function seriaLista(art, cls = '') {
  const sc = data.serieCompleta;
  const rand = (a) => {
    const inner = `
            <span class="zp-art__seria-nr" aria-hidden="true">${a.nr}</span>
            <span class="zp-art__seria-body">
              <span class="zp-art__seria-title">${esc(a.subiect)}</span>
${LAYOUT_TEST ? '' : `              <span class="zp-art__seria-res">Resursă gratuită: ${esc(a.resursa.titlu)}</span>
`}            </span>`;
    return a.nr === art.nr
      ? `\n          <li><div class="zp-art__seria-item is-current" aria-current="page">${inner}\n            <span class="zp-art__seria-now">Citești acum</span>\n          </div></li>`
      : `\n          <li><a class="zp-art__seria-item" href="${a.url}">${inner}\n            <span class="zp-art__seria-arrow" aria-hidden="true">→</span>\n          </a></li>`;
  };
  const ord = [...articole].sort((a, b) => a.nr - b.nr);
  return `
    <section class="zp-container zp-art__seria${cls}" aria-labelledby="seria-titlu">
      <div class="zp-art__seria-inner">
        <h2 class="zp-art__related-title" id="seria-titlu">${esc(sc.titlu)}</h2>
        <p class="zp-art__seria-text">${esc(sc.descriere)}</p>
        <ol class="zp-art__seria-list">${ord.map(rand).join('')}
        </ol>
      </div>
    </section>
`;
}
// Timeline orizontal al seriei (test, 30 dec 2026): 5 cercuri numerotate legate de o linie subtire, titlurile scurte
// („subiectScurt”, doar pentru navigare) centrate sub cercuri, pasul curent magenta. Pe mobil, timeline vertical.
function timeline(art) {
  const sc = data.serieCompleta;
  const pas = (a) => {
    const inner = `<span class="zp-stl__dot" aria-hidden="true">${a.nr}</span><span class="zp-stl__label"><span class="zp-visually-hidden">Partea ${a.nr}: </span>${esc(a.subiectScurt || a.subiect)}</span>`;
    return a.nr === art.nr
      ? `\n          <li class="zp-stl__item is-current"><span class="zp-stl__step" aria-current="step">${inner}</span></li>`
      : `\n          <li class="zp-stl__item"><a class="zp-stl__step" href="${a.url}">${inner}</a></li>`;
  };
  const ord = [...articole].sort((a, b) => a.nr - b.nr);
  return `
    <section class="zp-container zp-art__seria zp-art__seria--top" aria-labelledby="seria-titlu">
      <div class="zp-art__seria-inner">
        <h2 class="zp-art__related-title" id="seria-titlu">${esc(sc.titlu)}</h2>
        <p class="zp-art__seria-text">${esc(sc.descriere)}</p>
        <ol class="zp-stl">${ord.map(pas).join('')}
        </ol>
      </div>
    </section>
`;
}
// CTA comun de la finalul articolelor (test): aceeasi caseta neagra ca pe Acasa/Solutii (.zp-cta-split--center), titlu alb,
// subtitlu, buton magenta „Programează o discuție” → /contact.html, ca pe Acasa
const ctaBloc = (cta) => `
    <section class="zp-container zp-art__cta-dark" aria-labelledby="cta-titlu">
      <div class="zp-cta-split zp-cta-split--center">
        <div class="zp-cta-split__main">
          <h2 class="zp-cta-split__title" id="cta-titlu">${esc(cta.titlu)}</h2>
          <p class="zp-cta-split__text">${esc(cta.descriere)}</p>
          <a class="zp-btn zp-btn--primary zp-cta-split__btn" href="${cta.url}"${ext(cta.url)}><span>${esc(cta.buton)}<svg class="zp-cta-split__arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M12 5l7 7-7 7"/></svg></span></a>
        </div>
      </div>
    </section>
`;

// NEFOLOSIT din 30 dec 2026: Cristian a cerut ca si candidatii sa aiba caseta neagra centrata (ctaBloc), doar cu alt mesaj.
// Pastrat pentru varianta deschisa, cu chenar. Butonul trimite CV-ul prin mailto.
const ctaDiscret = (cta) => !cta ? '' : `
    <section class="zp-container zp-art__cta" aria-labelledby="cta-titlu">
      <div class="zp-art__cta-card">
        <h2 class="zp-art__cta-title" id="cta-titlu">${esc(cta.titlu)}</h2>
        <p class="zp-art__cta-text">${esc(cta.descriere)}</p>
        <a class="zp-btn zp-art__cta-btn" href="${esc(cta.url)}"${ext(cta.url)}>${esc(cta.buton)} <span aria-hidden="true">→</span></a>
      </div>
    </section>
`;

function finalSerie(art) {
  const sc = art.serieCompleta, cta = art.cta;
  const rand = (a) => {
    const inner = `
            <span class="zp-art__seria-nr" aria-hidden="true">${a.nr}</span>
            <span class="zp-art__seria-body">
              <span class="zp-art__seria-title">${esc(a.subiect)}</span>
              <span class="zp-art__seria-res">Resursă gratuită: ${esc(a.resursa.titlu)}</span>
            </span>`;
    return a.nr === art.nr
      ? `\n          <li><div class="zp-art__seria-item is-current" aria-current="page">${inner}\n            <span class="zp-art__seria-now">Citești acum</span>\n          </div></li>`
      : `\n          <li><a class="zp-art__seria-item" href="${a.url}">${inner}\n            <span class="zp-art__seria-arrow" aria-hidden="true">→</span>\n          </a></li>`;
  };
  const ord = [...articole].sort((a, b) => a.nr - b.nr);
  return `
    <section class="zp-container zp-art__seria" aria-labelledby="seria-titlu">
      <h2 class="zp-art__related-title" id="seria-titlu">${esc(sc.titlu)}</h2>
      <p class="zp-art__seria-text">${esc(sc.descriere)}</p>
      <ol class="zp-art__seria-list">${ord.map(rand).join('')}
      </ol>
    </section>
${cta ? `
    <section class="zp-container zp-art__cta" aria-labelledby="cta-titlu">
      <div class="zp-art__cta-card">
        <h2 class="zp-art__cta-title" id="cta-titlu">${esc(cta.titlu)}</h2>
        <p class="zp-art__cta-text">${esc(cta.descriere)}</p>
        <a class="zp-btn zp-art__cta-btn" href="${cta.url}"${ext(cta.url)}>${esc(cta.buton)} <span aria-hidden="true">→</span></a>
      </div>
    </section>
` : ''}`;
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
            <div class="zp-rcard__media"><img class="zp-rcard__img" src="${a.imagine}" alt="" width="1200" height="800"${poz(a)} loading="lazy" decoding="async"></div>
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

// Finalul unui articol pentru candidati: celelalte articole pentru candidati (maximum 3, cele mai noi), apoi linkul spre toate
function relatedCandidati(art) {
  const altele = candidati.filter((a) => a.url !== art.url).sort((a, b) => b.data.localeCompare(a.data)).slice(0, 3);
  const lista = altele.length ? `
      <h2 class="zp-art__related-title" id="similare-titlu">${esc(cand.categorie)}</h2>
      <ul class="zp-rl__cards zp-rl__cards--3">${altele.map((a) => `
          <li><a class="zp-rcard" href="${a.url}">
            <div class="zp-rcard__media"><img class="zp-rcard__img" src="${a.imagine}" alt="" width="${a.imagineLatime}" height="${a.imagineInaltime}"${poz(a)} loading="lazy" decoding="async"></div>
            <div class="zp-rcard__body">
              <h3 class="zp-rcard__title zp-title2">${titluHtml(a)}</h3>
              <p class="zp-rcard__text">${esc(a.descriere)}</p>
            </div>
          </a></li>`).join('')}
      </ul>` : '';
  return `
    <nav class="zp-container zp-art__related"${altele.length ? ' aria-labelledby="similare-titlu"' : ' aria-label="Resurse"'}>${lista}
      <a class="zp-link-arrow zp-art__back" href="${cand.categorieUrl}">Toate resursele pentru candidați <span class="zp-link-arrow__icon" aria-hidden="true">→</span></a>
    </nav>`;
}

// „Articole recomandate” (31 dec 2026, cerut de Cristian): jos de tot, dupa FAQ si CTA, o banda care se misca lent, la fel ca
// banda „Joburi active” de pe Acasa (aceleasi clase zp-jobstrip si aceeasi miscare din site.js, prin data-zp-strip).
// Contine celelalte articole din aceeasi categorie (angajatori: restul seriei, in ordine; candidati: cele mai noi primele).
// Inlocuieste grila de 3 carduri (related / relatedCandidati, pastrate mai sus, nefolosite).
function recomandate(art) {
  const serie = !eCand(art);
  const altele = serie
    ? articole.filter((a) => a.nr !== art.nr)
    : candidati.filter((a) => a.url !== art.url).sort((a, b) => b.data.localeCompare(a.data));
  if (!altele.length) return '';
  const card = (a) => {
    const min = minuteCitire(fs.readFileSync(path.join(ROOT, a.continut), 'utf8'));
    const meta = serie ? `Partea ${a.nr} · ${min}` : min;
    const titlu = serie ? a.subiect : (a.titluRand1 || a.titlu);
    return `
          <li><article class="zp-artcard">
            <img class="zp-artcard__img" src="${a.imagine}" alt="" width="${a.imagineLatime || 1200}" height="${a.imagineInaltime || 800}"${poz(a)} loading="lazy" decoding="async">
            <div class="zp-artcard__body">
              <p class="zp-artcard__meta">${esc(meta)}</p>
              <h3 class="zp-artcard__title">${esc(titlu)}</h3>
              <a class="zp-artcard__link" href="${a.url}" aria-label="Citește articolul: ${esc(titlu)}">Citește articolul <span class="zp-artcard__arrow" aria-hidden="true">→</span></a>
            </div>
          </article></li>`;
  };
  const toate = serie ? ['Toate resursele pentru angajatori', data.categorieUrl] : ['Toate resursele pentru candidați', cand.categorieUrl];
  return `
    <section class="zp-jobstrip zp-recs" aria-labelledby="recs-titlu" data-zp-strip>
      <div class="zp-container zp-jobstrip__head">
        <h2 class="zp-jobstrip__title" id="recs-titlu">Articole recomandate</h2>
      </div>
      <div class="zp-jobstrip__viewport" data-zp-jobstrip-viewport>
        <ul class="zp-jobstrip__track" data-zp-jobstrip-track>${altele.map(card).join('')}
        </ul>
      </div>
      <div class="zp-container zp-jobstrip__foot">
        <a class="zp-jobstrip__all" href="${toate[1]}">${toate[0]} <span aria-hidden="true">→</span></a>
      </div>
    </section>`;
}

function page(art) {
  const c = ctx(art), serie = !eCand(art);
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
      author: { '@type': 'Person', '@id': `${SITE}/despre.html#cristian-tuica`, name: a.nume, jobTitle: a.rol, url: abs(a.url), ...(a.linkedin ? { sameAs: [a.linkedin] } : {}) },
      publisher: { '@id': `${SITE}/#organization`, '@type': 'EmploymentAgency', name: 'Zebra People', url: `${SITE}/` },
      ...(serie ? { isPartOf: { '@type': 'CreativeWorkSeries', name: data.serie }, position: art.nr } : {}),
      ...(r ? { associatedMedia: { '@type': 'DigitalDocument', name: r.titlu, encodingFormat: MIME_DOC[path.extname(r.fisier)] || 'application/octet-stream', url: abs(r.fisier) } } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Acasă', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: c.categorie, item: abs(c.categorieUrl) },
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
  <meta property="article:section" content="${esc(c.categorie)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(art.titlu)}">
  <meta name="twitter:description" content="${esc(art.metaDescription)}">
  <meta name="twitter:image" content="${abs(art.imagine)}">

  <!-- zp:head -->
  <!-- /zp:head -->

  <script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
  </script>${art.intrebari?.length ? `
  <!-- zp:faq-schema -->
  <!-- /zp:faq-schema -->` : ''}
</head>
<body class="zp">

<!-- zp:nav -->
<!-- /zp:nav -->

<main id="continut">
  <!-- Generat de build-serie.mjs din ${serie ? 'data/serie-proces-recrutare.json' : 'data/articole-candidati.json'}. Nu edita aici: modificarile se pierd la urmatoarea rulare. -->
  <article class="zp-art">
    <header class="zp-container zp-art__head">
      <nav class="zp-art__crumbs" aria-label="Breadcrumb">
        <ol>
          <li><a href="${c.categorieUrl}">${esc(c.categorie)}</a></li>${serie ? `
          <li><span aria-current="page">${esc(data.serie)}</span></li>` : ''}
        </ol>
      </nav>
      <h1 class="zp-art__title zp-title2${serie ? '' : ' zp-art__title--lung'}">${titluHtml(art)}</h1>
${LAYOUT_TEST ? '' : `      <div class="zp-art__series">
        <span class="zp-art__series-label">Partea ${art.nr} din ${data.total}</span>
        <ol class="zp-art__steps" aria-label="Articolele seriei, ${art.nr} din ${data.total}">
            ${seriesSteps(art)}
        </ol>
      </div>
`}
${LAYOUT_TEST ? '' : `      <div class="zp-art__meta">
        <img class="zp-art__avatar" src="${a.foto}" alt="" width="44" height="44">
        <p class="zp-art__byline"><a href="${a.url}">${esc(a.nume)}</a><span>${esc(a.rol)}</span></p>
        <time class="zp-art__date" datetime="${art.data}">${dataRo(art.data)}</time>
      </div>
`}    </header>

    <figure class="zp-container zp-art__hero">
${LAYOUT_TEST ? `      <div class="zp-art__meta zp-art__meta--sus">
        <img class="zp-art__avatar" src="${a.foto}" alt="" width="28" height="28">
        <p class="zp-art__byline">Scris de&nbsp;<a href="${a.url}">${esc(a.nume)}</a>${liIcon(a)}<span class="zp-art__rol" aria-hidden="true">–</span>${esc(a.rol)}</p>
        <span class="zp-art__sep" aria-hidden="true"></span>
        <span class="zp-art__date"><time datetime="${art.data}">${dataRo(art.data)}</time>${art.dataModificare && art.dataModificare !== art.data ? ` · actualizat pe <time datetime="${art.dataModificare}">${dataRo(art.dataModificare)}</time>` : ''} · ${minuteCitire(continut)}</span>
      </div>
` : ''}      <img src="${art.imagine}" alt="${esc(art.imagineAlt)}" width="${art.imagineLatime}" height="${art.imagineInaltime}"${poz(art)} fetchpriority="high" decoding="async">
    </figure>
${LAYOUT_TEST && serie ? timeline(art) : ''}
    <div class="zp-container zp-art__body">
      <div class="zp-art__prose">
        ${art.peScurt ? `<aside class="zp-art__tldr" aria-label="Pe scurt"><p class="zp-art__tldr-label">Pe scurt</p><p>${esc(art.peScurt)}</p></aside>\n        ` : ''}${LAYOUT_TEST && art.primulTitlu ? `<h2 id="inceput">${esc(art.primulTitlu)}</h2>\n        ` : ''}${continut}
      </div>
    </div>
${r ? `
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
            ${r.extra ? `<li>${esc(r.extra)}</li>` : ''}
          </ul>
          <a class="zp-btn zp-btn--primary zp-art__res-btn" href="${r.fisier}" download="${esc(r.numeDescarcare)}">${esc(r.buton)} <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
` : ''}${art.incheiere ? `
    <div class="zp-container zp-art__body zp-art__outro">
      <div class="zp-art__prose"><p>${incheiere(art)}</p></div>
    </div>
` : ''}${art.surse?.length ? `
    <section class="zp-container zp-art__body zp-art__surse" aria-labelledby="surse-titlu">
      <h2 class="zp-art__surse-title" id="surse-titlu">Surse</h2>
      <ul>
        ${art.surse.map((x) => `<li><a href="${x.url}" target="_blank" rel="noopener">${esc(x.nume)}<span class="zp-visually-hidden"> (se deschide într-o filă nouă)</span></a></li>`).join('\n        ')}
      </ul>
    </section>
` : ''}${art.intrebari?.length ? `
    <section class="zp-container zp-art__body zp-art__faq" aria-labelledby="intrebari-titlu">
      <h2 class="zp-art__faq-title" id="intrebari-titlu">Întrebări frecvente</h2>
      <div class="zp-faq">
        ${art.intrebari.map((x) => `<details class="zp-faq__item" name="faq">
          <summary class="zp-faq__q"><span>${esc(x.q)}</span><span class="zp-faq__icon" aria-hidden="true"></span></summary>
          <div class="zp-faq__a"><p>${esc(x.a)}</p></div>
        </details>`).join('\n        ')}
      </div>
    </section>
` : ''}${LAYOUT_TEST ? ctaBloc(serie ? data.ctaArticol : cand.cta) : (art.serieCompleta ? finalSerie(art) : '')}${recomandate(art)}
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

// Lista de pe resurse-angajatori.html, intre <!-- zp:serie-lista --> si <!-- /zp:serie-lista -->: cel mai nou articol e principal,
// celelalte sunt carduri cu miniatura, cate 3 pe rand (decis 30 dec 2026). Doar articole publicate.
function hubList(lista = articole) {
  const ord = lista === articole ? [...articole].sort((a, b) => b.data.localeCompare(a.data) || b.nr - a.nr) : lista;
  if (!ord.length) return '';
  const [f, ...rest] = ord;
  const feature = `
      <a class="zp-rl__feature" href="${f.url}">
        <img class="zp-rl__img" src="${f.imagine}" alt="${esc(f.imagineAlt)}" width="${f.imagineLatime}" height="${f.imagineInaltime}"${poz(f)} decoding="async">
        <div class="zp-rl__body">
          <h2 class="zp-rl__title zp-title2">${titluHtml(f)}</h2>
          <p class="zp-rl__text">${esc(f.descriere)}</p>
          <span class="zp-btn zp-rl__btn">Citește articolul <span aria-hidden="true">→</span></span>
        </div>
      </a>`;
  const cards = rest.length ? `
      <ul class="zp-rl__cards zp-rl__cards--3">${rest.map((a) => `
        <li><a class="zp-rcard" href="${a.url}">
          <div class="zp-rcard__media"><img class="zp-rcard__img" src="${a.imagine}" alt="" width="${a.imagineLatime}" height="${a.imagineInaltime}"${poz(a)} loading="lazy" decoding="async"></div>
          <div class="zp-rcard__body">
            <h2 class="zp-rcard__title zp-title2">${titluHtml(a)}</h2>
            <p class="zp-rcard__text">${esc(a.descriere)}</p>
          </div>
        </a></li>`).join('')}
      </ul>` : '';
  return feature + cards;
}

// Pagina comuna resurse.html (Cristian, 30 dec 2026): sus, principal, doar ultimul articol scris; dedesubt cele doua audiente
// alternate (incepand cu cealalta audienta decat cea de sus), fiecare cel mai nou primul, ca o serie lunga dintr-o audienta
// sa nu le ascunda pe ale celeilalte. Cand una se termina, restul celeilalte vine la coada.
function mixAudiente(lista) {
  if (!lista.length) return lista;
  const [f, ...rest] = lista;
  const a = rest.filter((x) => eCand(x) !== eCand(f)), b = rest.filter((x) => eCand(x) === eCand(f));
  const out = [f];
  for (let i = 0; i < Math.max(a.length, b.length); i++) { if (a[i]) out.push(a[i]); if (b[i]) out.push(b[i]); }
  return out;
}

// Lista de pe Acasa (index.html, sectiunea #resurse), intre <!-- zp:resurse-acasa --> si <!-- /zp:resurse-acasa -->:
// ultimele 3 articole publicate, cu poza si titlul pe doua randuri (modelul „Latest Blog”, 28 dec 2026).
// Din 30 dec 2026 (a treia cerere a lui Cristian): subiectul e titlul (mare), iar dedesubt, mic, eticheta „<serie>, partea N”.
// Articolele pentru candidati: titlul = primul rand al titlului, eticheta gri = „etichetaAcasa” (doar pe Acasa) sau al doilea rand.
// Din 30 dec 2026 (Cristian): mereu 2 articole pentru angajatori (cele mai noi) + 1 pentru candidati (cel mai nou), in aceasta ordine.
function homeList() {
  const toate = toateArticolele();
  const ord = [...toate.filter((a) => !eCand(a)).slice(0, 2), ...toate.filter(eCand).slice(0, 1)];
  return ord.map((a) => `
        <a class="zp-res-post" href="${a.url}">
          <img class="zp-res-post__img" src="${a.imagine}" alt="" width="${a.imagineLatime}" height="${a.imagineInaltime}"${poz(a)} loading="lazy" decoding="async">
          <h3 class="zp-res-post__title">${esc(eCand(a) ? (a.titluRand1 || a.titlu) : a.subiect)}</h3>${eCand(a) && !(a.etichetaAcasa || a.titluRand2) ? '' : `
          <p class="zp-res-post__serie">${eCand(a) ? esc(a.etichetaAcasa || a.titluRand2) : `${esc(data.serie)}, partea ${a.nr}`}</p>`}
        </a>`).join('');
}

function writeBetween(file, name, inner) {
  const f = path.join(ROOT, file);
  const html = fs.readFileSync(f, 'utf8');
  const re = new RegExp(`(<!-- zp:${name} -->)[\\s\\S]*?(\\n\\s*<!-- /zp:${name} -->)`);
  if (!re.test(html)) return console.log(`Atenție: marcajele zp:${name} lipsesc din ${file}`);
  const next = html.replace(re, (_, open, close) => `${open}${inner}${close}`);
  if (next !== html) { fs.writeFileSync(f, next); console.log(`actualizat: ${file} (${name})`); }
}

// Standardul articolelor din Resurse (Cristian, 31 dec 2026): „Pe scurt” 35–45 de cuvinte, maximum 3 intrebari frecvente,
// raspunsuri de 25–40 de cuvinte, la persoana I singular. Scriptul doar raporteaza, nu rescrie textele.
for (const art of [...articole, ...candidati]) {
  const n = (t) => t.split(/\s+/).filter(Boolean).length;
  if (art.peScurt && (n(art.peScurt) < 35 || n(art.peScurt) > 45)) console.log(`Atenție: „Pe scurt” are ${n(art.peScurt)} cuvinte (35–45) — ${art.url}`);
  if ((art.intrebari || []).length > 3) console.log(`Atenție: ${art.intrebari.length} întrebări frecvente (maximum 3) — ${art.url}`);
  for (const x of art.intrebari || []) if (n(x.a) < 25 || n(x.a) > 40) console.log(`Atenție: răspuns de ${n(x.a)} cuvinte (25–40) — „${x.q}”`);
}

if (PREVIEW) {
  // O singura pagina de test, cu primul articol si articolele similare provizorii
  const nrTest = +((process.argv.find((x) => x.startsWith('--preview=')) || '').split('=')[1] || 3);
  fs.writeFileSync(path.join(ROOT, 'test-serie-articol.html'), page(articole.find((a) => a.nr === nrTest) || articole[0]));
  console.log('scris: test-serie-articol.html (previzualizare, noindex)');
} else {
  for (const art of [...articole, ...candidati]) {
    const out = path.join(ROOT, art.url.replace(/^\//, ''), 'index.html');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, page(art));
    console.log(`scris: ${path.relative(ROOT, out)}`);
  }
  writeBetween('resurse-angajatori.html', 'serie-lista', hubList());
  writeBetween('resurse-candidati.html', 'candidati-lista', hubList(toateArticolele().filter(eCand)));
  writeBetween('index.html', 'resurse-acasa', homeList());
  // Pagina comuna (resurse.html): toate articolele publicate; ultimul scris sus, restul cu audientele alternate (mixAudiente)
  writeBetween('resurse.html', 'resurse-toate', hubList(mixAudiente(toateArticolele())));
}
