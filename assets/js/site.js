/* Zebra People — comportament comun: meniu, sub-meniurile Soluții si Expertiză, formularul "Vreau să angajez". */
(function () {
  'use strict';
  /* Limba paginii: paginile din /en/ au <html lang="en">; textele scrise din JS urmeaza limba */
  var EN = (document.documentElement.lang || '').slice(0, 2) === 'en';

  /* ---- Meniu mobil ---- */
  var burger = document.querySelector('[data-zp-burger]');
  var mobile = document.querySelector('[data-zp-mobile]');
  function setMobile(open) {
    if (!burger || !mobile) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? (EN ? 'Close menu' : 'Închide meniul') : (EN ? 'Open menu' : 'Deschide meniul'));
    mobile.hidden = !open;
  }
  if (burger && mobile) {
    burger.addEventListener('click', function () {
      setMobile(burger.getAttribute('aria-expanded') !== 'true');
    });
    mobile.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMobile(false);
    });
    /* Grupurile din meniul mobil (Soluții, Expertiză, Resurse) se deschid si se inchid la atingere */
    mobile.querySelectorAll('[data-zp-acc]').forEach(function (toggle) {
      var panel = document.getElementById(toggle.getAttribute('aria-controls'));
      toggle.addEventListener('click', function () {
        var open = toggle.getAttribute('aria-expanded') !== 'true';
        toggle.setAttribute('aria-expanded', String(open));
        panel.hidden = !open;
      });
    });
  }

  /* ---- Sub-meniurile Soluții si Expertiză (desktop) ---- */
  var canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
  var subs = Array.prototype.map.call(document.querySelectorAll('[data-zp-sub-toggle]'), function (toggle) {
    var wrap = toggle.parentElement;
    var sub = wrap.querySelector('[data-zp-sub]');
    var closeTimer;
    function setSub(open) {
      clearTimeout(closeTimer);
      toggle.setAttribute('aria-expanded', String(open));
      sub.setAttribute('data-open', String(open));
    }
    toggle.addEventListener('click', function (e) {
      /* Cu mouse-ul, hover-ul a deschis deja meniul: click-ul nu trebuie sa-l inchida.
         Tastatura (detail === 0) si touch comuta normal. */
      if (canHover && e.detail > 0) { setSub(true); return; }
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      subs.forEach(function (s) { if (s.toggle !== toggle) s.setSub(false); });
      setSub(open);
    });
    wrap.addEventListener('mouseenter', function () {
      subs.forEach(function (s) { if (s.toggle !== toggle) s.setSub(false); });
      setSub(true);
    });
    /* Inchiderea asteapta putin, ca o miscare in diagonala spre sub-meniu sa nu-l inchida */
    wrap.addEventListener('mouseleave', function () {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(function () { setSub(false); }, 250);
    });
    wrap.addEventListener('focusout', function (e) {
      if (!wrap.contains(e.relatedTarget)) setSub(false);
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) setSub(false);
    });
    return { toggle: toggle, setSub: setSub };
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    subs.forEach(function (s) {
      if (s.toggle.getAttribute('aria-expanded') === 'true') { s.setSub(false); s.toggle.focus(); }
    });
    if (burger && burger.getAttribute('aria-expanded') === 'true') { setMobile(false); burger.focus(); }
  });

  /* ---- Banda „Joburi active” de sub hero ----
     Sursa e lista #joburi-active de pe aceeasi pagina: intra doar joburile din nisa
     (data-category sales / finance / executive). Banda se misca lent, in bucla, si se poate trage cu degetul
     (zpStripSwipe, mai jos). */
  var strip = document.querySelector('[data-zp-jobstrip]');
  var track = strip && strip.querySelector('[data-zp-jobstrip-track]');
  if (track) {
    var domains = { sales: 'Sales', finance: 'Finance', executive: 'Executive Search' };
    Array.prototype.forEach.call(document.querySelectorAll('#joburi-active [data-category]'), function (li) {
      var domain = domains[li.getAttribute('data-category')];
      var link = li.querySelector('a');
      var title = li.querySelector('.zp-job__title');
      var meta = li.querySelector('.zp-job__meta');
      if (!domain || !link || !title) return;
      var parts = meta ? meta.textContent.split('·') : [];
      var place = parts.length ? parts[parts.length - 1].trim() : '';
      var name = title.textContent.trim();

      var item = document.createElement('li');
      var card = document.createElement('article');
      card.className = 'zp-jobcard';
      var d = document.createElement('p');
      d.className = 'zp-jobcard__domain';
      d.textContent = domain;
      var h = document.createElement('h3');
      h.className = 'zp-jobcard__title';
      h.textContent = name;
      card.appendChild(d);
      card.appendChild(h);
      /* Randul de locatie ramane si gol, ca toate cardurile sa aiba aceeasi inaltime */
      var p = document.createElement('p');
      p.className = 'zp-jobcard__place';
      p.textContent = place || '\u00a0';
      card.appendChild(p);
      var a = document.createElement('a');
      a.className = 'zp-jobcard__link';
      a.href = link.getAttribute('href');
      a.setAttribute('aria-label', (EN ? 'View role: ' : 'Vezi rolul: ') + name);
      a.innerHTML = (EN ? 'View role' : 'Vezi rolul') + ' <span class="zp-jobcard__arrow" aria-hidden="true">→</span>';
      card.appendChild(a);
      item.appendChild(card);
      track.appendChild(item);
    });

    if (track.children.length) {
      strip.hidden = false;
      zpStripSwipe(strip);
    }
  }

  /* Benzile statice (generate la build, cu cardurile deja in pagina): „Articole recomandate” la finalul articolelor
     si „Joburi recomandate” pe paginile de job (doar pe mobil). Aceeasi miscare ca banda de pe Acasa. */
  Array.prototype.forEach.call(document.querySelectorAll('[data-zp-strip]'), function (s) {
    if (s.querySelector('[data-zp-jobstrip-track]').children.length) zpStripSwipe(s);
  });

  /* Miscarea tuturor benzilor (31 dec 2026, cerut de Cristian: „Joburi active” pe Acasa, „Joburi recomandate”,
     „Articole recomandate”): banda se misca lent, dar se poate trage cu degetul si alege un card. Miscarea e chiar
     derularea benzii (scrollLeft), nu o animatie CSS, ca degetul sa poata prelua banda. La atingere, la mouse deasupra
     sau la focus se opreste; porneste iar la 3 secunde dupa ultima derulare. Viteza ~50px/s; o pagina o poate schimba
     cu --zp-strip-speed (multiplicator, pe banda). Cu reduced motion banda sta pe loc si se deruleaza doar manual. */
  function zpStripSwipe(strip) {
    var track = strip.querySelector('[data-zp-jobstrip-track]');
    var viewport = strip.querySelector('[data-zp-jobstrip-viewport]');
    strip.classList.add('zp-jobstrip--swipe');
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    /* A doua copie face bucla continua; e doar decorativa pentru cititoarele de ecran si tastatura */
    Array.prototype.forEach.call(track.querySelectorAll(':scope > li'), function (li) {
      var copy = li.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      Array.prototype.forEach.call(copy.querySelectorAll('a'), function (a) { a.setAttribute('tabindex', '-1'); });
      track.appendChild(copy);
    });
    var PAUSE = 3000; /* pauza dupa ultima atingere sau derulare */
    var factor = parseFloat(getComputedStyle(strip).getPropertyValue('--zp-strip-speed')) || 1;
    var SPEED = Math.min(50, track.scrollWidth / 2 / 20) * factor; /* px pe secunda; o tura in cel putin 20s */
    var pos = 0, last = 0, holdUntil = 0, ours = -1, touching = false, hover = false, focused = false;
    var hold = function () { holdUntil = performance.now() + PAUSE; };
    viewport.addEventListener('touchstart', function () { touching = true; }, { passive: true });
    viewport.addEventListener('touchend', function () { touching = false; hold(); }, { passive: true });
    viewport.addEventListener('touchcancel', function () { touching = false; hold(); }, { passive: true });
    viewport.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true; });
    viewport.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') hover = false; });
    viewport.addEventListener('focusin', function () { focused = true; });
    viewport.addEventListener('focusout', function (e) { if (!viewport.contains(e.relatedTarget)) focused = false; });
    /* Derularea facuta de om (deget, inertie, trackpad): banda ramane unde a lasat-o si asteapta */
    viewport.addEventListener('scroll', function () {
      if (Math.abs(viewport.scrollLeft - ours) > 1) { pos = viewport.scrollLeft; hold(); }
    }, { passive: true });
    function frame(t) {
      var dt = last ? Math.min(t - last, 100) : 0;
      last = t;
      if (!touching && !hover && !focused && t > holdUntil && !strip.classList.contains('zp-offscreen')) {
        var half = track.scrollWidth / 2;
        pos += SPEED * dt / 1000;
        if (pos >= half) pos -= half; /* a doua jumatate e identica: saltul nu se vede */
        viewport.scrollLeft = pos;
        ours = viewport.scrollLeft;
      }
      window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }

  /* ---- Hero homepage: grila „sonar” din fundal ----
     Puncte gri pe o grila; din cand in cand porneste un ping, iar inelul lui ridica punctele in magenta
     pe masura ce trece. In jurul textului punctele se estompeaza, ca titlul si butoanele sa ramana curate.
     Animatia ruleaza doar cat hero-ul e pe ecran; cu reduced motion grila e fixa, fara pinguri. */
  var sonar = document.querySelector('[data-zp-sonar]');
  if (sonar && sonar.getContext) {
    var sHero = sonar.parentElement;
    var sCtx = sonar.getContext('2d');
    var sStill = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var sCss = getComputedStyle(document.documentElement);
    var sAccent = sCss.getPropertyValue('--color-accent').trim() || '#E321D7';
    var sDot = sCss.getPropertyValue('--color-text-subtle').trim() || '#A1A1AA';
    var S_SPEED = 0.32;   /* px/ms: viteza inelului */
    var S_BAND = 84;      /* latimea inelului, in px */
    var S_EVERY = 3400;   /* ms intre pingurile automate */
    var sW = 0, sH = 0, sGap = 28, sDots = [], sPings = [], sRaf = 0, sOn = false, sNext = 0;

    function sResize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      sW = sHero.clientWidth;
      sH = sHero.clientHeight;
      sonar.width = Math.round(sW * dpr);
      sonar.height = Math.round(sH * dpr);
      sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sGap = sW < 600 ? 22 : 28;
      /* Zona linistita: o elipsa putin mai mare decat blocul de text (titlu → butoane), unde punctele abia se vad */
      var hr = sHero.getBoundingClientRect();
      var parts = sHero.querySelectorAll('.zp-hero__title, .zp-hero__subtitle, .zp-btn-row');
      var top = Infinity, bottom = -Infinity, left = Infinity, right = -Infinity;
      Array.prototype.forEach.call(parts, function (el) {
        var b = el.getBoundingClientRect();
        top = Math.min(top, b.top - hr.top); bottom = Math.max(bottom, b.bottom - hr.top);
        left = Math.min(left, b.left - hr.left); right = Math.max(right, b.right - hr.left);
      });
      if (!parts.length) { top = sH * 0.3; bottom = sH * 0.7; left = sW * 0.25; right = sW * 0.75; }
      var cx = (left + right) / 2, cy = (top + bottom) / 2;
      var rx = (right - left) / 2 + 48, ry = (bottom - top) / 2 + 40;
      sDots = [];
      var ox = (sW % sGap) / 2 + sGap / 2, oy = (sH % sGap) / 2 + sGap / 2;
      for (var y = oy; y < sH; y += sGap) {
        for (var x = ox; x < sW; x += sGap) {
          var d = Math.sqrt(Math.pow((x - cx) / rx, 2) + Math.pow((y - cy) / ry, 2));
          var calm = Math.min(1, Math.max(0, (d - 0.85) / 0.45));
          sDots.push({ x: x, y: y, calm: 0.15 + 0.85 * calm * calm * (3 - 2 * calm) });
        }
      }
      if (!sOn) sDraw(0);
    }
    /* Pingurile automate pornesc de pe margini, departe de text; pe telefon doar sus sau jos, unde e loc */
    function sAutoPing(now) {
      var side = sW < 600 ? 0.5 + Math.random() * 0.5 : Math.random();
      var x = side < 0.5 ? (side < 0.25 ? 0.05 : 0.95) * sW : (0.15 + Math.random() * 0.7) * sW;
      var y = side < 0.5 ? (0.2 + Math.random() * 0.6) * sH : (Math.random() < 0.5 ? 0.06 : 0.94) * sH;
      sPings.push({ x: x, y: y, t: now });
    }
    function sDraw(now) {
      var maxR = Math.sqrt(sW * sW + sH * sH);
      sPings = sPings.filter(function (p) { return (now - p.t) * S_SPEED < maxR; });
      sCtx.clearRect(0, 0, sW, sH);
      for (var i = 0; i < sDots.length; i++) {
        var dot = sDots[i], k = 0;
        for (var j = 0; j < sPings.length; j++) {
          var p = sPings[j];
          var r = (now - p.t) * S_SPEED;
          var off = Math.abs(Math.sqrt(Math.pow(dot.x - p.x, 2) + Math.pow(dot.y - p.y, 2)) - r);
          if (off < S_BAND) k = Math.max(k, (1 - off / S_BAND) * (1 - 0.7 * r / maxR));
        }
        sCtx.globalAlpha = 0.85 * dot.calm;
        sCtx.fillStyle = sDot;
        sCtx.beginPath();
        sCtx.arc(dot.x, dot.y, 1.2, 0, Math.PI * 2);
        sCtx.fill();
        if (k > 0.02) {
          sCtx.globalAlpha = Math.min(1, k * 1.1) * dot.calm;
          sCtx.fillStyle = sAccent;
          sCtx.beginPath();
          sCtx.arc(dot.x, dot.y, 1.2 + k * 2.4, 0, Math.PI * 2);
          sCtx.fill();
        }
      }
      sCtx.globalAlpha = 1;
    }
    function sTick(now) {
      if (now >= sNext) { sAutoPing(now); sNext = now + S_EVERY; }
      sDraw(now);
      sRaf = requestAnimationFrame(sTick);
    }
    function sPlay(on) {
      if (sStill || on === sOn) return;
      sOn = on;
      if (on) { sNext = performance.now() + 400; sRaf = requestAnimationFrame(sTick); }
      else cancelAnimationFrame(sRaf);
    }

    sResize();
    window.addEventListener('resize', sResize);
    if (!sStill) {
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) { sPlay(entries[0].isIntersecting); }).observe(sHero);
      } else {
        sPlay(true);
      }
      /* Click pe o zona goala a hero-ului: un ping din acel punct (nu pe butoane sau linkuri) */
      sHero.addEventListener('click', function (e) {
        if (!sOn || e.target.closest('a, button')) return;
        var r = sHero.getBoundingClientRect();
        sPings.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() });
      });
    }
  }

  /* „Derulează”: duce la prima sectiune vizibila de dupa hero (banda de joburi e ascunsa cand nu are joburi) */
  var scrollCue = document.querySelector('[data-zp-scroll-cue]');
  if (scrollCue) {
    scrollCue.addEventListener('click', function (e) {
      var next = scrollCue.closest('section').nextElementSibling;
      while (next && next.hidden) next = next.nextElementSibling;
      if (!next) return;
      e.preventDefault();
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      next.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  }

  /* Notificarile din „Construim echipe” (Acasa): apar pe rand prima data cand imaginea ajunge pe ecran, apoi plutesc
     usor (animatiile sunt in CSS). Fara IntersectionObserver raman vizibile, pe loc. */
  document.querySelectorAll('[data-zp-scene]').forEach(function (scene) {
    if (!('IntersectionObserver' in window)) return;
    scene.classList.add('is-armed');
    new IntersectionObserver(function (entries, io) {
      if (!entries[0].isIntersecting) return;
      scene.classList.add('is-live');
      io.disconnect();
    }, { threshold: 0.4 }).observe(scene);
  });

  /* Cardul-grafic din „Cum lucrăm” (Consultanță): barele cresc o data, cand cardul ajunge pe ecran (doar transform, in CSS).
     Fara IntersectionObserver barele raman pe loc. */
  document.querySelectorAll('.zp-lw-card').forEach(function (card) {
    if (!('IntersectionObserver' in window)) return;
    card.classList.add('zp-lw-anim');
    new IntersectionObserver(function (entries, io) {
      if (!entries[0].isIntersecting) return;
      card.classList.add('is-in');
      io.disconnect();
    }, { threshold: 0.35 }).observe(card);
  });

  /* Hero Despre: unde nu incap toate cele sase testimoniale (telefon: doua, tableta: patru), cele de pe ecran se schimba pe
     rand, la 2,5 s: unul se micsoreaza si dispare, iar in locul lui apare altul, ca o notificare. Cardurile ascunse sunt
     coada de asteptare. Toate au inaltimea celui mai inalt, ca pagina sa nu sara. Se opreste cand hero-ul nu e pe ecran
     si nu porneste deloc cu „reduced motion”. (1 ian 2027, cerut de Cristian) */
  document.querySelectorAll('.zp-ab2-hero__stage').forEach(function (stage) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var tiles = Array.prototype.slice.call(stage.querySelectorAll('.zp-ab2-hero__tile'));
    if (tiles.length < 2) return;
    var shown = function (t) { return getComputedStyle(t).display !== 'none'; };
    var slotI = 0, spareI = 0, visible = true, busy = false;
    function fit() {
      var slots = tiles.filter(shown);
      var rotating = slots.length > 0 && slots.length < tiles.length;
      stage.classList.toggle('is-rotating', rotating);
      stage.style.removeProperty('--zp-tile-h');
      if (!rotating) return;
      // Inaltimea celui mai inalt card, masurata cu o copie a fiecaruia pusa pe rand in primul loc vizibil
      var slot = slots[0], own = slot.firstElementChild, max = 0;
      own.style.display = 'none';
      tiles.forEach(function (t) {
        var c = t.firstElementChild.cloneNode(true);
        c.style.display = ''; c.style.animation = 'none';
        slot.appendChild(c); max = Math.max(max, c.offsetHeight); slot.removeChild(c);
      });
      own.style.display = '';
      stage.style.setProperty('--zp-tile-h', max + 'px');
    }
    function swap() {
      if (busy || !visible || document.hidden) return;
      var slots = tiles.filter(shown), spares = tiles.filter(function (t) { return !shown(t); });
      if (!slots.length || !spares.length) return;
      var slot = slots[slotI++ % slots.length], from = spares[spareI++ % spares.length];
      busy = true;
      slot.classList.add('is-out');
      setTimeout(function () {
        var a = slot.firstElementChild, b = from.firstElementChild;
        slot.appendChild(b); from.appendChild(a);
        slot.classList.remove('is-out');
        busy = false;
      }, 280);
    }
    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(fit, 150); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(stage);
    }
    setTimeout(function () { swap(); setInterval(swap, 2500); }, 2500);
  });

  /* Banda cu testimoniale (Despre): se misca de la dreapta la stanga, ~40px/s, doar prin transform. Cand primul card iese
     complet din ecran, e mutat la capat, deci banda nu se termina si nu are copii duplicate. Se opreste cu mouse-ul pe ea,
     cu focus in ea, cat timp un testimonial e deschis in prim-plan si cand nu e pe ecran. Click pe un card (sau pe
     „Citește tot testimonialul”) deschide dialogul cu testimonialul complet, in locul <details> din card. */
  document.querySelectorAll('[data-zp-tm]').forEach(function (box) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var track = box.querySelector('.zp-tm__track');
    var dlg = box.parentNode.querySelector('[data-zp-tmd]');
    var modal = false;

    if (dlg && dlg.showModal) {
      var body = dlg.querySelector('[data-zp-tmd-body]');
      var opener = null;
      box.classList.add('is-modal');
      track.addEventListener('click', function (e) {
        var card = e.target.closest('.zp-tm__card');
        if (!card) return;
        e.preventDefault();
        // Focusul revine pe card doar daca dialogul a fost deschis din tastatura (altfel banda ar ramane oprita dupa inchidere)
        opener = e.detail === 0 ? card.querySelector('.zp-tm__toggle') : null;
        var q = card.querySelector('.zp-tm__quote').cloneNode(true);
        var full = card.querySelector('.zp-tm__full').cloneNode(true);
        var author = card.querySelector('.zp-tm__author').cloneNode(true);
        q.className = 'zp-tmd__quote'; full.className = 'zp-tmd__full';
        body.innerHTML = '';
        body.appendChild(q); body.appendChild(full); body.appendChild(author);
        dlg.setAttribute('aria-label', 'Testimonial: ' + card.querySelector('.zp-tm__name').textContent);
        modal = true;
        document.documentElement.classList.add('zp-tmd-open');
        dlg.showModal();
        dlg.querySelector('.zp-tmd__panel').scrollTop = 0;
      });
      dlg.querySelector('[data-zp-tmd-close]').addEventListener('click', function () { dlg.close(); });
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener('close', function () {
        modal = false;
        document.documentElement.classList.remove('zp-tmd-open');
        if (opener) opener.focus({ preventScroll: true });
      });
    }

    if (reduce || !window.requestAnimationFrame) return;
    /* Banda se misca singura spre stanga, doar prin transform, pe toate ecranele. Se poate trage cu degetul sau cu mouse-ul
       in ambele directii si se poate derula cu trackpad-ul pe orizontala (1 ian 2027, cerut de Cristian: cine nu are rabdare
       sa o astepte o da singur mai departe). Dupa tragere are putina inertie, apoi porneste din nou dupa 3 s fara atingere.
       Cardurile se rotesc la ambele capete, deci banda nu se termina. Tragerea pe verticala ramane derularea paginii. */
    var offset = 0, last = 0, hover = false, focus = false, visible = true;
    var SPEED = 40, IDLE = 3000, lastUser = -Infinity, vel = 0, drag = null, moved = false;
    box.classList.add('is-running');
    function outer(el) { return el.getBoundingClientRect().width + (parseFloat(getComputedStyle(el).marginRight) || 0); }
    function paint() {
      var guard = track.children.length, el;
      while (guard-- > 0 && -offset >= outer(track.firstElementChild)) { el = track.firstElementChild; offset += outer(el); track.appendChild(el); }
      while (guard-- > 0 && offset > 0) { el = track.lastElementChild; offset -= outer(el); track.insertBefore(el, track.firstElementChild); }
      track.style.transform = 'translate3d(' + offset.toFixed(2) + 'px,0,0)';
    }
    box.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, t: performance.now(), axis: null };
      moved = false; vel = 0; lastUser = performance.now();
    });
    box.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.axis) {
        var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        drag.axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
        if (drag.axis === 'x') {
          moved = true; box.classList.add('is-dragging');
          try { box.setPointerCapture(e.pointerId); } catch (err) {}
        }
      }
      if (drag.axis !== 'x') return;
      var now = performance.now(), step = e.clientX - drag.lx, dt = Math.max(now - drag.t, 1);
      vel = 0.7 * (step / dt) + 0.3 * vel;
      drag.lx = e.clientX; drag.t = now;
      offset += step; lastUser = now; paint();
    });
    function endDrag(e) {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      // Fara miscare in ultimele 80 ms (degetul a stat pe loc inainte sa se ridice): fara inertie
      if (drag.axis !== 'x' || performance.now() - drag.t > 80) vel = 0;
      drag = null; lastUser = performance.now(); box.classList.remove('is-dragging');
    }
    box.addEventListener('pointerup', endDrag);
    box.addEventListener('pointercancel', endDrag);
    // Dupa o tragere, click-ul de la final nu deschide testimonialul
    box.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    box.addEventListener('dragstart', function (e) { e.preventDefault(); });
    box.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault(); vel = 0; offset -= e.deltaX; lastUser = performance.now(); paint();
    }, { passive: false });
    function anyOpen() { return modal || !!track.querySelector('.zp-tm__more[open]'); }
    function frame(t) {
      var dt = last ? Math.min(t - last, 64) : 0;
      last = t;
      if (!drag) {
        if (Math.abs(vel) > 0.03) {
          offset += vel * dt; vel *= Math.pow(0.94, dt / 16); lastUser = performance.now(); paint();
        } else if (!hover && !focus && visible && !anyOpen() && performance.now() - lastUser > IDLE) {
          vel = 0; offset -= SPEED * dt / 1000; paint();
        }
      }
      requestAnimationFrame(frame);
    }
    box.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true; });
    box.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') hover = false; });
    box.addEventListener('focusin', function () { focus = true; });
    box.addEventListener('focusout', function (e) { focus = box.contains(e.relatedTarget); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(box);
    }
    paint();
    requestAnimationFrame(frame);
  });

  /* Tabelul comparativ de pe Solutii: pe telefon, cele trei butoane aleg modelul afisat */
  document.querySelectorAll('[data-zp-cmp]').forEach(function (cmp) {
    var tabs = cmp.querySelectorAll('.zp-cmp__tab');
    cmp.classList.add('is-ready');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        cmp.setAttribute('data-show', tab.getAttribute('data-col'));
        tabs.forEach(function (t) { t.setAttribute('aria-pressed', String(t === tab)); });
      });
    });
  });

  /* Panourile „Cum putem colabora”: butonul „+” deschide/inchide detaliile; se pot deschide mai multe deodata */
  Array.prototype.forEach.call(document.querySelectorAll('[data-zp-collab-toggle]'), function (btn) {
    var body = document.getElementById(btn.getAttribute('aria-controls'));
    var item = btn.closest('[data-zp-collab]');
    if (!body || !item) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      body.hidden = !open;
      item.classList.toggle('is-open', open);
    });
  });

  /* Roata Zebra Framework: hover, click/atingere sau tastatura (Enter, Space, sageti) pe segmente arata etapa */
  var wheel = document.querySelector('[data-zp-wheel]');
  if (wheel) {
    var segs = wheel.querySelectorAll('[data-zp-seg]');
    var steps = wheel.querySelectorAll('[data-zp-step]');
    if (segs.length && segs.length === steps.length) {
      wheel.classList.add('is-enhanced');
      /* Pe telefon (clasa zp-mob-wheel, CSS sub 768px): in locul rotii, pasii 1–6 pe orizontala cu linie de progres,
         plus sagetile anterior/urmator sub card. Construite din segmentele rotii, deci merg si pe paginile EN. */
      var current = 0, navBtns = [], navFill = null, prevBtn = null, nextBtn = null;
      var showStep;
      if (wheel.classList.contains('zp-mob-wheel')) {
        var nav = document.createElement('div');
        nav.className = 'zp-stepnav';
        nav.setAttribute('role', 'group');
        nav.setAttribute('aria-label', wheel.getAttribute('aria-label') || '');
        nav.innerHTML = '<span class="zp-stepnav__track" aria-hidden="true"><span class="zp-stepnav__fill"></span></span>';
        navFill = nav.querySelector('.zp-stepnav__fill');
        Array.prototype.forEach.call(segs, function (sg, i) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'zp-stepnav__btn';
          b.textContent = String(i + 1);
          b.setAttribute('aria-label', sg.getAttribute('aria-label') || String(i + 1));
          b.setAttribute('aria-controls', sg.getAttribute('aria-controls') || '');
          b.addEventListener('click', function () { showStep(i); });
          nav.appendChild(b);
          navBtns.push(b);
        });
        var visual = wheel.querySelector('.zp-zfp__visual');
        visual.insertBefore(nav, visual.firstChild);

        var arrow = function (d) { return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>'; };
        var pager = document.createElement('div');
        pager.className = 'zp-stepnav__pager';
        prevBtn = document.createElement('button');
        prevBtn.type = 'button'; prevBtn.className = 'zp-stepnav__arrow';
        prevBtn.setAttribute('aria-label', EN ? 'Previous stage' : 'Etapa anterioară');
        prevBtn.innerHTML = arrow('M19 12H5M11 6l-6 6 6 6');
        nextBtn = document.createElement('button');
        nextBtn.type = 'button'; nextBtn.className = 'zp-stepnav__arrow';
        nextBtn.setAttribute('aria-label', EN ? 'Next stage' : 'Etapa următoare');
        nextBtn.innerHTML = arrow('M5 12h14M13 6l6 6-6 6');
        prevBtn.addEventListener('click', function () { if (current > 0) showStep(current - 1); });
        nextBtn.addEventListener('click', function () { if (current < segs.length - 1) showStep(current + 1); });
        pager.appendChild(prevBtn); pager.appendChild(nextBtn);
        wheel.querySelector('.zp-wheel__steps').insertAdjacentElement('afterend', pager);

        /* Glisare stanga/dreapta pe card */
        var sx = null, sy = null, list = wheel.querySelector('.zp-wheel__steps');
        list.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
        list.addEventListener('touchend', function (e) {
          if (sx === null) return;
          var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
          sx = null;
          if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
          if (dx < 0 && current < segs.length - 1) showStep(current + 1);
          if (dx > 0 && current > 0) showStep(current - 1);
        }, { passive: true });
      }
      showStep = function (i) {
        current = i;
        Array.prototype.forEach.call(segs, function (sg, k) {
          sg.classList.toggle('is-active', k === i);
          sg.setAttribute('aria-pressed', k === i ? 'true' : 'false');
        });
        Array.prototype.forEach.call(steps, function (st, k) { st.classList.toggle('is-active', k === i); });
        navBtns.forEach(function (b, k) {
          b.classList.toggle('is-active', k === i);
          b.classList.toggle('is-done', k < i);
          b.setAttribute('aria-pressed', k === i ? 'true' : 'false');
        });
        if (navFill) navFill.style.transform = 'scaleX(' + (i / Math.max(1, segs.length - 1)) + ')';
        if (prevBtn) { prevBtn.disabled = i === 0; nextBtn.disabled = i === segs.length - 1; }
      };
      Array.prototype.forEach.call(segs, function (sg, i) {
        sg.addEventListener('mouseenter', function () { showStep(i); });
        sg.addEventListener('focus', function () { showStep(i); });
        sg.addEventListener('click', function () { showStep(i); });
        /* La click/atingere nu dam focus segmentului: conturul de focus ramane doar pentru tastatura */
        sg.addEventListener('mousedown', function (e) { e.preventDefault(); });
        sg.addEventListener('keydown', function (e) {
          var n = segs.length;
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showStep(i); }
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); segs[(i + 1) % n].focus(); }
          if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); segs[(i - 1 + n) % n].focus(); }
        });
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Tab' || e.key.indexOf('Arrow') === 0) wheel.classList.add('is-keyboard'); });
      document.addEventListener('pointerdown', function () { wheel.classList.remove('is-keyboard'); });
      showStep(0);
    }
  }

  /* ---- Formularul de pe pagina Contact ----
     Erorile apar sub fiecare camp (legate prin aria-describedby), nu in bulele browserului.
     Confirmarea apare doar dupa raspunsul OK de la Formspree. */
  var cForm = document.querySelector('[data-zp-contact-form]');
  if (cForm) {
    var cBox = cForm.closest('[data-zp-contact]') || cForm.parentElement;
    var cOk = cBox.querySelector('[data-zp-ok]');
    var cErr = cForm.querySelector('[data-zp-error]');
    var cSubmit = cForm.querySelector('[data-zp-submit]');
    var cId = (cForm.getAttribute('data-formspree-id') || '').trim();
    var cTried = false;

    /* Fara ID Formspree formularul nu trimite: spunem asta de la inceput */
    if (!cId) cForm.querySelector('[data-zp-inactive]').hidden = false;

    var cSubject = cForm.querySelector('[data-zp-subject]');
    var cCandidate = cForm.querySelector('[data-zp-candidate]');
    cSubject.addEventListener('change', function () {
      cCandidate.hidden = cSubject.value !== 'Sunt candidat' && cSubject.value !== 'I am a candidate';
    });

    /* Un camp completat doar cu spatii conteaza ca gol */
    function cCheck(el) {
      var box = document.getElementById(el.id + '-err');
      if (!box) return true;
      var msg = !el.value.trim() ? el.getAttribute('data-zp-msg-missing')
        : (el.validity.typeMismatch ? el.getAttribute('data-zp-msg-invalid') : '');
      if (msg) el.setAttribute('aria-invalid', 'true');
      else el.removeAttribute('aria-invalid');
      box.textContent = msg || '';
      box.hidden = !msg;
      return !msg;
    }
    var cFields = Array.prototype.filter.call(cForm.elements, function (el) { return el.required; });
    cFields.forEach(function (el) {
      /* Dupa prima incercare de trimitere, mesajul dispare pe masura ce campul e corectat */
      el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', function () { if (cTried) cCheck(el); });
      el.addEventListener('blur', function () { if (cTried) cCheck(el); });
    });

    cForm.addEventListener('submit', function (e) {
      e.preventDefault();
      cTried = true;
      cErr.hidden = true;
      var invalid = cFields.filter(function (el) { return !cCheck(el); });
      if (invalid.length) { invalid[0].focus(); return; }

      if (!cId) {
        if (window.console) console.warn('Formularul de contact nu are ID Formspree (data-formspree-id).');
        cErr.hidden = false;
        return;
      }

      cSubmit.disabled = true;
      fetch('https://formspree.io/f/' + encodeURIComponent(cId), {
        method: 'POST',
        body: new FormData(cForm),
        headers: { 'Accept': 'application/json' }
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        cForm.reset();
        cForm.hidden = true;
        cOk.hidden = false;
        cOk.setAttribute('tabindex', '-1');
        cOk.focus();
      }).catch(function () {
        cErr.hidden = false;
      }).then(function () {
        cSubmit.disabled = false;
      });
    });
  }

  /* ---- Formularul "Vreau să angajez" ---- */
  var dialog = document.querySelector('[data-zp-dialog]');
  if (!dialog) return;
  var form = dialog.querySelector('[data-zp-form]');
  var ok = dialog.querySelector('[data-zp-ok]');
  var err = dialog.querySelector('[data-zp-error]');
  var submit = dialog.querySelector('[data-zp-submit]');
  var lastTrigger = null;
  /* Eticheta campului de rol poate fi schimbata de butonul care deschide formularul (data-zp-role-label) */
  var roleLabel = dialog.querySelector('label[for="zp-rol"]');
  var roleDefault = roleLabel ? roleLabel.textContent : '';

  function openForm(trigger) {
    lastTrigger = trigger || null;
    if (roleLabel) roleLabel.textContent = (trigger && trigger.getAttribute('data-zp-role-label')) || roleDefault;
    setMobile(false);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    var first = form && !form.hidden ? form.querySelector('input:not([type="hidden"]):not([tabindex="-1"])') : null;
    if (first) first.focus();
  }
  function closeForm() {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-zp-open-form]');
    if (t) { e.preventDefault(); openForm(t); return; }
    if (e.target.closest('[data-zp-close-form]')) closeForm();
  });
  /* Click pe fundal inchide dialogul */
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) closeForm();
  });
  dialog.addEventListener('close', function () {
    if (lastTrigger) lastTrigger.focus();
  });
  /* Link-uri directe spre #vreau-sa-angajez */
  if (location.hash === '#vreau-sa-angajez') openForm();

  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    err.hidden = true;

    var invalid = Array.prototype.find.call(form.elements, function (el) {
      return el.willValidate && !el.checkValidity();
    });
    if (invalid) { invalid.reportValidity(); return; }

    var id = (form.getAttribute('data-formspree-id') || '').trim();
    if (!id) {
      /* Fara ID Formspree nu trimitem nimic. */
      if (window.console) console.warn('Formularul nu are ID Formspree (data-formspree-id).');
      err.hidden = false;
      return;
    }

    submit.disabled = true;
    fetch('https://formspree.io/f/' + encodeURIComponent(id), {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      form.reset();
      form.hidden = true;
      ok.hidden = false;
      ok.setAttribute('tabindex', '-1');
      ok.focus();
    }).catch(function () {
      err.hidden = false;
    }).then(function () {
      submit.disabled = false;
    });
  });

  // Zebra Talent System, varianta circulara (Fractional). Clic, focus si hover (doar pe desktop cu mouse) selecteaza
  // o componenta; pe mobil, swipe stanga/dreapta pe panou. Fara JS ramane vizibila doar componenta implicita.
  Array.prototype.forEach.call(document.querySelectorAll('[data-zp-circle]'), function (root) {
    var order = ['mapping', 'database', 'sourcing', 'evaluare', 'nurturing'], cur = null;
    var hover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    function q(sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
    function select(key) {
      if (key === cur) return;
      cur = key;
      q('[data-key]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-key') === key ? 'true' : 'false'); });
      q('[data-spoke]').forEach(function (l) { l.classList.toggle('is-on', l.getAttribute('data-spoke') === key || key === 'database'); });
      q('[data-chip]').forEach(function (c) { c.classList.toggle('is-on', c.getAttribute('data-chip') === key); });
      q('[data-dot]').forEach(function (d) { d.classList.toggle('is-on', d.getAttribute('data-dot') === key); });
      q('[data-content]').forEach(function (c) {
        var on = c.getAttribute('data-content') === key;
        c.hidden = !on;
        if (on) {
          c.classList.add('is-entering');
          requestAnimationFrame(function () { requestAnimationFrame(function () { c.classList.remove('is-entering'); }); });
        }
      });
    }
    q('[data-key]').forEach(function (b) {
      var key = b.getAttribute('data-key');
      b.addEventListener('click', function () { select(key); });
      b.addEventListener('focus', function () { select(key); });
      if (hover) b.addEventListener('mouseenter', function () { select(key); });
    });
    var panel = root.querySelector('.zp-tc__panel'), x0 = null, y0 = null;
    panel.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    panel.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
      var i = order.indexOf(cur);
      select(order[(i + (dx < 0 ? 1 : -1) + order.length) % order.length]);
    });
    select('mapping');
  });

  /* Scroll fluid (31 dec 2026): benzile care se misca la nesfarsit (logo-uri, joburi) si stralucirea de pe eticheta
     stau pe loc cat timp nu sunt pe ecran (clasa zp-offscreen, vezi finalul site.css) */
  if ('IntersectionObserver' in window) {
    var zpOff = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle('zp-offscreen', !e.isIntersecting); });
    }, { rootMargin: '100px' });
    document.querySelectorAll('.zp-marquee, [data-zp-jobstrip], [data-zp-strip], .zp-trust__label').forEach(function (el) { zpOff.observe(el); });
  }

  /* Aurora (hero-ul paginii Despre): luminile stau pe loc cat timp hero-ul nu e pe ecran */
  document.querySelectorAll('[data-zp-aurora]').forEach(function (el) {
    if (!('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (e) { el.classList.toggle('is-paused', !e[0].isIntersecting); }, { rootMargin: '200px' }).observe(el);
  });

  /* Globul din sectiunea despre AI de pe despre.html: biblioteca cobe (assets/js/vendor) se incarca doar cand
     sectiunea se apropie de ecran. Se roteste lent, doar cat e vizibil; cu „reduced motion” sta pe loc. */
  document.querySelectorAll('[data-zp-globe]').forEach(function (canvas) {
    if (!('IntersectionObserver' in window)) return;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var started = false, visible = false, phi = 4.2;
    function start() {
      started = true;
      import('/assets/js/vendor/cobe.esm.js').then(function (m) {
        var size = canvas.offsetWidth || 400;
        var globe = m.default(canvas, {
          devicePixelRatio: 2, width: size * 2, height: size * 2, phi: phi, theta: 0.3,
          dark: 0, diffuse: 0.4, mapSamples: 16000, mapBrightness: 1.2,
          baseColor: [1, 1, 1], markerColor: [227 / 255, 33 / 255, 215 / 255], glowColor: [1, 1, 1],
          markers: [{ location: [44.43, 26.1], size: 0.06 }],
          onRender: function (state) {
            if (!still && visible) phi += 0.003;
            state.phi = phi;
            var w = canvas.offsetWidth; if (w && w * 2 !== state.width) { state.width = w * 2; state.height = w * 2; }
          }
        });
        canvas.classList.add('is-ready');
        canvas._zpGlobe = globe;
      }).catch(function () {});
    }
    new IntersectionObserver(function (e) {
      visible = e[0].isIntersecting;
      if (visible && !started) start();
    }, { rootMargin: '300px' }).observe(canvas);
  });
})();

/* ---- Joburi, hero pe telefon (31 dec 2026): „13 poziții deschise”, numarat din randurile tabelului de pe pagina ----
   Nimic scris de mana: cand build-jobs.mjs schimba lista, numarul urmeaza. In romana, de la 20 in sus: „20 de poziții”. */
(function () {
  'use strict';
  var out = document.querySelector('[data-zp-jobcount]');
  if (!out) return;
  var n = document.querySelectorAll('.zp-jobtable tbody tr').length;
  if (!n) { out.hidden = true; return; }
  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var r = n % 100;
  out.textContent = en
    ? n + (n === 1 ? ' open position' : ' open positions')
    : n === 1 ? '1 poziție deschisă' : n + (r === 0 || r >= 20 ? ' de' : '') + ' poziții deschise';
})();

/* ---- Joburi (29 dec 2026): catalogul joburi.html si bara de aplicare de pe paginile job-*.html ----
   Cardurile, filtrele si numarul de pozitii sunt generate de build-jobs.mjs. Aici: cautarea, filtrele si, pe desktop,
   panoul din dreapta, care preia anuntul din pagina jobului abia la selectare (nu exista o copie a descrierilor). */
(function () {
  'use strict';
  var DESKTOP = window.matchMedia('(min-width: 960px)');
  var STILL = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function onChange(mq, fn) { if (mq.addEventListener) mq.addEventListener('change', fn); else if (mq.addListener) mq.addListener(fn); }

  /* Telefon: bara „Aplică” fixa jos apare dupa ce butonul din antet iese din ecran si dispare cand ajunge blocul de aplicare de la final */
  var sticky = document.querySelector('[data-zp-sticky-apply]');
  var topBtn = document.querySelector('[data-zp-apply-top]');
  var endBlock = document.querySelector('[data-zp-apply]');
  if (sticky && topBtn) {
    var ticking = false;
    var update = function () {
      ticking = false;
      var show = false;
      if (!DESKTOP.matches) {
        var passed = topBtn.getBoundingClientRect().bottom < 0;
        var reached = endBlock && !endBlock.hidden && endBlock.getBoundingClientRect().top < window.innerHeight;
        show = passed && !reached;
      }
      sticky.classList.toggle('is-visible', show);
    };
    var schedule = function () { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
  }

  /* ---- Catalogul ---- */
  var root = document.querySelector('[data-zp-catalog]');
  var list = root && root.querySelector('[data-zp-catalog-list]');
  if (!list) return;
  var items = Array.prototype.slice.call(list.children);
  var tools = root.querySelector('[data-zp-catalog-tools]');
  var search = root.querySelector('[data-zp-catalog-search]');
  var status = root.querySelector('[data-zp-catalog-status]');
  var empty = root.querySelector('[data-zp-catalog-empty]');
  var detail = root.querySelector('[data-zp-catalog-detail]');
  var chips = Array.prototype.slice.call(root.querySelectorAll('[data-zp-filter]'));
  var filters = { domeniu: '', mod: '' };
  var enhanced = false, current = null, requestId = 0, cache = {};

  function fold(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  /* 1 job găsit, 2–19 joburi găsite, 20+ de joburi găsite */
  function found(n) { if (n === 1) return '1 job găsit'; var r = n % 100; return n + (r === 0 || r >= 20 ? ' de' : '') + ' joburi găsite'; }
  function visible() { return items.filter(function (li) { return !li.hidden; }); }

  function filter() {
    var words = fold(search.value).trim().split(/\s+/).filter(Boolean);
    var n = 0;
    items.forEach(function (li) {
      var hay = li.getAttribute('data-search') || '';
      var ok = (!filters.domeniu || li.getAttribute('data-domeniu') === filters.domeniu) &&
        (!filters.mod || li.getAttribute('data-mod') === filters.mod) &&
        words.every(function (w) { return hay.indexOf(w) !== -1; });
      li.hidden = !ok;
      if (ok) n++;
    });
    var active = words.length || filters.domeniu || filters.mod;
    status.textContent = active ? (n ? found(n) : 'Niciun job găsit') : '';
    status.classList.toggle('zp-visually-hidden', n === 0);
    empty.hidden = n !== 0;
    if (enhanced) {
      if (!n) clear();
      else if (!current || current.hidden) select(visible()[0], false);
    }
  }

  tools.hidden = false;
  search.addEventListener('input', filter);
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var name = chip.getAttribute('data-zp-filter');
      filters[name] = chip.getAttribute('data-value');
      chips.forEach(function (c) {
        if (c.getAttribute('data-zp-filter') === name) c.setAttribute('aria-pressed', String(c === chip));
      });
      filter();
    });
  });
  root.querySelector('[data-zp-catalog-reset]').addEventListener('click', function () {
    search.value = '';
    filters.domeniu = filters.mod = '';
    chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-value') === '')); });
    filter();
    search.focus();
  });

  /* ---- Desktop: panoul de detalii ---- */
  function clear() {
    if (current) current.querySelector('a').removeAttribute('aria-current');
    current = null;
    requestId++;
    detail.innerHTML = '';
    detail.removeAttribute('aria-busy');
  }

  function select(li, byUser) {
    if (!li) return;
    if (current) current.querySelector('a').removeAttribute('aria-current');
    current = li;
    var link = li.querySelector('a');
    link.setAttribute('aria-current', 'true');
    if (byUser && window.history && history.replaceState) {
      /* URL de distribuit pentru selectie; URL-ul principal al jobului ramane pagina lui */
      history.replaceState(null, '', location.pathname + '?job=' + encodeURIComponent(li.getAttribute('data-zp-job')));
    }
    load(link.getAttribute('href'), byUser);
  }

  function load(href, byUser) {
    var id = ++requestId;
    detail.setAttribute('aria-busy', 'true');
    var page = cache[href] || (cache[href] = fetch(href, { credentials: 'same-origin' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }));
    page.then(function (html) {
      if (id !== requestId) return;
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var block = doc.querySelector('[data-zp-job-detail]');
      if (!block) throw new Error('fara anunt');
      block.removeAttribute('data-zp-job-detail');
      var apply = block.querySelector('[data-zp-apply-top]');
      if (apply) apply.removeAttribute('data-zp-apply-top');
      /* In catalog, titlul jobului e H2 (H1-ul paginii e „Joburi active”) */
      var h1 = block.querySelector('h1');
      if (h1) {
        var h2 = doc.createElement('h2');
        h2.className = h1.className;
        h2.innerHTML = h1.innerHTML;
        h1.parentNode.replaceChild(h2, h1);
      }
      var bar = document.createElement('div');
      bar.className = 'zp-catalog__bar';
      var open = document.createElement('a');
      open.className = 'zp-catalog__open';
      open.href = href;
      open.innerHTML = 'Deschide pagina jobului <span class="zp-catalog__open-arrow" aria-hidden="true">↗</span>';
      bar.appendChild(open);
      detail.innerHTML = '';
      detail.appendChild(bar);
      detail.appendChild(document.importNode(block, true));
      detail.removeAttribute('aria-busy');
      if (byUser) {
        /* Daca anuntul precedent a fost derulat, revenim la inceputul celui nou */
        var nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
        var top = detail.getBoundingClientRect().top;
        if (top < nav) window.scrollTo({ top: window.pageYOffset + top - nav - 16, behavior: STILL ? 'auto' : 'smooth' });
      }
    }).catch(function () {
      if (id !== requestId) return;
      delete cache[href];
      detail.removeAttribute('aria-busy');
      if (byUser) location.href = href; /* fara panou, deschidem pagina jobului */
    });
  }

  list.addEventListener('click', function (e) {
    var link = e.target.closest('[data-zp-job-link]');
    if (!link || !enhanced || !DESKTOP.matches) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    select(link.parentNode, true);
  });

  function enhance() {
    if (enhanced || !DESKTOP.matches || !window.fetch || !window.DOMParser) return;
    enhanced = true;
    root.classList.add('is-enhanced');
    var slug = new URLSearchParams(location.search).get('job');
    var start = slug && items.filter(function (li) { return li.getAttribute('data-zp-job') === slug; })[0];
    select(start || visible()[0], false);
  }
  onChange(DESKTOP, enhance);
  enhance();
})();

/* Despre, hero (29 dec 2026): cuvintele din titlu se schimba la 2,4 s (urca de jos, ies in sus); pauza cand fila nu e vizibila.
   Fraza intreaga e in H1, ascunsa vizual; partea animata e aria-hidden.
   31 dec 2026 (Cristian): data-zp-rot-first = prima schimbare dupa incarcare, data-zp-rot-every = intervalul (ms).
   Pe Despre: 1000 / 2000. Fara atribute (pagina de test a homepage-ului) raman 2,4 s. */
(function () {
  var box = document.querySelector('[data-zp-rot]'); if (!box) return;
  var words = box.querySelectorAll('.zp-rot__word'), i = 0;
  if (words.length < 2) return;
  var every = parseInt(box.getAttribute('data-zp-rot-every'), 10) || 2400;
  var first = parseInt(box.getAttribute('data-zp-rot-first'), 10) || every;
  function step() {
    if (document.hidden) return;
    var cur = words[i]; i = (i + 1) % words.length; var nxt = words[i];
    cur.classList.remove('is-in'); cur.classList.add('is-out');
    nxt.classList.remove('is-out'); void nxt.offsetWidth; nxt.classList.add('is-in');
    setTimeout(function () { cur.classList.remove('is-out'); }, 700);
  }
  setTimeout(function () { step(); setInterval(step, every); }, first);
})();

/* Articole (30 dec 2026): butonul „Copiază promptul” copiaza textul elementului indicat de data-zp-copy.
   Eticheta se schimba 2 s in data-zp-copied; mesajul e anuntat si cititoarelor de ecran (role=status). */
(function () {
  var btns = document.querySelectorAll('[data-zp-copy]'); if (!btns.length) return;
  btns.forEach(function (btn) {
    var label = btn.textContent, timer;
    var status = document.createElement('span');
    status.className = 'zp-visually-hidden'; status.setAttribute('role', 'status');
    btn.after(status);
    function done(ok) {
      var msg = ok ? (btn.getAttribute('data-zp-copied') || 'Copiat') : 'Selectează textul și copiază-l manual';
      btn.textContent = msg; status.textContent = msg; btn.classList.toggle('is-copied', ok);
      clearTimeout(timer);
      timer = setTimeout(function () { btn.textContent = label; status.textContent = ''; btn.classList.remove('is-copied'); }, 2000);
    }
    btn.addEventListener('click', function () {
      var el = document.getElementById(btn.getAttribute('data-zp-copy')); if (!el) return;
      var text = el.innerText.trim();
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallback(text)); });
      } else done(fallback(text));
    });
  });
  function fallback(text) {
    var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove(); return ok;
  }
})();
