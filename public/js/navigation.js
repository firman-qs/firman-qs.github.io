(() => {
  const root = document.documentElement;
  const storageKey = 'notebook-navigation';
  const savedMode = () => {try {return localStorage.getItem(storageKey) === 'auto' ? 'auto' : 'pinned';} catch (_) {return 'pinned';}};
  let mode = savedMode();
  function applyMode() {
    root.dataset.navigationMode = mode;
    root.classList.toggle('navigation-pinned', mode === 'pinned');
  }
  root.classList.add('navigation-enhanced');applyMode();
  document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.querySelector('.site-sidebar');
    const panel = document.getElementById('site-navigation');
    const toggle = document.querySelector('.navigation-toggle');
    const brand = sidebar?.querySelector('.navbar-brand');
    if (!sidebar || !panel || !toggle) {root.classList.remove('navigation-enhanced');return;}
    const desktop = matchMedia('(min-width: 1100px)');
    const hover = matchMedia('(hover: hover) and (pointer: fine)');
    const wave = document.querySelector('.wave-sketch');
    const dialogs = [...document.querySelectorAll('#font-picker, #site-search')];
    let mobileOpen = false, hovered = false, dismissed = false, closeTimer;
    function sync() {
      const focused = panel.contains(document.activeElement) && document.activeElement.matches(':focus-visible');
      const dialogOpen = dialogs.some(dialog => dialog.open);
      const pinned = desktop.matches && mode === 'pinned';
      const peek = !dismissed && (dialogOpen || focused || (hover.matches && hovered));
      const open = desktop.matches ? pinned || peek : mobileOpen || dialogOpen;
      root.classList.toggle('navigation-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-pressed', String(pinned));
      const label = desktop.matches ? (pinned ? 'Use auto-hide navigation' : 'Keep navigation visible') : (open ? 'Close navigation' : 'Open navigation');
      toggle.setAttribute('aria-label', label);
      toggle.setAttribute('title', desktop.matches ? `Navigation: ${pinned ? 'always visible' : 'auto-hide'}. ${label}.` : label);
      panel.inert = !open;
      if (brand) brand.inert = desktop.matches && !open;
    }
    function dismiss() {
      clearTimeout(closeTimer);mobileOpen = false;hovered = false;dismissed = true;sync();
    }
    function enter() {
      if (!desktop.matches || !hover.matches) return;
      clearTimeout(closeTimer);hovered = true;dismissed = false;sync();
    }
    function leave(event) {
      if ([sidebar, wave, toggle].some(surface => surface?.contains(event.relatedTarget))) return;
      hovered = false;clearTimeout(closeTimer);closeTimer = setTimeout(sync, 120);
    }
    for (const surface of [sidebar, wave, toggle].filter(Boolean)) {
      surface.addEventListener('pointerenter', enter);
      surface.addEventListener('pointerleave', leave);
    }
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      if (desktop.matches) {
        mode = mode === 'pinned' ? 'auto' : 'pinned';applyMode();
        try {localStorage.setItem(storageKey, mode);} catch (_) {}
        dismissed = mode === 'auto';hovered = false;
      } else {mobileOpen = !mobileOpen;dismissed = false;}
      sync();
    });
    sidebar.addEventListener('focusin', () => {dismissed = false;sync();});
    sidebar.addEventListener('focusout', () => queueMicrotask(sync));
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || dialogs.some(dialog => dialog.open)) return;
      if (desktop.matches && mode === 'pinned') return;
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      event.preventDefault();dismiss();toggle.focus({preventScroll: true});
    });
    document.addEventListener('click', event => {
      if (toggle.contains(event.target) || sidebar.contains(event.target) || dialogs.some(dialog => dialog.contains(event.target))) return;
      dismiss();
    });
    const observer = new MutationObserver(sync);
    dialogs.forEach(dialog => observer.observe(dialog, {attributes: true, attributeFilter: ['open']}));
    function resize() {mobileOpen = false;hovered = false;dismissed = false;sync();}
    desktop.addEventListener('change', resize);hover.addEventListener('change', resize);
    // Navigation replaces the article, not the sidebar. Preserve desktop hover
    // and keyboard focus so clicking a link never collapses it under the pointer.
    document.addEventListener('page:changed', () => {if (desktop.matches) sync();else dismiss();});
    window.addEventListener('pageshow', sync);
    window.addEventListener('storage', event => {
      if (event.key !== storageKey && event.key !== null) return;
      mode = savedMode();applyMode();dismissed = false;sync();
    });
    sync();
  });
})();
