(() => {
  const root = document.documentElement;
  let main = document.querySelector('body > main');
  if (!main) return;
  let request = 0, controller, mathLoader;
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
    await mathReady(next);
    if (next.math) {
      await window.NotebookTypography?.ensureMath();
      if (!initial || document.documentElement.dataset.typography === 'iwona') await window.MathJax.typesetPromise([next.main]);
    }
    const images = [...next.main.querySelectorAll('img')]
      .filter(image => image.loading !== 'lazy' || image.getBoundingClientRect().top < innerHeight)
      .map(async image => {
        if (!image.complete) await new Promise(resolve => {
          image.addEventListener('load', resolve, {once: true});image.addEventListener('error', resolve, {once: true});
        });
        try {await image.decode?.();} catch (_) {}
      });
    await Promise.allSettled([document.fonts?.ready, ...images]);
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
  async function fetchPage(url, signal) {
    const response = await fetch(url.pathname + url.search, {signal, cache: 'no-cache'});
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
    root.classList.remove('page-fetching');
    if (!next.prepared) root.classList.add('page-preparing');
    main.replaceWith(next.main);main = next.main;active = next;activeKey = key(url);
    metadata(next);
    document.dispatchEvent(new Event('page:changed'));
    if (!next.prepared) {main.setAttribute('aria-busy', 'true');await ready(next);}
    if (token !== request) return;
    cache.set(activeKey, next);
    reveal();position(url, scroll);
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
      fetchPage(url, controller.signal).then(async fresh => {
        if (token === request && fresh.version !== cached.version) await show(fresh, url, token, [scrollX, scrollY]);
      }).catch(error => {
        if (token === request && error.reload) location.assign(url.href);
      });
      return;
    }
    root.classList.add('page-fetching');
    try {await show(await fetchPage(url, controller.signal), url, token, scroll);}
    catch (error) {if (token === request && error.name !== 'AbortError') location.assign(url.href);}
  }
  main.setAttribute('aria-busy', 'true');
  const initial = active, initialKey = activeKey;
  ready(initial, true).then(() => {
    cache.set(initialKey, initial);
    if (request !== 0) return;
    reveal();if (location.hash) position(new URL(location.href));
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || !/(?:\/|\.html)$/.test(url.pathname) || key(url) === activeKey) return;
    event.preventDefault();navigate(url);
  });
  window.addEventListener('popstate', event => {
    const url = new URL(location.href);
    if (key(url) === activeKey) position(url, event.state?.notebookScroll);
    else navigate(url, false, event.state?.notebookScroll);
  });
  history.scrollRestoration = 'manual';
  document.addEventListener('typography:changing', () => cache.retain(activeKey));
  document.addEventListener('typography:changed', () => {
    cache.set(activeKey, active);
    document.dispatchEvent(new Event('page:ready'));
  });
  window.addEventListener('pageshow', event => {if (event.persisted) reveal();});
})();
