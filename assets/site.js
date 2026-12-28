/* Navigation behaviour shared across zgoul.site. */
(function () {
  var root = document.documentElement, bar = document.querySelector('.nav .bar');
  function onScroll() { root.classList.toggle('scrolled', scrollY > 24); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var btn = document.querySelector('.menu');
  if (btn) {
    var set = function (open) {
      bar.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? 'Close' : 'Menu';
    };
    btn.addEventListener('click', function () { set(!bar.classList.contains('open')); });
    document.querySelector('.links').addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && bar.classList.contains('open')) { set(false); btn.focus(); } });
  }
  document.querySelectorAll('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });
})();
