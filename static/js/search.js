(() => {
  const dialog = document.getElementById('site-search');
  const opener = document.querySelector('[data-search-open]');
  if (!dialog || !opener || !window.NotebookSearch) return;
  const input = dialog.querySelector('input');
  const results = dialog.querySelector('.search-results');
  const status = dialog.querySelector('.search-status');
  let indexPromise, sequence = 0;
  function highlight(element, text, query, fuzzy = false) {
    for (const part of window.NotebookSearch.parts(text, query, fuzzy)) {
      if (part.matched) {
        const mark = document.createElement('mark');mark.textContent = part.text;element.append(mark);
      } else element.append(document.createTextNode(part.text));
    }
  }
  function loadIndex() {
    if (!indexPromise) indexPromise = fetch(dialog.dataset.index, {cache: 'no-cache'})
      .then(response => {if (!response.ok) throw Error('Search unavailable'); return response.json();})
      .then(window.NotebookSearch.prepare).catch(error => {indexPromise = null; throw error;});
    return indexPromise;
  }
  async function update() {
    const request = ++sequence;
    const query = input.value.trim();
    results.replaceChildren();
    if (!query) {status.textContent = 'Type a few words. Small typos are fine.'; return;}
    status.textContent = 'Searching…';
    try {
      const entries = await loadIndex();
      if (request !== sequence) return;
      const matches = window.NotebookSearch.search(entries, query);
      status.textContent = matches.length ? `${matches.length} result${matches.length === 1 ? '' : 's'}` : 'No results. Try fewer words or a different spelling.';
      for (const entry of matches) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = entry.url;
        const kind = document.createElement('span');kind.className = 'search-result-kind';kind.textContent = entry.kind;
        const title = document.createElement('span');title.className = 'search-result-title';highlight(title, entry.title, query, true);
        link.append(kind, title);
        const snippet = window.NotebookSearch.excerpt(entry, query);
        if (snippet) {
          const description = document.createElement('span');description.className = 'search-result-description';highlight(description, snippet, query);
          link.append(description);
        }
        item.append(link);results.append(item);
      }
    } catch (_) {
      if (request === sequence) status.textContent = 'Search could not load. Please try again.';
    }
  }
  function open() {
    if (!dialog.open) dialog.showModal();
    input.focus();input.select();
    loadIndex().catch(() => {});
    update();
  }
  document.addEventListener('page:changed', () => {indexPromise = null;dialog.close();});
  opener.hidden = false;
  opener.addEventListener('click', open);
  input.addEventListener('input', update);
  dialog.querySelector('.search-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    }
    if (event.target.closest('.search-results a')) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    const links = [...results.querySelectorAll('a')];
    const current = links.indexOf(document.activeElement);
    if (event.key === 'ArrowDown' && links.length) {
      event.preventDefault();links[Math.min(current+1, links.length-1)].focus();
    } else if (event.key === 'ArrowUp' && current >= 0) {
      event.preventDefault();if (current === 0) input.focus();else links[current-1].focus();
    } else if (event.key === 'Enter' && document.activeElement === input && links.length) {
      event.preventDefault();links[0].click();
    }
  });
  document.addEventListener('keydown', event => {
    const editing = event.target.closest('input, textarea, select, [contenteditable="true"]');
    if (((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') ||
        (event.key === '/' && !editing && !event.ctrlKey && !event.metaKey && !event.altKey)) {
      event.preventDefault();open();
    }
  });
})();
