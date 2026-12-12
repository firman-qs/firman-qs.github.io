const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const PageCache=require('../static/js/page-cache.js');
const source=fs.readFileSync('static/js/loading.js','utf8');
const flush=async()=>{for(let i=0;i<60;i++) await Promise.resolve();};
function site(){
  const events={},classes=new Set(),requests=[],timers=new Map();let timer=0,typesets=0,current,offline=false;
  const url=new URL('https://example.test/');
  function page(path,version='1',math=false){
    const main={dataset:{pageVersion:version},isConnected:false,querySelectorAll:()=>[],setAttribute(){},removeAttribute(){},replaceWith(next){this.isConnected=false;next.isConnected=true;current=next;}};
    return {main,title:path,documentElement:{lang:'en'},body:{className:path==='/'?'home-page':''},querySelector:s=>s==='body > main'||s==='main'?main:s==='#MathJax-script'&&math?{getAttribute:()=>'/mathjax.js'}:null,querySelectorAll:()=>[]};
  }
  const pages={'/':page('/'),'/post/':page('/post/','1',true),'/other/':page('/other/')};
  current=pages['/'].main;current.isConnected=true;
  const document={
    title:'Home',documentElement:{lang:'en',classList:{add:(...c)=>c.forEach(x=>classes.add(x)),remove:(...c)=>c.forEach(x=>classes.delete(x))}},
    body:{className:'home-page'},head:{append(){}},fonts:{ready:Promise.resolve()},
    querySelector:s=>s==='body > main'||s==='main'?current:null,querySelectorAll:()=>[],
    addEventListener:(type,f)=>(events[type]??=[]).push(f),dispatchEvent:e=>(events[e.type]||[]).forEach(f=>f(e)),getElementById:()=>null,
  };
  const history={state:{},replaceState(state,_,href){this.state=state;url.href=href;},pushState(state,_,href){this.state=state;url.href=href;}};
  const window={NotebookPageCache:PageCache,MathJax:{startup:{promise:Promise.resolve()},typesetPromise:async()=>{typesets++;},typesetClear(){}},
    clearTimeout:id=>timers.delete(id),scrollTo(){},addEventListener:(type,f)=>(events[type]??=[]).push(f),
  };
  url.assign=href=>{throw Error('Unexpected full navigation: '+href);};
  vm.runInNewContext(source,{window,document,location:url,history,URL,AbortController,DOMParser:class{parseFromString(path){return pages[path];}},
    scrollX:0,scrollY:0,innerHeight:900,Event:class{constructor(type){this.type=type;}},
    setTimeout:(f,ms)=>{timers.set(++timer,{f,ms});return timer;},clearTimeout:id=>timers.delete(id),
    fetch:async path=>{requests.push(path);if(offline) throw Error('Offline');return {ok:true,headers:{get:()=> 'text/html'},text:async()=>path};},
  });
  return {classes,requests,pages,goOffline:()=>offline=true,typesets:()=>typesets,current:()=>current,url,
    click(path,extra={}){let prevented=false;const e={button:0,target:{closest:()=>({href:new URL(path,url).href,target:'',hasAttribute:()=>false})},preventDefault(){prevented=true;},...extra};(events.click||[]).forEach(f=>f(e));return prevented;},
    changePost(){pages['/post/']=page('/post/','2',true);},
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
