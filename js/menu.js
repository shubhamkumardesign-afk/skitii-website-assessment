// Mobile menu: opens and closes, closes on link click and on Escape.
(function () {
  const btn = SKITII.qs('.menu-btn');
  const nav = SKITII.qs('#nav');
  if (!btn || !nav) return;
  function setMenu(open) {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open', open);
  }
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { setMenu(false); btn.focus(); }
  });
})();
