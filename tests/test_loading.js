const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('static/js/loading.js', 'utf8');
const flush = async () => {for (let i=0; i<8; i++) await Promise.resolve();};
function page() {
  const timers = new Map(), listeners = {}, events = [];
  let id = 0, finishMath;
  const indicator = {hidden: true}, main = {busy: false, setAttribute() {this.busy=true;}, removeAttribute() {this.busy=false;}};
  const image = {complete: false, loading: 'eager', addEventListener(k,f) {listeners[k]=f;}};
  const lazy = {complete: false, loading: 'lazy', getBoundingClientRect: () => ({top: 2000}), addEventListener() {throw Error('offscreen lazy image should not be awaited');}};
  const window = {
    innerHeight: 900,
    MathJax: {startup: {promise: new Promise(resolve => finishMath=resolve)}},
    setTimeout(f, ms) {timers.set(++id,{f,ms}); return id;},
    clearTimeout: id => timers.delete(id),
    addEventListener() {},
  };
  vm.runInNewContext(source, {window, Event: class {constructor(type) {this.type=type;}}, document: {
    querySelector: s => s === '.page-loading' ? indicator : main,
    querySelectorAll: () => [image,lazy], getElementById: () => ({}),
    fonts: {ready: Promise.resolve()}, dispatchEvent: event => events.push(event.type),
  }});
  return {indicator, main, timers, events, finishMath, imageReady: () => listeners.load(), expire: ms => [...timers.values()].find(t=>t.ms===ms)?.f()};
}
test('loading indicator waits for typesetting and visible images, without delaying for lazy images', async () => {
  const p = page();
  assert.equal(p.indicator.hidden,true);
  assert.equal(p.main.busy,true);
  p.expire(180);
  assert.equal(p.indicator.hidden,false);
  p.finishMath(); await flush();
  assert.equal(p.indicator.hidden,false);
  p.imageReady(); await flush();
  assert.equal(p.indicator.hidden,true);
  assert.equal(p.main.busy,false);
  assert.deepEqual(p.events,['page:ready']);
  assert.equal(p.timers.size,0);
});
test('a stalled resource cannot leave the indicator running indefinitely', async () => {
  const p=page(); p.expire(180); p.expire(15000);
  assert.equal(p.indicator.hidden,true);
  assert.equal(p.main.busy,false);
  p.finishMath(); p.imageReady(); await flush();
  assert.deepEqual(p.events,['page:ready']);
});
