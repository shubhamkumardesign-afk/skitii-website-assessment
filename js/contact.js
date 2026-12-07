// Points the contact button at the address in config.js.
(function () {
  const link = SKITII.qs('[data-contact]');
  if (link) link.href = 'mailto:' + SKITII.contactEmail + '?subject=Skitii%20collaboration';
})();
