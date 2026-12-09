// Minimal DOM double: verifies application flow, not actual browser layout.
import assert from 'node:assert/strict';
class Node {
 constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this.listeners={};this.textContent='';this.className='';}
 append(...children){this.children.push(...children)}
 replaceChildren(...children){this.children=children}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,v){this.listeners[k]=v}
 focus(){} scrollIntoView(){}
 querySelector(){return null}
}
const nodes=Object.fromEntries(['main','nav','lang','langLabel','skip','footer'].map(id=>[id,new Node(id)]));
globalThis.document={createElement:t=>new Node(t),querySelector:s=>nodes[s.slice(1)],documentElement:new Node('html')};
globalThis.location={hash:'#home'};
globalThis.history={replaceState:(_,__,hash)=>{location.hash=hash}};
globalThis.localStorage={getItem:()=>null,setItem:()=>{}};
const events={};globalThis.window={addEventListener:(k,v)=>{events[k]=v},scrollTo:()=>{}};
const find=(n,fn)=>[...(fn(n)?[n]:[]),...n.children.filter(c=>c instanceof Node).flatMap(c=>find(c,fn))];
const cls=(n,c)=>n.className.split(' ').includes(c);
const route=hash=>{location.hash=hash;events.hashchange()};
await import('../app.js');
for(const lang of ['pt','en','es']){
 nodes.lang.listeners.change({target:{value:lang}});
 route('#home');assert.equal(nodes.nav.children.length,5);assert.equal(find(nodes.main,n=>cls(n,'project-card')).length,2);
 route('#project/rna-seq');assert.equal(find(nodes.main,n=>cls(n,'scientific-figure')).length,7);assert.equal(find(nodes.main,n=>cls(n,'result-blocks')).length,1);
 assert.equal(find(nodes.main,n=>n.href?.includes('RELATORIO_FINAL.html')).length,1);
 route('#project/rna-seq-deconvolucao');assert.equal(find(nodes.main,n=>cls(n,'scientific-figure')).length,0);assert.ok(find(nodes.main,n=>cls(n,'detail-block')).length>=4);
 route('#projects?area=neuroscience');assert.equal(find(nodes.main,n=>cls(n,'project-card')).length,2);
 route('#projects?area=data-science');assert.equal(find(nodes.main,n=>cls(n,'project-card')).length,1);
 route('#project/analise-de-salarios');assert.equal(find(nodes.main,n=>cls(n,'scientific-figure')).length,3);
 assert.equal(find(nodes.main,n=>n.href?.includes('imersaodedadossalarios.streamlit.app')).length,1);
 assert.equal(find(nodes.main,n=>n.href?.includes('/blob/main/')&&n.href?.endsWith('.csv')).length,2);
 assert.ok(find(nodes.main,n=>n.tagName==='img'&&n.alt).length>=3);
 route('#projects?tags=rna-seq,deconvolution');assert.equal(find(nodes.main,n=>cls(n,'project-card')).length,1);
 route('#skills');assert.ok(find(nodes.main,n=>n.textContent==='DESeq2').length>0);
 route('#articles');assert.equal(find(nodes.main,n=>cls(n,'project-card')).length,0);
}
console.log('OK: navegação, 3 idiomas, filtros, figuras intercaladas e projeto legado (DOM simulado).');
