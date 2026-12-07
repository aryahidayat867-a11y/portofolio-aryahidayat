/* beranda.js - khusus index-beranda.html */
(function () {
  'use strict';
  var links = Array.prototype.slice.call(document.querySelectorAll('.links a[href^="#"]'));
  var map = [];
  links.forEach(function (a) {
    var el = document.getElementById(a.getAttribute('href').slice(1));
    if (el) map.push({ link: a, el: el });
  });
  if (!map.length || !('IntersectionObserver' in window)) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      map.forEach(function (m) {
        m.link.classList.toggle('on', m.el === e.target);
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  map.forEach(function (m) { io.observe(m.el); });
})();

/* ---------- Menu mobile ---------- */
  var menuBtn = document.getElementById('menu-btn');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    if (!menuBtn || !menu) return;
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 860) setMenu(false); });
  }
