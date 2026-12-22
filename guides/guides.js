/* LANK guides: the #guides page.
   ------------------------------------------------------------------
   One file per dungeon or raid, guides/<slug>.js, which calls LankGuides.add({...}). It is loaded the first time someone opens it.
   To add one: write the file (utgarde-keep.js is the pattern) and set ready:1 on its row in catalog.js.

   Both languages side by side: L('svensk text','English text'). A plain string is the same in both (names of bosses, spells and items).
   In the code here: tr('svenska','english'), only inside functions that draw. See lang.js.
   Texts: **bold**, and {a|b} = a on normal, b on heroic (in a raid: 10 and 25 players). Everything a reader sees is filtered on
     role   T tank, H healer, M melee dps, R ranged dps (A = show all)
     class  only for class tips and loot
     mode   n normal, h heroic; h:true on an ability, a mob or an arena frame means heroic only
            A raid has raid:true and modes:{n:'10-player',h:'25-player'}: the same two modes, and the choice is saved apart from the dungeons.
   THE STANDARD. Every guide has the same four sections in the same order, in dungeons and raids, for 10 and 25 players:
     Introduction, Quick Strats (by role), Mechanics & Strategy, Loot. The page builds them; the guide file only gives the facts:
       Introduction          sum, about, route
       Quick Strats          role, tips, copy
       Mechanics & Strategy  order, arena, phases, mobs, note, wipes, ach
       Loot                  loot, or noloot:text that says where the loot is instead. A boss that is only there on heroic has both.
     A boss must have about:{t:type of fight, d:difficulty 1-5 (our own judgement), e:time limit (leave out if unknown), b:what to bring}.
     One boss is one page. Is every phase a fight of its own (Malygos), give the boss parts:[{id,n,...},...]: a part has the same fields as a
     stop except loot, and the page puts the parts under the four headings. The front page has the four too: more[] with intro:1 lands in the Introduction.
   A stop (one page of the guide) can have:
     role{T,H,M,R}  what you do here            route[]   the way through
     mobs[]         trash                       phases[]  a boss, with abilities; d{role:text} = what that role does.
     arena          the positioning sketch                A role that is missing in d has nothing to do there: it is folded away.
     order[]        kill order                  wipes[]   [roles,text]
     tips[]         [class,roles or '',text]    loot{n,h}      item ids, see loot.js
     map,pin        floor and place on the map  copy      the short version for party chat
   A guide with many stops can have wings:['name',...] and w:<index> on its stops: the list then opens one wing at a time.
   The sketch, 160 x 100: arena{shape or ground (svg), tok{key:{img or ic,n}}, f[{n,c,p{key:[x,y]},fx[],you{role:text}}]}
     keys  B B2 bosses, A X S1-S5 adds and things, T T2 H H2 M M2 M3 R R2 R3 players. On a frame: ice, down (key or list), cls{key:'pos'|'neg'}
     fx    ring zone safe axe [x,y,r]  roar [x,y]  fan [x,y,r,angle,half width] (0 = right, -90 = up)  wave safezone [x,y,w,h]
           cone cleave (to the right)  go hit heal bad beam [x1,y1,x2,y2]
   kind:'intro' | 'loot' | 'quiz' are the special pages. In the quiz the first answer is the right one. */
(function(){
'use strict';
const BASE='guides/';
const ALL=LankCatalog.all;
const ROLE={T:{n:'Tank',s:'Tank',t:L('Du styr tempot och håller farorna borta från de andra.','You set the pace and keep danger away from the others.')},H:{n:'Healer',s:'Healer',t:L('Du håller alla vid liv och vet när du ska sluta casta.','You keep everyone alive and know when to stop casting.')},
  M:{n:'Melee DPS',s:'Melee',t:L('Du står bakom, interruptar och byter mål snabbt.','You stand behind, interrupt and switch targets fast.')},R:{n:'Ranged DPS',s:'Ranged',t:L('Du ser allt och reagerar först.','You see everything and react first.')}};
const RK=['T','H','M','R'];
const DATA={},loading={};
let X=null,el=null,shown='',failed='';
const st={role:'',cls:'',who:'',modes:{d:'n',r:'n'},frame:{},floor:null,quizzes:{},
  /* 10 or 25 players is another choice than normal or heroic, so raids and dungeons keep one each */
  get mode(){return this.modes[raid()?'r':'d']},set mode(v){this.modes[raid()?'r':'d']=v},
  get quiz(){const k=where().slug;return this.quizzes[k]=this.quizzes[k]||{}},set quiz(v){this.quizzes[where().slug]=v}};
try{const s=JSON.parse(localStorage.getItem('lank-guide'))||{};if(ROLE[s.role]||s.role==='A')st.role=s.role;st.cls=typeof s.cls==='string'?s.cls:'';st.who=typeof s.who==='string'?s.who:'';if(s.mode==='h')st.modes.d='h';if(s.raid==='h')st.modes.r='h'}catch(e){}
let ticks={};try{ticks=JSON.parse(localStorage.getItem('lank-guide-ticks'))||{}}catch(e){}
const save=()=>{try{localStorage.setItem('lank-guide',JSON.stringify({role:st.role,cls:st.cls,who:st.who,mode:st.modes.d,raid:st.modes.r}))}catch(e){}};

/* ---------- helpers ---------- */
const raid=()=>{const g=DATA[where().slug];return !!(g&&g.raid)};
const heroic=()=>st.mode==='h';
const modes=g=>g.modes||{n:'Normal',h:'Heroic'};
const all=()=>st.role==='A'||!st.role;
const forMe=r=>!r||all()||r.includes(st.role);
const inMode=o=>!o.h||heroic();
const pickMode=s=>s.replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(_,a,b)=>heroic()?b:a);
/* 22 000 never breaks between the lines */
const tx=s=>pickMode(X.esc(s)).replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const list=(a,c='')=>`<ul class="g-ul${c}">${a.map(t=>`<li>${tx(t)}</li>`).join('')}</ul>`;
const ico=(n,c='')=>`<img class="g-ic${c}" src="${BASE}icons/${n}.jpg" alt="" width="44" height="44" loading="lazy">`;
const pic=(n,c)=>`<img class="${c}" src="${BASE}img/${n}" alt="" loading="lazy">`;
const pip=r=>X.pip(r);
const chev='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const cls=id=>X.classes.find(c=>c.id===id);
const canRole=(c,r)=>r==='A'||!r||c.s.some(s=>s[1]===r);
const dotRole=r=>`<span class="g-rn" style="--c:${X.roles[r].c}">${pip(r)}${ROLE[r].s}</span>`;

/* ---------- address: #guides, #guides/<slug>, #guides/<slug>/<stop> ---------- */
function where(){const p=location.hash.replace(/^#/,'').split('/');return{slug:p[1]||'',stop:p[2]||''}}
const href=(slug,stop)=>'#guides/'+slug+(stop&&stop!=='start'?'/'+stop:'');

/* ---------- the bar: role, class, normal or heroic ---------- */
/* who the guide follows: the name chosen on the site (X.me) and what that player drafted (X.mine) */
const whoKey=m=>m?[m.n,m.role,m.cls,m.spec].join('|'):'';
function whoHtml(){
  const n=X.me(),m=X.mine(),btn=t=>`<button type="button" class="lnk" data-act="me">${t}</button>`;
  if(!n)return `<div class="g-who"><span>${tr('Guiden kan följa din klass och spec.','The guide can follow your class and spec.')}</span>${btn(tr('Välj vem du är','Choose who you are'))}</div>`;
  const off=m&&(st.role!==m.role||st.cls!==m.cls);
  return `<div class="g-who"><span><b>${X.esc(n)}</b> ${m?`<em style="--c:${cls(m.cls).c}">${X.esc(m.spec)}</em>`:tr('är inte draftad än. Välj roll själv.','is not drafted yet. Choose a role yourself.')}</span>${off?`<button type="button" class="lnk" data-g="mine">${tr('Visa för min spec','Show for my spec')}</button>`:''}${btn(tr('Byt vem du är','Change who you are'))}</div>`;
}
function barHtml(g,four){
  const cs=X.classes.filter(c=>canRole(c,st.role));
  return `<div class="g-bar"><div class="g-roles" role="group" aria-label="${tr('Din roll','Your role')}">${RK.map(r=>`<button type="button" data-g="role" data-v="${r}" aria-pressed="${st.role===r}" style="--c:${X.roles[r].c}">${pip(r)}<span>${ROLE[r].s}</span></button>`).join('')}<button type="button" data-g="role" data-v="A" aria-pressed="${st.role==='A'}"><span>${tr('Alla','All')}</span></button></div>
    <label class="g-cls"><span>${tr('Klass','Class')}</span><select data-g="cls"><option value="">${tr('Välj klass','Choose class')}</option>${cs.map(c=>`<option value="${c.id}"${st.cls===c.id?' selected':''}>${c.n}</option>`).join('')}</select></label>
    <div class="g-mode" role="group" aria-label="${tr('Svårighetsgrad','Difficulty')}">${Object.entries(modes(g)).map(([v,n])=>`<button type="button" data-g="mode" data-v="${v}" aria-pressed="${st.mode===v}">${X.esc(n).replace(/^(\d+)(.*)/,'$1<span>$2</span>')}</button>`).join('')}</div>${four?secNav():''}</div>`;
}

/* ---------- the map ---------- */
const svg=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
/* what stands for a stop that is no boss: its number, or a sign where the wings can be done in any order */
const mark=(g,x,i)=>!i?svg('M5 12l4 4 10-10'):!g.wings?i:x.kind==='loot'?svg('M6 9h12l1 11H5zM9 9V7a3 3 0 0 1 6 0v2'):x.kind==='quiz'?'?':svg('M5 5l14 14M19 5L5 19M4 16l4 4M20 16l-4 4');
function mapHtml(g,s,cap){
  const f=st.floor===null?(s&&s.map!==undefined?s.map:0):st.floor,m=g.maps[f];
  const pins=g.stops.map((x,i)=>{const p=x.map===f?x.pin:x.also&&x.also[0]===f?x.also.slice(1):null;return p?`<a class="g-pin${x.boss?' boss':''}${x===s?' on':''}" href="${href(g.slug,x.id)}" style="left:${p[0]/m.w*100}%;top:${p[1]/m.h*100}%" title="${X.esc(x.n)}" aria-label="${X.esc(x.n)}">${x.boss?`<img src="${BASE}img/${x.img}" alt="">`:mark(g,x,i)}</a>`:''}).join('');
  return `<div class="g-map"><div class="g-mapi"><img src="${BASE}img/${m.img}" alt="${tr('Karta','Map')}, ${X.esc(m.n)}" width="${m.w}" height="${m.h}">${m.path?`<svg viewBox="0 0 ${m.w} ${m.h}" aria-hidden="true"><path d="${m.path}"/></svg>`:''}${pins}</div>
    <div class="g-floors" role="group" aria-label="${tr('Våning','Floor')}">${g.maps.map((x,i)=>`<button type="button" data-g="floor" data-v="${i}" aria-pressed="${i===f}">${X.esc(x.n)}</button>`).join('')}</div>${cap||''}</div>`;
}
const face=(g,x,i)=>x.boss?`<img src="${BASE}img/${x.img}" alt="">`:mark(g,x,i);
/* with wings only the wing you are in is open; the others are one link each, to their first stop */
const routeHtml=(g,s)=>`<ol class="g-route">${g.stops.map((x,i)=>{
  const w=x.w,head=w!==undefined&&(g.stops[i-1]||{}).w!==w?`<li class="g-wing"><a href="${href(g.slug,x.id)}"${w===s.w?' class="on"':''}><span>${X.esc(g.wings[w])}</span>${w===s.w?'':chev}</a></li>`:'';
  return head+(w===undefined||w===s.w?`<li><a href="${href(g.slug,x.id)}"${x===s?' aria-current="page"':''}><i>${face(g,x,i)}</i><span>${X.esc(x.short)}</span></a></li>`:'')}).join('')}</ol>`;

/* ---------- parts of a stop ---------- */
/* a boss with parts is read as all of them, everything else as itself */
const parts=s=>s.parts||[s];
function roleBlock(s){
  const l=parts(s).filter(p=>p.role),of=(r,c)=>l.map(p=>(s.parts?`<h4>${X.esc(p.n)}</h4>`:'')+list(p.role[r],c)).join('');
  if(!l.length)return'';
  if(all())return `<div class="g-all">${RK.map(r=>`<div style="--c:${X.roles[r].c}"><h3>${dotRole(r)}</h3>${of(r)}</div>`).join('')}</div>`;
  return `<div class="g-me" style="--c:${X.roles[st.role].c}"><h3>${pip(st.role)}${ROLE[st.role].n}</h3>${of(st.role,' lg')}</div>`;
}
/* the four sections, the same on every page */
const SECS=[['intro','Introduction','Intro'],['quick','Quick Strats','Quick Strats'],['mech','Mechanics & Strategy','Mechanics'],['loot','Loot','Loot']];
const sec=(k,body)=>`<section class="g-part" id="g-${k}"><header><h2 tabindex="-1">${X.esc(SECS.find(x=>x[0]===k)[1])}</h2>${k==='quick'?allRoles():''}</header>${body}</section>`;
const secNav=()=>`<nav class="g-secs" aria-label="${tr('Delar av sidan','Sections of the page')}">${SECS.map(([k,n,s])=>`<button type="button" data-g="sec" data-v="${k}"><span class="l">${X.esc(n)}</span><span class="s" aria-hidden="true">${s}</span></button>`).join('')}</nav>`;
const allRoles=()=>st.role&&st.role!=='A'?`<button type="button" class="lnk" data-g="role" data-v="A">${tr('Visa alla roller','Show all roles')}</button>`:'';
function aboutHtml(s){
  const a=s.about;if(!a)return'';
  return `<dl class="g-facts g-about">${[[tr('Typ av strid','Type of fight'),tx(a.t)],[tr('Svårighet','Difficulty'),`<span class="g-dif" role="img" aria-label="${tr(`${a.d} av 5`,`${a.d} out of 5`)}">${[1,2,3,4,5].map(i=>`<i${i<=a.d?' class="on"':''}></i>`).join('')}</span>`],a.e&&[tr('Tidsgräns','Time limit'),tx(a.e)],[tr('Ha med','Bring'),tx(a.b)]].filter(Boolean).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
}
const doHtml=d=>all()?`<dl class="g-do">${RK.filter(r=>d[r]).map(r=>`<div><dt>${dotRole(r)}</dt><dd>${tx(d[r])}</dd></div>`).join('')}</dl>`:d[st.role]?`<p class="g-you" style="--c:${X.roles[st.role].c}"><b>${tr('Du:','You:')}</b> ${tx(d[st.role])}</p>`:'';
function item(a,mob){
  return `<li class="g-ab">${ico(a.ic)}<div><h4>${tx(a.n)}${a.tag?`<span class="g-tag${a.bad?' bad':''}">${a.tag}</span>`:''}${a.prio?`<span class="g-tag pri">${a.prio}</span>`:''}${a.h?'<span class="g-tag">'+(raid()?tr('Bara 25-manna','25-player only'):tr('Bara heroic','Heroic only'))+'</span>':''}</h4><p>${tx(a.w)}</p>${a.num||a.cd?`<p class="g-num">${[a.num&&tx(a.num),a.cd&&tr('Kommer ','Comes ')+tx(a.cd)].filter(Boolean).join('<i></i>')}</p>`:''}${doHtml(a.d)}</div></li>`;
}
/* what matters to the chosen role first, the rest folded away */
function items(l){
  l=l.filter(inMode);const mine=l.filter(a=>all()||a.d[st.role]),rest=l.filter(a=>!mine.includes(a));
  return `${mine.length?`<ul class="g-abs">${mine.map(a=>item(a)).join('')}</ul>`:''}${rest.length?`<details class="g-more"><summary>${rest.length===1?tr('En sak till','One more thing'):rest.length+tr(' saker till',' more things')}${tr(' som andra roller sköter',' that other roles handle')}</summary><ul class="g-abs">${rest.map(a=>item(a)).join('')}</ul></details>`:''}`;
}
const TOK={T:'Tank',H:'Healer',M:'Melee',R:'Ranged'};
const KEYS=['B','B2','A','X','S1','S2','S3','S4','S5','T','T2','H','H2','M','M2','M3','R','R2','R3'];
const has=(v,k)=>v===k||Array.isArray(v)&&v.includes(k);
const frames=s=>s.arena.f.filter(inMode);
function arenaInner(s){
  const fs=frames(s),i=Math.min(st.frame[s.id]||0,fs.length-1),f=fs[i],me=all()?'':st.role;
  const own=s.arena.tok||{};
  const toks=KEYS.map(k=>{
    const used=fs.some(x=>x.p[k]);if(!used)return'';const p=f.p[k]||(fs.find(x=>x.p[k])).p[k],off=!f.p[k];let c='tk',h='',tt='';
    if(own[k]){const o=own[k];c+=(o.img?' tb'+(k[0]==='B'?'':' sm'):' ts')+(has(f.down,k)?' down':'');h=o.img?`<img src="${BASE}img/${o.img}" alt="">`:ico(o.ic);tt=o.n}
    else if(k==='B'||k==='B2'){c+=' tb'+(f.ghost===k?' ghost':'')+(has(f.down,k)?' down':'')+(f.undead?' undead':'');h=`<img src="${BASE}img/${k==='B'?s.img:s.img2}" alt="">`;tt=k==='B'?s.n.split(/ och | and /)[0]:'Dalronn'}
    else if(k==='A'){c+=' tb ann';h=`<img src="${BASE}img/uk-annhylde.webp" alt="">`;tt='Annhylde'}
    else if(k==='X'){c+=' ts axe';h=ico('spell_shadow_shadowmend');tt='Shadow Axe'}
    else if(k[0]==='S'){c+=' ts';h=ico('spell_shadow_raisedead');tt=tr('Skelett','Skeleton')}
    else{const r=k[0],n=TOK[r];c+=' tp'+(me===r?' me':'')+(has(f.ice,k)?' ice':'')+(f.cls&&f.cls[k]?' '+f.cls[k]:'');h=`${pip(r)}${me===r&&k===r?'<em>'+tr('Du','You')+'</em>':''}`;tt=n;return `<span class="${c}${off?' off':''}" data-k="${k}" style="left:${p[0]/1.6}%;top:${p[1]}%;--c:${X.roles[r].c}" title="${tt}">${h}</span>`}
    return `<span class="${c}${off?' off':''}" data-k="${k}" style="left:${p[0]/1.6}%;top:${p[1]}%" title="${X.esc(tt)}">${h}</span>`}).join('');
  return{fs,i,f,toks,cap:`<p class="g-cap" aria-live="polite">${tx(f.c)}</p>${all()?doHtml(f.you):`<p class="g-you" style="--c:${X.roles[st.role].c}"><b>${tr('Du:','You:')}</b> ${tx(f.you[st.role])}</p>`}`,fx:fxSvg(f)};
}
const GROUND={
  hall:'<circle cx="80" cy="50" r="46"/><circle cx="80" cy="50" r="30" class="in"/>',
  cave:'<path d="M22 20L52 8L118 8L140 24L138 62L118 88L62 92L30 78Z"/>',
  terrace:'<circle cx="104" cy="50" r="42"/><circle cx="104" cy="50" r="30" class="in"/><path d="M4 40H64V60H4Z"/><g class="pl"><circle cx="76" cy="22" r="4"/><circle cx="76" cy="78" r="4"/><circle cx="132" cy="22" r="4"/><circle cx="132" cy="78" r="4"/></g>'
};
function fxSvg(f){
  return(f.fx||[]).map(([t,a,b,c,d,e])=>{
    if(t==='ring')return `<circle class="f-aoe" cx="${a}" cy="${b}" r="${c}"/>`;
    if(t==='safe')return `<circle class="f-safe" cx="${a}" cy="${b}" r="${c}"/>`;
    if(t==='axe'||t==='zone')return `<circle class="f-bad" cx="${a}" cy="${b}" r="${c}"/>`;
    if(t==='wave'||t==='safezone')return `<rect class="${t==='wave'?'f-lava':'f-safe'}" x="${a}" y="${b}" width="${c}" height="${d}" rx="2"/>`;
    if(t==='fan'){const at=w=>{const v=(d+w)*Math.PI/180;return `${(a+Math.cos(v)*c).toFixed(1)} ${(b+Math.sin(v)*c).toFixed(1)}`};return `<path class="f-bad" d="M${a} ${b}L${at(-e)}A${c} ${c} 0 0 1 ${at(e)}Z"/>`}
    if(t==='roar')return [20,38,56].map(r=>`<circle class="f-roar" cx="${a}" cy="${b}" r="${r}"/>`).join('');
    if(t==='cone'||t==='cleave'){const r=t==='cone'?d:16,w=t==='cone'?.62:.8,x=Math.cos(w)*r,y=Math.sin(w)*r;return `<path class="${t==='cone'?'f-bad':'f-soft'}" d="M${a} ${b}L${a+x} ${b-y}A${r} ${r} 0 0 1 ${a+x} ${b+y}Z"/>`}
    return `<path class="f-${t}" d="M${a} ${b}L${c} ${d}"${t==='go'?' marker-end="url(#g-arr)"':''}/>`}).join('');
}
function arenaHtml(s){
  if(!s.arena)return'';const a=arenaInner(s);
  return `<section class="g-sec"><h3>${tr('Så står ni','Where to stand')}</h3><div class="g-ar" data-stop="${s.id}"><div class="g-field"><svg viewBox="0 0 160 100" aria-hidden="true"><defs><marker id="g-arr" viewBox="0 0 6 6" refX="4" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3L0 6Z"/></marker></defs><g class="gr">${s.arena.ground||GROUND[s.arena.shape]}</g><g class="fx">${a.fx}</g></svg>${a.toks}</div>
    <div class="g-side"><div class="g-steps" role="group" aria-label="${tr('Läge','Step')}">${a.fs.map((f,i)=>`<button type="button" data-g="frame" data-v="${i}" aria-pressed="${i===a.i}"><i>${i+1}</i>${tx(f.n)}</button>`).join('')}</div><div class="g-txt">${a.cap}</div><button type="button" class="ghostbtn" data-g="next">${a.i===a.fs.length-1?tr('Börja om','Start over'):tr('Nästa läge','Next step')}</button></div></div>
    <p class="g-foot">${tr('En förenklad skiss, inte skalenlig.','A simplified sketch, not to scale.')}</p></section>`;
}
/* move the tokens instead of redrawing them, so that they glide */
function arenaPaint(s){
  const box=el.querySelector(`.g-ar[data-stop="${s.id}"]`);if(!box)return;const a=arenaInner(s),tmp=document.createElement('div');tmp.innerHTML=a.toks;
  tmp.querySelectorAll('[data-k]').forEach(n=>{const o=box.querySelector(`[data-k="${n.dataset.k}"]`);if(o){o.className=n.className;o.style.left=n.style.left;o.style.top=n.style.top}});
  box.querySelector('.fx').innerHTML=a.fx;box.querySelector('.g-txt').innerHTML=a.cap;
  box.querySelectorAll('[data-g=frame]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===a.i)));
  box.querySelector('[data-g=next]').textContent=a.i===a.fs.length-1?tr('Börja om','Start over'):tr('Nästa läge','Next step');
}
function tipsHtml(s){
  s={tips:parts(s).flatMap(p=>(p.tips||[]).map(t=>s.parts?[t[0],t[1],t[2],p.n]:t))};
  if(!s.tips.length)return'';const cs=X.classes.filter(c=>canRole(c,st.role)&&s.tips.some(t=>t[0]===c.id));
  const mine=st.cls?s.tips.filter(t=>t[0]===st.cls&&forMe(t[1])):[];const c=cls(st.cls);
  return `<section class="g-sec"><h3>${c?tr(`Som ${c.n}`,`As a ${c.n}`):tr('Tips för din klass','Tips for your class')}</h3><div class="g-cl" role="group" aria-label="${tr('Klass','Class')}">${cs.map(k=>`<button type="button" data-g="cls" data-v="${k.id}" aria-pressed="${st.cls===k.id}" title="${k.n}">${X.crest(k.id,40)}</button>`).join('')}</div>
    ${c?(mine.length?`<ul class="g-ul lg" style="--c:${c.c}">${mine.map(t=>`<li>${t[3]?`<small>${X.esc(t[3])}</small>`:''}${all()&&t[1]?[...t[1]].map(dotRole).join(' ')+' ':''}${tx(t[2])}</li>`).join('')}</ul>`:`<p class="g-mut">${tr(`Inget särskilt för ${c.n} här. Följ din uppgift ovan.`,`Nothing special for ${c.n} here. Follow your job above.`)}</p>`):'<p class="g-mut">'+tr('Tryck på din klass.','Tap your class.')+'</p>'}</section>`;
}
/* what the reader has chosen, for loot.js */
const pick=()=>({X,base:BASE,role:st.role,cls:st.cls,mode:st.mode,tx,roleName:ROLE[st.role]?ROLE[st.role].n:''});
const route=s=>s.route?`<div class="g-sec"><h3>${s.boss?tr('Före bossen','Before the boss'):tr('Vägen','The way there')}</h3>${list(s.route)}</div>`:'';
const copyHtml=s=>{const l=parts(s).filter(p=>p.copy);return l.length?`<div class="g-sec"><h3>${tr('Kort version för chatten','Short version for chat')}</h3>${l.map(p=>`<div class="g-cp"><p class="g-copy">${tx(p.copy)}</p><button type="button" class="ghostbtn" data-g="copy" data-v="${p.id}"${s.parts?` aria-label="${tr('Kopiera','Copy')}, ${X.esc(p.n)}"`:''}>${tr('Kopiera','Copy')}</button></div>`).join('')}</div>`:''};
/* Mechanics & Strategy of a stop, or of one part of it; in a part the headings are one step smaller */
function mechHtml(s,part){
  const wipes=(s.wipes||[]).filter(w=>forMe(w[0])),many=s.phases&&s.phases.length>1;
  return `${part?`<header class="g-pt">${pic(s.img,'')}<div><h3>${X.esc(s.n)}</h3><p>${tx(s.sum)}</p></div></header>${s.route?list(s.route):''}`:''}
    ${s.order?`<div class="g-sec"><h3>${tr('Ordningen','The order')}</h3><ol class="g-ord">${s.order.map((t,i)=>`<li><i>${i+1}</i><span>${tx(t)}</span></li>`).join('')}</ol><p class="g-mut">${tx(s.orderWhy)}</p></div>`:''}
    ${arenaHtml(s)}
    ${s.phases?s.phases.map(p=>`<div class="g-sec"><h3 class="g-ph">${p.img&&many?`<img class="${p.undead?'undead':''}" src="${BASE}img/${p.img}" alt="">`:''}${many?tx(p.n):tr('Det här gör bossen','What the boss does')}</h3>${items(p.ab)}</div>`).join(''):''}
    ${s.mobs?`<div class="g-sec"><h3>${tr('Fienderna här','The enemies here')}</h3>${items(s.mobs)}</div>`:''}
    ${s.note?`<p class="g-note">${tx(s.note)}</p>`:''}
    ${wipes.length?`<div class="g-sec"><h3>${tr('Så går det fel','How it goes wrong')}</h3>${list(wipes.map(w=>w[1]),' x')}</div>`:''}
    ${s.ach&&inMode(s.ach)?`<div class="g-sec"><h3>Achievement</h3><ul class="g-abs"><li class="g-ab">${ico(s.ach.ic)}<div><h4>${X.esc(s.ach.n)}</h4><p>${tx(s.ach.w)}</p><p>${tx(s.ach.t)}</p></div></li></ul></div>`:''}`;
}
/* the loot of a stop. Trash without a list of its own shows what trash drops in the whole raid, if the guide knows */
function lootHtml(g,s){
  const all=g.stops.find(x=>x.kind==='loot'),l=s.loot&&(!s.noloot||(s.loot[st.mode]||[]).length)?s:!s.boss&&!s.noloot&&all&&all.loot?all:null;
  return `${l?(l===s?'':`<p class="g-mut">${X.esc(all.lootn)}</p>`)+LankLoot.block(pick(),g,l):`<p class="g-lead2">${tx(s.noloot||'')}</p>`}${all?`<p class="g-tolist"><a href="${href(g.slug,all.id)}">${tr(`All loot i ${X.esc(g.n)}`,`All loot in ${X.esc(g.n)}`)}${chev}</a></p>`:''}`;
}
function stopHtml(g,s){
  return sec('intro',`<p class="g-lead2">${tx(s.sum)}</p>${aboutHtml(s)}${route(s)}`)
    +sec('quick',`${roleBlock(s)}${tipsHtml(s)}${copyHtml(s)}`)
    +sec('mech',parts(s).map(p=>s.parts?`<div class="g-phase">${mechHtml(p,1)}</div>`:mechHtml(p)).join(''))
    +sec('loot',lootHtml(g,s));
}
function introHtml(g,s){
  const ck=s.check.map((c,i)=>[c,i]).filter(([c])=>forMe(c[0])&&(heroic()||!c[1].startsWith('Heroic:')));
  const facts=`<dl class="g-facts">${g.facts.map(([a,b])=>`<div><dt>${a}</dt><dd>${tx(b)}</dd></div>`).join('')}</dl>`;
  const more=w=>s.more.filter(m=>!!m.intro===w&&(!m.hc||heroic())).map(m=>`<div class="g-sec"><h3>${X.esc(m.h)}</h3>${m.t?list(m.t):''}${m.list?`<ul class="g-q">${m.list.map(([a,b])=>`<li><b>${tx(a)}</b><span>${tx(b)}</span></li>`).join('')}</ul>`:''}</div>`).join('');
  const loot=g.stops.find(x=>x.kind==='loot');
  return `${st.role?'':`<section class="g-pick"><h2>${tr('Vad spelar du?','What do you play?')}</h2><p>${tr('Då visar guiden bara det som gäller dig. Du kan byta när som helst.','The guide then shows only what matters to you. You can change it at any time.')}</p><div>${RK.map(r=>`<button type="button" data-g="role" data-v="${r}" style="--c:${X.roles[r].c}">${pip(r)}<b>${ROLE[r].n}</b><small>${ROLE[r].t}</small></button>`).join('')}</div><button type="button" class="lnk" data-g="role" data-v="A">${tr('Visa allt för alla roller','Show everything for all roles')}</button></section>`}
    ${sec('intro',`<p class="g-lead2">${tx(s.sum)}</p>${facts}${more(true)}`)}
    ${sec('quick',`${roleBlock(s)}<div class="g-sec"><h3>${tr('Checklista innan ni går in','Checklist before you go in')}</h3><ul class="g-ck">${ck.map(([c,i])=>`<li><label><input type="checkbox" data-g="tick" data-v="${i}"${ticks[g.slug+i]?' checked':''}><span>${tx(c[1])}</span></label></li>`).join('')}</ul></div>`)}
    ${sec('mech',`<div class="g-sec g-wide"><h3>${tr(`Vägen genom ${X.esc(g.n)}`,`The way through ${X.esc(g.n)}`)}</h3><div class="g-over">${mapHtml(g,null)}<ol class="g-big">${g.stops.slice(1).map((x,i)=>`${x.w!==undefined&&g.stops[i].w!==x.w?`<li class="g-wh">${X.esc(g.wings[x.w])}</li>`:''}<li><a href="${href(g.slug,x.id)}"><i>${face(g,x,i+1)}</i><span><b>${X.esc(x.n)}</b><small>${tx(x.boss?x.sub:x.sum)}</small></span>${chev}</a></li>`).join('')}</ol></div></div>${more(false)}`)}
    ${sec('loot',`${LankLoot.best(pick(),g)}<p class="g-tolist"><a href="${href(g.slug,loot.id)}">${tr(`All loot i ${X.esc(g.n)}`,`All loot in ${X.esc(g.n)}`)}${chev}</a></p>`)}
    <section class="g-src"><h2>${tr('Källor','Sources')}</h2><p>${tx(g.sourceNote)}</p><p>${g.sources.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${X.esc(n)}</a>`).join('<br>')}</p></section>`;
}
/* the quiz: the right answer is the first in the data, the order on screen is fixed per question */
const ordr=(n,i)=>{const a=[...Array(n).keys()],k=(i*2+1)%n;return a.slice(k).concat(a.slice(0,k))};
function quizHtml(g,s){
  const qs=s.q.map((q,i)=>[q,i]).filter(([q])=>forMe(q.r)),done=qs.filter(([,i])=>st.quiz[i]!==undefined),ok=done.filter(([,i])=>st.quiz[i]===0).length;
  return `<p class="g-lead2" aria-live="polite">${done.length===qs.length?`${tr(`Klart. Du fick <b>${ok} av ${qs.length}</b> rätt.`,`Done. You got <b>${ok} of ${qs.length}</b> right.`)} ${ok===qs.length?X.esc(g.done||tr('Du är redo för bossarna.','You are ready for the bosses.')):tr('Läs svaren där det blev fel och prova igen.','Read the answers you got wrong and try again.')}`:tr(`${done.length} av ${qs.length} besvarade.`,`${done.length} of ${qs.length} answered.`)}</p>
    <ol class="g-qz">${qs.map(([q,i],n)=>{const v=st.quiz[i],an=v!==undefined;return `<li><h2>${n+1}. ${X.esc(q.q)}</h2><div>${ordr(q.a.length,i).map(k=>`<button type="button" data-g="ans" data-q="${i}" data-v="${k}"${an?' disabled':''} class="${an?(k===0?'ok':k===v?'no':''):''}">${X.esc(q.a[k])}${an&&k===0?'<em>'+tr('Rätt','Correct')+'</em>':an&&k===v?'<em>'+tr('Ditt svar','Your answer')+'</em>':''}</button>`).join('')}</div>${an?`<p>${X.esc(q.y)}</p>`:''}</li>`}).join('')}</ol>
    ${done.length?'<button type="button" class="ghostbtn" data-g="requiz">'+tr('Börja om','Start over')+'</button>':''}`;
}

/* ---------- a page of a guide ---------- */
function guideHtml(g,s){
  const i=g.stops.indexOf(s),pv=g.stops[i-1],nx=g.stops[i+1],intro=s.kind==='intro';
  const body=intro?introHtml(g,s):s.kind==='loot'?LankLoot.page(pick(),g,s):s.kind==='quiz'?quizHtml(g,s):stopHtml(g,s),four=!s.kind||intro;
  const head=intro
    ?`<header class="g-hero"><img src="${BASE}img/${g.hero}" alt=""><div><a class="g-back" href="${LankCatalog.home(g.slug)[0]}">${LankCatalog.home(g.slug)[1]}</a><h1 tabindex="-1">${X.esc(g.n)}</h1><p>${X.esc(g.lead)}</p></div></header>`
    :`<header class="g-top${s.img?' im':''}">${s.img?`<div class="g-por">${pic(s.img,'')}${s.img2?pic(s.img2,''):''}</div>`:''}<div><p class="g-crumb"><a href="${href(g.slug)}">${X.esc(g.n)}</a>${s.sub?' <span>'+tx(s.sub)+'</span>':''}</p><h1 tabindex="-1">${X.esc(s.n)}</h1>${four?'':`<p>${tx(s.sum)}</p>`}</div></header>`;
  const bosses=g.stops.filter(x=>x.boss||x.img2&&!x.kind),strip=intro&&bosses.length>1?`<ul class="g-strip" aria-label="${tr('Bossar','Bosses')}">${bosses.map(x=>`<li><a href="${href(g.slug,x.id)}">${pic(x.img2&&!x.boss?x.img2:x.img,'')}<span>${X.esc(x.short)}</span></a></li>`).join('')}</ul>`:'';
  const foot=`<nav class="g-pn" aria-label="${tr('Nästa och förra','Next and previous')}">${pv?`<a class="ghostbtn tall" href="${href(g.slug,pv.id)}">${tr('Tillbaka','Back')}</a>`:''}${nx?`<a class="big" href="${href(g.slug,nx.id)}">${tr(`Nästa: ${X.esc(nx.short)}`,`Next: ${X.esc(nx.short)}`)}</a>`:'<a class="big" href="#guides">'+tr('Till alla guider','To all guides')+'</a>'}</nav>`;
  return intro?`<div class="gp g-intro">${head}${strip}${whoHtml()}${barHtml(g,1)}<article>${body}${foot}</article></div>`
    :`<div class="gp"><div class="g-chips">${routeHtml(g,s)}</div>${whoHtml()}${barHtml(g,four)}<div class="g-grid"><aside>${mapHtml(g,s)}${routeHtml(g,s)}</aside><article>${head}${body}${foot}</article></div></div>`;
}

/* ---------- drawing ---------- */
function load(slug){
  if(loading[slug])return;loading[slug]=1;failed='';const t=document.createElement('script');t.src=BASE+slug+'.js?v='+VER;
  t.onerror=()=>{loading[slug]=0;failed=slug;t.remove();draw(true)};document.head.appendChild(t);
}
const VER=(document.currentScript&&new URL(document.currentScript.src).searchParams.get('v'))||'1';
function current(){const w=where(),d=DATA[w.slug],g=d&&LankLang.view(d);return g?{g,s:g.stops.find(x=>x.id===w.stop||parts(x).some(p=>p.id===w.stop))||g.stops[0]}:null}
function draw(force){
  if(!el||!X)return;const w=where(),known=ALL.find(g=>g.slug===w.slug&&g.ready);
  const key=[LankLang.now,w.slug,w.stop,st.role,st.cls,st.mode,!!DATA[w.slug],failed,X.me(),whoKey(X.mine())].join('|');if(key===shown&&!force)return;shown=key;
  if(LankClasses.has(w.slug)){el.innerHTML=LankClasses.page(w.slug,w.stop,X,BASE);spy();return}
  if(!known){el.innerHTML=LankCatalog.find(w.slug)?LankCatalog.page(w.slug,X):LankCatalog.list(X,BASE,w.slug);return}
  LankLoot.load(BASE,()=>draw(true));
  if(!DATA[w.slug]){el.innerHTML=failed===w.slug?`<div class="gp"><header class="g-head"><h1>${X.esc(known.n)}</h1><p>${tr('Guiden gick inte att hämta. Kontrollera anslutningen och försök igen.','The guide could not be loaded. Check your connection and try again.')}</p></header><p><button type="button" class="big" data-g="retry">${tr('Försök igen','Try again')}</button></p></div>`:`<div class="gp"><p class="g-mut">${tr('Hämtar guiden…','Loading the guide…')}</p></div>`;if(failed!==w.slug)load(w.slug);return}
  const{g,s}=current();el.innerHTML=guideHtml(g,s);
  const on=el.querySelector('.g-chips [aria-current]');if(on){const b=on.closest('ol');b.scrollLeft=on.offsetLeft-b.clientWidth/2+on.offsetWidth/2}
  spy();
}
/* redraw after a choice without moving the page under the reader: keep the pressed control where it was */
function redraw(from){
  const sel=from&&from.dataset.g?`[data-g="${from.dataset.g}"]${from.dataset.v!==undefined?`[data-v="${from.dataset.v}"]`:''}${from.dataset.q!==undefined?`[data-q="${from.dataset.q}"]`:''}`:'';
  /* the bar stays put, so keep the section the reader is in instead */
  const held=from&&from.closest('.g-bar')&&spy(),was=held&&el.querySelector('#g-'+held)?el.querySelector('#g-'+held).getBoundingClientRect().top:null;
  const near=from&&from.closest('.g-bar,.g-cl,.g-floors,.g-qz,.g-ck'),k=near&&'.'+near.classList[0];
  const find=()=>sel?el.querySelector(k?k+' '+sel:sel):null,top=from?from.getBoundingClientRect().top:0;
  draw(true);const n=find(),h=was!==null&&el.querySelector('#g-'+held);if(h){scrollBy(0,h.getBoundingClientRect().top-was);spy()}if(n){if(!h)scrollBy(0,n.getBoundingClientRect().top-top);if(!n.disabled)n.focus({preventScroll:true})}
}
/* which section is under the bar; marks its button and returns its key, '' above the first (then the first is marked) */
function spy(){
  const bar=el&&el.querySelector('.g-bar'),nav=bar&&bar.querySelector('.g-secs');if(!nav)return'';
  const y=bar.getBoundingClientRect().bottom+60;let k='';
  for(const s of el.querySelectorAll('.g-part'))if(s.getBoundingClientRect().top<=y)k=s.id.slice(2);
  if(k&&innerHeight+scrollY>=document.documentElement.scrollHeight-4)k=nav.lastElementChild.dataset.v;
  nav.querySelectorAll('button').forEach(b=>b.dataset.v===(k||'intro')?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));return k;
}
let due=0;addEventListener('scroll',()=>{if(!due)due=requestAnimationFrame(()=>{due=0;spy()})},{passive:true});
function toSec(k){
  const s=el.querySelector('#g-'+k),bar=el.querySelector('.g-bar');if(!s)return;
  const top=parseFloat(getComputedStyle(bar).top)||0;
  /* glides when it is near, goes straight there when it is far */
  const y=s.getBoundingClientRect().top+scrollY-top-bar.offsetHeight-20,near=Math.abs(y-scrollY)<innerHeight*1.5&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
  scrollTo({top:y,behavior:near?'smooth':'auto'});
  s.querySelector('h2').focus({preventScroll:true});
}
function setRole(r){st.role=r;if(st.cls&&!canRole(cls(st.cls),r))st.cls='';save()}
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('#s-guides [data-g]');if(!b||b.tagName==='SELECT'||b.tagName==='INPUT')return;const v=b.dataset.v,c=current(),ar=b.closest('.g-ar'),at=c&&(ar?parts(c.s).find(p=>p.id===ar.dataset.stop):c.s);
  switch(b.dataset.g){
    case'role':{const first=!st.role;setRole(v);if(first&&!b.closest('.g-bar')){draw(true);const h=el.querySelector('.g-me,.g-sec');h&&h.scrollIntoView({block:'center'});spy()}else redraw(b);break}
    case'mode':st.mode=v;save();redraw(b);break;
    case'mine':{const m=X.mine();if(m){st.role=m.role;st.cls=m.cls;save()}draw(true);break}
    case'cls':st.cls=st.cls===v?'':v;save();redraw(b);break;
    case'floor':st.floor=+v;redraw(b);break;
    case'frame':st.frame[at.id]=+v;arenaPaint(at);break;
    case'sec':toSec(v);break;
    case'next':{const n=frames(at).length;st.frame[at.id]=(Math.min(st.frame[at.id]||0,n-1)+1)%n;arenaPaint(at);break}
    case'ans':st.quiz[b.dataset.q]=+v;redraw(b);break;
    case'requiz':st.quiz={};draw(true);scrollTo(0,0);break;
    case'retry':failed='';LankLoot.retry();draw(true);break;
    default:{const w=where();if(LankClasses.has(w.slug)&&LankClasses.act(b.dataset.g,v,w.slug,w.stop))redraw(b);break}
    case'copy':{const t=pickMode(parts(c.s).find(p=>p.id===v).copy).replace(/\*\*/g,'');(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>X.toast(tr('Kopierat','Copied')),()=>X.toast(tr('Gick inte att kopiera. Markera texten i stället.','Could not copy. Select the text instead.')));break}
  }
});
document.addEventListener('change',e=>{
  const t=e.target;if(!t.closest||!t.closest('#s-guides'))return;
  if(t.dataset.g==='cls'){st.cls=t.value;save();redraw(t)}
  else if(t.dataset.g==='tick'){const c=current();if(t.checked)ticks[c.g.slug+t.dataset.v]=1;else delete ticks[c.g.slug+t.dataset.v];try{localStorage.setItem('lank-guide-ticks',JSON.stringify(ticks))}catch(x){}}
});
/* a new page inside the guides: the site itself only knows the tab */
let last=location.hash;
addEventListener('hashchange',()=>{
  const a=last,b=location.hash;last=b;if(!el||!b.startsWith('#guides'))return;
  st.floor=null;draw();if(a.startsWith('#guides')&&a!==b){scrollTo(0,0);const h=el.querySelector('h1[tabindex]');h&&h.focus({preventScroll:true})}
});
addEventListener('lank-lang',()=>draw());
window.LankGuides={
  draw:()=>draw(true),
  add(g){g.n=g.n||ALL.find(x=>x.slug===g.slug).n;DATA[g.slug]=g;draw()},
  /* called by the site every time it redraws; does nothing when nothing here has changed */
  render(node,ctx){el=node;X=ctx;
    /* a new name, draft or trade sets role and class once; after that the reader may look at another role */
    const m=ctx.mine(),k=whoKey(m);if(m&&k!==st.who){st.role=m.role;st.cls=m.cls;st.who=k;save()}
    if(st.cls&&!cls(st.cls))st.cls='';draw()},
  status:()=>{const n=ALL.filter(g=>g.ready).length;return n===1?ALL.find(g=>g.ready).n:n+tr(' guider',' guides')}
};
})();
