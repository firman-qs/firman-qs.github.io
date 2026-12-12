(() => {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const read = () => { try { return localStorage.getItem('notebook-theme'); } catch (_) { return null; } };
  let explicit = false;
  let changing = false;

  function preferredMode() {
    const saved = read();
    explicit = saved === 'light' || saved === 'dark';
    return explicit ? saved : system.matches ? 'dark' : 'light';
  }
  function apply(mode) {
    root.dataset.theme = mode;
    root.style.colorScheme = mode;
    document.querySelectorAll('[data-syntax-theme]').forEach(link => {
      link.media = link.dataset.syntaxTheme === mode ? 'all' : 'not all';
    });
    const toggle = document.querySelector('.theme-toggle');
    if (toggle) {
      toggle.hidden = false;
      const label = `Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`;
      toggle.setAttribute('aria-pressed', String(mode === 'dark'));
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
    }
    document.querySelectorAll('meta[name="theme-color"]').forEach(meta => {
      meta.content = mode === 'dark' ? '#282c34' : '#fffff8';
    });
  }
  function change(mode) {
    if (mode === root.dataset.theme || changing) return;
    if (reducedMotion.matches) { apply(mode); return; }
    if (document.startViewTransition) {
      changing = true;
      const icon = document.querySelector('.theme-symbol') || document.querySelector('.theme-toggle');
      const bounds = icon.getBoundingClientRect();
      const x = bounds.left + bounds.width / 2;
      const y = bounds.top + bounds.height / 2;
      // The circle must reach the farthest viewport corner from the icon.
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      root.style.setProperty('--theme-origin-x', `${x}px`);
      root.style.setProperty('--theme-origin-y', `${y}px`);
      root.style.setProperty('--theme-radius', `${Math.ceil(radius)}px`);
      root.classList.add('theme-changing');
      const transition = document.startViewTransition(() => apply(mode));
      transition.finished.catch(() => {}).finally(() => {
        changing = false;
        root.classList.remove('theme-changing');
      });
    } else {
      root.classList.add('theme-fading');
      apply(mode);
      window.setTimeout(() => root.classList.remove('theme-fading'), 300);
    }
  }
  // Apply before the first paint, including on browsers that block storage.
  apply(preferredMode());
  document.addEventListener('DOMContentLoaded', () => {
    apply(root.dataset.theme);
    document.querySelector('.theme-toggle')?.addEventListener('click', () => {
      if (changing) return;
      explicit = true;
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('notebook-theme', next); } catch (_) {}
      change(next);
    });
    // Cross-document transitions are progressive enhancement. Other browsers
    // get a small entrance animation without intercepting links or navigation.
    if (!('onpagereveal' in window) && !reducedMotion.matches) {
      document.querySelector('body > main')?.classList.add('page-arriving');
    }
  });
  system.addEventListener('change', event => {
    if (!explicit) change(event.matches ? 'dark' : 'light');
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) apply(preferredMode());
  });
  window.addEventListener('storage', event => {
    if (event.key === null || event.key === 'notebook-theme') change(preferredMode());
  });
})();
