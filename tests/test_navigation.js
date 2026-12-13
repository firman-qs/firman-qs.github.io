const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('static/js/navigation.js', 'utf8');
function page(desktop = true, hover = true, saved = 'auto', blocked = false) {
  const classes = new Set(), events = {}, timers = new Map(), storage = {'notebook-navigation': saved};let timer = 0, observer;
  function node() {
    const attrs = {}, listeners = {};
    return {attrs, listeners, children:[], inert:false, hidden:true,
      contains(target) {return target === this || this.children.includes(target);},matches:()=>true,
      setAttribute(k,v) {attrs[k]=v;},getAttribute(k) {return attrs[k];},
      addEventListener(k,f) {(listeners[k] ??= []).push(f);},
      fire(k,event={}) {(listeners[k]||[]).forEach(f=>f(event));},
      focus() {document.activeElement = this;},
    };
  }
  const panel=node(),toggle=node(),brand=node(),sidebar=node(),wave=node(),dialog=node();
  sidebar.children=[panel,brand];dialog.open=false;sidebar.querySelector=()=>brand;
  const document={activeElement:null,documentElement:{dataset:{},classList:{add:c=>classes.add(c),remove:c=>classes.delete(c),toggle(c,on){on ? classes.add(c):classes.delete(c);}}},
    querySelector:s=>s==='.site-sidebar'?sidebar:s==='.navigation-toggle'?toggle:wave,
    getElementById:()=>panel,querySelectorAll:()=>[dialog],
    addEventListener(k,f) {(events[k]??=[]).push(f);},
  };
  const media=[{matches:desktop},{matches:hover}];media.forEach(m=>m.addEventListener=(_,f)=>m.change=f);
  vm.runInNewContext(source,{document,window:{addEventListener(k,f){(events[k]??=[]).push(f);}},matchMedia:q=>q.includes('min-width')?media[0]:media[1],
    localStorage:{getItem:k=>{if(blocked) throw Error('Blocked');return storage[k]??null;},setItem:(k,v)=>{if(blocked) throw Error('Blocked');storage[k]=v;}},
    MutationObserver:class{constructor(f){observer=f;}observe(){}},queueMicrotask:f=>f(),
    setTimeout:f=>{timers.set(++timer,f);return timer;},clearTimeout:id=>timers.delete(id),
  });
  const fire=(k,event={})=>(events[k]||[]).forEach(f=>f(event));fire('DOMContentLoaded');
  return {classes,storage,panel,toggle,sidebar,wave,dialog,document,media,fire,
    expanded:()=>toggle.attrs['aria-expanded']==='true',flush(){for(const [id,f] of timers){timers.delete(id);f();}},
    dialogOpen(open){dialog.open=open;observer();},
  };
}
test('desktop hover reveals the menu without making hidden links tabbable',()=>{
  const p=page();assert.equal(p.expanded(),false);assert.equal(p.panel.inert,true);
  p.sidebar.fire('pointerenter');assert.equal(p.expanded(),true);assert.equal(p.panel.inert,false);
  p.sidebar.fire('pointerleave',{relatedTarget:null});p.flush();assert.equal(p.expanded(),false);
});
test('moving onto the wave does not dismiss the menu',()=>{
  const p=page();p.sidebar.fire('pointerenter');p.sidebar.fire('pointerleave',{relatedTarget:p.wave});p.flush();
  assert.equal(p.expanded(),true);
});
test('touch and mobile use the menu button rather than hover',()=>{
  for(const p of [page(false,false),page(true,false)]) {
    p.sidebar.fire('pointerenter');assert.equal(p.expanded(),false);
    p.toggle.fire('click');assert.equal(p.expanded(),true);
    p.toggle.fire('click');assert.equal(p.expanded(),false);
  }
});
test('Escape closes the navigation and restores focus to its button',()=>{
  const p=page();p.sidebar.fire('pointerenter');p.fire('keydown',{key:'Escape',preventDefault(){}});
  assert.equal(p.expanded(),false);assert.equal(p.document.activeElement,p.toggle);
});
test('a font or search dialog keeps the navigation open after pointer leave',()=>{
  const p=page();p.sidebar.fire('pointerenter');p.dialogOpen(true);
  p.sidebar.fire('pointerleave',{relatedTarget:null});p.flush();assert.equal(p.expanded(),true);
  p.dialogOpen(false);assert.equal(p.expanded(),false);
});
test('outside clicks, page changes and responsive breakpoint changes reset the menu',()=>{
  const p=page(false,false);p.toggle.fire('click');p.fire('click',{target:{}});assert.equal(p.expanded(),false);
  p.toggle.fire('click');p.fire('page:changed');assert.equal(p.expanded(),false);
  p.toggle.fire('click');p.media[0].matches=false;p.media[0].change();assert.equal(p.expanded(),false);
});
test('keyboard focus inside the menu keeps it open after the pointer leaves',()=>{
  const p=page();p.sidebar.fire('pointerenter');p.document.activeElement=p.panel;
  p.sidebar.fire('focusin',{target:p.panel});p.sidebar.fire('pointerleave',{relatedTarget:null});p.flush();
  assert.equal(p.expanded(),true);
  p.document.activeElement=null;p.sidebar.fire('focusout');assert.equal(p.expanded(),false);
});


test('always-visible mode survives outside clicks, pointer leave and page changes',()=>{
  const p=page(true,true,'pinned');assert.equal(p.expanded(),true);
  p.sidebar.fire('pointerleave',{relatedTarget:null});p.flush();p.fire('click',{target:{}});p.fire('page:changed');
  assert.equal(p.expanded(),true);assert.equal(p.toggle.attrs['aria-pressed'],'true');
  p.toggle.fire('click');assert.equal(p.storage['notebook-navigation'],'auto');assert.equal(p.expanded(),false);
});
test('the desktop toggle switches between saved modes, not transient hover visibility',()=>{
  const p=page();p.sidebar.fire('pointerenter');assert.equal(p.expanded(),true);
  p.toggle.fire('click');assert.equal(p.storage['notebook-navigation'],'pinned');
  p.sidebar.fire('pointerleave',{relatedTarget:null});p.flush();assert.equal(p.expanded(),true);
  p.toggle.fire('click');assert.equal(p.storage['notebook-navigation'],'auto');assert.equal(p.expanded(),false);
});
test('a phone can open and close the menu without overwriting the desktop preference',()=>{
  const p=page(false,false,'pinned');assert.equal(p.expanded(),false);
  p.toggle.fire('click');assert.equal(p.expanded(),true);p.fire('page:changed');assert.equal(p.expanded(),false);
  assert.equal(p.storage['notebook-navigation'],'pinned');
  p.media[0].matches=true;p.media[0].change();assert.equal(p.expanded(),true);
});
test('mode changes work with blocked storage and synchronize between tabs',()=>{
  const p=page(true,true,null,true);assert.equal(p.expanded(),true);
  p.toggle.fire('click');assert.equal(p.expanded(),false);
  const q=page();q.storage['notebook-navigation']='pinned';q.fire('storage',{key:'notebook-navigation'});
  assert.equal(q.expanded(),true);
});

test('clicking a desktop navigation link keeps the hovered menu open across page changes',()=>{
  const p=page();p.sidebar.fire('pointerenter');
  p.document.activeElement=p.panel;p.panel.matches=()=>false; // Pointer focus, not keyboard focus.
  p.fire('page:changed');assert.equal(p.expanded(),true);assert.equal(p.panel.inert,false);
  p.sidebar.fire('pointerleave',{relatedTarget:null});p.flush();
  assert.equal(p.expanded(),false);assert.equal(p.panel.inert,true);
});

test('keyboard navigation retains the focused menu across page changes',()=>{
  const p=page();p.document.activeElement=p.panel;p.sidebar.fire('focusin');
  p.fire('page:changed');assert.equal(p.expanded(),true);
  p.document.activeElement=null;p.sidebar.fire('focusout');assert.equal(p.expanded(),false);
});
