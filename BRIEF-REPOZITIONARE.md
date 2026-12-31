# Brief repozitionare Zebra People

Document de context pentru revamp-ul zebrapeople.ro. Contine deciziile luate in discutiile de strategie (octombrie 2026). Citeste-l integral inainte de orice modificare a site-ului. Daca o versiune anterioara a acestui brief sau o discutie anterioara spune altceva, **aceasta versiune are prioritate**.

Regula de baza ramane cea din CLAUDE.md: **NU INVENTA, NU SUGERA.** Ce nu este decis aici este marcat explicit ca DESCHIS si nu se completeaza din proprie initiativa.

Ultima actualizare: 26 octombrie 2026.

---

## 1. Ce se schimba

Zebra People trece de la agentie de recrutare generalista (6 arii de expertiza) la **agentie specializata pe roluri Sales & Finance in Romania**, pe middle si top management, plus doua servicii distincte: **executive search** si **consultanta de recrutare**.

- **Sales**: vanzari, business development, key account, marketing, e-commerce.
- **Finance**: finance & accounting.
- Conceptul care uneste cele doua: **oamenii care aduc banii (Sales) si oamenii care ii gestioneaza (Finance)**.

## 2. Decizii luate

| Punct | Decizie |
|---|---|
| Denumirea nisei | **Sales & Finance** (nu "Comercial & Financiar") |
| Registrul textelor de pe site | **tu** |
| Executive search | **Serviciu distinct, pe orice functie de top** (CEO, COO, CFO, CTO etc.), nu doar Sales & Finance. **Prioritate secundara**: Zebra trebuie recunoscuta in primul rand pentru Sales & Finance; executive search are card si pagina proprie, dar nu apare in intro sau in mesajele principale |
| Consultanta de recrutare | Serviciu vizibil, **accentuat** pe site |
| Preturi | **Nu se publica cifre** pe site. Preturile sunt personalizate. Sectiunea "cat costa" de pe paginile de servicii explica doar **modelul** (ex. procent din salariul anual brut, avans, pret stabilit dupa audit), fara valori. Fee-ul de 10% afisat pe site-ul actual **se elimina** la reconstructie |
| Domeniul principal | https://www.zebrapeople.ro (cu www) |
| Fraza unica de brand | „Specialistul tău pentru recrutarea rolurilor de Sales & Finance în România." |
| Titlul hero (H1 homepage) | „Recrutare Sales & Finance în România" |
| Subtitlul hero | „Recrutăm oamenii care aduc și gestionează banii unei companii." |

Fraza de brand se foloseste **identic, cuvant cu cuvant**, in: titlul sectiunii intro de pe homepage, meta description, titlul LinkedIn (personal si pagina de companie), Google Business Profile.

## 3. Servicii

### 3.1 Recrutare Sales & Finance (nucleul)
- Recrutare pentru roluri Sales si roluri Finance, middle si top management.
- Modelele de colaborare existente (success fee / headhunting si abonament de recrutare) **nu sunt pagini separate**. Se explica in sectiunea "cat costa" a paginilor Sales si Finance.

### 3.2 Executive search (distinct)
- Pozitii de top pe orice functie, inclusiv in afara Sales & Finance.
- Are pagina proprie.

### 3.3 Consultanta de recrutare (NOU, accentuat)
- Client: echipa interna de HR/recrutare, pentru companiile care nu vor sa lucreze cu o agentie, dar vor sa recruteze mai bine intern. Managerul care angajeaza intra doar in rolul lui din proces (intake, interviu), nu ca lider de echipa.
- **Granita stricta: exclusiv procesul de recrutare.** Arii:
  - intake: cum se defineste un rol inainte de a fi deschis
  - scoring: cum se evalueaza si se compara candidatii
  - automatizarea mesajelor de outreach, ca sa economiseasca timp
  - sourcing, instrumente (ATS, outreach, AI), raportare si KPI de recrutare
- **NU include**: coaching sau mentorat pentru directori/manageri, structura echipelor de vanzari, scheme de comision, organizarea functiei financiare.
- Credibilitatea: agentia ruleaza zilnic pe propriul sistem (Zebra Framework: Fisa de Rol, Analiza Rolului, grila de evaluare, outreach Lemlist + Stardex cu verificare umana). Consultanta = instalarea la client a unei versiuni adaptate a acestui sistem.
- Ce se preda vs ce ramane intern: se preda principiul (criterii derivate din rol, scala comuna, trasabilitate de la intake la shortlist) si un sistem construit pe rolurile clientului. Grilele exacte de scoring, scorul de pregatire si detaliile interne de metodologie **nu se publica**.
- Argument pentru outreach automatizat: economiseste timp, dar nu trimite catre candidati nimic inventat de AI.

### 3.4 Ariile vechi
- Inginerie & Productie, Energie, Tehnologie, BPO: **nu se mai promoveaza ca arii de expertiza**. Industriile (ex. constructii, energie) pot aparea ca industrii in care recrutam.
- Joburile active din aceste arii **raman pe site** cat timp proiectele sunt active.
- Divizia Medicala e complet separata de Zebra People: site-ul nu o mentioneaza si nu are link catre ea nicaieri (meniu, footer, pagini). Decizie Cristian, 9 dec 2026.

## 4. Arhitectura site-ului

**Aceasta arhitectura inlocuieste propunerea din audit** (pagini separate pe success fee / abonament).

Pagini principale (piloni), fiecare cu cele 4 raspunsuri (ce este, pentru cine, cum alegi, cat costa), FAQ si schema Service:
- **Recrutare Sales**
- **Recrutare Finance**
- **Executive search**
- **Consultanță în recrutare** (numele oficial al serviciului)

Alte pagini:
- Homepage repozitionat (include sectiunea "Despre"; din 22 dec 2026 exista si pagina dedicata despre.html)
- **Resurse** (decis) **inlocuieste blogul**: o singura sectiune cu **articole** si **documente** create de Zebra People (de ex. sablon de job description pentru Sales, fise de evaluare a candidatilor). Fiecare articol si fiecare document are pagina proprie (text indexabil + descarcare, unde e cazul); articolele primesc schema BlogPosting si trimit link spre pagina pilon a serviciului (Reyhan: pilon + sateliti). Regula: se publica **sabloane si exemple generice**, nu grilele interne exacte, scorul de pregatire sau materiale ale clientilor. Articolele de proba existente (blog-*.html) nu se publica; generatorul build-blog.mjs poate fi refolosit pentru Resurse.
- **Fisa de rol** (/fisa-de-rol): ramane **ascunsa** (noindex, fara link de pe site), doar pentru clienti. **Nu apare in Resurse.**
- Joburi (existente)
- Politica, termeni
- Versiunea EN

Inspiratie pentru homepage: intrare dupa nevoia clientului (ex. "am nevoie de o pozitie de top", "construiesc o echipa de vanzari"), nu dupa modelul de colaborare.

Hero homepage (decis): titlul H1 si subtitlul din sectiunea 2 si **doar doua butoane**: "Vreau să angajez" (principal) si "Găsește un job" (secundar). Fara alte link-uri sau butoane in hero.

Ordinea homepage-ului (decis): **hero → intro → carduri "Cu ce te putem ajuta?" → Metoda noastră (titlu: „Cum lucrăm – Zebra Framework") → Despre (sectiunea despre fondator) → studii de caz → joburi active → intrebari frecvente → CTA final**. Sectiunea "Studii de caz" e **ascunsa la lansare** si ramane ascunsa pana cand studiile de caz sunt definite si aprobate de Cristian. Consultanta **nu are sectiune separata** pe homepage: e accentuata prin intro si cardul 4; detaliile stau pe pagina ei.

Intro (sectiunea imediat sub hero, text decis):

> **Specialistul tău pentru recrutarea rolurilor de Sales & Finance în România.**
>
> Zebra People recrutează pentru roluri comerciale și financiare, de la specialiști la top management: reprezentanți de vânzări, key account manageri, sales manageri, contabili-șefi, financial controlleri și CFO.
> Oferim și consultanță pentru echipele de recrutare și talent acquisition: le ajutăm să definească mai clar rolurile, să evalueze candidații pe criterii relevante și să reducă munca manuală prin automatizări și AI.

Sectiunea de carduri, dupa intro (text decis, se foloseste exact; cardul de consultanta se rescrie dupa definirea ofertei):

> **Cu ce te putem ajuta?**
>
> **Sales & business development**
> Cauți oameni pentru echipa comercială? Recrutăm pentru roluri de vânzări, business development, key account, marketing și e-commerce.
> Descoperă →
>
> **Financiar & contabilitate**
> Ai nevoie de oameni pentru echipa financiară? Recrutăm pentru roluri de financiar și contabilitate, de la specialiști până la CFO.
> Descoperă →
>
> **Executive Search**
> Cauți un lider pentru compania ta? Identificăm și abordăm direct candidați pentru poziții de top management, indiferent de funcție.
> Descoperă →
>
> **Consultanță în recrutare**
> Recrutezi cu echipa internă? Te ajutăm să definești mai clar rolurile, să evaluezi candidații pe criterii comune și să reduci munca manuală prin automatizări și AI.
> Descoperă →

Link-urile "Descoperă →" primesc in cod un text accesibil complet (aria-label), de ex. "Descoperă recrutarea Sales", ca Google si cititoarele de ecran sa stie unde duc.

Fiecare card duce la pagina pilon a serviciului respectiv. Design: **grila 2x2** pe desktop (Sales si Finance sus, Executive Search si Consultanță jos), un card sub altul pe mobil.

Sectiunea "Metoda noastră" (text aprobat, verificat pe fisierele din Operator OS; **nu se rescrie**, problemele se semnaleaza):

> **Cum lucrăm – Zebra Framework**
> Ce primești la fiecare pas
> De la definirea rolului până la acceptarea ofertei, ai vizibilitate asupra căutării și argumentele necesare pentru selecție.
>
> **1. Definim rolul și criteriile de selecție**
> Clarificăm împreună obiectivele poziției, responsabilitățile și rezultatele așteptate. Stabilim cerințele esențiale, bugetul și aspectele unde există flexibilitate.
> Primești: profilul rolului și criteriile de evaluare, pentru confirmare înainte de începerea căutării.
>
> **2. Mapăm piața și validăm direcția**
> Identificăm companiile și profilurile relevante pentru căutare. Analizăm informațiile disponibile despre experiența candidaților și nivelurile salariale, în raport cu cerințele rolului.
> Primești: primele date actualizate din piață, pentru a valida direcția căutării și a decide ce ajustări sunt necesare.
>
> **3. Abordăm și evaluăm candidații**
> Contactăm direct candidații relevanți, inclusiv profesioniști care nu caută activ un nou rol. Evaluăm experiența pe criteriile agreate și discutăm despre motivație, așteptări salariale și disponibilitate.
> Primești: o actualizare săptămânală a căutării și, pentru fiecare candidat recomandat, exemple concrete de experiență și rezultate, așteptările salariale și eventualele diferențe față de profilul agreat.
>
> **4. Coordonăm procesul până la acceptarea ofertei**
> Îți prezentăm candidații recomandați, organizăm interviurile și centralizăm feedbackul. Menținem comunicarea cu tine și cu candidații pe parcursul selecției și al discuțiilor despre ofertă.
> Primești: o listă scurtă de candidați, cu recomandări argumentate, și un singur punct de contact până la acceptarea ofertei.

Reguli pentru aceasta sectiune:
- Text final, aprobat de Cristian (19 octombrie 2026). **4 pasi**, nu 6.
- Ancora din meniu: "Metoda noastră". Numele public al metodei: **Zebra Framework**, identic peste tot (inclusiv pe pagina de consultanta: "implementăm Zebra Framework în echipa ta"). Nu "Zebra Hiring Framework", nu "Metoda Zebra".
- Randul "Primești:" e diferentiatorul si trebuie evidentiat vizual (font sau culoare); textul descriptiv ramane discret.
- Design: desktop, cei 4 pasi pe un rand sau in grila 2x2; mobil, lista verticala; numerotarea 1-4 vizibila.
- Pasul 4 se opreste la oferta acceptata (nimic despre onboarding sau perioada de dupa semnare).
- Garantia de inlocuire nu intra aici; merge la "Întrebări frecvente".
- NU se adauga: contraoferta, "ce ramane de verificat la fiecare candidat", detalii interne (scale, scoruri, ponderi, numarul de intrebari din fisa de rol, D1/D2, "Analiza rolului"), cifre, termene, garantii, rezultate.
- Update-ul saptamanal din pasul 3 e un angajament public: se respecta pe fiecare mandat.

Sectiunea "Despre" de pe homepage (text final, aprobat de Cristian, 19 octombrie 2026):

> **Despre**
> **Recrutarea văzută din perspectiva businessului.**
> Sunt Cristian, fondatorul Zebra People. Din 2021, ajut companiile să recruteze specialiști, manageri și directori. Înainte de recrutare, am dezvoltat portofolii de clienți în corporate banking și am lucrat pe proiecte de strategie în consultanță de management.
> Experiența aceasta mă ajută să înțeleg ce se află în spatele unui rol deschis: clienții pe care vrei să îi câștigi, responsabilitățile financiare care trebuie preluate sau echipa care are nevoie de un lider.
>
> **Corporate banking**
> Am gestionat portofolii de clienți corporate, de la companii antreprenoriale la organizații mari. Am realizat analize financiare și am structurat soluții de finanțare pentru investiții și dezvoltare, lucrând direct cu echipele de management.
>
> **Management consulting**
> Am lucrat pe proiecte de strategie în banking, healthcare, retail și transport. Am analizat piețe, modele de business și oportunități de creștere, pentru a susține deciziile clienților.
>
> **Recrutare și consultanță în recrutare**
> Prin Zebra People, am construit și livrat proiecte de recrutare în România și Europa, pentru companii antreprenoriale, scale-ups și organizații internaționale.
> Ofer și consultanță echipelor de recrutare și talent acquisition: le ajut să definească mai clar rolurile, să evalueze candidații pe criterii comune și să reducă munca manuală prin automatizări și AI.
>
> **Cristian Tuica**
> Fondator & Recruitment Partner
> [iconita LinkedIn]

Sectiunea e scrisa la persoana I (Cristian vorbeste). Numele se scrie **Cristian Tuica** (fara diacritice), peste tot pe site. ~~Nu exista pagina Despre separata~~ **Actualizat 22 dec 2026 (decizia lui Cristian):** exista si pagina dedicata `despre.html`, pentru indexare in Google. Din 22 dec 2026 seara are structura proprie, aprobata de Cristian dupa o pagina de test: hero cu testimoniale flotante si titlul „Trusted by entrepreneurial companies, start-ups, investment funds and Fortune 500 companies.”, banda cu logo-uri, fondatorul („O altă perspectivă asupra recrutării”, pe antracit), testimonialele („Ce spun clienții noștri”), „Principiile care ne ghidează”, sectiunea despre instrumentele AI (cu glob) si CTA-ul cu bife („Hai să vorbim!”). Sectiunea de pe homepage ramane. Meniul si footerul duc la `/despre.html`. Testimonialele stau pe aceasta pagina, nu pe homepage. Sub semnatura apare doar **iconita LinkedIn**, cu link spre https://www.linkedin.com/in/cristian-t-11b901b3/.

Structura vizuala a sectiunii "Despre" (decis):
- **intro personal**: titlul si primele doua paragrafe ("Sunt Cristian…", "Experiența aceasta…")
- **timeline cu trei etape**, in ordine: Corporate banking → Management consulting → Recrutare și consultanță în recrutare
- **fotografia lui Cristian**
- semnatura (nume, titlu) si iconita LinkedIn

Sectiunea "Întrebări frecvente" de pe homepage (text scris de Cristian, 19 octombrie 2026; se marcheaza cu schema FAQPage):

> **Întrebări frecvente**
>
> **În ce tipuri de recrutare sunteți specializați?**
> Suntem specializați în recrutarea pentru roluri comerciale și financiare, care reprezintă peste 90% dintre proiectele noastre. Acoperim poziții de la specialiști la middle și top management, în companii din industrii diferite. Prin executive search, recrutăm și pentru alte funcții de conducere, indiferent de industrie.
>
> **Cum funcționează colaborarea și cum se stabilește costul?**
> Lucrăm prin două modele: proiect individual, cu onorariu de succes, și abonament de recrutare, pentru nevoi recurente. Modelul și costul depind de roluri, volumul recrutărilor și implicarea necesară. Primești propunerea și condițiile de colaborare după o discuție în care clarificăm nevoile și responsabilitățile fiecărei părți.
>
> **Cât durează un proiect de recrutare?**
> Durata depinde de specializarea rolului, de serviciul ales și de etapele de selecție ale companiei. Fiecare client primește de la început un plan de proiect, cu etapele și calendarul estimat. Pe parcurs, comunicăm progresul și eventualele ajustări necesare.
>
> **Ce se întâmplă dacă persoana angajată pleacă?**
> Oferim o garanție de înlocuire pentru recrutările efectuate, în condițiile agreate prin contract. Dacă persoana angajată pleacă în perioada de garanție, reluăm căutarea pentru același rol. Durata garanției și situațiile în care se aplică sunt stabilite înainte de începerea colaborării, în propunerea de colaborare.
>
> **Cum ne puteți ajuta dacă avem deja o echipă de recrutare?**
> Putem prelua recrutarea pentru anumite roluri sau putem ajuta echipa prin consultanță. Clarificăm cerințele împreună cu managerii, structurăm interviurile și feedbackul, îmbunătățim comunicarea și identificăm activitățile care pot fi automatizate. Putem oferi și ghidaj pentru alegerea sau configurarea unui ATS.
>
> **Ce activități de recrutare pot fi automatizate?**
> De exemplu: pregătirea rezumatelor de interviu, solicitările de feedback, reminderele, mesajele de organizare pentru candidați și rapoartele de status. Alegem fluxurile în funcție de aplicațiile și procesul echipei. Stabilim ce poate rula automat și ce trebuie verificat sau aprobat de un recrutor.
>
> **Ce primește concret echipa noastră într-un proiect de consultanță?**
> În funcție de problema aleasă, livrabilele pot include o fișă de rol, criterii de evaluare, ghiduri de interviu, un flux de feedback sau o automatizare configurată. Stabilim de la început ce implementăm, cum verificăm funcționarea și ce documentație și instruire primește echipa.
>
> **Cum începem?**
> Spune-ne ce rol vrei să recrutezi sau unde se blochează procesul echipei tale. Discutăm despre situația actuală, obiectiv și resursele disponibile, apoi stabilim dacă te putem ajuta și ce ar presupune colaborarea.

Verificat cu Cristian: cifra "peste 90%" e exacta (din proiectele reale). Angajamente publice care se respecta pe fiecare proiect: **planul de proiect cu etapele si calendarul estimat**, livrat de la inceput, si actualizarea saptamanala (din "Cum lucrăm").

Butonul „Vreau să angajez" (decis, 19 octombrie 2026): duce la un **formular scurt** cu patru campuri: **nume, rolul cautat, numele companiei, adresa de email**. Sub formular: o propozitie de informare (datele sunt folosite doar pentru a raspunde solicitarii) si link spre politica de confidentialitate, care se actualizeaza cu acest scop. Fara bifa de marketing. Trimiterea poate folosi Formspree (deja folosit pentru Fisa de rol); regula pentru folderul Junk din Outlook trebuie configurata, altfel cererile se pierd.

Fotografia lui Cristian pentru sectiunea "Despre": o adauga Cristian direct in folderul proiectului (brand_assets).

Sectiunea "CTA final" de pe homepage (aprobat, 19 octombrie 2026):

> **Ai un rol de ocupat sau un proces de îmbunătățit?**
> Spune-ne pe scurt despre ce e vorba și revenim cu pașii următori.
> [Vreau să angajez]

## Pagina Recrutare Sales (versiunea combinata, 19 octombrie 2026)

Scopul paginii: dovada ca Zebra e specialist in rolurile comerciale. Raspunde in ordine la: am ajuns unde trebuie? / ce stiti sa faceti? / cum faceti concret? Intelegerea vanzarilor se **arata** (roluri, intrebari de verificare), nu se afirma.

Reguli vizuale: situatiile, rolurile, evaluarea si metoda apar in **carduri**; colaborarea intr-un **tabel**; intrebarile frecvente ca **intrebari care se deschid** (acordeon, cu schema FAQPage). **Acelasi CTA** apare de trei ori: in hero, dupa sectiunea de colaborare si la final.

> # Recrutare Sales în România
> ### Oamenii de care are nevoie echipa ta comercială.
> Zebra People recrutează pentru vânzări, business development și conducere comercială, de la specialiști la directori.
> Fie că angajezi primul om de vânzări, extinzi echipa sau înlocuiești un manager, pornim de la obiectivele tale comerciale și experiența necesară pentru rol.
> [Vreau să angajez]
>
> ## Ce vrei să construiești cu următoarea angajare?
> (3 carduri)
> **Primul om comercial**: Te ajutăm să recrutezi pentru intrarea pe piața din România sau pentru construirea funcției comerciale.
> **O echipă mai mare**: Recrutăm oameni pentru atragerea clienților, dezvoltarea conturilor existente sau extinderea în regiuni noi.
> **Un coleg sau un lider nou**: Definim profilul în funcție de responsabilitățile și obiectivele actuale ale echipei.
>
> Lucrăm cu startup-uri, companii antreprenoriale și organizații consolidate. Vânzare B2B sau B2C, produse sau servicii, abonamente sau proiecte: pornim de la cum se vinde la tine, nu de la titlul rolului.
>
> ## Pentru ce roluri te putem ajuta
> (6 carduri)
> **Vânzări directe**: reprezentant de vânzări / sales representative · agent de vânzări pe teren / field sales · inside sales · telesales · vânzări B2B · vânzări tehnice / technical sales · vânzări industriale / industrial sales · sales engineer · vânzări retail · area sales manager · regional sales manager
> **Dezvoltare de business**: business development manager · business development representative (BDR / SDR) · partnerships manager / manager de parteneriate · channel sales / distribuție · country manager pentru intrare pe piață
> **Clienți-cheie și relația cu clienții**: key account manager · national key account manager · account manager · customer success manager · pre-sales / solutions consultant
> **Conducere comercială**: sales team leader · sales manager · head of sales · director de vânzări / sales director · director comercial / commercial director · chief commercial officer (CCO)
> **Marketing și online**: marketing manager · marketing specialist · trade marketing · brand manager · e-commerce manager · digital marketing
> **Operațiuni comerciale**: sales operations / sales support · ofertare și licitații / bid manager · category manager
>
> Acestea sunt exemple de roluri. Responsabilitățile concrete stabilesc profilul de care ai nevoie.
>
> ## Cum evaluăm experiența comercială
> ### Experiența potrivită pentru modul în care vinzi.
> Același titlu poate ascunde meserii diferite. Te ajutăm să compari candidații după experiența de care ai nevoie în compania ta: alegem criteriile relevante pentru rol și le stabilim împreună înainte de evaluare.
> (4 carduri)
> **Cum a obținut clienții?** Clarificăm dacă a prospectat, a lucrat cu oportunități primite sau a dezvoltat un portofoliu existent. *Primii clienți și primul canal cer altceva decât un portofoliu moștenit.*
> **Ce și cui a vândut?** Analizăm produsul sau serviciul, tipul clienților, complexitatea și durata procesului comercial. *Cine închide licitații multi-anuale nu e automat potrivit pentru vânzarea de abonamente.*
> **Ce responsabilitate a avut?** Verificăm implicarea în generarea oportunităților, negociere, închiderea vânzărilor sau conducerea echipei. *Un specialist tehnic foarte bun nu e automat un om de vânzări.*
> **În ce context a obținut rezultatele?** Luăm în calcul brandul, teritoriul, portofoliul și resursele disponibile. *Cine a vândut sub un brand puternic, cu clienți care vin singuri, arată bine pe hârtie, dar se potrivește greu unui rol în care trebuie să construiască.*
>
> Anunțul aduce cine aplică, nu cine e potrivit. De aceea contactăm direct și profesioniștii care nu caută activ un nou rol.
>
> ## Cum lucrăm – Zebra Framework
> ### Ce primești la fiecare pas
> (4 carduri)
> **1. Definim rolul și criteriile de selecție**: Clarificăm obiectivele, responsabilitățile, cerințele esențiale și bugetul. **Primești:** profilul rolului și criteriile de evaluare, pentru confirmare înainte de începerea căutării.
> **2. Mapăm piața și validăm direcția**: Identificăm companiile și profilurile relevante și analizăm informațiile salariale disponibile. **Primești:** primele date din piață, pentru a valida direcția căutării și eventualele ajustări.
> **3. Abordăm și evaluăm candidații**: Contactăm direct candidații relevanți și evaluăm experiența, motivația, așteptările salariale și disponibilitatea. **Primești:** actualizări săptămânale și, pentru fiecare candidat recomandat, exemple relevante de experiență și rezultate.
> **4. Coordonăm procesul până la acceptarea ofertei**: Prezentăm candidații, organizăm interviurile și centralizăm feedbackul. **Primești:** o listă scurtă de candidați, cu recomandări argumentate, și un singur punct de contact până la acceptarea ofertei.
>
> ## Experiență relevantă
> **Ascunsă la lansare.** Se publică doar cu un exemplu real de proiect sau un testimonial autorizat (contextul, intervenția Zebra, rezultatul documentat), după confirmarea dreptului de utilizare.
>
> ## Colaborare și costuri
> ### Sprijin pentru un rol sau pentru recrutări recurente.
>
> | | Proiect individual | Abonament de recrutare |
> |---|---|---|
> | **Potrivit când** | Ai una sau câteva poziții de ocupat. | Ai nevoi recurente de recrutare. |
> | **Ce primești** | Căutare dedicată, evaluarea candidaților și coordonarea selecției. | Suport continuu, cu priorități și raportare stabilite împreună. |
> | **Cum stabilim costul** | În funcție de rol și implicarea necesară, cu condițiile de plată precizate în propunere. | În funcție de volumul și responsabilitățile agreate pentru colaborare. |
>
> Primești propunerea după o discuție în care clarificăm rolurile, nevoile și implicarea fiecărei părți.
> [Vreau să angajez]
>
> ## Întrebări frecvente
>
> **Ce tipuri de roluri comerciale recrutați?**
> Recrutăm pentru toată zona comercială: vânzări directe (reprezentanți de vânzări, field sales, inside sales, vânzări tehnice și industriale), business development și parteneriate, key account management și customer success, conducere comercială, de la sales manager la director comercial, plus marketing, e-commerce și operațiuni comerciale. Nivelurile merg de la specialiști la top management.
>
> **Cum stabiliți profilul potrivit pentru un rol de vânzări?**
> Pornim de la ce va vinde persoana, cui se adresează, cum obține oportunități și ce rezultate trebuie să livreze. Clarificăm resursele disponibile și dificultățile rolului, apoi stabilim cerințele esențiale și criteriile de evaluare. Confirmăm împreună profilul înainte să începem căutarea.
>
> **Ce informații despre piață primim la începutul proiectului?**
> Primești primele informații din maparea pieței: companii și profiluri relevante, precum și repere salariale, în măsura în care avem date disponibile. Le folosim pentru a valida direcția căutării și bugetul. Pe parcurs, completăm imaginea cu informațiile obținute din discuțiile cu candidații.
>
> **Cum evaluați rezultatele comerciale prezentate de candidați?**
> Clarificăm ce a vândut candidatul, cui, ce responsabilitate a avut și în ce condiții a obținut rezultatele. Discutăm despre prospectare, portofoliu, negociere și închiderea vânzărilor, în funcție de rol. Pentru fiecare candidat recomandat, prezentăm exemple relevante de experiență și rezultate raportate la criteriile agreate.
>
> **Ne ajutați să calibrăm pachetul oferit?**
> Da. Discutăm despre componenta fixă, partea variabilă, obiectivele asociate, beneficiile și tipul de contract. Comparăm oferta cu informațiile disponibile din piață și cu așteptările candidaților contactați. Îți comunicăm unde apar diferențe și ce ajustări merită analizate; decizia asupra pachetului îți aparține.
>
> **Puteți recruta pentru o echipă comercială construită de la zero?**
> Da. Experiența noastră include recrutarea primului angajat comercial pentru intrarea pe piața din România și recrutări pentru structuri comerciale noi pe regiuni. Pentru fiecare poziție, clarificăm responsabilitățile, profilul și criteriile de selecție. Căutarea ține cont de contextul companiei și de particularitățile pieței locale.
>
> **Cât durează recrutarea unui rol comercial?**
> Durata depinde de specializarea rolului, de serviciul ales și de etapele de selecție ale companiei. Primești de la început un plan de proiect, cu etapele și calendarul estimat. Pe parcurs, comunicăm progresul și eventualele ajustări necesare.
>
> **Există o garanție de înlocuire?**
> Oferim o garanție de înlocuire pentru recrutările efectuate, în condițiile agreate prin contract. Dacă persoana angajată pleacă în perioada de garanție, reluăm căutarea pentru același rol. Durata garanției și situațiile în care se aplică sunt stabilite înainte de începerea colaborării, în propunerea de colaborare.
>
> ## Ce rol ai nevoie să ocupi?
> Spune-ne ce trebuie să realizeze viitorul coleg și unde ai nevoie de sprijin. Clarificăm profilul, etapele și condițiile colaborării.
> [Vreau să angajez]

Legaturi interne pe pagina Sales: spre sectiunea "Cum lucrăm" (homepage), spre pagina Recrutare Finance, spre Resurse (de ex. sablonul de job description pentru Sales, cand exista) si spre joburile active de vanzari.

Reguli pentru pagina:
- Lista de roluri e aprobata de Cristian integral (inclusiv rolurile junior). Variantele RO / EN se pastreaza, pentru cautari.
- Fara nume de clienti (multe proiecte sunt prin CTP). Testimoniale si studii de caz: **nu se publica la lansare**; se adauga in viitor, cand exista mai multe, cu acordul autorilor.
- Intrebarile din fisa de apel ("ce s-a stricat" etc.) nu apar pe site: sunt regula interna, inca nu practica constanta.

Decis (19 octombrie 2026): denumirea in meniu si pe cardul de pe homepage: **„Sales & business development"** (simetric cu „Financiar & contabilitate"); titlul paginii ramane **„Recrutare Sales în România"**. Eticheta CTA e **„Vreau să angajez" peste tot** (homepage si paginile de servicii). "B2B si B2C" confirmat de Cristian.

Decis: **fara lista de industrii si fara intrebarea despre experienta in industrie** pe site. Zebra se pozitioneaza pe functii (comercial, financiar), nu pe industrii.

## Pagina Recrutare Finance (structura aprobata de Cristian, 19 octombrie 2026)

Scopul paginii: dovada ca Zebra intelege responsabilitatea financiara concreta a rolului. Reguli vizuale identice cu pagina Sales: situatiile, rolurile, "Ce clarificăm" si metoda in **carduri**; colaborarea in **tabel**; intrebarile frecvente **care se deschid** (schema FAQPage); „Vreau să angajez" in hero, dupa colaborare si la final. Fara liste de industrii. Sectiunea "Experiență relevantă" nu exista la lansare.

> # Recrutare pentru roluri financiare și contabile
>
> ### Te ajutăm să recrutezi pentru echipa financiară din România, de la specialiști la CFO.
> Definim profilul în funcție de responsabilitățile financiare și de etapa în care se află compania.
> Fie că înlocuiești un coleg, extinzi echipa, intri pe piața din România sau dezvolți o companie susținută de un fond de investiții, pornim de la ce trebuie să preia și să livreze persoana.
> [Vreau să angajez]
>
> ## Ce ai nevoie să rezolvi cu următoarea angajare?
> (5 carduri)
> **Un rol-cheie de înlocuit**: Te ajutăm să recrutezi un Chief Accountant, Accounting Manager sau Finance Manager care să preia responsabilitățile rolului. Clarificăm prioritățile, echipa existentă și activitățile care trebuie asigurate în perioada de tranziție.
> **O echipă financiară care crește**: Mai multe locații, entități sau tranzacții schimbă volumul și complexitatea activității. Definim profilul în funcție de ce trebuie preluat, ce rămâne în echipă și ce este externalizat.
> **Mai mult control financiar**: Ai nevoie de bugete urmărite, abateri explicate și raportări utile managementului? Clarificăm responsabilitățile de analiză, planificare și control pentru a recruta persoana potrivită rolului.
> **Intrarea pe piața din România**: Te ajutăm să recrutezi pentru funcția financiară locală. Stabilim responsabilitățile față de compania din România, cerințele de raportare către grup și colaborarea cu furnizorii externi.
> **O companie susținută de un fond de investiții**: Sprijinim recrutarea pentru companii din portofoliu care își consolidează funcția financiară. Definim profilul pornind de la nevoile managementului și ale investitorului: raportare, bugetare, cash-flow, control și, unde este cazul, integrarea unor noi entități.
>
> ## Pentru ce roluri te putem ajuta
> (3 carduri)
> **Accounting**: Accountant / Contabil · Senior Accountant / Contabil senior · Chief Accountant / Contabil-șef · Accounting Manager / Manager contabilitate
> **Financial Control & Reporting**: Financial Controller / Controller financiar · Financial Analyst / Analist financiar · Reporting Specialist / Specialist raportare
> **Finance Management**: Finance Manager / Manager financiar · Head of Finance · Finance Director / Director financiar · CFO
>
> Responsabilitățile concrete stabilesc profilul. Același titlu poate desemna un rol predominant operațional sau unul cu responsabilitate asupra echipei, raportării și deciziilor financiare.
>
> ## Ce clarificăm înainte de recrutare
> ### Ce trebuie să livreze viitorul coleg?
> Definim împreună responsabilitățile și criteriile de selecție. Stabilim și ce competențe tehnice trebuie evaluate, de către cine și în ce etapă.
> (6 carduri)
> **Ce închide și ce raportează?** Închideri lunare și anuale, situații financiare, raportări către management sau grup. Clarificăm ce pregătește direct, ce verifică și pentru ce răspunde.
> **Ce responsabilități fiscale și statutare are?** Stabilim atribuțiile privind declarațiile, conformitatea și relația cu autoritățile și auditorii. Clarificăm studiile, calificările și autorizările necesare rolului.
> **Ce analize și decizii trebuie să susțină?** Bugete, previziuni, cash-flow, marje sau analiza abaterilor. Definim ce informații trebuie să producă și cine le folosește.
> **Cu ce sisteme și volume lucrează?** ERP, număr de entități și locații, volum de tranzacții, reconcilieri și automatizări existente. Acest context ne ajută să stabilim ce experiență este relevantă.
> **Ce responsabilitate are față de echipă?** Clarificăm oamenii coordonați, distribuirea activităților și nevoile de dezvoltare a echipei. Experiența tehnică și experiența de management se evaluează distinct.
> **Cu cine colaborează?** CEO, CFO de grup, manageri operaționali, investitori sau furnizori externi. Stabilim nivelul de autonomie și așteptările fiecărei părți.
>
> ## Cum lucrăm — Zebra Framework
> (aceleasi 4 carduri, cu textul aprobat din sectiunea "Cum lucrăm" de pe homepage)
>
> ## Colaborare și costuri
> ### Un proiect individual sau sprijin pentru recrutări recurente.
>
> | | Proiect individual | Abonament de recrutare |
> |---|---|---|
> | **Potrivit când** | Ai unul sau câteva roluri de ocupat. | Recrutezi constant sau pentru mai multe roluri. |
> | **Ce primești** | Recrutare dedicată pentru rolurile agreate, de la definirea profilului până la oferta acceptată. | Suport continuu, cu priorități, responsabilități și raportare stabilite împreună. |
> | **Cum se stabilește costul** | În funcție de rol și implicarea necesară, cu onorariul și etapele de plată precizate în propunere. | În funcție de volumul și nivelul de implicare agreate pentru colaborare. |
>
> Primești propunerea după o discuție în care clarificăm nevoile, rolurile și responsabilitățile fiecărei părți.
> [Vreau să angajez]
>
> ## Întrebări frecvente
>
> **Ce roluri financiare recrutați?**
> Oferim recrutare pentru accounting, financial control, reporting și finance management, de la specialiști la CFO. Printre rolurile acoperite se numără Accountant, Chief Accountant, Accounting Manager, Financial Controller și Finance Manager. Definim profilul după responsabilități, nivelul de autonomie și complexitatea companiei.
>
> **Puteți sprijini companii care intră în România sau sunt susținute de fonduri de investiții?**
> Da. Putem sprijini recrutarea pentru funcția financiară locală sau pentru companii din portofoliul unui fond. Clarificăm responsabilitățile locale, raportarea către grup ori investitor și relația cu managementul. Aceste cerințe stabilesc profilul și nivelul de experiență necesar.
>
> **Cum stabiliți profilul potrivit pentru un rol financiar?**
> Pornim de la ce trebuie să preia persoana: contabilitate, raportare, control, planificare sau conducerea echipei. Clarificăm sistemele, volumul activității și relațiile de lucru, apoi separăm cerințele obligatorii de preferințe. Confirmăm împreună criteriile înainte să începem căutarea.
>
> **Cum este organizată evaluarea tehnică?**
> Stabilim de la început competențele care trebuie verificate și cine le evaluează. Evaluarea tehnică de specialitate se organizează împreună cu persoana desemnată de companie, prin interviu sau probă relevantă pentru rol. Separăm experiența documentată de competențele care necesită validare tehnică.
>
> **Ce calificări profesionale trebuie să aibă candidații?**
> Depinde de responsabilitățile și forma de organizare a activității. Clarificăm împreună studiile, calificările și eventualele autorizări necesare. Certificările precum CECCAR sau ACCA se tratează în raport cu cerințele concrete ale poziției, fără a presupune că sunt obligatorii sau interschimbabile pentru orice rol financiar.
>
> **Ne ajutați să calibrăm bugetul pentru rol?**
> Da. Raportăm bugetul la responsabilități, experiența necesară și informațiile salariale disponibile. Pe parcurs, îți comunicăm așteptările candidaților contactați și diferențele față de oferta companiei. Aceste informații te ajută să decizi dacă ajustezi pachetul, cerințele sau distribuirea responsabilităților.
>
> **Ce informații despre piață primim la începutul proiectului?**
> Primești primele informații despre companiile și profilurile relevante, precum și repere salariale, în măsura în care avem date disponibile. Le folosim pentru a valida direcția căutării. Completăm analiza pe parcurs, prin discuțiile cu candidații și răspunsurile din piață.
>
> **Cât durează recrutarea unui rol financiar?**
> Durata depinde de specializarea poziției, pachetul salarial oferit și etapele de selecție. Primești de la început un plan de proiect, cu etapele și calendarul estimat. Comunicăm progresul și eventualele ajustări necesare pe parcursul colaborării.
>
> **Există o garanție de înlocuire?**
> Oferim o garanție de înlocuire pentru recrutările efectuate, în condițiile agreate prin contract. Dacă persoana angajată pleacă în perioada de garanție, reluăm căutarea pentru același rol. Durata garanției și situațiile în care se aplică sunt stabilite înainte de începerea colaborării, în propunerea de colaborare.
>
> ## Ce responsabilități financiare trebuie să preia următorul coleg?
> Spune-ne ce rol ai nevoie să ocupi și în ce context. Clarificăm profilul, etapele și condițiile colaborării.
> [Vreau să angajez]

Legaturi interne pe pagina Finance: spre "Cum lucrăm" (homepage), spre pagina Recrutare Sales, spre Resurse si spre joburile active din finance.

Note din verificare (19 octombrie 2026): payroll scos; CFO pastrat (asumat de Cristian, consecvent cu homepage-ul). Evaluarea tehnica de specialitate se face impreuna cu persoana desemnata de client (reflecta practica reala).

Decis (19 octombrie 2026): denumirea in meniu si pe cardul de pe homepage: **„Financiar & contabilitate"**; H1 **„Recrutare pentru roluri financiare și contabile"**; subtitlu **„Te ajutăm să recrutezi pentru echipa financiară din România, de la specialiști la CFO."** (locatia "România" apare in subtitlu si in meta title); situatiile "Intrarea pe piața din România" si "fond de investiții" confirmate de Cristian ca servicii livrabile; rolurile au variante RO / EN; la durata, "pachetul salarial oferit".

## Pagina Executive Search (draft v3, 20 octombrie 2026, cu ajustarile din review)

Scopul paginii: Zebra ca partener de incredere pentru decizii de leadership cu miza mare. Raspunde la: cum abordati o decizie de leadership? (mandatul, evaluarea liderului, confidentialitatea). Structura vizuala identica cu Sales si Finance (carduri, intrebari care se deschid, „Vreau să angajez" in hero, dupa colaborare si la final). Inspiratie: 3searchexecutive.com (un singur partener pe mandat, harta pietei vizibila); diferentiatori fata de ei: intelegerea businessului din spatele mandatului, evaluarea liderului, FAQ.

Exceptie de la regula "fara industrii": pe aceasta pagina, industriile si etapele investitionale apar ca **dovada de experienta** (confirmate de Cristian, 20 octombrie 2026). Fara nume de clienti sau de fonduri.

> # Executive Search în România
> ### Următoarea etapă a companiei începe cu oamenii care o conduc.
> Fie că scalezi operațiunile companiei, intri pe o piață nouă sau pregătești o schimbare la conducere, te ajutăm să recrutezi liderul potrivit. Lucrăm cu antreprenori, companii internaționale și fonduri de investiții pentru a defini mandatul și a identifica liderii cu experiența relevantă pentru obiectivele companiei.
>
> **Fiecare mandat este coordonat direct de fondatorul Zebra People, de la definirea rolului până la acceptarea ofertei.** (evidentiat vizual, separat de paragraf)
> [Vreau să angajez]
>
> ## Ce urmează pentru compania ta?
> (4 carduri)
> **Consolidezi managementul unei companii din portofoliu**: Ai obiective de creștere și un plan de investiții. Te ajutăm să definești mandatul liderului în raport cu etapa investiției, prioritățile companiei și așteptările acționarilor.
> **Intri pe piața din România**: Ai nevoie de un lider care să înțeleagă piața locală și să poată construi operațiunea: echipa, relațiile comerciale și modul de lucru cu grupul. Clarificăm cât din mandat înseamnă dezvoltare comercială, cât înseamnă construcție operațională și ce autonomie va avea persoana care reprezintă compania în România.
> **Compania a crescut, iar echipa de conducere trebuie să țină pasul**: Mai multe locații, linii de business sau achiziții aduc responsabilități noi. Te ajutăm să consolidezi echipa de management și să clarifici ce trebuie să preia fiecare lider.
> **Pregătești succesiunea sau o schimbare la conducere**: Numirea unui nou lider înseamnă și transferul responsabilității, al relațiilor și al autorității de decizie. Pornim de la ce trebuie păstrat, ce trebuie schimbat și ce așteptări au acționarii de la noul mandat. Pe această bază construim profilul și direcția căutării.
>
> ## Înțelegem businessul din spatele mandatului
> Experiența fondatorului Zebra People în corporate banking, consultanță de management și recrutare pentru poziții de conducere ne ajută să discutăm mandatul în contextul întregului business.
> Clarificăm modelul de business, prioritățile acționarilor și deciziile pe care viitorul lider trebuie să le poată lua. În selecție, urmărim relevanța experienței pentru mandat: construirea unei operațiuni, conducerea unui business matur sau integrarea unor achiziții presupun responsabilități diferite.
>
> ## Mandate de conducere
> (5 carduri)
> **Conducere generală**: CEO · Director general · Country Manager
> **Conducere financiară**: CFO · Director financiar
> **Conducere comercială**: Director comercial (CCO) · Director de vânzări
> **Conducere operațională**: COO · Director operațional
> **Tehnologie și transformare**: CTO · Director IT · Director de transformare digitală
>
> Pentru alte funcții de conducere, discutăm mandatul în raport cu obiectivele companiei și expertiza necesară.
>
> Am recrutat lideri în servicii financiare, sănătate, retail, construcții și energie, inclusiv energie regenerabilă.
>
> ## Ce stabilim împreună înainte de căutare
> ### Definim mandatul prin responsabilități, obiective și autoritate de decizie.
> (5 carduri)
> **Ce rezultate aștepți de la noul lider?** Prioritățile mandatului, termenele relevante și criteriile după care îi vei evalua rezultatele.
> **Ce autoritate de decizie va avea?** Responsabilitatea pentru buget, echipă și investiții, precum și deciziile care necesită aprobarea acționarilor sau a grupului.
> **Ce organizație va prelua?** Echipa existentă, resursele disponibile și schimbările pe care va trebui să le conducă.
> **Cum va lucra cu acționarii și consiliul de administrație?** Așteptările privind autonomia, raportarea și implicarea în deciziile strategice.
> **Cine participă la selecție și cine decide numirea?** Persoanele implicate, ce evaluează fiecare și cum ajungem la o decizie comună.
>
> ## Confidențialitate
> Stabilim de la început ce informații putem comunica, cui și în ce etapă. Pentru căutările confidențiale, primele discuții cu potențialii candidați au loc fără dezvăluirea identității companiei. Comunicarea numelui și a detaliilor sensibile se face conform pașilor agreați cu tine.
>
> ## Cum lucrăm – Zebra Framework
> (aceleasi 4 carduri, textul aprobat de pe homepage)
>
> ## Colaborare
> Condițiile fiecărui mandat se stabilesc individual, după o discuție despre rol și contextul companiei: etapele căutării, confidențialitatea și modul de colaborare.
> [Vreau să angajez]
>
> ## Întrebări frecvente
>
> **Pentru ce poziții oferiți executive search?**
> Recrutăm pentru conducerea generală și pentru poziții de director în financiar, comercial, operațiuni și tehnologie: CEO, director general, country manager, CFO, director comercial, COO sau CTO. Definim fiecare mandat în funcție de responsabilitățile poziției, dimensiunea companiei și obiectivele sale.
>
> **În ce industrii ați recrutat lideri?**
> Am recrutat lideri în servicii financiare, sănătate, retail, construcții și energie, inclusiv energie regenerabilă. Pentru fiecare mandat clarificăm cât de importantă este experiența în industrie și ce competențe de conducere pot fi aduse din alte domenii, în funcție de obiectivele companiei.
>
> **Lucrați cu fonduri de investiții și companiile din portofoliul lor?**
> Da. Avem experiență în recrutarea pentru poziții de conducere în companii susținute de fonduri de private equity. Clarificăm mandatul în raport cu etapa investiției, prioritățile businessului și așteptările acționarilor, inclusiv autonomia viitorului lider și relația cu consiliul de administrație.
>
> **Cum păstrați confidențialitatea unei căutări?**
> Stabilim împreună ce informații putem comunica și în ce etapă. Pentru mandatele confidențiale, abordăm candidații fără să dezvăluim inițial identitatea companiei. Numele companiei și detaliile sensibile sunt comunicate conform pașilor agreați cu tine.
>
> **Cum evaluați un candidat pentru o poziție de conducere?**
> Analizăm experiența în context: ce responsabilitate a avut, ce decizii i-au aparținut, ce echipă și resurse a gestionat și cum a obținut rezultatele prezentate. Raportăm aceste informații la mandatul tău. În recomandările noastre explicăm experiența relevantă și eventualele diferențe față de profilul agreat.
>
> **Cât durează un proiect de executive search?**
> Durata depinde de specificul poziției, piața vizată și etapele de selecție. La început stabilim un calendar estimativ pentru maparea pieței, prezentarea candidaților și interviuri. Primești actualizări săptămânale despre progres, răspunsurile din piață și eventualele ajustări necesare.
>
> **Există o garanție de înlocuire?**
> Oferim o garanție de înlocuire pentru recrutările efectuate, în condițiile agreate prin contract. Dacă persoana angajată pleacă în perioada de garanție, reluăm căutarea pentru același rol. Durata garanției și situațiile în care se aplică sunt stabilite înainte de începerea colaborării, în propunerea de colaborare.
>
> ## Ai un rol de conducere de ocupat?
> Spune-ne ce responsabilitate va prelua viitorul lider și ce obiective ai pentru companie. Discutăm despre mandat, profilul potrivit și modul de colaborare.
> [Vreau să angajez]

Confirmat de Cristian (20 octombrie 2026): pe pagina RO titlurile pozitiilor sunt in romana (acronimele CEO, CFO, COO, CTO raman); titlurile in engleza apar pe versiunea EN. Toate pozitiile din lista au fost recrutate; cele patru etape (intrare pe piata, crestere/consolidare, succesiune, portofoliu de fond) sunt experienta reala; industriile din lista. Fara nume de clienti sau fonduri.

Decis (20 octombrie 2026): modul de plata **se discuta individual** pentru fiecare mandat si nu se detaliaza pe site. Confidentialitatea are o sectiune scurta, cu textul aprobat de Cristian (principiul, fara procedura detaliata); detaliile se agreeaza pe fiecare mandat.

## Pagina Consultanță în recrutare (aprobata de Cristian, 31 octombrie 2026)

URL: /consultanta-recrutare (ramane). Se scoate noindex la publicare, intra in sitemap, schema Service + FAQPage.
Title: Consultanță în recrutare | Zebra People
Meta description: Consultanță în recrutare pentru echipele interne din România: procese clare, evaluare pe criterii, automatizări cu verificare umană și training în recrutare.
Buton: acelasi ca pe tot site-ul, „Vreau să angajez", acelasi formular. Pe aceasta pagina, campul „Rolul căutat" se afiseaza ca „Ce vrei să îmbunătățești?" (camp ascuns sursa=consultanta).
Decis: categoria 03 se numeste „Training în recrutare"; strict procesul de recrutare, fara coaching sau mentorat pentru conducerea echipelor de vanzari. Public: recruiteri, talent partneri, HR manageri si managerii care angajeaza, inclusiv din vanzari.
Textul complet: in fisierul `docs/pagini/consultanta-recrutare.md` (sursa de adevar pentru pagina). Linkurile interne trimit la /recrutare-success-fee si /fractional-recruiting.

## Pagina Resurse (structura stabilita de Cristian, 22 octombrie 2026)

Inspiratie: thomasleerecruitment.co.uk/resources (voce personala, titluri ca intrebari reale, continut liber, consecventa).

Pagina /resurse are **doua sectiuni**, pe aceeasi pagina, cu navigare din hero:
- **Pentru angajatori** (dominanta vizual: scopul e credibilitatea)
- **Pentru candidați** (compacta)

### Pentru angajatori: seria „Un proces de recrutare mai bun” (decis 30 decembrie 2026, inlocuieste seria de 7 pasi de mai jos)

- **5 articole** in loc de 7 pasi, inspirata ca structura si concept din „A Better Recruitment Process” (Thomas Lee Recruitment). Numele „Fix Broken Recruitment” nu se mai foloseste.
- Public: manageri, antreprenori, profesionisti HR. Continut educational, din perspectiva unui recrutor cu experienta; exemple practice; fara promovare comerciala agresiva.
- Fiecare articol: titlu „Un proces de recrutare mai bun, partea N. <Subiect>”, autor „Cristian Tuica, Fondator Zebra People”, o resursa descarcabila gratuita (fara formular) si navigare intre articolele seriei. Articolele se pot citi individual; impreuna formeaza un ghid complet.
- Textul vine integral de la Cristian; pe site se adauga doar diacriticele.
- Implementare: `data/serie-proces-recrutare.json` + `build-serie.mjs`; URL-uri `/resurse/angajatori/<slug>/`.
- Partea 1 (publicata pe revamp-2026, 30 dec): **Definirea rolului**, resursa „Fișa de definire a rolului” (PDF, 2 pagini), slug `definirea-rolului-in-recrutare`.
- Partile 2–5: subiecte de confirmat de Cristian (propunere: anuntul, interviul si evaluarea, oferta, primele 90 de zile).
- Imaginea articolelor: fotografie (Cristian, 30 dec: arata mai bine decat copertile desenate).

Planul initial (22 octombrie 2026), pastrat ca istoric:

#### Seria de 7 pasi, in 3 faze

**Faza 01 — Definești**
1. Claritatea rolului: de ce există rolul și ce trebuie să fie diferit după 12 luni
2. Criteriile de evaluare: după ce îi compari pe candidați și cât contează fiecare criteriu
3. Anunțul: ce spui despre rol ca să atragi profilul potrivit, nu volum
→ trece mai departe: criteriile și ponderile

**Faza 02 — Testezi**
4. Întrebările de interviu: cum derivi întrebările din criterii, aceleași la toți candidații
5. Notarea candidaților: scara legată de dovadă, nu de impresie
→ trece mai departe: clasamentul și motivele din spatele lui

**Faza 03 — Decizi și păstrezi**
6. Oferta și închiderea: ce verifici înainte de a face oferta
7. Primele 90 de zile: planul de integrare și verificarea
↺ închide bucla: verificarea se face pe rezultatele definite la pasul 1

Diferentiatorul: **cascada**. Fiecare pas arata explicit ce primeste pasul urmator; pasul 7 inchide bucla deschisa de pasul 1. Pasul 3 (anuntul) nu alimenteaza nimic in jos; acceptat, pentru ca e tema cea mai cautata.

Plus doua articole separate: *Cum simplifici procesul de aplicare*; *Ofertele tale sunt refuzate?*

Structura fiecarui pas (800-1200 de cuvinte, nu mai mult):
- Ce decizi aici: o frază
- De ce se strică de obicei
- Cum arată corect: cu exemplu real, anonimizat
- Ce primește pasul următor: legătură explicită
- Instrumentul descărcabil

### Pentru candidați
- Pachet „Pregătit pentru următorul job" (model de CV, ghid de aplicare, materiale pentru interviu, tabel de urmărire a aplicărilor)
- Model de CV editabil în Word (același document, disponibil și individual)
- Articol: 5 lucruri de eliminat din CV
- Articol: Cât de lung ar trebui să fie CV-ul tău?

### Reguli
- Continutul sta **pe pagina**, indexabil. PDF-ul e bonus, nu containerul continutului.
- Gating: **prima resursa complet libera, restul contra email**. (Inlocuieste recomandarea anterioara "toate libere la lansare".) Implica: formular cu informare, politica de confidentialitate actualizata, bifa separata si nebifata daca adresele se folosesc si pentru newsletter.
- Lansare esalonata: pasii 1 si 2 impreuna (perechea care demonstreaza cascada), restul unul pe saptamana. Hub-ul ii listeaza pe toti de la inceput.
- Resursele dedicate Sales & Finance (studii salariale, profiluri de rol, materiale de evaluare) sunt **etapa de dupa lansare**. Nu apar pe pagina la lansare si nu se anunta ca "în curând".
- Registrul "tu".
- Exemplele "reale, anonimizate" din fiecare pas vin din proiectele reale (NU INVENTA). Grilele interne exacte, ponderile Zebra si scorul de pregatire nu se publica: pasii 2 si 5 explica principiul si ofera un sablon generic.
- Pasul 7 e o resursa pentru angajator; nu sugereaza ca Zebra face onboarding (Zebra Framework se opreste la oferta acceptata).

Decis (22 octombrie 2026): **7 pagini separate + hub**. Hub-ul e sectiunea "Pentru angajatori" de pe /resurse (cele 3 faze si 7 pasi, cu cascada vizibila), iar fiecare pas are pagina si URL propriu. Seria e o resursa publica pentru angajatori, **separata de metodologia interna Zebra** (grile, ponderi, documente interne).

Numele seriei de 7 pasi (decis de Cristian, 22 octombrie 2026; **inlocuit pe 30 decembrie 2026** de „Un proces de recrutare mai bun”, vezi mai sus): **Fix Broken Recruitment**, cu subtitlu descriptiv in romana pe hub si in titlurile paginilor, pentru cautari: „Ghid de angajare în 7 pași: de la definirea rolului la primele 90 de zile". "Zebra Framework" ramane rezervat celor 4 pasi ai serviciului de recrutare.

Varianta vizuala aleasa (22 octombrie 2026, macheta "clean"), adaptata la deciziile de mai sus:

> Meniu: Servicii · Despre (ancora spre sectiunea de pe homepage) · Joburi · Resurse · Contact (formularul „Vreau să angajez")
>
> **Hero**: [fotografie, de ales]
> BIBLIOTECA ZEBRA PEOPLE
> # Resurse pentru recrutare și următorul pas în carieră.
> Ghiduri, modele și idei practice pentru cei care angajează și pentru cei care își caută următorul rol.
> [Pentru angajatori ↓] [Pentru candidați ↓]
>
> **PENTRU ANGAJATORI**
> ## Un proces de recrutare mai bine construit.
> De la definirea rolului până la integrarea noului coleg.
> (card mare) Seria principală · 7 pași
> ### Fix Broken Recruitment
> Ghid de angajare în 7 pași: claritatea rolului, criteriile de evaluare, anunțul, întrebările de interviu, notarea candidaților, oferta și primele 90 de zile.
> (cercurile 1-7, fiecare link spre pagina pasului; cele 3 faze și cascada sunt vizibile direct, nu ascunse după „Vezi direcția seriei")
> (2 carduri) Articol: Cum simplifici procesul de aplicare · Articol: Ofertele tale sunt refuzate?
>
> **PENTRU CANDIDAȚI**
> ## Pregătește următorul pas în carieră.
> Materiale pe care le poți folosi pentru CV, aplicări și interviuri.
> (card mare) Pachet de resurse: **Pregătit pentru următorul job**: Instrumentele de bază pentru a-ți organiza căutarea și a te pregăti pentru discuții. (Ce conține: model de CV editabil în Word, ghid de aplicare, materiale pentru pregătirea interviului, tabel pentru urmărirea aplicărilor)
> (3 carduri) Model editabil · Word: Construiește-ți CV-ul · Articol: 5 lucruri de eliminat din CV · Articol: Cât de lung ar trebui să fie CV-ul tău?

Adaptari fata de macheta: diacritice peste tot; titlul seriei "Fix Broken Recruitment" in loc de "Un proces mai bun de recrutare"; lista pasilor aliniata cu cei 7 pasi decisi; cascada vizibila; cardul "Resurse dedicate Sales & Finance · etapa ulterioara" **nu apare pe site** (era nota de lucru in macheta).

## Meniu si footer (propunere, 22 octombrie 2026)

> Meniu: **Zebra People** · **Servicii ▾** (Sales & business development · Financiar & contabilitate · Executive Search · Consultanță în recrutare) · Cum lucrăm (ancora "Metoda noastră") · Despre (ancora sectiunii de pe homepage) · Joburi · Resurse · buton **[Vreau să angajez]** (formularul) · RO / EN

> Footer: **Zebra People** + fraza de brand („Specialistul tău pentru recrutarea rolurilor de Sales & Finance în România.") · **Servicii** (cele 4 pagini) · **Companie** (Cum lucrăm · Despre · Joburi · Resurse) · **Contact** (office@zebramarket.ro · Global City, Șoseaua București Nord 10, București · LinkedIn) · © 2026 Zebra People · Politică de confidențialitate · Termeni și condiții

Emailul ramane office@zebramarket.ro.

DESCHIS: Consultanță în recrutare in meniu si cardul 4 de pe homepage, cat timp pagina nu e scrisa (ascunse la lansare sau pagina scurta).

Consultanta - durerile pe care le rezolva (baza pentru sectiunea de consultanta de pe homepage si pentru pagina ei):
- Homepage, sectiunea de consultanta: durerile 1-4.
- Pagina de consultanta: toate 7, fiecare cu ce face Zebra concret si cum arata livrabilul.

1. **Intake fara structura**: managerul trimite un job description vechi pe mail, iar criteriile se schimba dupa primele interviuri. → Discutie de intake structurata, transformata intr-o fisa de rol aprobata de ambele parti.
2. **Evaluare dupa instinct, fara urma**: fiecare intervievator evalueaza altfel, iar dupa o luna nimeni nu poate explica de ce a fost respins un candidat. → Pentru fiecare pozitie se genereaza o fisa de interviu standard (din JD + CV sau JD + notitele managerului): aceleasi criterii, aceeasi scala, scor trasabil in toata organizatia. Sistemul propune, omul decide.
3. **Rolul se deschide fara cunoasterea pietei**: nu se stie in ce companii lucreaza oamenii potriviti sau ce salarii cer. → Harta pietei pentru rol.
4. **Timp pierdut pe munca manuala**: rezumate de CV, notite de interviu, mesaje catre candidati, actualizari catre manageri. → Automatizari si asistenti AI la nivelul echipei de recrutare, construiti pe procesul clientului, cu verificare umana.
5. **Candidatii pasivi raman neatinsi** sau primesc mesaje generice.
6. **Managerii cer mereu statusul**: informatia e imprastiata pe mail, telefon, WhatsApp.
7. **Nu se pot arata cifre**: durata recrutarii, unde se pierd candidatii, ce canale functioneaza.

Structura comerciala a consultantei (decis): **discutie gratuita → audit de recrutare (platit) → implementare (platita)**.
- Auditul se face **cu echipa de HR/recrutare si cu managerii care angajeaza**.
- Implementarea se vinde **atat pe module separate, cat si ca pachet complet**.
- Predarea **include instruirea echipei** sa foloseasca sistemul.

Atentie juridica: folosirea AI pentru evaluarea si scorarea candidatilor intra, in UE, in categoria de risc ridicat din AI Act. Obligatiile si termenele se verifica cu un avocat inainte de publicarea paginii de consultanta.

DESCHIS in arhitectura (nu se creeaza fara decizie):
- Subpaginile pe roluri sub Sales si Finance (ex. Director Vanzari, CFO, Contabil Sef). Se stabilesc pe baza rolurilor recrutate efectiv si a datelor din Search Console, nu copiate de pe alte site-uri.
- Pagini de studii de caz, contact, ghid salarial.
- URL-uri fara .html (nu acum).

## 5. Brand si prezenta online

- **zebrapeople.ro** = agentia: recrutare Sales & Finance, executive search, consultanta de recrutare.
- **LinkedIn personal (Cristian Tuica)** = zona de consultanta si AI, cu consultanta pe primul plan; AI-ul e instrumentul, nu produsul. Nu face obiectul acestui repo, dar mesajul trebuie sa fie consecvent cu site-ul.
- Inspiratii (se adapteaza, nu se copiaza): remade.md (Leandro Gomes da Silva), 3searchgroup.com (structura pe functii, intrare dupa nevoie, resurse), recruitergtm.com (metoda cu nume, niveluri de implicare, dovezi reale).

## Arhitectura noua a site-ului (decisa de Cristian, 31 octombrie 2026)

Inlocuieste structura "Servicii" (4 carduri) si "Cum lucrăm" de pe homepage. Textele deja aprobate raman; se reorganizeaza.

Trei niveluri:
- **Soluții** ("Ce puteți prelua sau îmbunătăți pentru mine?"): **Recrutare pe success fee** · **Fractional Recruiting** · **Consultanță în recrutare**
- **Expertiză** ("Pentru ce roluri aveți expertiză?"): Sales & business development · Financiar & contabilitate · Executive Search
- **Proces** ("Cum livrați concret?"): Zebra Framework (4 pasi, textul aprobat, neschimbat) pe pagina **Recrutare pe success fee**; consultanta are proces propriu

Denumiri (decis 31 octombrie 2026): "Talent Partner" **nu** e numele unui serviciu; poate descrie relatia cu clientul, in text. Plata exclusiv la angajare se aplica doar ofertei success fee; eventualele mandate cu avans au conditii distincte. In texte se scrie "recrutori" (nu "recruiteri").

Meniu: Zebra People · **Soluții ▾** (Recrutare pe success fee · Fractional Recruiting · Consultanță în recrutare) · **Expertiză ▾** (Sales & business development · Financiar & contabilitate · Executive Search) · Despre · Joburi · Resurse · [Vreau să angajez]

Homepage: 1. Hero (ramane „Recrutare Sales & Finance în România") · 2. Intro · 3. **Expertiza noastră** (3 carduri) · 4. **Cum putem colabora** (3 carduri, solutiile) · 5. Despre · 6. Studii de caz (ascunse la lansare) · 7. Joburi · 8. FAQ (de recitit, trimiteri la "Cum lucrăm" si la "proiect individual / abonament") · 9. CTA final

Pagini (textele complete in `docs/pagini/`, sursa de adevar):
- **/solutii**: pagina hub (`solutii-si-homepage.md`).
- **/recrutare-success-fee**: pagina noua, contine Zebra Framework (`recrutare-success-fee.md`).
- **/fractional-recruiting**: pagina noua (`fractional-recruiting.md`). Doar roluri de Sales & Finance (decis 31 octombrie 2026), ca success fee.
- Ordinea pe homepage confirmata: Expertiza noastră (3), apoi Cum putem colabora (4).
- **/consultanta-recrutare**: (`consultanta-recrutare.md`).
- Sales, Finance, Executive Search: raman paginile pilon, cu continutul aprobat. Tabelele "Colaborare și costuri" (Proiect individual / Abonament de recrutare) se redenumesc in "Recrutare pe success fee / Fractional Recruiting", cu link spre paginile lor. Butonul ramane „Vreau să angajez" pe toate paginile.

## 6. Surse obligatorii pentru constructia si optimizarea site-ului

Revamp-ul urmeaza doua surse, ambele de la Reyhan Khan (RecruiterGTM). Originalele sunt in `docs/surse/`: checklist-ul (`checklist-recruitergtm.md`) si rezumatul scris al sesiunii SEO Playbook (`seo-playbook-rezumat.md`).

### 6.1 Checklist-ul RecruiterGTM - partea tehnica
- Google Search Console verificat + sitemap.xml trimis
- Bing Webmaster Tools (import din GSC)
- robots.txt permite crawlerii, inclusiv GPTBot, ClaudeBot, PerplexityBot
- Pe fiecare pagina: title unic cu keyword principal, meta description sub 155 caractere, OpenGraph, canonical, imagine OG 1200x630
- JSON-LD pe fiecare pagina: Service pe paginile de servicii, BlogPosting pe articole, FAQPage pe orice pagina cu FAQ
- FAQ pe fiecare pagina de serviciu si articol: minim 5 intrebari, raspunsuri de 40-60 de cuvinte, raspunsul direct primul
- IndexNow configurat
- Pagini pilon (cate una per serviciu) + articole care trimit link catre pilon

### 6.2 SEO Playbook - strategie si continut
- O nisa + o locatie, scrisa ca fraza de focus; tot ce se publica trimite la ea
- Baza tehnica: incarcare sub 3s, mobile-friendly, SSL, fiecare serviciu are pagina proprie
- Keyword map: 1 pilon + 8-12 intrebari cu dificultate mica
- O singura fraza de brand, identica pe site, LinkedIn si Google Business Profile
- Fiecare pagina de serviciu raspunde la 4 lucruri: ce este, pentru cine, cum alegi, cat costa
- Reguli de scriere: raspuns direct in primele 40-60 de cuvinte la fiecare pagina si H2; tabele pentru comparatii, cu verdict explicit; FAQ + schema pe fiecare articol; actualizari regulate
- Ritm lunar: pilon / articol satelit / comparatie + refresh / date proprii + distributie

### 6.3 Adaptari obligatorii fata de surse
- **Cifre**: regula "o statistica la 150-200 de cuvinte" NU se aplica mecanic. Orice cifra vine din datele agentiei sau dintr-o sursa verificabila citata. Daca nu exista sursa, cifra nu apare.
- **Keyword-uri**: volumele in limba romana sunt mici si uneori neconcludente in instrumentele de SEO. Google Search Console (activ din 16 octombrie 2026) e sursa principala de adevar.
- **Doi piloni de nisa (Sales si Finance)**: cand incepe ritmul de continut, se construieste intai un pilon complet, apoi al doilea.
- Continutul scris cu AI se revizuieste integral inainte de publicare.

### 6.4 Standard editorial (copywriting)

Fisier: `docs/surse/master-copywriting-zebra-people.md` (lectiile lui Harry Dry, adaptate la Zebra People). Se aplica la **toate textele** site-ului.

Impartirea rolurilor intre surse:
- **Brief-ul** (acest fisier) decide **ce** spunem: pozitionare, servicii, structura, texte aprobate.
- **Standardul editorial** decide **cum scriem**: concret, verificabil, propriu Zebra (cele trei filtre), argument construit sectiune cu sectiune.
- **Sursele lui Reyhan** decid **cum suntem gasiti**: structura pentru Google si AI, partea tehnica.

In caz de conflict, **brief-ul are prioritate**, iar sursa respectiva se corecteaza ca sa nu mai contrazica brief-ul. Toate documentele trebuie sa ramana armonizate intre ele: cand se schimba o decizie, se verifica si se actualizeaza toate fisierele afectate. Conflicte deja rezolvate:
- **Diacritice**: textele publice de pe site se scriu **cu diacritice**.
- **Titluri**: se scriu cu **majuscula la inceput** (ex. "Cu ce te putem ajuta?"), nu cu litere mici.
- **Hero si ordinea homepage-ului**: se folosesc cele decise in sectiunea 4 a brief-ului (fraza de brand, subtitlul, doua butoane, cardurile "Cu ce te putem ajuta?"). Exemplele de prim ecran si ordinea propusa in sectiunea 15 a standardului editorial sunt doar ilustrative.
- **Consultanta**: ramane accentuata (card in sectiunea de sub hero), conform brief-ului. Regula standardului editorial ramane valabila: nu se promit livrabile sau rezultate inainte ca oferta sa fie definita.

Cum se aplica in lucru:
- Inainte de a scrie o pagina: se completeaza **fisa de lucru** (sectiunea 16 a standardului editorial).
- Inainte de publicare: se trece prin **verificarea finala** (sectiunea 17).
- Afirmatiile care nu au inca dovada se marcheaza intern "de validat" si nu apar in textul public.

### 6.5 Sursa pentru oferta: RecruiterGTM System - Stage 1 (Positioning)

Fisier: `RecruiterOS - stage 1.pdf` (manualul de curs Reyhan Khan, lectiile 1-6, in proiectul Claude "Recruitment Hiring Pack"). Adaugat ca sursa pe 27 octombrie 2026, la cererea lui Cristian.

**Separare obligatorie (31 octombrie 2026):** manualul si meniul de oferte (Oferta 1 / Oferta 2 / backup, preturi, garantii, discovery) sunt pentru **documentul privat de oferta**, nu pentru site. Pe site nu apar termenii, structura sau logica interna din manual. Site-ul urmeaza arhitectura Solutii / Expertiza / Proces.

Ce preluam (adaptat, nu copiat):
- **Meniul de oferte**: 2 oferte principale + cel putin 1 backup, fiecare cu nume propriu, durerea pe care o rezolva si ce livreaza concret (SOP). Clientul nu decide *daca* lucreaza cu noi, ci *ce nivel* alege.
- **Maparea pe Zebra People (decis de Cristian, 31 octombrie 2026)**:
  - **Oferta 1**: recrutarea clasica cu success fee (Sales & Finance).
  - **Oferta 2**: alternativa la success fee pentru aceleasi roluri (modelul engaged/retained din curs). **Nu este Executive Search.** Numele, structura si livrabilele: DESCHIS.
  - **Backup**: Consultanța în recrutare, care cuprinde "Systems Partner" (instalarea sistemului de recrutare al clientului) si produsele one-off (diagnostic). Se definesc concret la pagina de consultanta.
  - **Executive Search** ramane un **serviciu distinct**, separat de acest meniu.
- **Pricing pe rezultat** + cel putin o garantie scrisa (garantia de inlocuire exista deja in FAQ-urile aprobate). Preturile stau in one-pager-ul trimis dupa discutie, nu pe site (regula din sectiunea 2 ramane).
- **Discovery call diagnostic** (cele 10 intrebari) si **colectarea dovezilor** (cerere de recomandare la 7 zile, check-in la 30/60/90 de zile) - instrumente interne, nu texte de site.
- **Checkpoint Stage 1**: nisa definita (facut), TAM count, offer one-pager, pricing stabilit, cerere pentru 3 testimoniale.

Adaptari obligatorii:
- Cifrele din curs (piata UK/SUA, date Bullhorn, exemple in $) **nu apar pe site** (filtrul "verificabil" din standardul editorial).
- Consultanța ramane **strict pe procesul de recrutare** (sectiunea 2). Varianta "Recruitment Coaching" din curs nu se preia ca atare; ce se preia din ea se decide de Cristian.
- Zebra Framework (4 pasi, se opreste la acceptarea ofertei) ramane neschimbat public; check-in-urile 30/60/90 sunt proces intern.

### 6.6 Surse pentru pagina Consultanță în recrutare (31 octombrie 2026)

Doua surse principale, stabilite de Cristian:
1. **Manualul Reyhan Khan** (6.5): categoria de backup (Systems Partner, one-off products, instruirea echipei interne).
2. **Webinarul Leandro Gomes da Silva** (Prompt Mates Live, transcript + slide-uri): fluxul de recrutare asistat de AI, de la pregatirea intake-ului la oferta si analiza dupa angajare, si principiile operationale: dovezi, nu scoruri; AI-ul nu respinge (orice "nu" sau "nesigur" ajunge la un om); aceleasi criterii pentru toti (doar cerintele esentiale, niciodata varsta, poza sau numele); candidatii sunt informati ca un om ia fiecare decizie; agentul se prezinta ca agent, nu ca persoana.

Adaptari obligatorii:
- Pe site nu apar nume de instrumente (ChatGPT, Exa, Juicebox etc.), cifre din webinar sau afilieri ale lui Leandro.
- Pe pagina apare doar ce poate livra Zebra People acum (validat de Cristian); restul ramane intern.
- Principiile operationale pot aparea public; grilele, ponderile si scorurile interne nu (sectiunea 8).
- Ramane strict procesul de recrutare: fara coaching pentru manageri.

## 7. Starea site-ului (16 octombrie 2026)

Facut (Etapa 0, curatenie tehnica):
- Domeniu principal www, consecvent in robots.txt, sitemap.xml, JSON-LD; zebrapeople.ro redirectioneaza 308 catre www (Vercel)
- Canonical pe toate paginile indexabile
- sitemap.xml cu 32 de URL-uri (fara blog si fara fisa-de-rol)
- Title-uri si descrieri RO corectate pe paginile de job; OG pe politica si termeni
- Google Search Console verificat (fisier google0e40e91c18cc8513.html in radacina, **nu se sterge**), sitemap trimis
- Bing Webmaster Tools importat din GSC

Ramas din starea veche:
- Site one-page; serviciile sunt pop-up-uri pe homepage, nu pagini separate
- 6 arii de expertiza pe homepage; fondatorul nu apare; fara studii de caz sau testimoniale
- CTA-uri mailto catre office@zebramarket.ro; fara link de programare
- Metodologia nu e prezentata ca diferentiator (Fisa de Rol e live la /fisa-de-rol)
- Fara FAQ, fara schema Service/FAQPage, fara IndexNow
- **Blog**: cele 3 fisiere si build-blog.mjs contin articole de proba, nu reale. Nu se pun in sitemap si **nu se face commit** cu ele pana la lansarea blogului.

## 8. Reguli de continut

- Textele de pe site: romana **cu diacritice**, registrul **tu**.
- Fara cifre, clienti, rezultate sau testimoniale inventate.
- Grilele de scoring si detaliile interne de metodologie nu se publica.
- Operator OS ramane sursa de adevar pentru metodologie; site-ul preia de acolo, nu invers.

## 10. Reguli de constructie (26 octombrie 2026)

- Se construieste **local, fara publicare**: pe un branch separat (`revamp-2026`), fara push, fara commit pe `main`. Vercel publica orice push, inclusiv branch-uri (preview), deci **nu se face push** pana la aprobarea lui Cristian.
- Verificarea se face local (Live Server / browser), pe desktop si mobil.
- **Identitatea vizuala nu e decisa**: se construieste cu identitatea actuala (logo, culoarea de accent, fontul existent), intr-un layout curat, cu toate culorile si fonturile definite ca variabile CSS, ca refresh-ul ulterior sa fie o schimbare intr-un singur loc.
- **Consultanță în recrutare**: textul complet e aprobat (31 octombrie 2026, `docs/pagini/consultanta-recrutare.md`). Pagina se indexeaza; nu se adauga livrabile peste cele din text.
- **Resurse**: se construieste hub-ul complet; paginile pasilor si articolele nu se creeaza pana nu exista text aprobat (cardurile lor nu au link activ).
- **Formularul „Vreau să angajez"**: Formspree, ca la Fisa de rol; ID-ul formularului nou il furnizeaza Cristian.
- **Politica de confidentialitate**: nu se rescrie textul juridic; se marcheaza locul unde trebuie adaugate scopurile noi (formular, resurse contra email).
- **Fotografia lui Cristian**: in `brand_assets/` (o adauga Cristian).
- Nu se sterge niciun fisier existent fara confirmare (inclusiv blog-*.html si build-blog.mjs).
- Joburile existente raman; se adapteaza doar meniul si footer-ul lor.

## Decizii 31 decembrie 2026 (alinierea cu alachrsolutions.com)

- **Garantia se publica cu durate** (inlocuieste regula din 31 octombrie ca garantiile stau doar in oferta privata). Textul unic, in toate FAQ-urile despre garantie (Acasa, Success fee, Executive Search, Sales, Finance): 90 de zile pentru rolurile executive si de specialist, pana la 120 de zile pentru management; o singura reluare a cautarii, fara onorariu suplimentar; conditiile exacte in propunerea de colaborare.
- **Titlul lui Cristian este „Talent Partner” peste tot** (site, schema, articole, Fisa de rol). Nu „Fondator”, nu „Recruitment Partner”, nu „Recruitment Manager”. In schema, legatura cu organizatia e `employee`, nu `founder`.
- **Trei intrebari noi in FAQ-ul de pe Acasa**, cu textul dat de Cristian: „Prin ce diferă Zebra People de o agenție de recrutare generalistă?”, „Cum evaluați candidații înainte să ni-i prezentați?”, „Cine se ocupă concret de proiectul nostru?” (peste 6 ani de experienta, peste 200 de proiecte finalizate).
- **Calendly** (https://calendly.com/cristian-tuica-zebramarket/introduction-call-meet-zebra-people), in fila noua: toate butoanele „Programează o discuție” (Acasa, Solutii x2, Despre, Fracțională, Consultanță, CTA-ul articolelor din seria pentru angajatori), o linie in formularul „Vreau să angajez” („Preferi să vorbim direct? …”) si randul „Discuție” pe Contact. „Vreau să angajez” ramane formularul.
- **Cardurile Solutii** (Acasa + Solutii): titlu, situatia clientului in magenta (expertiză / capacitate / eficiență: „Avem nevoie de expertiză externă pentru acest rol.”, „Avem mai multe recrutări decât putem gestiona intern.”, „Pierdem prea mult timp cu sarcini repetitive.”), descriere scurta de max. 3 randuri, link discret = cerc cu sageata. Aceleasi descrieri scurte pe ambele pagini.


### Cifre-cheie (date de Cristian, 31 dec 2026)

Se folosesc identic peste tot (FAQ, llms.txt, viitoarele studii de caz):
- Timp mediu de ocupare a unui rol: 30–45 de zile, numărate de la începerea oficială a căutării, după discuția inițială (intake) cu echipa clientului. Valabil și pentru executive search.
- Primele profiluri validate și intervievate: în medie în aproximativ 5 zile, în funcție de nișă și de disponibilitatea candidaților.
- Prezentăm cel puțin 3 candidați calificați și continuăm căutarea până găsim profilul potrivit.
- Peste 95% dintre candidații plasați sunt încă în companie după un an.
- Garanția de înlocuire s-a activat în mai puțin de 5% din cazuri.
- Clienții revin: practic toți clienții au lucrat cu noi și la un al doilea proiect.

## 9. DESCHIS (nu se completeaza fara decizia lui Cristian)

- Preturile interne (fee recrutare, executive search, audit, module de implementare) - nu se publica; se stabilesc separat, nu blocheaza site-ul
- Produsele concrete si preturile de consultanta (in documentul privat de oferta). Pagina publica e decisa (vezi "Pagina Consultanță în recrutare")
- Documentul privat de oferta (meniul intern din 6.5): se lucreaza separat de site
- Studiile de caz: care, cu acordul cui, anonimizate sau nu
- Resurse: folosirea adreselor colectate (doar trimiterea resursei sau si newsletter). Gating-ul e decis (prima resursa libera, restul contra email); daca se adauga newsletter: bifa separata nebifata, dovada consimtamantului, dezabonare
- Identitatea vizuala noua (logo, culori, tipografie)
- Subpaginile pe roluri (vezi sectiunea 4)
