// Run with: node tests/test_theme.js
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('static/js/theme.js', 'utf8');
function page(storage = {}, {dark = false, reduced = false, blocked = false, transitions = false} = {}) {
  const listeners = {}, windowListeners = {}, systemListeners = {};
  const classes = new Set();
  const root = {dataset: {}, style: {setProperty(k, v) {this[k] = v;}}, classList: {add: c => classes.add(c), remove: c => classes.delete(c)}};
  const toggle = {getBoundingClientRect: () => ({left: 40, top: 640, width: 20, height: 20}), attrs: {}, setAttribute(k, v) {this.attrs[k] = v;}, addEventListener(k, f) {this[k] = f;}};
  const syntax = ['light', 'dark'].map(mode => ({dataset: {syntaxTheme: mode}}));
  const meta = {};
  let snapshots = 0;
  const document = {
    documentElement: root,
    querySelector: s => ['.theme-toggle', '.theme-symbol'].includes(s) ? toggle : null,
    querySelectorAll: s => s === '[data-syntax-theme]' ? syntax : [meta],
    addEventListener: (k, f) => listeners[k] = f,
  };
  if (transitions) document.startViewTransition = callback => {
    snapshots++;
    callback();
    return {finished: Promise.resolve()};
  };
  vm.runInNewContext(source, {
    document,
    window: {
      innerWidth: 1440, innerHeight: 900,
      matchMedia: query => ({matches: query.includes('reduced-motion') ? reduced : dark, addEventListener: (k, f) => systemListeners[k] = f}),
      addEventListener: (k, f) => windowListeners[k] = f,
      setTimeout: callback => callback(),
    },
    localStorage: {getItem: k => {if (blocked) throw Error(); return storage[k] ?? null;}, setItem: (k, v) => {if (blocked) throw Error(); storage[k] = v;}},
  });
  listeners.DOMContentLoaded();
  return {root, toggle, syntax, meta, windowListeners, systemListeners, snapshots: () => snapshots};
}
test('warm light and One Dark follow the system until explicitly selected', () => {
  const p = page();
  assert.equal(p.root.dataset.theme, 'light');
  assert.equal(p.meta.content, '#fffff8');
  p.systemListeners.change({matches: true});
  assert.equal(p.root.dataset.theme, 'dark');
  assert.equal(p.meta.content, '#282c34');
  p.toggle.click();
  p.systemListeners.change({matches: true});
  assert.equal(p.root.dataset.theme, 'light');
});
test('the mode persists across pages and old palette selections are ignored', () => {
  const storage = {'notebook-palette-light': 'gruvbox', 'notebook-palette-dark': 'everforest'};
  page(storage).toggle.click();
  const next = page(storage);
  assert.equal(next.root.dataset.theme, 'dark');
  assert.equal(next.meta.content, '#282c34');
  assert.equal(next.toggle.attrs['aria-pressed'], 'true');
  assert.equal(next.syntax.find(s => s.dataset.syntaxTheme === 'dark').media, 'all');
});
test('the toggle works when storage is blocked, and cross-tab/back navigation resyncs', () => {
  const blocked = page({}, {blocked: true});
  blocked.toggle.click();
  assert.equal(blocked.root.dataset.theme, 'dark');
  const storage = {'notebook-theme': 'dark'};
  const p = page(storage);
  storage['notebook-theme'] = 'light';
  p.windowListeners.storage({key: 'notebook-theme'});
  assert.equal(p.root.dataset.theme, 'light');
  storage['notebook-theme'] = 'dark';
  p.windowListeners.pageshow({persisted: true});
  assert.equal(p.root.dataset.theme, 'dark');
});
test('theme reveals expand from the icon to the farthest corner and respect reduced motion', () => {
  const animated = page({}, {transitions: true});
  assert.equal(animated.snapshots(), 0); // Never animate the initial theme application.
  animated.toggle.click();
  assert.equal(animated.snapshots(), 1);
  assert.equal(animated.root.style['--theme-origin-x'], '50px');
  assert.equal(animated.root.style['--theme-origin-y'], '650px');
  assert.equal(animated.root.style['--theme-radius'], `${Math.ceil(Math.hypot(1390, 650))}px`);
  assert.equal(animated.root.dataset.theme, 'dark');
  const reduced = page({}, {transitions: true, reduced: true});
  reduced.toggle.click();
  assert.equal(reduced.snapshots(), 0);
  assert.equal(reduced.root.dataset.theme, 'dark');
});
