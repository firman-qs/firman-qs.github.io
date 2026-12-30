(() => {
  const input = document.querySelector('[data-search-query]');
  const results = document.querySelector('[data-search-results]');
  const status = results.querySelector('[role="status"]');
  const list = results.querySelector('ul');
  const query = new URLSearchParams(location.search).get('q')?.trim().slice(0, 160);
  if (!query) return;

  input.value = query;
  status.textContent = results.dataset.loading;
  const engine = globalThis.FieldnotesSearch;

  function appendHighlighted(element, value, fuzzy) {
    for (const part of engine.parts(value, query, fuzzy)) {
      if (part.matched) {
        const mark = document.createElement('mark');
        mark.textContent = part.text;
        element.append(mark);
      } else {
        element.append(part.text);
      }
    }
  }

  async function showResults() {
    try {
      const response = await fetch(results.dataset.index);
      if (!response.ok) throw new Error('Unable to load search index');
      const entries = engine.prepare(await response.json());
      const matches = engine.search(entries, query, 25);
      for (const entry of matches) {
        const item = document.createElement('li');
        item.lang = entry.lang;
        const link = document.createElement('a');
        link.href = entry.url;
        link.hreflang = document.documentElement.lang;
        appendHighlighted(link, entry.title, true);
        const excerpt = document.createElement('p');
        appendHighlighted(excerpt, engine.excerpt(entry, query), false);
        item.append(link, excerpt);
        list.append(item);
      }
      status.textContent = matches.length ? '' : results.dataset.empty;
    } catch {
      status.textContent = results.dataset.failed;
    }
  }

  showResults();
})();
