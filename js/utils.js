// Tiny helpers shared by the other scripts.
window.SKITII.prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.SKITII.qs = (sel, root = document) => root.querySelector(sel);
window.SKITII.qsa = (sel, root = document) => [...root.querySelectorAll(sel)];
