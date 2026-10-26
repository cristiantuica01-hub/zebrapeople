/* Zebra People — comportament comun: meniu, sub-meniul Servicii, formularul "Vreau să angajez". */
(function () {
  'use strict';

  /* ---- Meniu mobil ---- */
  var burger = document.querySelector('[data-zp-burger]');
  var mobile = document.querySelector('[data-zp-mobile]');
  function setMobile(open) {
    if (!burger || !mobile) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Închide meniul' : 'Deschide meniul');
    mobile.hidden = !open;
  }
  if (burger && mobile) {
    burger.addEventListener('click', function () {
      setMobile(burger.getAttribute('aria-expanded') !== 'true');
    });
    mobile.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMobile(false);
    });
  }

  /* ---- Sub-meniul Servicii (desktop) ---- */
  var subToggle = document.querySelector('[data-zp-sub-toggle]');
  var sub = document.querySelector('[data-zp-sub]');
  function setSub(open) {
    if (!subToggle || !sub) return;
    subToggle.setAttribute('aria-expanded', String(open));
    sub.setAttribute('data-open', String(open));
  }
  if (subToggle && sub) {
    var wrap = subToggle.parentElement;
    var canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
    subToggle.addEventListener('click', function (e) {
      /* Cu mouse-ul, hover-ul a deschis deja meniul: click-ul nu trebuie sa-l inchida.
         Tastatura (detail === 0) si touch comuta normal. */
      if (canHover && e.detail > 0) { setSub(true); return; }
      setSub(subToggle.getAttribute('aria-expanded') !== 'true');
    });
    wrap.addEventListener('mouseenter', function () { setSub(true); });
    wrap.addEventListener('mouseleave', function () { setSub(false); });
    wrap.addEventListener('focusout', function (e) {
      if (!wrap.contains(e.relatedTarget)) setSub(false);
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) setSub(false);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (subToggle && subToggle.getAttribute('aria-expanded') === 'true') { setSub(false); subToggle.focus(); }
    if (burger && burger.getAttribute('aria-expanded') === 'true') { setMobile(false); burger.focus(); }
  });

  /* ---- Formularul "Vreau să angajez" ---- */
  var dialog = document.querySelector('[data-zp-dialog]');
  if (!dialog) return;
  var form = dialog.querySelector('[data-zp-form]');
  var ok = dialog.querySelector('[data-zp-ok]');
  var err = dialog.querySelector('[data-zp-error]');
  var submit = dialog.querySelector('[data-zp-submit]');
  var lastTrigger = null;

  function openForm(trigger) {
    lastTrigger = trigger || null;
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
})();
