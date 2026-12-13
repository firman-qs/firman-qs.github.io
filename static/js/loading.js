(() => {
  const root = document.documentElement;
  let main = document.querySelector('body > main');
  if (!main) return;
  let request = 0, controller, mathLoader;
  const prefetches = new Map();
  let prefetching = 0;
  const cache = new window.NotebookPageCache(8, record => {
    if (!record.main.isConnected) window.MathJax?.typesetClear?.([record.main]);
  });
  const key = url => url.pathname + url.search;
  const signature = page => [...page.querySelectorAll('link[rel="stylesheet"], script[src]:not(#MathJax-script)')]
    .map(el => el.getAttribute('href') || el.getAttribute('src'))
    .filter(url => new URL(url, location.origin).origin === location.origin).join('|');
  const assets = signature(document);
  function record(page) {
    return {
      main: page.querySelector('body > main'), title: page.title, lang: page.documentElement.lang,
      bodyClass: page.body.className, version: page.querySelector('main')?.dataset.pageVersion,
      math: page.querySelector('#MathJax-script')?.getAttribute('src'),
      config: page.querySelector('#mathjax-config')?.textContent,
      metadata: [...page.querySelectorAll('head meta[name="description"], head meta[property^="og:"], head link[rel="canonical"]')],
      prepared: false, scroll: [0, 0], assets: signature(page),
    };
  }
  let active = record(document);
  let activeKey = key(new URL(location.href));
  function mathReady(next) {
    if (!next.math) return Promise.resolve();
    if (window.MathJax?.startup?.promise) return window.MathJax.startup.promise;
    if (mathLoader) return mathLoader;
    mathLoader = new Promise((resolve, reject) => {
      let script = document.getElementById('MathJax-script');
      const ready = () => Promise.resolve(window.MathJax?.startup?.promise).then(resolve, reject);
      if (!script) {
        const config = JSON.parse(next.config);
        window.MathJax = {...(window.NotebookTypography?.configure(config) || config), startup: {typeset: false}};
        script = document.createElement('script');script.id = 'MathJax-script';script.src = next.math;script.async = true;
        script.addEventListener('load', ready, {once: true});
        script.addEventListener('error', reject, {once: true});document.head.append(script);
      } else {
        script.addEventListener('load', ready, {once: true});script.addEventListener('error', reject, {once: true});
      }
    });
    return mathLoader;
  }
  async function prepare(next, initial = false) {
    if (next.prepared) return;
    // Fonts, images, and the equation renderer load together rather than in a waterfall.
    const math = mathReady(next).then(async () => {
      if (!next.math) return;
      await window.NotebookTypography?.ensureMath();
      if (!initial || root.dataset.typography === 'iwona') await window.MathJax.typesetPromise([next.main]);
    });
    const images = [...next.main.querySelectorAll('img')]
      .filter(image => image.getBoundingClientRect().top < innerHeight && image.getBoundingClientRect().bottom > 0)
      .map(async image => {
        // Explicitly start visible lazy images in the hidden preparation area.
        image.loading = 'eager';
        if (!image.complete) await new Promise(resolve => {
          const done = () => {image.removeEventListener('load', done);image.removeEventListener('error', done);resolve();};
          image.addEventListener('load', done, {once: true});image.addEventListener('error', done, {once: true});
        });
        try {await image.decode?.();} catch (_) {}
      });
    await Promise.all([math, document.fonts?.ready, ...images]);
    next.prepared = true;
  }
  function reveal() {
    root.classList.remove('page-preparing', 'page-fetching');
    main.removeAttribute('aria-busy');
    window.clearTimeout(window.pageLoadTimeout);
    document.dispatchEvent(new Event('page:ready'));
  }
  async function ready(next, initial = false) {
    let timer;
    try {
      await Promise.race([
        prepare(next, initial),
        new Promise(resolve => {timer = setTimeout(resolve, 12000);}),
      ]);
    } catch (_) { /* The article remains available if an external resource fails. */ }
    finally {clearTimeout(timer);}
  }
  function position(url, scroll) {
    if (scroll) window.scrollTo({left: scroll[0], top: scroll[1], behavior: 'instant'});
    else if (url.hash) {
      let id;try {id = decodeURIComponent(url.hash.slice(1));} catch (_) {id = '';}
      document.getElementById(id)?.scrollIntoView({behavior: 'instant'});
    } else window.scrollTo({top: 0, left: 0, behavior: 'instant'});
  }
  function metadata(next) {
    document.title = next.title;document.documentElement.lang = next.lang;document.body.className = next.bodyClass;
    document.querySelectorAll('head meta[name="description"], head meta[property^="og:"], head link[rel="canonical"]').forEach(el => el.remove());
    next.metadata.forEach(el => document.head.append(el.cloneNode(true)));
    for (const link of document.querySelectorAll('.site-header nav a')) {
      if (new URL(link.href).pathname === location.pathname) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }
  async function fetchPage(url, signal, revalidate = false) {
    const response = await fetch(url.pathname + url.search, {signal, cache: revalidate ? 'no-cache' : 'default'});
    if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) throw Error('Not a page');
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const next = record(page);
    if (!next.main) throw Error('Not a site page');
    if (next.assets !== assets) {
      const error = Error('Page assets changed');error.reload = true;throw error;
    }
    return next;
  }
  async function show(next, url, token, scroll) {
    if (token !== request) return;
    if (!next.prepared) {
      // A connected, invisible canvas gives MathJax the final reading width.
      // The current article and navigation remain visible until the swap.
      const stage = document.createElement('div');
      stage.className = `navigation-stage ${next.bodyClass}`;
      stage.inert = true;stage.setAttribute('aria-hidden', 'true');
      stage.style.width = `${main.getBoundingClientRect().width}px`;
      stage.append(next.main);document.body.append(stage);
      try {await ready(next);}
      finally {stage.remove();}
      if (token !== request) {
        window.MathJax?.typesetClear?.([next.main]);
        return;
      }
    }
    main.replaceWith(next.main);main = next.main;active = next;activeKey = key(url);
    metadata(next);
    // Restore the position before announcing the new content to scroll tracking.
    position(url, scroll);
    document.dispatchEvent(new Event('page:changed'));
    cache.set(activeKey, next);
    reveal();
  }
  function eligibleLink(event) {
    const link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || !/(?:\/|\.html)$/.test(url.pathname) || (key(url) === activeKey && key(url) === key(new URL(location.href)))) return;
    return url;
  }
  function prefetch(event) {
    const connection = navigator.connection;
    if (connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType || '')) return;
    const url = eligibleLink(event);
    if (!url || cache.get(key(url)) || prefetches.has(key(url)) || prefetching >= 2) return;
    // Fetch HTML only, on pointer/keyboard intent; never scan every link or
    // typeset speculative articles. Bound memory and allow failed fetches to retry.
    prefetching++;
    const promise = fetchPage(url).catch(() => {prefetches.delete(key(url));return null;}).finally(() => {prefetching--;});
    prefetches.set(key(url), promise);
    if (prefetches.size > 4) prefetches.delete(prefetches.keys().next().value);
  }
  async function navigate(url, push = true, scroll) {
    const token = ++request;
    controller?.abort();controller = new AbortController();
    active.scroll = [scrollX, scrollY];
    if (push) {
      history.replaceState({...history.state, notebookScroll: active.scroll}, '', location.href);
      history.pushState({notebookScroll: null}, '', url.href);
    }
    const cached = cache.get(key(url));
    if (cached?.prepared) {
      await show(cached, url, token, scroll);
      // Display the prepared DOM immediately; revalidate without re-typesetting
      // unchanged content. A new build or changed article is never pinned forever.
      fetchPage(url, controller.signal, true).then(async fresh => {
        if (token === request && fresh.version !== cached.version) await show(fresh, url, token, [scrollX, scrollY]);
      }).catch(error => {
        if (token === request && error.reload) location.assign(url.href);
      });
      return;
    }
    root.classList.add('page-fetching');
    try {
      const pending = prefetches.get(key(url));prefetches.delete(key(url));
      const next = (pending && await pending) || await fetchPage(url, controller.signal);
      await show(next, url, token, scroll);
    }
    catch (error) {if (token === request && error.name !== 'AbortError') location.assign(url.href);}
  }
  main.setAttribute('aria-busy', 'true');
  const initial = active, initialKey = activeKey;
  ready(initial, true).then(() => {
    cache.set(initialKey, initial);
    if (active !== initial) return;
    reveal();if (location.hash) position(new URL(location.href));
  });
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const url = eligibleLink(event);
    if (!url) return;
    event.preventDefault();navigate(url);
  });
  window.addEventListener('popstate', event => {
    const url = new URL(location.href);
    if (key(url) === activeKey) {
      ++request;controller?.abort();
      root.classList.remove('page-fetching');
      position(url, event.state?.notebookScroll);
    } else navigate(url, false, event.state?.notebookScroll);
  });
  document.addEventListener('pointerover', prefetch, {passive: true});
  document.addEventListener('focusin', prefetch);
  history.scrollRestoration = 'manual';
  document.addEventListener('typography:changing', () => cache.retain(activeKey));
  document.addEventListener('typography:changed', () => {
    cache.set(activeKey, active);
    document.dispatchEvent(new Event('page:ready'));
  });
  window.addEventListener('pageshow', event => {if (event.persisted) reveal();});
})();
