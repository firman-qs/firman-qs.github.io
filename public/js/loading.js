(() => {
  const indicator = document.querySelector('.page-loading');
  if (!indicator) return;
  const main = document.querySelector('body > main');
  main?.setAttribute('aria-busy', 'true');
  let finished = false;
  const reveal = window.setTimeout(() => {
    if (!finished) indicator.hidden = false;
  }, 180);
  const finish = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(reveal);
    window.clearTimeout(deadline);
    indicator.hidden = true;
    main?.removeAttribute('aria-busy');
    document.dispatchEvent(new Event('page:ready'));
  };
  // Never hold the indicator indefinitely on a failed third-party request.
  const deadline = window.setTimeout(finish, 15000);
  const math = new Promise(resolve => {
    const script = document.getElementById('MathJax-script');
    if (!script) { resolve(); return; }
    const ready = () => Promise.resolve(window.MathJax?.startup?.promise).then(resolve, resolve);
    if (window.MathJax?.startup?.promise) ready();
    else {
      script.addEventListener('load', ready, {once: true});
      script.addEventListener('error', resolve, {once: true});
    }
  });
  // Lazy images further down the article do not delay the initial page.
  const images = [...document.querySelectorAll('main img')]
    .filter(image => image.loading !== 'lazy' || image.getBoundingClientRect().top < window.innerHeight)
    .map(image => image.complete ? Promise.resolve() : new Promise(resolve => {
      image.addEventListener('load', resolve, {once: true});
      image.addEventListener('error', resolve, {once: true});
    }));
  Promise.allSettled([math, document.fonts?.ready, ...images]).then(finish);
  window.addEventListener('pagehide', finish, {once: true});
})();
