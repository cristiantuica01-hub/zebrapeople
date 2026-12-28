# Rezerva: sectiunea „Construim instrumente AI pentru recrutare” (glob)

Scoasa de pe `despre.html` pe 28 dec 2026, la cererea lui Cristian: „o scoatem de tot și momentan o punem în rezerve”.
Ideea discutata: s-ar potrivi mai bine pe pagina Consultanță (echipele interne de HR), dar acolo se repeta cu cardul
despre automatizari, subtitlul si intrebarile frecvente despre AI. Se refoloseste cand gasim varianta potrivita.

## Ce trebuie pentru refolosire

- **HTML**: blocul de mai jos, lipit ca sectiune intre alte sectiuni (`zp-section zp-ab2-light zp-ab2-ai`).
  Pe alta pagina decat Despre, clasele `zp-ab2-*` functioneaza oriunde (nu depind de `main.zp-ab2`), dar verifica
  spatierile cu sectiunile vecine.
- **CSS**: a ramas in `assets/css/site.css`, clasele `.zp-ab2-globe*` (panoul gri, titlul, butonul negru, globul) si
  regula `.zp-ab2-globe__title span` (finalul titlului in magenta #C417B9).
- **JS**: a ramas in `assets/js/site.js` (cauta `data-zp-globe`); incarca lazy biblioteca cobe din
  `assets/js/vendor/cobe.esm.js` doar daca pe pagina exista un `<canvas data-zp-globe>`. Fara canvas nu face nimic.
- **Butonul** duce la `/consultanta-recrutare.html`; pe pagina Consultanță trebuie schimbat (ex. „Programează o discuție”
  cu `data-zp-open-form`) sau scos.

## HTML-ul sectiunii

```html
  <!-- 5. Recrutare + AI, dupa modelul Desktop/xaxaxa.png (componenta „globe feature section”, 22 dec 2026): panou gri,
       titlu in doua tonuri, textele mai mici, buton negru rotunjit; in dreapta un glob din puncte care se roteste
       (biblioteca cobe, in assets/js/vendor), cu un punct magenta pe Bucuresti. Fara JavaScript, panoul ramane fara glob. -->
  <section class="zp-section zp-ab2-light zp-ab2-ai" aria-labelledby="ai-title">
    <div class="zp-container">
      <div class="zp-ab2-globe">
        <div class="zp-ab2-globe__body">
          <h2 class="zp-ab2-globe__title" id="ai-title">Construim instrumente AI pentru recrutare. Le folosim în proiectele noastre <span>și&nbsp;le adaptăm echipei tale.</span></h2>
          <p class="zp-ab2-globe__text">La Zebra People, dezvoltăm și integrăm instrumente AI și automatizări în activitatea de zi cu zi, de la identificarea candidaților și structurarea interviurilor până la organizarea informațiilor și raportarea progresului.</p>
          <p class="zp-ab2-globe__text">Folosim experiența acumulată în propriile proiecte pentru a ajuta echipele interne de HR să își dezvolte propriile instrumente, să reducă activitățile repetitive și să evalueze candidații mai eficient.</p>
          <a class="zp-ab2-globe__btn" href="/consultanta-recrutare.html">Descoperă serviciile de consultanță <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
        </div>
        <div class="zp-ab2-globe__art" aria-hidden="true"><canvas class="zp-ab2-globe__canvas" data-zp-globe></canvas></div>
      </div>
    </div>
  </section>
```

## Spatierea folosita pe Despre (scoasa din site.css odata cu sectiunea)

Pe Despre sectiunea venea imediat dupa principii, fara linie intre ele:

```css
/* 22 dec 2026: principiile si panoul AI, apropiate. Fara linie intre ele; spatiul total dintre baza treptelor si panou
   vine doar din padding-ul de sus al sectiunii AI (principiile nu mai au padding jos): 56 / 72 / 88 px. */
.zp-section.zp-ab2-pr:not([class*="zp-section--"]) { padding-bottom: 0; }
.zp-section.zp-ab2-pr:not([class*="zp-section--"]) + .zp-section.zp-ab2-ai:not([class*="zp-section--"]) { padding-top: var(--space-8); border-top: 0; }
@media (min-width: 768px) { .zp-section.zp-ab2-pr:not([class*="zp-section--"]) + .zp-section.zp-ab2-ai:not([class*="zp-section--"]) { padding-top: var(--space-9); } }
@media (min-width: 1024px) { .zp-section.zp-ab2-pr:not([class*="zp-section--"]) + .zp-section.zp-ab2-ai:not([class*="zp-section--"]) { padding-top: 5.5rem; } }
```
