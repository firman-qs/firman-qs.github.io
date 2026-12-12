const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('static/js/loading.js', 'utf8');
const flush = async () => {for (let i=0; i<16; i++) await Promise.resolve();};
function page(reduced=false) {
  const timers=new Map(), imageListeners={}, domListeners={}, windowListeners={}, events=[], ripples=[], navigations=[];
  const classes=new Set(['page-preparing']), mainClasses=new Set();
  let id=0, finishMath, finishDecode;
  const main={busy:false, classList:{add:c=>mainClasses.add(c)}, setAttribute(){this.busy=true;}, removeAttribute(){this.busy=false;}};
  const image={complete:false, loading:'eager', decode:()=>new Promise(resolve=>finishDecode=resolve), addEventListener(k,f){imageListeners[k]=f;}};
  const lazy={complete:false,loading:'lazy',getBoundingClientRect:()=>({top:2000}),addEventListener(){throw Error('offscreen image must not delay preparation');}};
  const window={
    innerHeight:900, location:new URL('https://example.test/'), matchMedia:()=>({matches:reduced}),
    MathJax:{startup:{promise:new Promise(resolve=>finishMath=resolve)}},
    setTimeout(f,ms){timers.set(++id,{f,ms});return id;}, clearTimeout:id=>timers.delete(id),
    addEventListener:(k,f)=>windowListeners[k]=f,
  };
  window.location.assign = href => navigations.push(href);
  vm.runInNewContext(source,{window,URL,requestAnimationFrame:f=>f(),Event:class{constructor(type){this.type=type;}},document:{
    documentElement:{classList:{add:c=>classes.add(c),remove:c=>classes.delete(c)}},
    querySelector:s=>s==='.page-loading'?{}:main,
    querySelectorAll:()=>[image,lazy],getElementById:()=>({}),
    fonts:{ready:Promise.resolve()},dispatchEvent:event=>events.push(event.type),
    addEventListener:(k,f)=>domListeners[k]=f,
    body:{append:r=>ripples.push(r)},
    createElement:()=>({style:{},listeners:{},setAttribute(){},addEventListener(k,f){(this.listeners[k]??=[]).push(f);},remove(){}}),
  }});
  return {main,classes,mainClasses,timers,events,ripples,navigations,finishMath,
    imageReady:()=>imageListeners.load(),decodeReady:()=>finishDecode(),
    expire:ms=>[...timers.values()].find(t=>t.ms===ms)?.f(),
    click(path,extra={}){let prevented=false;domListeners.click({preventDefault(){prevented=true;},button:0,detail:1,clientX:30,clientY:40,target:{closest:()=>({href:new URL(path,window.location).href,target:'',hasAttribute:()=>false,getBoundingClientRect:()=>({left:10,top:10,width:40,height:20})})},...extra});return prevented;},
    restore:()=>windowListeners.pageshow({persisted:true}),
  };
}
test('content preparation waits for math and decoded images before entrance',async()=>{
  const p=page(); assert.ok(p.classes.has('page-preparing'));assert.equal(p.main.busy,true);
  p.finishMath();p.imageReady();await flush();
  assert.ok(p.classes.has('page-preparing'));assert.equal(p.mainClasses.size,0);
  p.decodeReady();await flush();
  assert.equal(p.classes.has('page-preparing'),false);assert.equal(p.main.inert,false);
  assert.ok(p.mainClasses.has('page-arriving'));assert.deepEqual(p.events,['page:ready']);
});
test('failed resources cannot trap the reader, and late completion reveals only once',async()=>{
  const p=page();p.expire(15000);
  assert.equal(p.classes.has('page-preparing'),false);assert.equal(p.main.inert,false);
  p.finishMath();p.imageReady();await flush();p.decodeReady();await flush();
  assert.deepEqual(p.events,['page:ready']);
});
test('page links navigate natively without any animation delay',()=>{
  const p=page();p.expire(15000);
  assert.equal(p.click('#section'),false);
  assert.equal(p.classes.has('page-preparing'),false);
  assert.equal(p.click('/posts/example/',{ctrlKey:true}),false);
  assert.equal(p.classes.has('page-preparing'),false);
  assert.equal(p.click('/posts/example/'),false);
  assert.ok(p.classes.has('page-preparing'));
  assert.equal(p.ripples.length,0);
  assert.equal(p.navigations.length,0); // Native default action handles navigation.
  assert.ok([...p.timers.values()].every(t=>t.ms===15000));
  p.restore();assert.equal(p.classes.has('page-preparing'),false);
});
test('reduced motion skips the page entrance',()=>{
  const p=page(true);p.expire(15000);
  assert.equal(p.mainClasses.size,0);
});
