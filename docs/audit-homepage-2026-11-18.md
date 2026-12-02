# Audit homepage Zebra People — 18 noiembrie 2026

Versiunea auditată: draftul local de pe branch-ul `revamp-2026` (necomis), servit pe `localhost:3000`.
Metodă: măsurători în browser (Chrome headless) la 1440, 1024, 390 și 360 px, citirea surselor (`index.html`, `assets/css/site.css`, `assets/js/site.js`) și comparația cu brief-ul (`BRIEF-REPOZITIONARE.md`) și cu materialele lui Reyhan Khan din `docs/surse/`.
Etapa este exclusiv de analiză: nu s-a modificat nimic.

**Priorități:** P1 = de rezolvat înainte de lansare · P2 = important, imediat după · P3 = rafinare.

---

## Rezumat

Homepage-ul are o structură clară și o direcție vizuală coerentă: un singur H1, poziționare Sales & Finance explicită, Zebra Framework ca element distinctiv, întrebări frecvente cu date structurate, fără erori de link și fără derulare orizontală pe mobil.

Problemele țin de patru zone:

1. **Conversie blocată.** Ambele formulare (Vreau să angajez, Contact) nu trimit nimic: ID-ul Formspree e gol.
2. **Sistemul tipografic s-a fragmentat** prin ajustările pe secțiuni: 7 mărimi diferite de H2 doar pe homepage și alinieri mixte.
3. **Inconsecvențe între pagini.** Zebra Framework are 6 etape pe homepage și 4, cu alt text, pe paginile serviciilor; aceleași servicii au 3–4 denumiri diferite în meniu, footer și carduri.
4. **SEO.** Expresia „agenție de recrutare” a dispărut complet din text, paginile de job nu au schema JobPosting, iar pagina EN e o versiune veche, izolată.

### Cele 8 intervenții cu cel mai mare impact

| # | Intervenție | Prioritate |
|---|---|---|
| 1 | Activarea formularelor (ID Formspree) | P1 |
| 2 | Un singur Zebra Framework pe tot site-ul (homepage = pagini servicii) | P1 |
| 3 | Reintroducerea „agenție de recrutare” și a termenilor românești (vânzări, financiar) în textul homepage-ului | P1 |
| 4 | Schema JobPosting și meta description pe paginile de job | P1 |
| 5 | Commit pe `revamp-2026` (3 săptămâni de lucru necomis) | P1 |
| 6 | Scară tipografică unică pentru H2 și text (2 niveluri de H2, 4–5 mărimi de text) | P2 |
| 7 | Denumiri unice pentru servicii în meniu, footer, carduri, titluri | P2 |
| 8 | Eliminarea dublurilor de pe homepage: fondatorul de 2 ori, „Joburi active” de 2 ori | P2 |

---

## 1. Design system

| # | Observație | Impact | Recomandare | Prio |
|---|---|---|---|---|
| 1.1 | Titlurile de secțiune (H2) au **7 mărimi** pe homepage: 24 (banda de joburi), 30 (Întrebări frecvente), 36 (Despre, Joburi, Resurse), 38 (Specialistul tău), 40 (Cum putem colabora), 44 (CTA final), 47 (Înțelegem businessul). Pe celelalte pagini, H2 are constant 36 px. | Ierarhia nu mai e previzibilă; fiecare secțiune pare proiectată separat. Homepage-ul se abate de la sistemul restului site-ului. | Două niveluri de H2: **standard** (ex. 36–40 px, pe tot site-ul) și **accent** (ex. 44–48 px, doar pentru banda magenta și CTA-ul final). Valorile se definesc ca tokenuri în `tokens.css`, nu pe secțiuni. | P2 |
| 1.2 | **19 mărimi de font** distincte pe homepage. Textul de bază variază între 14, 15, 16 și 18 px (descrierile cardurilor 15, răspunsurile FAQ 15, Resurse 16, cardul etapei 16, subtitlurile 18–20). | Lipsă de ritm. Diferențele de 1 px nu se văd ca intenție, ci ca inconsecvență. | Scară fixă: 12 (etichete) · 14 (meta) · 16 (text) · 18–20 (lead) · titluri din tokenuri. Eliminați 15 px. | P2 |
| 1.3 | Greutăți: titlul „Înțelegem businessul…” are 800 (black); toate celelalte H2 au 700. | Mic, dar vizibil lângă alte titluri. | 700 pentru toate H2, cu excepția intenționată documentată. | P3 |
| 1.4 | Fonturi: doar Plus Jakarta Sans (titluri) și Inter (text). Arial apare numai în textul ascuns pentru cititoare de ecran. | — | Corect, conform design systemului. Nicio acțiune. | ✓ |
| 1.5 | Raze de colț: 8 px (butoane), 10, 16 și 24 px (carduri și casete). | Trei raze pentru carduri fac suprafețele să nu pară din aceeași familie. | Două raze pentru suprafețe: 16 px (carduri) și 24 px (casete mari); 8 px rămâne pentru butoane. | P3 |
| 1.6 | Butoane: toate au 48 px înălțime și 8 px rază (butonul din meniu, 40 px). Variante: magenta plin, alb cu contur, alb plin pe magenta. | — | Consecvente. Nicio acțiune. | ✓ |
| 1.7 | Text magenta în **două nuanțe**: #C417B9 (majoritatea linkurilor) și #E321D7 („Vezi rolul”, „Vezi toate joburile”, săgețile listei de joburi). #E321D7 pe alb are contrast 3,8:1. | Sub pragul WCAG AA (4,5:1) pentru text de 14 px; nuanțe diferite pentru aceeași funcție. | Text magenta mereu #C417B9 (5:1). #E321D7 rămâne pentru fundaluri și butoane. | P2 |

## 2. Layout

| # | Observație | Impact | Recomandare | Prio |
|---|---|---|---|---|
| 2.1 | Secțiunea „Specialistul tău…” are containerul de **1280 px**; toate celelalte au **1120 px**. Marginea stângă sare de la 160 la 80 și înapoi la 160 px. | Ruptură de aliniere vizibilă la derulare, chiar între două secțiuni consecutive. | Decizie: fie 1120 px și aici (consecvență), fie excepția se păstrează conștient. Recomand 1120 px. | P2 |
| 2.2 | Alinierea titlurilor e mixtă: **centrate** în Hero, banda de joburi, Specialistul tău, Înțelegem, Cum putem colabora și CTA; **la stânga** în Despre, Joburi active, Resurse și Întrebări frecvente. | Prima jumătate a paginii pare alt site decât a doua. | O regulă unică. Recomand titluri centrate pentru secțiunile de prezentare și la stânga doar pentru liste (joburi, FAQ), aplicată consecvent și pe paginile de servicii. | P2 |
| 2.3 | Ritmul vertical: unele secțiuni au 68 px sus și jos, altele 104 px; mai multe secțiuni albe consecutive au 0 px sus (regula de alăturare). | Spații inegale între secțiuni (68–104 px). | Două valori de spațiere (compact / standard), aplicate după tipul secțiunii, nu după ajustări locale. | P3 |
| 2.4 | Lungimea paginii: aproximativ 11.400 px pe mobil (~14 ecrane). „Înțelegem businessul…” singură are 1.214 px pe desktop. | Mulți vizitatori nu ajung la Resurse, FAQ sau CTA-ul final. | Scurtare prin eliminarea dublurilor (3.1, 3.2), nu prin reducerea spațiilor. | P2 |
| 2.5 | Fundalurile: alb → gri (joburi) → alb → **magenta** → gri → apoi **5 secțiuni albe la rând** (Despre, Joburi, Resurse, FAQ, CTA). | A doua jumătate e monotonă; secțiunile se despart doar prin spațiu. | Alternați fundalul (ex. Resurse sau FAQ pe gri deschis), ca în prima jumătate. | P3 |
| 2.6 | Proporții imagini: Specialistul tău 4:3; Resurse 15:8 pe desktop și 4:3 pe mobil; portretul din Despre vertical. | Acceptabil, fiecare decizie e motivată. | Nicio acțiune. | ✓ |

## 3. Copywriting

| # | Observație | Impact | Recomandare | Prio |
|---|---|---|---|---|
| 3.1 | **Fondatorul apare de două ori**: citatul cu poză în „Înțelegem businessul…” și secțiunea „Despre” (aceeași poză, aceeași idee: corporate banking + consultanță de management). | Repetiție; lungește pagina; argumentul își pierde forța a doua oară. | Un singur loc pe homepage. Recomand: citatul în Înțelegem rămâne, iar „Despre” devine un link sau un bloc scurt spre o pagină Despre. | P2 |
| 3.2 | **„Joburi active” apare de două ori**: banda de sub hero și lista completă mai jos (aceleași 10–12 roluri). | Repetiție de ~1.000 px; un vizitator-client derulează prin aceleași roluri de două ori. | Banda rămâne pe homepage; lista completă se mută pe o pagină „Joburi” (link „Vezi toate joburile”). | P2 |
| 3.3 | Terminologie inconsecventă pentru aceleași lucruri: Sales / vânzări / comerciale; „Fractional recruitment” (meniu) vs „Fractional Recruiting” (footer, pagini); „Executive search” vs „Executive Search”. | Confuzie și semnal slab pentru motoarele de căutare (aceeași entitate cu nume diferite). | Glosar unic (vezi 7.3) aplicat peste tot. | P2 |
| 3.4 | **Lipsă dovezi concrete**: nicio cifră proprie (plasări, timp până la shortlist, rată de retenție), niciun testimonial sau studiu de caz (ascunse prin brief până la aprobare). Singurul reper: „Din 2021”. | Credibilitatea se sprijină doar pe afirmații. Reyhan: cifrele proprii sunt cel mai puternic magnet de citări AI. | 2–3 cifre reale din datele agenției (brief 6.3: doar cu sursă), apoi 1–2 testimoniale autorizate. | P2 (depinde de date) |
| 3.5 | Consultanța apare în 5 locuri (lead-ul din Specialistul tău, Cum putem colabora, 3 întrebări FAQ), recrutarea în restul. | Echilibrul e acceptabil după mutarea a două întrebări pe pagina Consultanță. | Monitorizare; fără acțiune acum. | P3 |
| 3.6 | Textele noi (Zebra Framework, Cum putem colabora, FAQ, CTA) sunt concrete, fără clișee, orientate spre rezultat. | — | Nicio acțiune. | ✓ |

## 4. Poziționare

| # | Observație | Impact | Recomandare | Prio |
|---|---|---|---|---|
| 4.1 | Specializarea Sales & Finance e explicită în H1, H2 „Specialistul tău…” și cele trei carduri. | — | Corect. | ✓ |
| 4.2 | **Zebra Framework: 6 etape pe homepage** (Definirea profilului … Ofertare & coordonare, text nou) **vs 4 etape cu text vechi** pe Sales, Finance, Executive Search și Success fee. | Contradicție vizibilă exact în elementul de diferențiere. Un client care trece de pe homepage pe o pagină de serviciu vede două metodologii. | O singură versiune pe tot site-ul. Recomand cele 6 etape (după validarea împărțirii), ca partial comun. | P1 |
| 4.3 | Executive search apare ca al treilea card, cu greutate egală cu Sales și Finance. Brief-ul: „prioritate secundară, nu apare în intro sau în mesajele principale”. | Conflict cu brief-ul (decizie de poziționare, nu de design). | Decizie: actualizați brief-ul sau reduceți greutatea vizuală a cardului. | P3 (decizie) |
| 4.4 | Valoarea consultanței e clarificată (capacitate vs proces vs automatizări) în Cum putem colabora și FAQ. | — | Corect. | ✓ |
| 4.5 | Credibilitate: experiența fondatorului e bine argumentată; lipsesc dovezile externe (vezi 3.4). | — | Vezi 3.4. | — |

## 5. SEO și AI search (Reyhan Khan)

| # | Observație | Impact | Recomandare | Prio |
|---|---|---|---|---|
| 5.1 | **„agenție de recrutare” are 0 apariții** în textul homepage-ului (a dispărut la rescrierea lead-ului din Specialistul tău). „vânzări” are 0 apariții; „sales” 20. | Pierdeți cea mai căutată expresie generică și termenii românești ai nișei. | Reintroduceți „agenție de recrutare” în lead-ul din Specialistul tău sau în meta description, plus termenii „vânzări” și „financiar”, alături de cei englezești. | P1 |
| 5.2 | Meta description: 81 de caractere (exact fraza de brand). | Spațiul din rezultatele Google e folosit pe jumătate. | 140–155 de caractere: fraza de brand + „agenție de recrutare” + consultanță. Brief-ul cere fraza de brand identică; poate deschide descrierea. | P2 |
| 5.3 | H1 „Recrutare Sales & Finance în România”: clar, dar în termeni englezești. | Căutările în română folosesc și „recrutare vânzări”, „recrutare financiar-contabilă”. | Păstrați H1 (decizie de brand); acoperiți termenii românești în H2 și text (5.1). | P3 |
| 5.4 | Outline: 1 H1 ✓; banda de joburi are **20 de H3** (10 sunt clone pentru animație, aria-hidden dar prezente în cod). | Zgomot în structura titlurilor; roluri duplicate ca titluri. | Titlurile din bandă ca `<p>`, nu `<h3>`. | P3 |
| 5.5 | Regula „răspuns direct în primele 40–60 de cuvinte sub fiecare H2”: textele de sub H2 au 9–23 de cuvinte; 3 H2 nu au text. | Pentru homepage e acceptabil (rol de rezumat); regula contează pe paginile pilon. | Aplicați riguros pe paginile de servicii și pe articole. | P3 |
| 5.6 | FAQ: 8 întrebări + FAQPage schema, identice ✓. Lungimi: 35, 60, 40, 28, 44, 65, 64, 32 de cuvinte (ținta Reyhan: 40–60). | 3 răspunsuri sub 40, 2 peste 60. | Ajustări fine la răspunsurile 1, 4, 8 (prea scurte) și 6, 7 (prea lungi). | P3 |
| 5.7 | Date structurate: EmploymentAgency (nume, logo, adresă, fondator, areaServed, 1 sameAs) + FAQPage ✓. | — | Adăugați LinkedIn-ul fondatorului la `sameAs`, telefonul și schema `WebSite`. | P3 |
| 5.8 | **Paginile de job nu au schema JobPosting**; meta description de ~40 de caractere. | Joburile nu apar în Google for Jobs, cel mai bun canal organic pentru candidați. | JobPosting pe fiecare pagină de job (titlu, locație, tip, dată, angajator confidențial) + meta descriptions reale. | P1 |
| 5.9 | `en.html`: design vechi, fără meniul comun, fără hreflang, nelegată din paginile RO, dar prezentă în sitemap; meta description de 186 de caractere. | Pagină izolată, cu altă identitate, indexată. | Decizie: o refaceți pe noul sistem sau o scoateți din sitemap până atunci. | P2 |
| 5.10 | Linkuri interne: toate funcționează (0 erori). Homepage-ul leagă toate paginile de servicii ✓. Blogul și paginile pilon lipsesc (nepublicate). | Fără piloni, site-ul are puține pagini care pot ranka (lecția Tiger vs Harnham: contează numărul de pagini potrivite). | Primul pilon (Sales sau Finance), conform brief 6.3. | P2 (strategic) |
| 5.11 | Baza tehnică din checklist: robots.txt permite toți crawlerii ✓, sitemap (36 URL) ✓, canonical ✓, OG 1200×630 ✓, title unic ✓. Nu pot verifica local: Search Console (activ conform brief), Bing Webmaster, IndexNow. | — | Verificați Bing Webmaster + IndexNow după lansare. | P3 |
| 5.12 | Meta descriptions pe alte pagini: Consultanță 157 de caractere (>155), Executive Search 61 (prea scurtă). | Trunchiere / spațiu nefolosit. | Ajustare la 140–155. | P3 |

## 6. Conversie

| # | Observație | Impact | Recomandare | Prio |
|---|---|---|---|---|
| 6.1 | **Formularele nu trimit**: `data-formspree-id` e gol (FORMSPREE_ID în `build-chrome.mjs`). Toate CTA-urile duc spre formulare inactive. | Blocant: zero lead-uri la lansare. | Completați ID-ul și testați trimiterea cap-coadă. | P1 |
| 6.2 | Două trasee pentru aceeași intenție: „Vreau să angajez” (hero, meniu: formular pe loc) și „Hai să discutăm” (Înțelegem, CTA final: pagina Contact). | Vizitatorul nu știe care e diferența; analiza conversiilor se împarte. | Un traseu principal. Recomand: „Vreau să angajez” = formular rapid; „Hai să discutăm” = Contact, explicit pentru consultanță și alte nevoi. | P2 |
| 6.3 | Distribuția CTA-urilor: hero, după Zebra Framework, final ✓. „Cum putem colabora” trimite către paginile serviciilor ✓. | — | Corect. | ✓ |
| 6.4 | Traseul candidatului: „Găsește un job” → lista de joburi ✓; banda de sub hero ✓. | — | Corect. | ✓ |
| 6.5 | Nicio dovadă socială lângă CTA-uri (vezi 3.4). | Mai puțină încredere în momentul deciziei. | Un testimonial sau o cifră lângă CTA-ul final, când există. | P2 |

## 7. Consistență între pagini

| # | Observație | Impact | Recomandare | Prio |
|---|---|---|---|---|
| 7.1 | H1: homepage 60 px · paginile de servicii 80 px · Resurse și Contact 52 px · paginile de job 36 px. | Patru mărimi de H1 pentru același nivel. | Două: hero de homepage și servicii (aceeași valoare), pagini utilitare (mai mic). | P2 |
| 7.2 | H2: 7 mărimi pe homepage vs 36 px pe toate celelalte pagini. | Homepage-ul nu mai respectă sistemul comun. | Vezi 1.1. | P2 |
| 7.3 | Denumiri diferite pentru aceleași pagini: Sales = „Recrutare Sales” (meniu) / „Sales & business development” (footer) / „Roluri comerciale” (card); Finance = „Recrutare financiar-contabilă” / „Financiar & contabilitate” / „Financiar și contabilitate”; „Fractional recruitment” / „Fractional Recruiting”; „Executive search” / „Executive Search”. | Confuzie la navigare; brief-ul fixase „Financiar & contabilitate”. | Glosar unic, aplicat în meniu, footer, carduri și titluri. | P2 |
| 7.4 | Zebra Framework: 6 etape (homepage) vs 4 etape (Sales, Finance, Executive Search, Success fee). | Vezi 4.2. | Vezi 4.2. | P1 |
| 7.5 | FAQ: același stil peste tot ✓, dar paginile de servicii au formulările vechi (garanție, costuri) diferite de cele noi de pe homepage. | Răspunsuri diferite la aceeași întrebare. | Aliniați textele comune (garanție, colaborare, costuri). | P2 |
| 7.6 | Textul de bază dominant diferă: 14 px (homepage, Sales, Success fee), 16 px (Finance, Executive Search), 20 px (Consultanță). | Pagini cu „voce” tipografică diferită. | Vezi 1.2. | P3 |

## 8. Verificare tehnică

| # | Observație | Impact | Recomandare | Prio |
|---|---|---|---|---|
| 8.1 | Responsive: fără derulare orizontală la 1440, 1024, 390 și 360 px ✓. | — | Corect. | ✓ |
| 8.2 | Ținte tactile mici: linkurile din footer au 17 px înălțime; „Vezi toate joburile” 24 px. | Sub 24 px (WCAG 2.2) / 44 px recomandat pe mobil; greu de apăsat. | Padding vertical pe linkurile din footer (min. 32–44 px pe mobil). | P2 |
| 8.3 | Eticheta „Derulează” din hero: 10 px. | Ilizibilă. | Minimum 12 px. | P3 |
| 8.4 | Contrast: #E321D7 pe alb (3,8:1) pentru text de 14 px; vezi 1.7. | Sub AA. | Vezi 1.7. | P2 |
| 8.5 | Performanță locală: 17 cereri, ~178 KB transferați, 0 erori, imaginile cu lazy loading ✓. Imaginile sunt JPEG de 115–225 KB, afișate la ~411 px din 1.000–1.200 px. | Încărcare bună; ar putea fi mai rapidă pe mobil. | WebP/AVIF + `srcset` pentru pozele de card. PageSpeed Insights după deploy (ținta Reyhan: sub 3 s). | P3 |
| 8.6 | Accesibilitate: un H1, link de salt la conținut, focus vizibil doar la tastatură, clonele benzii de joburi ascunse și nefocusabile, roata Zebra Framework operabilă din tastatură ✓. | — | Corect. | ✓ |
| 8.7 | Cod rămas: ~35 de reguli CSS nefolosite (intro-uri și carduri vechi), `test-carusel-joburi.html` în rădăcină, pozele vechi `spec-*.jpg`. | Fișiere de curățat înainte de lansare; pagina de test ar fi publică. | Curățenie înainte de commit; pagina de test se scoate sau se mută. | P2 |
| 8.8 | Toate modificările din ultimele 3 săptămâni sunt **necomise** pe `revamp-2026`. | Risc de pierdere a lucrului. | Commit acum (fără push), apoi intervențiile din audit în commituri separate. | P1 |

---

## Ce nu s-a putut verifica local

- Viteza reală (PageSpeed Insights) și Core Web Vitals: necesită site-ul publicat.
- Search Console, Bing Webmaster Tools, IndexNow: conturi externe.
- Trimiterea efectivă a formularelor: blocată de ID-ul Formspree gol.
- Volumele de căutare pentru cuvintele-cheie: brief-ul stabilește Search Console ca sursă principală.
