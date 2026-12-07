// Adds a soft shadow to the header once the page has scrolled.
(function () {
  const header = SKITII.qs('.site-header');
  if (!header) return;
  const update = () => header.classList.toggle('scrolled', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
})();
