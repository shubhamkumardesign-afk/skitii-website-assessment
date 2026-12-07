// Highlights Sense, Adapt and Record one after another while the row is on screen.
// Not run for people who prefer reduced motion.
(function () {
  const steps = SKITII.qsa('.step');
  const row = SKITII.qs('.steps');
  if (!row || SKITII.prefersReducedMotion() || !('IntersectionObserver' in window)) return;
  let timer, i = 0;
  const run = () => {
    steps.forEach((s, n) => s.classList.toggle('on', n === i));
    i = (i + 1) % steps.length;
  };
  new IntersectionObserver(([entry]) => {
    clearInterval(timer);
    if (entry.isIntersecting) { i = 0; run(); timer = setInterval(run, SKITII.stepIntervalMs); }
    else steps.forEach(s => s.classList.remove('on'));
  }, { threshold: SKITII.stepThreshold }).observe(row);
})();
