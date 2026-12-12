(() => {
  const indicator = document.querySelector('.page-loading');
  if (!indicator) return;
  const main = document.querySelector('body > main');
  main?.setAttribute('aria-busy', 'true');
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let finished = false;
  const reveal = () => {
    root.classList.remove('page-preparing');
    if (main) {
      main.inert = false;
      main.removeAttribute('aria-busy');
      if (!reducedMotion.matches) main.classList.add('page-arriving');
    }
    document.dispatchEvent(new Event('page:ready'));
  };
  const finish = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(deadline);
    window.clearTimeout(window.pageLoadTimeout);
    // Let the final typeset layout settle before starting its entrance.
    requestAnimationFrame(reveal);
  };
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
    .map(async image => {
      if (!image.complete) await new Promise(resolve => {
        image.addEventListener('load', resolve, {once: true});
        image.addEventListener('error', resolve, {once: true});
      });
      try { await image.decode?.(); } catch (_) {}
    });
  // MathJax may request additional fonts while typesetting.
  Promise.allSettled([math.then(() => document.fonts?.ready), document.fonts?.ready, ...images]).then(finish);
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      root.classList.remove('page-preparing');
      if (main) { main.inert = false; main.removeAttribute('aria-busy'); }
    }
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const destination = new URL(link.href);
    const current = window.location;
    if (destination.origin === current.origin &&
        (destination.pathname !== current.pathname || destination.search !== current.search) &&
        /(?:\/|\.html)$/.test(destination.pathname)) {
      root.classList.add('page-preparing');
      window.setTimeout(() => {
        root.classList.remove('page-preparing');
      }, 15000);
    }
  });
})();
