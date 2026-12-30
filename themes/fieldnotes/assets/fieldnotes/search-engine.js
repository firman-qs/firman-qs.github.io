/* Small, local fuzzy matcher: title matches outrank full-text matches. */
((scope) => {
  const normalize = text => String(text).normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  function distance(a, b) {
    const rows = Array.from({length: a.length + 1}, () => Array(b.length + 1).fill(0));
    for (let i = 0; i <= a.length; i++) rows[i][0] = i;
    for (let j = 0; j <= b.length; j++) rows[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      rows[i][j] = Math.min(rows[i-1][j]+1, rows[i][j-1]+1, rows[i-1][j-1]+(a[i-1] === b[j-1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) rows[i][j] = Math.min(rows[i][j], rows[i-2][j-2]+1);
    }
    return rows[a.length][b.length];
  }
  function prepare(entries) {
    return entries.map(entry => {
      const title = normalize(entry.title);
      return {...entry, normalizedTitle: title, words: title.split(' '), body: normalize(entry.text), category: normalize(entry.kind)};
    });
  }
  function search(entries, query, limit = 12) {
    const normalized = normalize(query).slice(0, 160);
    if (!normalized) return [];
    const terms = [...new Set(normalized.split(' '))].slice(0, 10);
    return entries.map(entry => {
      let score = entry.normalizedTitle.includes(normalized) ? 80 : 0;
      for (const term of terms) {
        let match = 0;
        for (const word of entry.words) {
          if (word === term) match = Math.max(match, 120);
          else if (word.startsWith(term)) match = Math.max(match, 90);
          else if (term.length >= 4) {
            const tolerance = term.length >= 7 ? 2 : 1;
            if (Math.abs(word.length - term.length) <= tolerance) {
              const edits = distance(term, word);
              if (edits <= tolerance) match = Math.max(match, 60 - 12 * edits);
            }
          }
        }
        if (entry.category.includes(term)) match = Math.max(match, 24);
        if (entry.body.includes(term)) match = Math.max(match, 12);
        if (!match) return null;
        score += match;
      }
      return {entry, score};
    }).filter(Boolean).sort((a, b) => b.score-a.score || a.entry.title.localeCompare(b.entry.title))
      .slice(0, limit).map(result => result.entry);
  }
  function ranges(text, query, fuzzy = false) {
    const terms = [...new Set(normalize(query).slice(0, 160).split(' ').filter(Boolean))].slice(0, 10);
    const matches = [];
    for (const word of text.matchAll(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu)) {
      let folded = '', offset = 0;
      const starts = [], ends = [];
      for (const char of word[0]) {
        const plain = char.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
        for (let i = 0; i < plain.length; i++) { starts.push(offset); ends.push(offset + char.length); }
        folded += plain;offset += char.length;
      }
      for (const term of terms) {
        const position = folded.indexOf(term);
        if (position >= 0) matches.push([word.index + starts[position], word.index + ends[position + term.length - 1]]);
        else if (fuzzy && term.length >= 4) {
          const tolerance = term.length >= 7 ? 2 : 1;
          if (Math.abs(folded.length - term.length) <= tolerance && distance(folded, term) <= tolerance) {
            matches.push([word.index, word.index + word[0].length]);
          }
        }
      }
    }
    const merged = [];
    for (const match of matches.sort((a, b) => a[0] - b[0])) {
      const previous = merged.at(-1);
      if (previous && match[0] <= previous[1]) previous[1] = Math.max(previous[1], match[1]);
      else merged.push(match);
    }
    return merged;
  }
  function parts(text, query, fuzzy = false) {
    const result = [];let cursor = 0;
    for (const [start, end] of ranges(text, query, fuzzy)) {
      if (start > cursor) result.push({text: text.slice(cursor, start), matched: false});
      result.push({text: text.slice(start, end), matched: true});cursor = end;
    }
    if (cursor < text.length) result.push({text: text.slice(cursor), matched: false});
    return result;
  }
  function excerpt(entry, query, length = 175) {
    const description = (entry.description || '').replace(/\s+/g, ' ').trim();
    const body = (entry.text || '').replace(/\s+/g, ' ').trim();
    const text = ranges(description, query).length ? description : body || description;
    const first = ranges(text, query)[0]?.[0] ?? 0;
    let start = Math.max(0, first - 55);
    if (start > 0) {
      const boundary = text.indexOf(' ', start);
      if (boundary >= 0 && boundary < first) start = boundary + 1;
    }
    let end = Math.min(text.length, start + length);
    if (end < text.length) {
      const boundary = text.lastIndexOf(' ', end);
      if (boundary > first) end = boundary;
    }
    return `${start ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;
  }
  const api = {normalize, prepare, search, parts, excerpt};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else scope.FieldnotesSearch = api;
})(globalThis);
