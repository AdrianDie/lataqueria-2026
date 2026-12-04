// La Taqueria – liten progressiv forbedring. Alt innhold ligger i HTML.
(function () {
  var header = document.querySelector('.site-header');
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Mega-meny: bytt forhåndsvisning ved hover/fokus på kategori
  document.querySelectorAll('.mega').forEach(function (m) {
    var show = function (cat) {
      m.querySelectorAll('[data-cat]').forEach(function (a) { a.classList.toggle('active', a.dataset.cat === cat); });
      m.querySelectorAll('[data-pane]').forEach(function (p) { p.classList.toggle('active', p.dataset.pane === cat); });
    };
    m.querySelectorAll('[data-cat]').forEach(function (a) {
      a.addEventListener('mouseenter', function () { show(a.dataset.cat); });
      a.addEventListener('focus', function () { show(a.dataset.cat); });
    });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.activeElement.closest('.mega-wrap')) document.activeElement.blur(); });

  // Mobilmeny
  var drawer = document.getElementById('drawer');
  var openBtn = document.querySelector('.menu-toggle');
  var closeBtn = document.querySelector('.drawer-close');
  function setMenu(open) {
    drawer.classList.toggle('open', open);
    openBtn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
    (open ? closeBtn : openBtn).focus();
  }
  openBtn.addEventListener('click', function () { setMenu(true); });
  closeBtn.addEventListener('click', function () { setMenu(false); });
  drawer.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('open')) setMenu(false); });

  // Herovideo: lastes etter bildet, hoppes over ved redusert bevegelse eller datasparing
  var media = document.querySelector('.hero-media[data-video]');
  if (media && window.matchMedia('(prefers-reduced-motion: no-preference)').matches && !(navigator.connection && navigator.connection.saveData)) {
    var v = document.createElement('video');
    v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
    v.setAttribute('aria-hidden', 'true');
    v.poster = media.querySelector('img').currentSrc;
    v.src = media.getAttribute('data-video');
    v.addEventListener('playing', function () { media.querySelector('img').style.visibility = 'hidden'; });
    media.appendChild(v);
  }

  // Ukens tilbud: vises én gang per økt, blokkerer aldri innholdet
  var promo = document.getElementById('promo');
  if (promo) {
    var KEY = 'lt-promo-closed';
    var closed = false;
    try { closed = sessionStorage.getItem(KEY) === '1'; } catch (e) {}
    // Vises først når gjesten har scrollet forbi toppen, så den aldri dekker heroen
    var showPromo = function () {
      if (window.scrollY < window.innerHeight * 0.9) return;
      window.removeEventListener('scroll', showPromo);
      promo.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { promo.classList.add('show'); }); });
    };
    if (!closed) window.addEventListener('scroll', showPromo, { passive: true });
    promo.querySelector('.promo-close').addEventListener('click', function () {
      promo.classList.remove('show');
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      setTimeout(function () { promo.hidden = true; }, 500);
    });
  }
})();
