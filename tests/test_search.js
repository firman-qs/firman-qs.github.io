const {test}=require('node:test');
const assert=require('node:assert/strict');
const {prepare,search,normalize}=require('../themes/fieldnotes/assets/fieldnotes/search-engine.js');
const index=prepare([
  {title:'Fibonacci and Golden-Section Search',kind:'Post',text:'A unimodal objective function.',url:'/fibonacci/'},
  {title:'What Do Maxwell’s Equations Mean?',kind:'Post',text:'Ampère and Gauss.',url:'/maxwell/'},
  {title:'Steepest Descent and Conjugate Gradients',kind:'Post',text:'Julia implementation.',url:'/descent/'},
  {title:'Ferron',kind:'Project & publication',text:'Electromagnetic inversion written in Rust.',url:'/projects/#ferron'},
  {title:'A diary',kind:'Post',text:'I read about Fibonacci search and Maxwell equations.',url:'/diary/'},
]);
test('misspellings and adjacent transpositions find the intended title',()=>{
  assert.equal(search(index,'fibonaci')[0].url,'/fibonacci/');
  assert.equal(search(index,'maxewll')[0].url,'/maxwell/');
  assert.equal(search(index,'steepst desent')[0].url,'/descent/');
});
test('title matches outrank body matches and every query word must match',()=>{
  assert.equal(search(index,'Fibonacci search')[0].url,'/fibonacci/');
  assert.equal(search(index,'electromagnetic Rust')[0].url,'/projects/#ferron');
  assert.deepEqual(search(index,'Fibonacci nonexistent'),[]);
});
test('accents and punctuation normalize; empty and unmatched queries remain empty',()=>{
  assert.equal(normalize('  AMPÈRE’s Law! '),'ampere s law');
  assert.equal(search(index,'ampere')[0].url,'/maxwell/');
  assert.deepEqual(search(index,'   '),[]);
  assert.deepEqual(search(index,'qwertyxyz'),[]);
  assert.equal(search(index,'post',2).length,2);
});
test('matching spans preserve original accents and highlight fuzzy titles',()=>{
  const {parts}=require('../themes/fieldnotes/assets/fieldnotes/search-engine.js');
  const text='Ampère’s law and Maxwell’s equations';
  const marked=parts(text,'ampere maxewll',true);
  assert.equal(marked.map(p=>p.text).join(''),text);
  assert.deepEqual(marked.filter(p=>p.matched).map(p=>p.text),['Ampère','Maxwell']);
  assert.deepEqual(parts('Fibonacci search','fibonaci',true).filter(p=>p.matched).map(p=>p.text),['Fibonacci']);
});
test('result excerpts show the matching passage instead of an unrelated description',()=>{
  const {excerpt,parts}=require('../themes/fieldnotes/assets/fieldnotes/search-engine.js');
  const entry={description:'A short introduction to optimization.',text:'Some introductory material. '.repeat(40)+'The Julia implementation follows the recurrence and reuses a function evaluation. '+'Further explanation. '.repeat(20)};
  const snippet=excerpt(entry,'julia');
  assert.ok(snippet.includes('Julia'));
  assert.ok(snippet.startsWith('…'));
  assert.ok(snippet.length<=177);
  assert.equal(parts(snippet,'julia').filter(p=>p.matched)[0].text,'Julia');
  const literal='<script>alert(1)</script>';
  assert.equal(parts(literal,'script').map(p=>p.text).join(''),literal);
});
