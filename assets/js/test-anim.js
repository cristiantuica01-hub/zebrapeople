/* TEST (31 dec 2026) — animatiile componentelor de test (partials/test-*.html). Un singur script pentru toate:
   - [data-zp-funnel]: construieste desenul pâlniei din „Analiză și consultanță” (SVG cu <animateMotion>), pe masura celulei:
     canalul se ingusteaza, apoi se desparte in trei ramuri care ajung in dreptul titlurilor celor trei elemente din dreapta.
     Se reface la redimensionare. Pe telefon (sub 768px) ramurile se opresc inainte de etichetele [data-zp-funnel-label],
     asezate aici la capatul fiecarei ramuri.
   - [data-zp-rotate]: elementele [data-zp-rotate-item] sunt evidentiate pe rand; trecerea la urmatorul se face la
     sfarsitul animatiei cronometrului [data-zp-rotate-timer] din elementul activ. Elementele [data-zp-rotate-link="n"]
     din aceeasi sectiune (ramurile, liniile) primesc is-active odata cu elementul n.
   - [data-zp-vlines] (31 dec): diagrama pe verticala de pe mobil („Nu știi ce variantă…”): liniile pornesc de sub
     persoana (cercul .zp-tsp__halo) si ajung in dreptul iconitei fiecarei optiuni; se refac la redimensionare.
     Un <animateMotion> dintr-un element [data-zp-rotate-link] porneste din nou cand elementul devine activ (punctul).
   - [data-zp-vflow] (31 dec): fluxul vertical de pe telefon din „Automatizări și AI”: linia dintre prima si ultima iconita.
   - prefers-reduced-motion: SVG-urile animate (svg[data-zp-smil]) stau pe loc, nu se evidentiaza nimic automat.
   Fara buton de pauza (scos la cererea lui Cristian, 31 dec). Scriptul poate fi inclus de mai multe ori; ruleaza o singura data. */
(function () {
  if (window.__zpTestAnim) return;
  window.__zpTestAnim = true;
  var NS = 'http://www.w3.org/2000/svg';
  var XL = 'http://www.w3.org/1999/xlink';

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) {
      if (k === 'href') { e.setAttribute('href', attrs[k]); e.setAttributeNS(XL, 'xlink:href', attrs[k]); }
      else e.setAttribute(k, attrs[k]);
    }
    parent.appendChild(e);
    return e;
  }

  function funnel(vis) {
    var svg = vis.querySelector('svg');
    var defs = svg.querySelector('defs');
    var sec = vis.closest('section') || document;
    var items = sec.querySelectorAll('[data-zp-rotate-item]');
    // pe telefon (sub 768px): ramurile se termina mai devreme, ca sa incapa etichetele numerotate de la capatul lor
    var mq = window.matchMedia ? window.matchMedia('(max-width: 767px)') : { matches: false };
    var lbls = vis.querySelectorAll('[data-zp-funnel-label]');
    lbls.forEach(function (l, j) { l.setAttribute('data-zp-rotate-link', j); });
    var walls = [el('path', { 'class': 'zp-tca__wall' }, svg), el('path', { 'class': 'zp-tca__wall' }, svg)];
    var br = [], brOn = [], ends = [], endsOn = [], i;
    for (i = 0; i < 3; i++) br.push(el('path', { 'class': 'zp-tca__branch' }, svg));
    for (i = 0; i < 3; i++) brOn.push(el('path', { 'class': 'zp-tca__branch zp-tca__branch--on', 'data-zp-rotate-link': i }, svg));
    for (i = 0; i < 3; i++) ends.push(el('circle', { 'class': 'zp-tca__end', r: 4 }, svg));
    for (i = 0; i < 3; i++) endsOn.push(el('circle', { 'class': 'zp-tca__end zp-tca__end--on', r: 4, 'data-zp-rotate-link': i }, svg));

    // 6 candidati trec (cate doi pe fiecare ramura), 8 raman in urma. f = locul de intrare (0 sus, 1 jos).
    var starts = [0.1, 0.55, 0.32, 0.84, 0.2, 0.68, 0.44, 0.92, 0.26, 0.76, 0.5, 0.06, 0.88, 0.38];
    var routes = [];
    var g = el('g', {}, svg);
    starts.forEach(function (f, k) {
      var ok = k < 6;
      var id = 'tca-r' + k;
      routes.push(el('path', { id: id, 'class': 'zp-tca__route' }, defs));
      var p = el('g', { opacity: 0 }, g);
      el('use', { href: '#tca-om', x: -11, y: -11, width: 22, height: 22, 'class': 'zp-tca__p-gray' }, p);
      var dur = ok ? 9 : 6;
      var begin = -(ok ? k * 1.5 : (k - 6) * 0.75) + 's';
      var common = { dur: dur + 's', begin: begin, repeatCount: 'indefinite' };
      var mv = el('animateMotion', Object.assign({ calcMode: 'linear' }, ok ? {} : { keyPoints: '0;1;1', keyTimes: '0;0.7;1' }, common), p);
      el('mpath', { href: '#' + id }, mv);
      el('animate', Object.assign({ attributeName: 'opacity' }, ok
        ? { values: '0;1;1;0', keyTimes: '0;0.05;0.93;1' }
        : { values: '0;1;1;0;0', keyTimes: '0;0.12;0.55;0.8;1' }, common), p);
      if (ok) {
        var acc = el('use', { href: '#tca-om', x: -11, y: -11, width: 22, height: 22, 'class': 'zp-tca__p-acc', opacity: 0 }, p);
        // dupa gat, candidatul devine magenta
        el('animate', Object.assign({ attributeName: 'opacity', values: '0;0;1;1', keyTimes: '0;0.42;0.5;1' }, common), acc);
      }
    });

    function layout() {
      var r = svg.getBoundingClientRect();
      var W = r.width, H = r.height;
      if (!W || !H) return;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      // tinta ramurilor: titlurile celor trei elemente, daca stau in dreapta desenului; altfel distantate egal (mobil)
      var ys = [];
      var side = items.length === 3 && items[0].getBoundingClientRect().left >= r.right - 4;
      if (side) {
        items.forEach(function (it) {
          var t = (it.querySelector('h3') || it).getBoundingClientRect();
          ys.push(Math.max(12, Math.min(H - 12, t.top + t.height / 2 - r.top)));
        });
      } else ys = [H * 0.2, H * 0.5, H * 0.8];
      var n = ys[1], hw = 15;
      var a = Math.min(14, H * 0.05), b = H - a;
      var x1 = W * 0.12, xn = W * 0.48, xn2 = W * 0.58, xe = W - 6, xout = W + 16;
      var mob = mq.matches && !side && lbls.length === 3;
      if (mob) {
        var lw = 0;
        lbls.forEach(function (l) { lw = Math.max(lw, l.offsetWidth); });
        xe = W - lw - 12; xout = xe;
        x1 = W * 0.06; xn = W * 0.33; xn2 = W * 0.41;
        lbls.forEach(function (l, j) { l.style.left = (xe + 12) + 'px'; l.style.top = ys[j] + 'px'; });
      }
      var c1 = x1 + (xn - x1) * 0.55, c2 = xn - (xn - x1) * 0.45, cb = xn2 + (xe - xn2) * 0.5;
      walls[0].setAttribute('d', 'M0 ' + a + 'H' + x1 + 'C' + c1 + ' ' + a + ' ' + c2 + ' ' + (n - hw) + ' ' + xn + ' ' + (n - hw) + 'H' + xn2);
      walls[1].setAttribute('d', 'M0 ' + b + 'H' + x1 + 'C' + c1 + ' ' + b + ' ' + c2 + ' ' + (n + hw) + ' ' + xn + ' ' + (n + hw) + 'H' + xn2);
      for (var j = 0; j < 3; j++) {
        var d = 'M' + xn2 + ' ' + n + 'C' + cb + ' ' + n + ' ' + cb + ' ' + ys[j] + ' ' + xe + ' ' + ys[j];
        br[j].setAttribute('d', d); brOn[j].setAttribute('d', d);
        [ends[j], endsOn[j]].forEach(function (c) { c.setAttribute('cx', xe); c.setAttribute('cy', ys[j]); });
      }
      routes.forEach(function (rt, k) {
        var y0 = a + 18 + starts[k] * (b - a - 36);
        var d = 'M-14 ' + y0 + 'H' + x1;
        if (k < 6) {
          var yi = ys[k % 3];
          d += 'C' + c1 + ' ' + y0 + ' ' + c2 + ' ' + n + ' ' + xn + ' ' + n + 'H' + xn2 +
               'C' + cb + ' ' + n + ' ' + cb + ' ' + yi + ' ' + xout + ' ' + yi;
        } else {
          // raman in urma: se opresc langa perete, inainte de gat, si dispar
          var xr = x1 + (xn - x1) * 0.5, yr = n + (y0 - n) * 0.35; // in interiorul canalului
          d += 'C' + (x1 + (xn - x1) * 0.3) + ' ' + y0 + ' ' + xr + ' ' + yr + ' ' + xr + ' ' + yr;
        }
        rt.setAttribute('d', d);
      });
    }
    layout();
    if (window.ResizeObserver) new ResizeObserver(layout).observe(sec === document ? vis : sec);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  }

  function vlines(svg) {
    var sec = svg.closest('section') || document;
    var items = sec.querySelectorAll('[data-zp-rotate-item]');
    var halo = svg.querySelector('.zp-tsp__halo');
    var base = svg.querySelectorAll('.zp-tsp__line:not(.zp-tsp__line--on)');
    var on = svg.querySelectorAll('.zp-tsp__line--on');
    function layout() {
      var r = svg.getBoundingClientRect();
      if (!r.width || !r.height) return; // ascuns (desktop)
      svg.setAttribute('viewBox', '0 0 ' + r.width + ' ' + r.height);
      var x0 = +halo.getAttribute('cx'), y0 = +halo.getAttribute('cy') + +halo.getAttribute('r') + 2;
      items.forEach(function (it, j) {
        if (!base[j]) return;
        var ic = (it.querySelector('.zp-tsp__ic') || it).getBoundingClientRect();
        var ex = ic.left - r.left - 8, ey = ic.top + ic.height / 2 - r.top;
        // coboara vertical din persoana, apoi se curbeaza si intra orizontal in dreptul iconitei
        var d = 'M' + x0 + ' ' + y0 + 'C' + x0 + ' ' + (y0 + (ey - y0) * 0.85) + ' ' + (x0 + (ex - x0) * 0.2) + ' ' + ey + ' ' + ex + ' ' + ey;
        base[j].setAttribute('d', d);
        if (on[j]) on[j].setAttribute('d', d);
      });
    }
    layout();
    if (window.ResizeObserver) new ResizeObserver(layout).observe(svg.parentNode);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  }

  // Fluxul vertical de pe telefon („Automatizări și AI”): linia porneste din centrul primei iconite si se opreste in
  // centrul ultimei; --rail-h e drumul punctului care coboara (animatia e in CSS, doar transform)
  function vflow(box) {
    var rail = box.querySelector('.zp-tcb__rail');
    var ics = box.querySelectorAll('.zp-tcb__ic');
    if (!rail || ics.length < 2) return;
    function layout() {
      if (getComputedStyle(rail).display === 'none') return; // tableta si desktop
      var r = box.getBoundingClientRect();
      var f = ics[0].getBoundingClientRect(), l = ics[ics.length - 1].getBoundingClientRect();
      var top = f.top + f.height / 2 - r.top, h = l.top + l.height / 2 - r.top - top;
      rail.style.left = (f.left + f.width / 2 - r.left) + 'px';
      rail.style.top = top + 'px';
      rail.style.height = h + 'px';
      rail.style.setProperty('--rail-h', h + 'px');
    }
    layout();
    if (window.ResizeObserver) new ResizeObserver(layout).observe(box);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  }

  function init() {
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('[data-zp-funnel]').forEach(funnel);
    document.querySelectorAll('[data-zp-vlines]').forEach(vlines);
    document.querySelectorAll('[data-zp-vflow]').forEach(vflow);

    document.querySelectorAll('[data-zp-anim]').forEach(function (sec) {
      if (still) {
        sec.querySelectorAll('svg[data-zp-smil]').forEach(function (s) {
          if (s.pauseAnimations) { s.pauseAnimations(); s.setCurrentTime(0); }
        });
        return;
      }

      sec.querySelectorAll('[data-zp-rotate]').forEach(function (list) {
        var items = list.querySelectorAll('[data-zp-rotate-item]');
        if (!items.length) return;
        var i = 0;
        function show(n) {
          items.forEach(function (it, k) { it.classList.toggle('is-active', k === n); });
          sec.querySelectorAll('[data-zp-rotate-link]').forEach(function (el) {
            var act = +el.getAttribute('data-zp-rotate-link') === n;
            el.classList.toggle('is-active', act);
            if (act) el.querySelectorAll('animateMotion').forEach(function (a) { if (a.beginElement) a.beginElement(); });
          });
        }
        items.forEach(function (it) {
          var timer = it.querySelector('[data-zp-rotate-timer]');
          if (!timer) return;
          timer.addEventListener('animationend', function () {
            if (!it.classList.contains('is-active')) return;
            i = (i + 1) % items.length;
            // reporneste cronometrul: scoate clasa, forteaza reflow, apoi o pune la urmatorul element
            items.forEach(function (x) { x.classList.remove('is-active'); });
            void list.offsetWidth;
            show(i);
          });
        });
        show(0);
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
