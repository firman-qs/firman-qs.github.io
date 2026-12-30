(() => {
  const root = document.documentElement;

  function read(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }

  function store(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Preferences still apply to the current page when storage is blocked.
    }
  }

  const appearance = document.querySelector('[data-appearance]');
  if (appearance) {
    appearance.hidden = false;
    const fields = appearance.querySelectorAll('input');
    for (const field of fields) {
      if (root.dataset[field.name] === field.value) field.checked = true;
    }
    appearance.addEventListener('change', event => {
      const field = event.target;
      if (field.type !== 'radio' || !field.checked) return;
      root.dataset[field.name] = field.value;
      const settings = Object.fromEntries(new FormData(field.form));
      store('fieldnotes.appearance', settings);
    });
  }

  const menus = Array.from(document.querySelectorAll('details.dropdown'));
  document.addEventListener('click', event => {
    for (const menu of menus) {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    for (const menu of menus) {
      if (menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
        break;
      }
    }
  });

  const saved = document.querySelector('[data-saved-menu]');
  const bookmark = document.querySelector('[data-bookmark]');
  let bookmarks = read('fieldnotes.bookmarks', []);
  if (!Array.isArray(bookmarks)) bookmarks = [];

  function renderBookmarks() {
    if (saved) {
      const items = bookmarks.map(item => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = item.url;
        a.textContent = item.title;
        li.append(a);
        return li;
      });
      saved.querySelector('ul').replaceChildren(...items);
      saved.hidden = !items.length;
    }
    if (bookmark) {
      const selected = bookmarks.some(item => item.url === bookmark.dataset.url);
      const text = selected ? bookmark.dataset.remove : bookmark.dataset.save;
      bookmark.setAttribute('aria-pressed', String(selected));
      bookmark.setAttribute('aria-label', text);
      bookmark.title = text;
    }
  }
  if (bookmark) {
    bookmark.hidden = false;
    bookmark.addEventListener('click', () => {
      const { url, title } = bookmark.dataset;
      bookmarks = bookmarks.some(item => item.url === url)
        ? bookmarks.filter(item => item.url !== url)
        : [...bookmarks, { url, title }];
      store('fieldnotes.bookmarks', bookmarks);
      renderBookmarks();
    });
  }
  renderBookmarks();

  const tools = document.querySelector('[data-article-tools]');
  if (tools) {
    tools.hidden = false;
    tools.querySelector('[data-print]').addEventListener('click', () => window.print());
    const copy = tools.querySelector('[data-copy-link]');
    const permalink = tools.querySelector('[data-permalink]');
    const status = tools.querySelector('[role="status"]');
    let feedbackTimer;
    copy.addEventListener('click', async () => {
      clearTimeout(feedbackTimer);
      status.textContent = '';
      permalink.hidden = true;
      try {
        await navigator.clipboard.writeText(permalink.value);
        status.textContent = copy.dataset.copied;
        feedbackTimer = setTimeout(() => { status.textContent = ''; }, 3000);
      } catch {
        permalink.hidden = false;
        permalink.focus({ preventScroll: true });
        permalink.select();
      }
    });
    document.addEventListener('click', event => {
      if (!tools.contains(event.target)) permalink.hidden = true;
    });
    permalink.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        permalink.hidden = true;
        copy.focus({ preventScroll: true });
      }
    });
  }

  const contents = document.querySelector('[data-contents]');
  if (contents) {
    const titleButton = document.querySelector('[data-title-contents]');
    if (titleButton) {
      const rail = contents.closest('.article-rail');
      const hide = contents.querySelector('[data-hide-contents]');
      const pin = contents.querySelector('[data-pin-contents]');
      const desktop = matchMedia('(min-width: 65.001rem)');
      const setOpen = open => {
        rail.toggleAttribute('data-show-contents', open);
        titleButton.setAttribute('aria-expanded', String(open));
      };
      const setPinned = pinned => {
        root.toggleAttribute('data-contents-unpinned', !pinned);
        setOpen(false);
      };
      setPinned(read('fieldnotes.contentsPinned', true));
      titleButton.hidden = hide.hidden = pin.hidden = false;

      hide.addEventListener('click', () => {
        setPinned(false);
        store('fieldnotes.contentsPinned', false);
        titleButton.focus();
      });
      pin.addEventListener('click', () => {
        setPinned(true);
        store('fieldnotes.contentsPinned', true);
        hide.focus();
      });
      titleButton.addEventListener('click', () => {
        const open = !rail.hasAttribute('data-show-contents');
        setOpen(open);
        if (open) (desktop.matches ? pin : contents.querySelector('.contents-top')).focus();
      });
      rail.addEventListener('click', event => {
        const link = event.target.closest('a[href^="#"]');
        if (link && rail.hasAttribute('data-show-contents')) {
          setOpen(false);
          document.getElementById(decodeURIComponent(link.hash.slice(1)))?.focus({ preventScroll: true });
        }
      });
      document.addEventListener('click', event => {
        if (!rail.contains(event.target) && !titleButton.contains(event.target)) setOpen(false);
      });
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && rail.hasAttribute('data-show-contents')) {
          setOpen(false);
          titleButton.focus();
        }
      });
      desktop.addEventListener('change', () => setOpen(false));
    }
    const top = contents.querySelector('.contents-top');
    const sections = Array.from(contents.querySelectorAll('#TableOfContents a'), link => ({
      link,
      heading: document.getElementById(decodeURIComponent(link.hash.slice(1)))
    })).filter(section => section.heading);
    const toggles = new Map();
    for (const sublist of contents.querySelectorAll('li > ul')) {
      const link = sublist.parentElement.querySelector(':scope > a');
      if (!link) continue;
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'contents-expand';
      toggle.textContent = '›';
      toggle.setAttribute('aria-label', link.textContent.trim());
      toggle.setAttribute('aria-expanded', 'false');
      sublist.hidden = true;
      link.before(toggle);
      toggles.set(sublist, toggle);
      toggle.addEventListener('click', () => {
        sublist.hidden = !sublist.hidden;
        toggle.setAttribute('aria-expanded', String(!sublist.hidden));
      });
    }

    let active;
    let scheduled = false;
    function updateContents() {
      scheduled = false;
      let current = top;
      for (const section of sections) {
        if (section.heading.getBoundingClientRect().top > 60) break;
        current = section.link;
      }
      if (current === active) return;
      active?.removeAttribute('aria-current');
      active = current;
      active.setAttribute('aria-current', 'location');
      for (let list = active.closest('ul'); list; list = list.parentElement.closest('ul')) {
        const toggle = toggles.get(list);
        if (toggle && list.hidden) toggle.click();
      }
    }
    window.addEventListener('scroll', () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(updateContents);
    }, { passive: true });
    window.addEventListener('resize', updateContents, { passive: true });
    updateContents();
  }

  const article = document.querySelector('.article-body');
  if (article && 'ResizeObserver' in window) {
    const notes = new Map();
    for (const note of article.querySelectorAll('.sidenote')) {
      let anchor = note.previousElementSibling;
      if (!anchor?.matches('.note-reference')) {
        anchor = document.createElement('span');
        anchor.setAttribute('aria-hidden', 'true');
        note.before(anchor);
      }
      notes.set(note, anchor);
    }
    for (const ref of article.querySelectorAll('a.footnote-ref[href^="#"]')) {
      const note = document.getElementById(decodeURIComponent(ref.hash.slice(1)));
      if (!note || notes.has(note)) continue;
      note.dataset.marginFootnote = ref.textContent.trim();
      notes.set(note, ref);
    }
    if (notes.size) {
      const hasMargin = matchMedia('screen and (min-width: 70rem)');
      let scheduled = false;
      function placeNotes() {
        scheduled = false;
        const showInMargin = hasMargin.matches && root.dataset.width !== 'wide';
        article.toggleAttribute('data-margin-notes', showInMargin);
        if (!showInMargin) return;

        const origin = article.getBoundingClientRect().top;
        const positions = Array.from(notes, ([note, anchor]) => ({
          note,
          top: anchor.getBoundingClientRect().top - origin,
          height: note.getBoundingClientRect().height
        })).sort((first, second) => first.top - second.top);

        let bottom = 0;
        for (const { note, top, height } of positions) {
          const placed = Math.max(top, bottom);
          note.style.setProperty('--note-top', `${placed}px`);
          bottom = placed + height + 12;
        }
        article.style.setProperty('--note-bottom', `${bottom}px`);
      }
      function scheduleNotes() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(placeNotes);
      }
      const observer = new ResizeObserver(scheduleNotes);
      observer.observe(article);
      for (const note of notes.keys()) observer.observe(note);
      window.addEventListener('resize', scheduleNotes, { passive: true });
      hasMargin.addEventListener('change', scheduleNotes);
      new MutationObserver(scheduleNotes).observe(root, { attributeFilter: ['data-width'] });
      placeNotes();
    }
  }

  const figures = document.querySelectorAll('[data-figure-scroll]');
  if (figures.length && 'ResizeObserver' in window) {
    const observer = new ResizeObserver(entries => {
      for (const { target } of entries) {
        const frame = target.closest('[data-figure-scroll]');
        if (frame.scrollWidth > frame.clientWidth) frame.tabIndex = 0;
        else frame.removeAttribute('tabindex');
      }
    });
    for (const figure of figures) {
      observer.observe(figure);
      observer.observe(figure.querySelector('img'));
    }
  }

  const search = document.querySelector('[data-suggest-index]');
  if (!search) return;
  const query = search.querySelector('input');
  const list = search.querySelector('.search-suggestions');
  let entries;
  let request = 0;
  const normalize = value => value.normalize('NFKD').replace(/\p{M}/gu, '').toLocaleLowerCase();

  function clearSuggestions() {
    request += 1;
    list.hidden = true;
    list.replaceChildren();
  }

  async function suggest() {
    const value = query.value.trim();
    if (value.length < 2) {
      clearSuggestions();
      return;
    }
    const currentRequest = ++request;
    entries ??= fetch(search.dataset.suggestIndex)
      .then(response => {
        if (!response.ok) throw new Error('Search suggestions unavailable');
        return response.json();
      })
      .then(pages => pages.map(page => ({ ...page, normalized: normalize(page.title) })))
      .catch(() => {
        entries = undefined;
        return [];
      });
    const pages = await entries;
    if (currentRequest !== request || document.activeElement !== query) return;
    const normalized = normalize(value);
    const words = normalized.split(/\s+/);
    const matches = pages.filter(page => words.every(word => page.normalized.includes(word)));
    const rank = page => Number(page.normalized.startsWith(normalized)) * 2 + Number(page.lang === root.lang);
    matches.sort((a, b) => rank(b) - rank(a) || a.title.localeCompare(b.title));
    const result = matches.slice(0, 5).map(page => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = page.url;
      link.lang = page.lang;
      link.hreflang = root.lang;
      const title = document.createElement('strong');
      title.textContent = page.title;
      link.append(title);
      if (page.description) {
        const description = document.createElement('small');
        description.textContent = page.description;
        link.append(description);
      }
      item.append(link);
      return item;
    });
    const allResults = document.createElement('li');
    const action = document.createElement('a');
    const url = new URL(query.form.action);
    url.searchParams.set('q', value);
    action.href = url.href;
    action.textContent = search.dataset.searchFor + ' “' + value + '”';
    allResults.append(action);
    list.replaceChildren(...result, allResults);
    list.hidden = false;
  }

  query.addEventListener('input', suggest);
  query.addEventListener('focus', suggest);
  search.addEventListener('focusout', event => {
    if (!search.contains(event.relatedTarget)) clearSuggestions();
  });
  search.addEventListener('keydown', event => {
    if (list.hidden) return;
    if (event.key === 'Escape') {
      query.focus();
      clearSuggestions();
      return;
    }
    const links = Array.from(list.querySelectorAll('a'));
    const current = links.indexOf(document.activeElement);
    if (event.key === 'ArrowDown' && current < links.length - 1) {
      event.preventDefault();
      links[current + 1].focus();
    }
    if (event.key === 'ArrowUp' && current >= 0) {
      event.preventDefault();
      (links[current - 1] ?? query).focus();
    }
  });
})();
