const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const PageCache=require('../static/js/page-cache.js');
const source=fs.readFileSync('static/js/loading.js','utf8');
const flush=async()=>{for(let i=0;i<60;i++) await Promise.resolve();};
function site(options={}){
  const events={},classes=new Set(),requests=[],timers=new Map();let timer=0,typesets=0,current,offline=false,releaseMath;
  const url=new URL('https://example.test/');
  function page(path,version='1',math=false){
    const main={dataset:{pageVersion:version},isConnected:false,querySelectorAll:()=>[],getBoundingClientRect:()=>({width:1100}),setAttribute(){},removeAttribute(){},replaceWith(next){this.isConnected=false;next.isConnected=true;current=next;}};
    return {main,title:path,documentElement:{lang:'en'},body:{className:path==='/'?'home-page':''},querySelector:s=>s==='body > main'||s==='main'?main:s==='#MathJax-script'&&math?{getAttribute:()=>'/mathjax.js'}:null,querySelectorAll:()=>[]};
  }
  const pages={'/':page('/'),'/post/':page('/post/','1',true),'/other/':page('/other/')};
  current=pages['/'].main;current.isConnected=true;
  const document={
    title:'Home',documentElement:{lang:'en',classList:{add:(...c)=>c.forEach(x=>classes.add(x)),remove:(...c)=>c.forEach(x=>classes.delete(x))}},
    body:{className:'home-page',append(stage){stage.child.isConnected=true;}},head:{append(){}},fonts:{ready:Promise.resolve()},
    createElement:()=>({style:{},setAttribute(){},append(child){this.child=child;},remove(){this.child.isConnected=false;}}),
    querySelector:s=>s==='body > main'||s==='main'?current:null,querySelectorAll:()=>[],
    addEventListener:(type,f)=>(events[type]??=[]).push(f),dispatchEvent:e=>(events[e.type]||[]).forEach(f=>f(e)),getElementById:()=>null,
  };
  const history={state:{},replaceState(state,_,href){this.state=state;url.href=href;},pushState(state,_,href){this.state=state;url.href=href;}};
  const window={NotebookPageCache:PageCache,MathJax:{startup:{promise:Promise.resolve()},typesetPromise:async()=>{typesets++;if(options.slowMath) await new Promise(resolve=>{releaseMath=resolve;});},typesetClear(){}},
    clearTimeout:id=>timers.delete(id),scrollTo(){},addEventListener:(type,f)=>(events[type]??=[]).push(f),
  };
  url.assign=href=>{throw Error('Unexpected full navigation: '+href);};
  vm.runInNewContext(source,{window,document,location:url,history,URL,AbortController,DOMParser:class{parseFromString(path){return pages[path];}},
    navigator:{connection:options.connection},scrollX:0,scrollY:0,innerHeight:900,Event:class{constructor(type){this.type=type;}},
    setTimeout:(f,ms)=>{timers.set(++timer,{f,ms});return timer;},clearTimeout:id=>timers.delete(id),
    fetch:async path=>{requests.push(path);if(offline) throw Error('Offline');return {ok:true,headers:{get:()=> 'text/html'},text:async()=>path};},
  });
  return {classes,requests,pages,goOffline:()=>offline=true,finishMath:()=>releaseMath?.(),hover(path){(events.pointerover||[]).forEach(f=>f({target:{closest:()=>({href:new URL(path,url).href,hasAttribute:()=>false})}}));},typesets:()=>typesets,current:()=>current,url,
    click(path,extra={}){let prevented=false;const e={button:0,target:{closest:()=>({href:new URL(path,url).href,target:'',hasAttribute:()=>false})},preventDefault(){prevented=true;},...extra};(events.click||[]).forEach(f=>f(e));return prevented;},
    changePost(){pages['/post/']=page('/post/','2',true);},
    backTo(path){url.href=new URL(path,url).href;(events.popstate||[]).forEach(f=>f({state:{notebookScroll:[0,0]}}));},
  };
}
test('prepared pages reuse their DOM and equations without re-typesetting',async()=>{
  const s=site();await flush();assert.equal(s.classes.has('page-preparing'),false);
  assert.equal(s.click('/post/'),true);await flush();
  const prepared=s.current();assert.equal(s.typesets(),1);
  s.click('/other/');await flush();s.click('/post/');await flush();
  assert.equal(s.current(),prepared);assert.equal(s.typesets(),1);
  assert.equal(s.classes.has('page-preparing'),false);
  assert.equal(s.requests.filter(p=>p==='/post/').length,2); // Background freshness check.
});
test('a changed page is replaced and typeset again after cache revalidation',async()=>{
  const s=site();await flush();s.click('/post/');await flush();const old=s.current();
  s.click('/other/');await flush();s.changePost();s.click('/post/');await flush();
  assert.notEqual(s.current(),old);assert.equal(s.current().dataset.pageVersion,'2');assert.equal(s.typesets(),2);
});
test('modified clicks, anchors, downloads and external URLs stay native',async()=>{
  const s=site();await flush();
  assert.equal(s.click('#section'),false);assert.equal(s.click('/post/',{ctrlKey:true}),false);
  assert.equal(s.click('https://another.test/post/'),false);assert.equal(s.click('/paper.pdf'),false);
  assert.equal(s.requests.length,0);
});
test('bounded page cache evicts least recently used entries and disposes replaced versions',()=>{
  const disposed=[];const cache=new PageCache(2,p=>disposed.push(p));
  cache.set('a',1);cache.set('b',2);assert.equal(cache.get('a'),1);cache.set('c',3);
  assert.equal(cache.get('b'),undefined);assert.deepEqual(disposed,[2]);
  cache.set('a',4);assert.deepEqual(disposed,[2,1]);assert.equal(cache.get('a'),4);
});

test('cached content remains readable if background revalidation is offline',async()=>{
  const s=site();await flush();s.click('/post/');await flush();const prepared=s.current();
  s.click('/other/');await flush();s.goOffline();s.click('/post/');await flush();
  assert.equal(s.current(),prepared);assert.equal(s.typesets(),1);
  assert.equal(s.classes.has('page-preparing'),false);
});


test('the old article remains visible until incoming equations are ready',async()=>{
  const s=site({slowMath:true});await flush();const old=s.current();
  s.click('/post/');await flush();
  assert.equal(s.current(),old);assert.equal(old.isConnected,true);
  assert.equal(s.classes.has('page-preparing'),false);
  s.finishMath();await flush();
  assert.equal(s.current(),s.pages['/post/'].main);
  assert.equal(s.classes.has('page-fetching'),false);
});

test('a superseded equation render cannot replace the newer page',async()=>{
  const s=site({slowMath:true});await flush();
  s.click('/post/');await flush();s.click('/other/');await flush();
  const latest=s.current();assert.equal(latest,s.pages['/other/'].main);
  s.finishMath();await flush();assert.equal(s.current(),latest);
});

test('hover prefetch is reused on click without typesetting speculatively',async()=>{
  const s=site();await flush();s.hover('/post/');await flush();
  assert.equal(s.typesets(),0);assert.equal(s.requests.length,1);
  s.click('/post/');await flush();
  assert.equal(s.requests.length,1);assert.equal(s.typesets(),1);
});

test('data-saving connections never prefetch on hover',async()=>{
  const s=site({connection:{saveData:true}});await flush();s.hover('/post/');await flush();
  assert.equal(s.requests.length,0);
  s.click('/post/');await flush();assert.equal(s.requests.length,1);
});


test('returning to the current page cancels an unfinished navigation',async()=>{
  const s=site({slowMath:true});await flush();const home=s.current();
  s.click('/post/');await flush();assert.equal(s.click('/'),true);await flush();
  s.finishMath();await flush();assert.equal(s.current(),home);assert.equal(s.url.pathname,'/');
});

test('Back during preparation cannot be overwritten by the abandoned page',async()=>{
  const s=site({slowMath:true});await flush();const home=s.current();
  s.click('/post/');await flush();s.backTo('/');s.finishMath();await flush();
  assert.equal(s.current(),home);assert.equal(s.url.pathname,'/');
  assert.equal(s.classes.has('page-fetching'),false);
});
