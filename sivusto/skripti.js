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

  // "Lataa CV" -> selaimen tulostus (valitse "Tallenna PDF-tiedostona")
  document.querySelectorAll('.js-print').forEach(function (btn) {
    btn.addEventListener('click', function () { closeMenu(); window.print(); });
  });

  // Vuosiluku alapalkkiin
  var year = document.querySelector('.js-year');
  if (year) year.textContent = new Date().getFullYear();
})();
