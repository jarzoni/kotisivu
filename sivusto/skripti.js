// Pienet toiminnot: mobiilivalikko, aktiivinen valikkokohta, CV:n tulostus, vuosiluku.
(function () {
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('valikko');
  var topbar = document.querySelector('.topbar');

  // Mobiilivalikko
  function closeMenu() {
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Avaa valikko');
  }
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Sulje valikko' : 'Avaa valikko');
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  // Yläpalkin reunaviiva vierittäessä
  function onScroll() { topbar.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Korosta valikossa se osio, joka on näkyvissä
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) {
      var target = document.querySelector(a.getAttribute('href'));
      if (target) io.observe(target);
    });
  }

  // "Tulosta" -> selaimen tulostus (valmis PDF ladataan suoraan Lataa PDF -linkistä)
  document.querySelectorAll('.js-print').forEach(function (btn) {
    btn.addEventListener('click', function () { closeMenu(); window.print(); });
  });

  // Kopiointipainikkeet: kopioi osoitteen leikepöydälle ja näyttää kuittauksen
  function copyText(text) {
    // Ensisijaisesti Clipboard API; jos selain estää sen, kokeillaan vanhempaa tapaa.
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return copyLegacy(text); });
    }
    return copyLegacy(text);
  }
  function copyLegacy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      ok ? resolve() : reject();
    });
  }
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    var status = btn.parentNode.querySelector('.copy-status');
    var timer;
    function show(message, ok) {
      clearTimeout(timer);
      btn.classList.toggle('is-copied', ok);
      if (status) { status.textContent = message; status.classList.toggle('is-error', !ok); }
      timer = setTimeout(function () {
        btn.classList.remove('is-copied');
        if (status) status.textContent = '';
      }, 2200);
    }
    btn.addEventListener('click', function () {
      copyText(btn.getAttribute('data-copy')).then(
        function () { show('Kopioitu!', true); },
        function () { show('Kopiointi ei onnistunut – valitse osoite ja kopioi itse', false); }
      );
    });
  });

  // Vuosiluku alapalkkiin
  var year = document.querySelector('.js-year');
  if (year) year.textContent = new Date().getFullYear();
})();
