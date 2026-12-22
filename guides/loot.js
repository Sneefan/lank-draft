/* Loot in the guides: the rows, who an item is for, BiS, and the tooltip.
   ------------------------------------------------------------------
   A guide lists only ids: loot:{n:[35570,...],h:[37177,[id,L('villkor','condition')],...]}, n = normal or 10-player, h = heroic or 25-player. lootn on a stop = another heading on the loot page.
   The facts come from guides/items.js, which tools/guide-items.py writes. Item texts are in English, as in the game.
   c is what the reader has chosen: {X (helpers from the site),base,role,cls,mode} */
(function(){
'use strict';
const VER=(document.currentScript&&new URL(document.currentScript.src).searchParams.get('v'))||'1';
let state='',C=null;
const DB=()=>window.LankItems;
/* the class guides bring their own items, so that they do not need all of items.js */
const get=id=>DB()&&DB().items[id]||LankClasses.item(id);
const setOf=id=>DB()&&DB().sets[id]||LankClasses.set(id);
const Q=['q0','q1','q2','ra','ep','q5'];
const SOCK={r:'Red Socket',y:'Yellow Socket',b:'Blue Socket',m:'Meta Socket'};
const cl=id=>C.X.classes.find(k=>k.id===id);
const split=k=>[k.replace(/\d$/,''),+k.slice(-1)];
const norm=e=>Array.isArray(e)?e:[e];

/* ---------- who is it for ---------- */
const anyRole=()=>!C.role||C.role==='A';
const fits=id=>{const f=get(id).f;return C.cls?f[C.cls]!==undefined&&(anyRole()||f[C.cls].includes(C.role)):anyRole()||Object.values(f).some(r=>r.includes(C.role))};
/* the BiS specs of an item that match the choice; a tier token counts for the piece it becomes */
function bis(id,key,every){
  const it=get(id),l=(it.tk?it.tk.flatMap(x=>(get(x).bis||{})[key]||[]):(it.bis||{})[key]||[]);
  return [...new Set(l)].filter(k=>{const[c,s]=split(k);return every||(!C.cls||c===C.cls)&&(anyRole()||cl(c).s[s][1]===C.role)});
}
const specs=l=>`<span class="g-sp">${l.slice(0,6).map(k=>{const[c,s]=split(k);return C.X.spec(c,s,22)}).join('')}${l.length>6?`<i>+${l.length-6}</i>`:''}</span>`;
const chip=(l,cls,t)=>l.length?`<span class="g-bis ${cls}"><b>${t}</b>${specs(l)}</span>`:'';
const kind=it=>it.tk?'Tier token':[it.sl,it.ty].filter(Boolean).join(', ');
const icon=it=>`<img class="g-ic ${Q[it.q]}" src="${C.base}icons/${it.ic}.jpg" alt="" width="44" height="44" loading="lazy">`;
function row(e){
  const[id,cond]=norm(e),it=get(id),p=bis(id,'p'),r=bis(id,'r').filter(k=>!p.includes(k));
  const who=Object.keys(it.f).filter(c=>anyRole()||it.f[c].includes(C.role));
  return `<li><button type="button" class="g-it" data-item="${id}">${icon(it)}<span class="g-in"><b class="${Q[it.q]}">${C.X.esc(it.n)}</b><small>${kind(it)}${cond?`<em>${C.X.esc(cond)}</em>`:''}</small>${p.length||r.length?`<span class="g-bs">${chip(p,'p','BiS')}${chip(r,'r','Pre-raid BiS')}</span>`:''}</span><span class="g-lc" aria-hidden="true">${who.length>8?tr('Alla','All'):who.map(c=>C.X.crest(c,24)).join('')}</span></button></li>`;
}
const rank=e=>{const id=norm(e)[0];return bis(id,'p').length?0:bis(id,'r').length?1:2};
const rows=l=>`<ul class="g-loot">${[...l].sort((a,b)=>rank(a)-rank(b)).map(row).join('')}</ul>`;
/* an id that is not in items.js is a mistake in the guide: leave it out and say so, the page still works */
const known=l=>(l||[]).filter(e=>{const id=norm(e)[0];if(DB().items[id])return true;console.error('LANK: item '+id+' is missing in items.js, run tools/guide-items.py');return false});
const mode=g=>(g.modes||{n:'normal',h:'heroic'})[C.mode];
const wait=()=>`<p class="g-mut">${state==='fail'?tr('Looten gick inte att hämta.','The loot could not be loaded.')+` <button type="button" class="lnk" data-g="retry">${tr('Försök igen','Try again')}</button>`:tr('Hämtar looten…','Loading the loot…')}</p>`;
const source=()=>`<p class="g-foot">${tr('BiS kommer från <a href="https://github.com/wowsims/wotlk" target="_blank" rel="noopener">WowSims</a> listor för phase 1. Beast Mastery saknas där, och Pre-raid saknas för Blood, Bear, Frost Mage och Subtlety. Andra listor kan skilja sig på enstaka platser.','BiS comes from the phase 1 lists by <a href="https://github.com/wowsims/wotlk" target="_blank" rel="noopener">WowSims</a>. They have no list for Beast Mastery, and no pre-raid list for Blood, Bear, Frost Mage and Subtlety. Other lists may differ on some slots.')}</p>`;

window.LankLoot={
  /* the class guides draw their own lists: they only say who is reading, for the tooltip */
  use(c){C=c},
  /* loads items.js once, then calls done */
  load(base,done){
    if(DB()||state==='load')return;state='load';const t=document.createElement('script');t.src=base+'items.js?v='+VER;
    t.onload=()=>{state='';done()};t.onerror=()=>{state='fail';t.remove();done()};document.head.appendChild(t);
  },
  retry(){state=''},
  get failed(){return state==='fail'},
  /* on the front page: the best of the whole place for the reader */
  best(c,g){
    C=c;if(!DB())return wait();if(anyRole()&&!c.cls)return `<p class="g-lead2">${tr('Välj roll eller klass, så visas det bästa för dig här.','Choose a role or a class to see the best items for you here.')}</p>`;
    const seen=new Set(),l=g.stops.flatMap(x=>x.loot?known(x.loot[c.mode]).map(e=>[norm(e)[0],x]):[]).filter(([id])=>fits(id)&&rank(id)<2&&!seen.has(id)&&seen.add(id));
    const p=l.filter(([id])=>rank(id)===0),b=(p.length?p:l).slice(0,5),who=c.cls?cl(c.cls).n:c.roleName;
    if(!b.length)return `<p class="g-lead2">${tr(`Inget BiS för ${who} på ${mode(g)}. Hela listan kan ändå ha uppgraderingar.`,`Nothing BiS for ${who} on ${mode(g)}. The full list may still hold upgrades.`)}</p>`;
    return `<p class="g-lead2">${p.length?tr(`BiS i phase 1 för ${who} på ${mode(g)}`,`BiS in phase 1 for ${who} on ${mode(g)}`):tr(`Pre-raid BiS för ${who} på ${mode(g)}`,`Pre-raid BiS for ${who} on ${mode(g)}`)}${(p.length?p:l).length>5?tr(`, 5 av ${(p.length?p:l).length}`,`, 5 of ${(p.length?p:l).length}`):''}.</p>${rows(b.map(([id,x])=>[id,x.lootn||x.n]))}`;
  },
  /* on a boss page */
  block(c,g,s){
    C=c;if(!DB())return wait();
    const l=known(s.loot[c.mode]),f=l.filter(e=>fits(norm(e)[0])),rest=l.filter(e=>!f.includes(e)),who=c.cls?cl(c.cls).n:c.roleName;
    return `${f.length?rows(f):`<p class="g-mut">${tr(`Inget här passar ${who||'dig'} på ${mode(g)}.`,`Nothing here suits ${who||'you'} on ${mode(g)}.`)}</p>`}${rest.length?`<details class="g-more"><summary>${tr(`Visa ${rest.length} till som passar andra`,`Show ${rest.length} more that suit others`)}</summary>${rows(rest)}</details>`:''}`;
  },
  /* the loot page: every boss */
  page(c,g,s){
    C=c;const extra=s.extra&&s.extra[c.mode]?`<section class="g-sec"><h2>${tr('Bra att veta','Good to know')}</h2><ul class="g-ul">${s.extra[c.mode].map(t=>`<li>${c.tx(t)}</li>`).join('')}</ul></section>`:'';
    if(!DB())return wait()+extra;
    const who=[c.roleName,c.cls&&cl(c.cls).n].filter(Boolean).join(', '),m=mode(g);let n=0,b=0;
    const h=g.stops.filter(x=>x.loot).map(x=>{const f=known(x.loot[c.mode]).filter(e=>fits(norm(e)[0]));n+=f.length;b+=f.filter(e=>rank(e)===0).length;return f.length?`<section class="g-sec"><h2 class="g-ph">${x.img?`<img src="${c.base}img/${x.img}" alt="">`:''}${C.X.esc(x.lootn||x.n)}</h2>${rows(f)}</section>`:''}).join('');
    const lead=n?tr(`${n===1?'Ett item':n+' items'} på ${m}${who?' för '+who:''}${b?`, varav ${b} BiS i phase 1`:''}.`,`${n===1?'One item':n+' items'} on ${m}${who?' for '+who:''}${b?`, ${b} of them BiS in phase 1`:''}.`):tr(`Inget på ${m} för ${who}. Byt svårighetsgrad eller välj bort klassen.`,`Nothing on ${m} for ${who}. Switch difficulty or clear the class.`);
    return `<p class="g-lead2">${lead}</p>${h}${extra}${source()}`;
  }
};

/* ---------- the tooltip ---------- */
const esc=s=>C.X.esc(s),two=(a,b)=>a||b?`<div class="tt2"><span>${a||''}</span><span>${b||''}</span></div>`:'';
function bisHtml(id){
  const it=get(id),group=l=>{const m={};for(const k of l){const[c,s]=split(k);(m[c]=m[c]||[]).push(s)}return Object.entries(m).map(([c,s])=>`<li style="--c:${cl(c).c}">${C.X.crest(c,20)}<span><b>${cl(c).n}</b> ${s.map(i=>cl(c).s[i][0]).join(', ')}</span></li>`).join('')};
  const p=bis(id,'p',1),r=bis(id,'r',1).filter(k=>!p.includes(k));
  const tk=it.tk?`<h5>${tr('Byts mot','Turns into')}</h5><ul>${it.tk.map(x=>{const t=get(x),c=t.cl[0];return `<li style="--c:${cl(c).c}">${C.X.crest(c,20)}<span>${esc(t.n)}</span></li>`}).join('')}</ul>`:'';
  return `<div class="tt-b">${tk}${p.length?`<h5 class="p">${tr('BiS i phase 1','BiS in phase 1')}</h5><ul>${group(p)}</ul>`:''}${r.length?`<h5>Pre-raid BiS</h5><ul>${group(r)}</ul>`:''}${p.length||r.length?'':`<p>${tr('Inte BiS i phase 1 för någon spec.','Not BiS in phase 1 for any spec.')}</p>`}</div>`;
}
function tipHtml(id){
  const it=get(id),s=it.set&&setOf(it.set),w=['One-Hand','Two-Hand','Main Hand','Off Hand','Ranged','Thrown'].includes(it.sl)&&it.dm;
  return `<div class="tt-h"><img class="g-ic ${Q[it.q]}" src="${C.base}icons/${it.ic}.jpg" alt=""><b class="${Q[it.q]}">${esc(it.n)}</b></div>
    ${it.il?`<p class="il">Item Level ${it.il}</p>`:''}${it.b?`<p>${{p:'Binds when picked up',e:'Binds when equipped',u:'Binds when used'}[it.b]}</p>`:''}${it.u?`<p>${esc(it.u)}</p>`:''}
    ${two(it.sl,it.ty)}${w?two(esc(it.dm),'Speed '+it.sp)+`<p>(${it.dps} damage per second)</p>`:''}
    ${it.ar?`<p>${it.ar} Armor</p>`:''}${it.bl?`<p>${it.bl} Block</p>`:''}${(it.st||[]).map(t=>`<p>${esc(t)}</p>`).join('')}
    ${it.so?[...it.so].map(k=>`<p class="so ${k}"><i></i>${SOCK[k]}</p>`).join(''):''}${it.sb?`<p class="gy">Socket Bonus: ${esc(it.sb)}</p>`:''}
    ${it.cl?`<p>Classes: ${it.cl.map(c=>`<span style="color:${cl(c).c}">${cl(c).n}</span>`).join(', ')}</p>`:''}${it.rl?`<p>Requires Level ${it.rl}</p>`:''}
    ${(it.eq||[]).map(t=>`<p class="${t[0]==='"'?'fl':'gr'}">${esc(t)}</p>`).join('')}
    ${s?`<div class="set"><p class="il">${esc(s.n)} (0/${s.p.length})</p>${s.p.map(t=>`<p class="gy in">${esc(t)}</p>`).join('')}${s.b.map(([n,t])=>`<p class="gy">(${n}) Set: ${esc(t)}</p>`).join('')}</div>`:''}
    ${bisHtml(id)}`;
}
let tip=null,on=null,pinned=false;
function hide(){if(!on)return;on.removeAttribute('aria-describedby');on=null;pinned=false;tip.hidden=true}
/* beside the pointer with a mouse, under or over the row otherwise; always inside the window */
function place(x,y){
  const w=tip.offsetWidth,h=tip.offsetHeight,W=document.documentElement.clientWidth,H=innerHeight,g=8;let l,t;
  if(x!==undefined){l=x+18+w+g<=W?x+18:x-18-w;t=y+16}
  else{const r=on.getBoundingClientRect(),n=document.querySelector('#bn'),nav=n?n.offsetHeight:0,B=H-nav;l=r.left+Math.min(56,r.width/4);t=r.bottom+g+h<=B-g?r.bottom+g:r.top-g-h>=g?r.top-g-h:B-g-h}
  tip.style.left=Math.max(g,Math.min(l,W-w-g))+'px';tip.style.top=Math.max(g,Math.min(t,H-h-g))+'px';
}
function show(b,x,y){
  if(!tip){tip=document.createElement('div');tip.id='g-tip';tip.setAttribute('role','tooltip');document.body.appendChild(tip)}
  if(on!==b){hide();on=b;const id=b.dataset.item,sp=b.dataset.spell;tip.className=id||sp?'it':'';if(id)tip.innerHTML=tipHtml(id);else if(sp)tip.innerHTML=LankClasses.tip(sp);else tip.textContent=b.dataset.tip;tip.hidden=false;tip.scrollTop=0;b.setAttribute('aria-describedby','g-tip')}
  place(x,y);
}
const at=e=>e.target.closest&&e.target.closest('#s-guides :is([data-item],[data-spell],[data-tip])');
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||pinned)return;const b=at(e);if(b)show(b,e.clientX,e.clientY);else hide()});
document.documentElement.addEventListener('pointerleave',()=>{if(!pinned)hide()});
document.addEventListener('focusin',e=>{const b=at(e);if(b&&b.matches(':focus-visible'))show(b);else if(on&&!pinned&&!b)hide()});
/* a tap has no hover: it opens the tooltip and keeps it until the next tap */
let touch=false;
document.addEventListener('pointerdown',e=>{touch=e.pointerType!=='mouse'},true);
document.addEventListener('click',e=>{
  if(tip&&tip.contains(e.target)){hide();return}const b=at(e);
  if(b&&(b.dataset.item||b.dataset.spell)&&(touch||e.detail===0)){if(on===b&&pinned)hide();else{hide();show(b);pinned=true;tip.classList.add('pin')}}
  else if(pinned||touch)hide();
},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
addEventListener('scroll',e=>{if(on&&!(tip&&tip.contains(e.target)))hide()},true);
for(const t of ['hashchange','lank-lang','resize'])addEventListener(t,hide);
new MutationObserver(()=>{if(on&&!on.isConnected){hide()}}).observe(document.documentElement,{childList:true,subtree:true});
})();
