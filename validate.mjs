import assert from 'node:assert/strict';
import {existsSync,readFileSync,readdirSync} from 'node:fs';
import {projects} from './projects.js';
import {profile} from './content/profile.js';
import {categories,labels} from './content/taxonomy.js';
import {ui} from './content/i18n.js';
const languages=['pt','en','es'];
const nonempty=s=>typeof s==='string'&&s.trim().length>0;
const tr=(v,arr=false,where='')=>{for(const l of languages)assert.ok(arr?Array.isArray(v?.[l])&&v[l].every(nonempty):nonempty(v?.[l]),`${where}: tradução inválida/ausente (${l})`)};
const ids=new Set(categories.map(c=>c.id));
const tags=(values,where='')=>{assert.ok(Array.isArray(values),where);for(const t of values)assert.ok(Object.hasOwn(labels,t),`${where}: tag desconhecida ${t}`)};
const asset=path=>assert.ok(typeof path==='string'&&/^(assets|projectContent)\/[a-zA-Z0-9_./-]+\.(svg|png|jpg|jpeg|webp|avif)$/.test(path)&&!path.split('/').includes('..')&&existsSync(new URL(path,import.meta.url)),`Imagem inválida/ausente: ${path}`);
const url=value=>{if(value!==undefined&&value!==''){assert.equal(typeof value,'string');const u=new URL(value);assert.equal(u.protocol,'https:');assert.ok(!u.username&&!u.password)}};
for(const l of languages){assert.deepEqual(Object.keys(ui[l]).sort(),Object.keys(ui.pt).sort());for(const v of Object.values(ui[l]))assert.ok(nonempty(v))}
for(const c of categories){tr(c.label);tags(c.topics);asset(c.image)}
for(const t of Object.values(labels))tr(t);
const seen=new Set();let blocks=0,figures=0;
const figure=f=>{asset(f.src);tr(f.alt);tr(f.caption);figures++};
for(const p of projects){
 assert.match(p.id,/^[a-z0-9-]+$/);assert.ok(!seen.has(p.id),`ID duplicado: ${p.id}`);seen.add(p.id);
 tr(p.title,false,p.id);tr(p.summary,false,p.id);
 for(const field of ['body','methods','conclusion','results'])if(p[field]!==undefined)tr(p[field],true,`${p.id}.${field}`);
 assert.ok(Array.isArray(p.categories)&&p.categories.length&&p.categories.every(c=>ids.has(c)),p.id);
 for(const field of ['topics','tags','technologies'])tags(p[field]||[],`${p.id}.${field}`);
 for(const t of p.topics||[])assert.ok(categories.some(c=>p.categories.includes(c.id)&&c.topics.includes(t)),`Subcategoria não relacionada: ${t}`);
 assert.equal(typeof p.featured,'boolean');asset(p.cover);url(p.github);url(p.demo);for(const field of ['report','dataset']){const value=p[field];if(Array.isArray(value)){for(const item of value){tr(item.label,false,`${p.id}.${field}`);assert.ok(nonempty(item.url));url(item.url)}}else url(value);}
 if(p.resultBlocks!==undefined){assert.ok(Array.isArray(p.resultBlocks),p.id);for(const b of p.resultBlocks){assert.ok(['heading','text','note','figure'].includes(b.type),`Bloco inválido: ${p.id}`);blocks++;if(b.type==='figure')figure(b);else tr(b.text,false,p.id)}}
 if(p.figures!==undefined){assert.ok(Array.isArray(p.figures));for(const f of p.figures)figure(f)}
}
// Detect forgotten imports in projects.js (one data.js per project folder).
const registered=readFileSync(new URL('./projects.js',import.meta.url),'utf8');
function checkRegistered(dir){
 for(const entry of readdirSync(new URL(dir,import.meta.url),{withFileTypes:true})){
  const path=dir+entry.name;
  if(entry.isDirectory())checkRegistered(path+'/');
  else if(entry.name==='data.js')assert.ok(registered.includes(path),`Projeto não registrado: ${path}`);
 }
}
checkRegistered('./projectContent/');
tags(profile.skills);tags(profile.learning);for(const k of ['github','linkedin','lattes'])url(profile.links[k]);if(profile.links.cv&&!/^assets\/[\w.-]+\.pdf$/i.test(profile.links.cv))url(profile.links.cv);if(profile.links.cv?.startsWith('assets/'))assert.ok(existsSync(new URL(profile.links.cv,import.meta.url)));if(profile.links.email)assert.match(profile.links.email,/^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/);
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');assert.ok(html.includes("connect-src 'none'"));assert.ok(!html.includes('https://'));
console.log(`OK: ${projects.length} projetos, ${categories.length} áreas, 3 idiomas, ${blocks} blocos, ${figures} figuras, taxonomia, links e arquivos validados.`);
