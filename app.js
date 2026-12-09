import {projects} from './projects.js';
import {profile} from './content/profile.js';
import {categories,labels} from './content/taxonomy.js';
import {ui} from './content/i18n.js';
const $=s=>document.querySelector(s), main=$('#main');
let lang='pt'; try { const saved=localStorage.getItem('portfolio-language'); if(Object.hasOwn(ui,saved))lang=saved; }catch{}
const tr=k=>ui[lang][k]??ui.pt[k]??k;
const loc=v=>typeof v==='object'&&v!==null?(v[lang]??v.pt??''):v??'';
const label=k=>loc(labels[k])||k;
const unique=a=>[...new Set(a)];
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const append=(n,...children)=>{n.append(...children.filter(Boolean));return n};
const route=(path,params={})=>`#${path}${Object.keys(params).length?'?'+new URLSearchParams(params):''}`;
const link=(text,href,cls='')=>{const a=el('a',cls,text);a.href=href;return a};
const btn=(text,fn,cls='')=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b};
const localImage=path=>typeof path==='string'&&/^(assets|projectContent)\/[a-zA-Z0-9_./-]+\.(svg|png|jpg|jpeg|webp|avif)$/.test(path)&&!path.split('/').includes('..');
const image=(path,cls='')=>{const img=el('img',cls);img.alt='';if(localImage(path))img.src=path;img.loading='lazy';return img};
const safeURL=(raw,kind)=>{if(typeof raw!=='string'||!raw.trim())return null;if(kind==='email')return /^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/.test(raw)?'mailto:'+raw:null;if(kind==='cv'&&/^assets\/[\w.-]+\.pdf$/i.test(raw))return raw;try{let u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null}catch{return null}};
const outbound=(text,raw,kind)=>{const url=safeURL(raw,kind);if(!url)return el('span','disabled-link',`${text} · ${tr('pendingLink')}`);const a=link(text+' ↗',url,'button secondary');if(url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}return a};
const projectLinks=(value,key)=>Array.isArray(value)?value.map(item=>outbound(loc(item.label),item.url)):value?[outbound(tr(key),value)]:[];
const chips=(values,filter=false,base='projects')=>append(el('div','chips'),...unique(values||[]).map(k=>filter?link(label(k),route(base,{tags:k}),'chip'):el('span','chip',label(k))));
const heading=(title,sub,eyebrow)=>append(el('div','section-heading'),eyebrow?el('p','eyebrow',eyebrow):null,el('h1','',title),sub?el('p','muted',sub):null);
const section=(title,sub,action)=>append(el('div','section-title'),append(el('div'),el('h2','',title),sub?el('p','muted',sub):null),action);
const itemTags=p=>unique([...(p.categories||[]),...(p.topics||[]),...(p.tags||[]),...(p.technologies||[])]);
function projectCard(p){const a=link('',route('project/'+encodeURIComponent(p.id)),'project-card');const cover=append(el('div','project-cover'),image(p.cover),el('span','cover-label',tr('illustration')),p.featured?el('span','featured-label',tr('featuredLabel')):null);const body=append(el('div','project-body'),append(el('div','project-kicker'),...(p.categories||[]).map(k=>append(el('span','category-marker category-'+k),el('span','category-dot'),el('span','',label(k))))),el('h3','',loc(p.title)),el('p','muted',loc(p.summary)),chips((p.tags||[]).slice(0,4)),el('span','card-action',tr('view')+' →'));return append(a,cover,body)}
function areaCard(c){const count=projects.filter(p=>p.categories.includes(c.id)).length;return append(link('',route('projects',{area:c.id}),'area-card'),image(c.image),append(el('div','area-overlay'),el('span','area-number',c.number+' /'),el('h3','',label(c.id)),el('span','area-count',`${count} ${tr(count===1?'project':'plural')}`),el('span','area-arrow','↗')))}
function home(){const hero=append(el('section','hero'),append(el('div','hero-copy'),el('p','eyebrow',tr('eyebrow')),el('h1','',profile.name),el('p','role',tr('role')),el('p','hero-intro',tr('intro')),append(el('div','actions'),link(tr('explore')+' →','#projects','button primary'),link(tr('about')+' ↗','#about','button secondary'))),append(el('div','hero-visual'),image('assets/hero.svg'),el('span','visual-note','01 / BIOLOGY × COMPUTATION')));const areas=append(el('section','section'),section(tr('browse'),tr('browseSub')),append(el('div','area-grid'),...categories.map(areaCard)));const featured=append(el('section','section'),section(tr('featured'),tr('featuredSub'),link(tr('allProjects')+' →','#projects','text-link')),append(el('div','project-grid'),...projects.filter(p=>p.featured).map(projectCard)));return append(el('div','page home'),hero,areas,featured)}
function catalog(params){const source=projects, base='projects';let area=params.get('area')||'',topic=params.get('topic')||'',selected=new Set((params.get('tags')||'').split(',').filter(Boolean)),q=params.get('q')||'';if(!categories.some(c=>c.id===area))area='';let cat=categories.find(c=>c.id===area);if(!cat?.topics.includes(topic))topic='';const root=append(el('div','page'),heading(tr('catalog'),tr('catalogSub'),'INDEX / 01'));const tabs=el('div','tabs');tabs.setAttribute('aria-label',tr('all'));const filters=el('div','filters');const top=el('div','filter-top');const search=el('input','search');search.type='search';search.placeholder=tr('search');search.setAttribute('aria-label',tr('search'));search.value=q;const topicSelect=el('select','topic-select');topicSelect.setAttribute('aria-label',tr('topic'));const tagPanel=el('div','filter-tags');const count=el('p','count');count.setAttribute('aria-live','polite');const grid=el('div','project-grid');const areaNote=el('div','area-note');
 function sync(){const p={};if(area)p.area=area;if(topic)p.topic=topic;if(selected.size)p.tags=[...selected].join(',');if(q)p.q=q;history.replaceState(null,'',route(base,p));}
 function updateResults(){const norm=s=>String(s).normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();let matches=source.filter(p=>{const tags=itemTags(p);const hay=norm([loc(p.title),loc(p.summary),...tags.map(label)].join(' '));return(!area||p.categories.includes(area))&&(!topic||(p.topics||[]).includes(topic))&&[...selected].every(t=>tags.includes(t))&&(!q||hay.includes(norm(q)))});matches.sort((a,b)=>Number(!!b.featured)-Number(!!a.featured));count.textContent=`${matches.length} ${tr('resultsCount')}`;grid.replaceChildren(...matches.map(projectCard));if(!matches.length)grid.append(append(el('div','empty'),el('p','eyebrow',tr('newSection')),el('h2','',!q&&!selected.size&&!topic?tr('emptyArea'):tr('empty'))));sync()}
 function drawFilters(){tabs.replaceChildren();for(const c of [{id:'',label:null},...categories]){const b=btn(c.id?label(c.id):tr('all'),()=>{area=c.id;topic='';drawFilters();updateResults();tabs.querySelector('[aria-pressed="true"]')?.focus()},'tab');b.setAttribute('aria-pressed',String(area===c.id));tabs.append(b)}cat=categories.find(c=>c.id===area);topicSelect.replaceChildren();for(const id of ['',...(cat?.topics||[])]){const option=el('option','',id?label(id):tr('allTopics'));option.value=id;topicSelect.append(option)}topicSelect.value=topic;topicSelect.disabled=!cat;const tagIds=unique([...Object.keys(labels),...source.flatMap(itemTags),...selected]);tagPanel.replaceChildren(...tagIds.map(id=>{const b=btn(label(id),()=>{selected.has(id)?selected.delete(id):selected.add(id);b.setAttribute('aria-pressed',String(selected.has(id)));updateResults()},'chip filter-chip');b.setAttribute('aria-pressed',String(selected.has(id)));return b}));areaNote.replaceChildren();if(cat){areaNote.append(image(cat.image),append(el('div'),el('p','eyebrow',cat.number+' / '+tr('topicsLabel')),el('h2','',label(cat.id)),chips(cat.topics,false)));areaNote.hidden=false}else areaNote.hidden=true}
 search.addEventListener('input',()=>{q=search.value;updateResults()});topicSelect.addEventListener('change',()=>{topic=topicSelect.value;updateResults()});append(top,search,topicSelect,btn(tr('clear'),()=>{area='';topic='';q='';search.value='';selected.clear();drawFilters();updateResults()},'button secondary'));const details=el('details','tag-details');details.open=selected.size>0;append(details,el('summary','',tr('filter')),el('p','muted',tr('filterHint')),tagPanel);append(filters,top,details);append(root,tabs,areaNote,filters,count,grid);drawFilters();updateResults();return root}

// Content is rendered as text nodes, never as arbitrary HTML.
function renderFigure(f){
 const img=image(f.src); img.alt=loc(f.alt);
 if(!localImage(f.src))return el('p','muted',loc(f.alt));
 const full=link('',f.src,'figure-image'); full.append(img);
 full.target='_blank'; full.rel='noopener noreferrer';
 full.setAttribute('aria-label',tr('openFigure')+': '+loc(f.alt));
 return append(el('figure','scientific-figure'),full,el('figcaption','muted',loc(f.caption)));
}
function renderResults(p){
 if(Array.isArray(p.resultBlocks)&&p.resultBlocks.length){
  const blocks=el('div','result-blocks');
  for(const b of p.resultBlocks){
   if(b.type==='heading') blocks.append(el('h3','',loc(b.text)));
   else if(b.type==='text') blocks.append(el('p','',loc(b.text)));
   else if(b.type==='note') blocks.append(el('p','scientific-note',loc(b.text)));
   else if(b.type==='figure') blocks.append(renderFigure(b));
  }
  return blocks;
 }
 const results=loc(p.results)||[];
 return results.length?append(el('ul'),...results.map(x=>el('li','',x))):el('p','muted',tr('pendingResults'));
}
function detail(id){
 const p=projects.find(p=>p.id===id);
 const root=append(el('div','page detail'),link('← '+tr('back'),'#projects','text-link'));
 if(!p)return append(root,heading(tr('notFound')));
 append(root,heading(loc(p.title),loc(p.summary),p.categories.map(label).join(' / ')),
  append(el('div','detail-cover'),image(p.cover),el('span','cover-label',tr('illustration'))),
  append(el('div','actions project-links'),outbound(tr('github'),p.github),...projectLinks(p.demo,'demo'),...projectLinks(p.report,'fullReport'),...projectLinks(p.dataset,'dataset')),
  append(el('section','detail-block'),el('h2','',tr('summary')),...((loc(p.body)||[loc(p.summary)]).map(x=>el('p','',x)))),
  p.methods?append(el('section','detail-block'),el('h2','',tr('methods')),...loc(p.methods).map(x=>el('p','',x))):null,
  append(el('section','detail-block'),el('h2','',tr('results')),renderResults(p)),
  p.conclusion?append(el('section','detail-block'),el('h2','',tr('conclusion')),...loc(p.conclusion).map(x=>el('p','',x))):null,
  append(el('section','detail-block'),el('h2','',tr('technologies')),p.technologies?.length?chips(p.technologies,true):el('p','muted',tr('pendingTech'))));

  // Figuras complementares após a conclusão
  if (p.figures?.length) {
    const figuresSection = append(
      el('section', 'detail-block'),
      el('h2', '',
        loc(p.figuresTitle) || tr('figures')
      ),

      p.figuresIntro
        ? el('p', '', loc(p.figuresIntro))
        : null
    );

    // Galeria em grade
    if (p.figuresLayout === 'grid') {
      const galleryEl = el(
        'div',
        'figure-gallery'
      );

      galleryEl.append(
        ...p.figures.map(renderFigure)
      );
      figuresSection.append(galleryEl);
    } else {
      // Exibição tradicional
      figuresSection.append(
        ...p.figures.map(renderFigure)
      );
    }
    root.append(figuresSection);
  }
 append(root,append(el('section','detail-block'),el('h2','',tr('related')),chips(itemTags(p),true)));
 return root;
}
function about(){return append(el('div','page narrow'),heading(tr('aboutTitle'),null,tr('about')),el('p','lead',tr('aboutBody')),append(el('div','section'),section(tr('browse')),append(el('div','area-grid'),...categories.map(areaCard))),link(tr('contact')+' →','#contact','button primary'))}
function skills(){const used=unique(projects.flatMap(p=>p.technologies||[]));return append(el('div','page narrow'),heading(tr('skills'),tr('skillsSub'),'TOOLKIT / 03'),append(el('section','detail-block'),el('h2','',tr('core')),chips(unique([...profile.skills,...used]),true)),append(el('section','detail-block'),el('h2','',tr('used')),used.length?chips(used,true):el('p','muted',tr('noSkills'))),append(el('section','detail-block learning'),el('h2','',tr('learning')),chips(profile.learning,true)))}
function contact(){return append(el('div','page narrow'),heading(tr('contactTitle'),tr('contactSub'),'CONNECT / 04'),append(el('div','contact-grid'),...Object.entries(profile.links).map(([k,v])=>outbound(({github:'GitHub',linkedin:'LinkedIn',lattes:'Lattes',email:tr('email'),cv:tr('cv')})[k],v,k))))}
function render(focus=false){const raw=location.hash==='#main'?'home':location.hash.slice(1)||'home';const [path,query='']=raw.split('?');const [page,id]=path.split('/');const params=new URLSearchParams(query);document.documentElement.lang=({pt:'pt-BR',en:'en',es:'es'})[lang];document.title=`${profile.name} — ${tr(page==='project'?'projects':page)}`;$('#lang').value=lang;$('#langLabel').textContent=tr('language');$('#skip').textContent=tr('skip');const nav=$('#nav');nav.setAttribute('aria-label',tr('menu'));nav.replaceChildren(...['home','about','projects','skills','contact'].map(k=>{const a=link(tr(k),'#'+k);if(page===k||page==='project'&&k==='projects')a.setAttribute('aria-current','page');return a}));let content;switch(page){case'home':content=home();break;case'about':content=about();break;case'projects':content=catalog(params);break;case'project':{let decoded='';try{decoded=decodeURIComponent(id||'')}catch{}content=detail(decoded);break}case'skills':content=skills();break;case'contact':content=contact();break;default:content=append(el('div','page'),heading(tr('notFound')),link(tr('home'),'#home','button primary'))}main.replaceChildren(content);$('#footer').replaceChildren(append(el('div','footer-inner'),append(el('div'),el('strong','',profile.name),el('p','muted',tr('footer'))),append(el('div','footer-links'),link(tr('projects'),'#projects'),link(tr('contact'),'#contact'))));if(focus){window.scrollTo(0,0);main.focus({preventScroll:true})}}
$('#lang').addEventListener('change',e=>{if(!Object.hasOwn(ui,e.target.value))return;lang=e.target.value;try{localStorage.setItem('portfolio-language',lang)}catch{}render()});$('#skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()});window.addEventListener('hashchange',()=>render(true));render();
