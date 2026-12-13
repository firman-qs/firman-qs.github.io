const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const source=fs.readFileSync('static/js/typography.js','utf8');
function page(saved, math=false, blocked=false){
  const storage={'notebook-typography':saved},events=[],listeners={},loads=[],fontLoads=[];
  const root={dataset:{}};
  class DefaultFont {static NAME='MathJaxNewcm';static dynamicExtensions=new Map();}
  class EulerFont {static NAME='MathJaxModern';static dynamicExtensions=new Map();}
  class Output {
    constructor(options={}){this.options=options;this.name='CHTML';this.font={constructor:options.fontData||DefaultFont};}
    setAdaptor(){}
  }
  const original=new Output();let renders=0;
  const doc={math:[{root:{}}],outputJax:original,adaptor:{},menu:{jax:{CHTML:original}},rerenderPromise:async()=>{renders++;}};
  const mj={startup:{promise:Promise.resolve(),document:doc,output:original},config:{output:{},chtml:{},loader:{paths:{}}},
    _:{output:{fonts:{'mathjax-modern':{chtml_ts:{EulerFont}},'mathjax-newcm':{chtml_ts:{DefaultFont}}}},core:{MathItem:{STATE:{METRICS:110}}}},
    loader:{load:async path=>{
      loads.push(path);
      if(path.includes('euler-extension')){
        assert.equal(doc.outputJax,null,'extension installation must not mutate the original output');
        EulerFont.dynamicExtensions.set('mathjax-euler',{});
      }
    }},
  };
  const buttons=['current','iwona'].map(style=>({dataset:{typographyValue:style},setAttribute(){}}));
  const status={textContent:''},window={addEventListener:(k,f)=>listeners[k]=f};
  if(math) window.MathJax=mj;
  vm.runInNewContext(source,{window,Event:class{constructor(type){this.type=type;}},
    document:{documentElement:root,querySelectorAll:()=>buttons,querySelector:()=>status,getElementById:()=>({close(){}}),
      fonts:{load:async font=>fontLoads.push(font)},dispatchEvent:e=>events.push(e.type),addEventListener(){}},
    localStorage:{getItem:k=>{if(blocked)throw Error();return storage[k]??null;},setItem:(k,v)=>{if(blocked)throw Error();storage[k]=v;}},
  });
  return {api:window.NotebookTypography,root,storage,events,loads,fontLoads,mj,doc,original,DefaultFont,renders:()=>renders,status};
}
test('the default and saved typography apply before the first paint',()=>{
  assert.equal(page().root.dataset.typography,'current');
  assert.equal(page('invalid').root.dataset.typography,'current');
  const p=page('iwona');assert.equal(p.root.dataset.typography,'iwona');
  const config=p.api.configure({tex:{},loader:{}});
  assert.equal(config.startup.typeset,false); // Initialize Euler before the first typeset.
  assert.equal(config.output.font,'mathjax-newcm'); // Keep an untouched original renderer.
});
test('selection persists independently from colour theme and works with blocked storage',async()=>{
  const p=page();await p.api.select('iwona');
  assert.equal(p.storage['notebook-typography'],'iwona');assert.equal(p.fontLoads.length,4);
  assert.deepEqual(p.events,['typography:changing','typography:changed']);
  const blocked=page(null,false,true);await blocked.api.select('iwona');
  assert.equal(blocked.root.dataset.typography,'iwona');assert.equal(blocked.status.textContent,'');
});
test('Euler has its own metrics and original output restores without a document reload',async()=>{
  const p=page('current',true);await p.api.select('iwona');
  const euler=p.doc.outputJax;
  assert.notEqual(euler,p.original);assert.equal(euler.font.constructor.NAME,'MathJaxModern');
  assert.equal(euler.options.mtextFont,'Iwona');assert.equal(p.DefaultFont.dynamicExtensions.size,0);
  const requests=p.loads.length;
  await p.api.select('current');assert.equal(p.doc.outputJax,p.original);
  await p.api.select('iwona');assert.equal(p.doc.outputJax,euler);
  assert.equal(p.loads.length,requests);assert.equal(p.renders(),3);
});
test('saved Euler selection initializes the correct renderer when math loads later',async()=>{
  const p=page('iwona',true);await p.api.ensureMath();
  assert.equal(p.doc.outputJax.font.constructor.NAME,'MathJaxModern');
  const requests=p.loads.length;await p.api.ensureMath();assert.equal(p.loads.length,requests);
});


test('saved Euler is installed without rerendering uncompiled math',async()=>{
  const p=page('iwona',true);p.doc.math=[];
  await p.api.ensureMath();
  assert.equal(p.doc.outputJax.font.constructor.NAME,'MathJaxModern');
  assert.equal(p.renders(),0);
  p.doc.math=[{root:{}}];
  await p.api.select('current');assert.equal(p.renders(),1);
});
