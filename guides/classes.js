/* LANK class guides: #guides/classes, #guides/<class> and #guides/<class>/<spec>.
   ------------------------------------------------------------------
   Two files per class, loaded the first time someone opens it:
     guides/classes/<class>.js        the texts, written by hand:  LankClasses.add('<class>',{...})
     guides/classes/data/<class>.js   talents, glyphs, gear and tooltips, written by tools/class-data.py. Never edit it by hand
   Run the script again when a text names a spell or a consumable for the first time. It stops at a name that does not exist.

   Texts: L('svensk text','English text'), a plain string is the same in both, **bold**. See lang.js.
   THE TEMPLATE. Every spec has the same five sections in the same order, and the page builds them from the fields:
     Introduction       sum, d (difficulty 1-5, our own judgement), good[], bad[], raid[[talent or spell,what the others get]]
     Quick Start        quick[] three lines that are enough to begin with, and the names from stats
     Rotation           open[] spells in order, opennote   rot[[spell,when]] one target, for a healer the tank   rotnote
                        aoe[[spell,when]] several targets, for a healer the raid   cd[[spell,when]]   err[] common mistakes
     Talents & Glyphs   from the data file
     Gear               stats[[name,cap or note]] in order, statnote, gear (which weapons), gearnote, cons[] names of consumables.
                        The lists of items come from the data file
   lead on the class is one line for the whole class. specs are in the order of CLASSES in index.html, and SPECS below has their addresses. */
(function(){
'use strict';
const SPECS={deathknight:['blood','frost','unholy'],druid:['balance','feral-bear','feral-cat','restoration'],hunter:['beast-mastery','marksmanship','survival'],mage:['arcane','fire','frost'],paladin:['holy','protection','retribution'],
  priest:['discipline','holy','shadow'],rogue:['assassination','combat','subtlety'],shaman:['elemental','enhancement','restoration'],warlock:['affliction','demonology','destruction'],warrior:['arms','fury','protection']};
const SECS=[['intro','Introduction','Intro'],['quick','Quick Start','Quick'],['rot','Rotation','Rotation'],['tal','Talents & Glyphs','Talents'],['gear','Gear','Gear']];
const VER=(document.currentScript&&new URL(document.currentScript.src).searchParams.get('v'))||'1';
const TEXT={},DATA={},loading={},build={},gear={};
let X=null,BASE='',cur='',failed='';

const cls=id=>X.classes.find(c=>c.id===id);
const href=(c,si)=>'#guides/'+c+(si===undefined||si===null||!SPECS[c][si]?'':'/'+SPECS[c][si]);
const tx=s=>X.esc(s).replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0').replace(/(\d) %/g,'$1\u00a0%').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const chev='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const img=(ic,c='')=>`<img class="g-ic${c}" src="${BASE}icons/${ic}.jpg" alt="" width="44" height="44" loading="lazy">`;
const full=(c,si)=>c.s[si][0]+' '+c.n;
const mine=()=>{const m=X.mine();return m&&SPECS[m.cls]?m:null};

/* ---------- pieces ---------- */
/* something with a tooltip. key: s|spell, t|tree.talent.points, g|glyph, m|gem, c|consumable */
const tipped=(key,inner,c)=>`<button type="button" class="${c}" data-spell="${X.esc(key)}">${inner}</button>`;
const spell=n=>DATA[cur].spells[n]||{n,ic:'inv_misc_questionmark'};
const list=(a,c='')=>`<ul class="g-ul${c}">${a.map(t=>`<li>${tx(t)}</li>`).join('')}</ul>`;
const rows=(l,num)=>`<ol class="c-rows${num?' num':''}">${l.map(([n,t],i)=>`<li>${num?`<i>${i+1}</i>`:''}${tipped('s|'+n,img(spell(n).ic),'c-i')}<div><h4>${X.esc(n)}</h4>${String(t)?`<p>${tx(t)}</p>`:''}</div></li>`).join('')}</ol>`;
const sec=(k,body)=>`<section class="g-part" id="g-${k}"><header><h2 tabindex="-1">${X.esc(SECS.find(x=>x[0]===k)[1])}</h2></header>${body}</section>`;
const sub=(h,body)=>`<div class="g-sec"><h3>${h}</h3>${body}</div>`;
const note=t=>t?`<p class="g-note">${tx(t)}</p>`:'';
const dif=d=>`<span class="g-dif" role="img" aria-label="${tr(`${d} av 5`,`${d} out of 5`)}">${[1,2,3,4,5].map(i=>`<i${i<=d?' class="on"':''}></i>`).join('')}</span>`;
const role=r=>`<span class="g-rn" style="--c:${X.roles[r].c}">${X.pip(r)}${{T:'Tank',H:'Healer',M:'Melee DPS',R:'Ranged DPS'}[r]}</span>`;
const choice=(g,l,on)=>l.length>1?`<div class="c-pick" role="group">${l.map((n,i)=>`<button type="button" data-g="${g}" data-v="${i}" aria-pressed="${i===on}">${X.esc(n)}</button>`).join('')}</div>`:'';

/* ---------- talents ---------- */
const sum=p=>[...p].reduce((a,b)=>a+ +b,0);
function treesHtml(d,b){
  return `<div class="c-trees">${d.trees.map((t,ti)=>{
    const p=b.p[ti],last=Math.max(0,...t.t.map((x,i)=>p[i]!=='0'?x.r+1:0));
    /* the lines between a talent and the one it needs, drawn under the icons */
    const lines=t.t.map((x,i)=>x.q?`<path${p[i]!=='0'?' class="on"':''} d="M${x.q[1]*50+25} ${x.q[0]*52+26}L${x.c*50+25} ${x.r*52+26}"/>`:'').join('');
    return `<section class="c-tree${last?'':' none'}" style="--rows:${last}"><h4>${X.esc(t.n)}<b>${sum(p)}</b></h4><div><svg viewBox="0 0 200 572" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>${t.t.map((x,i)=>`<button type="button" class="c-t${p[i]==='0'?'':+p[i]===x.m?' full':' some'}" style="grid-area:${x.r+1}/${x.c+1}" data-spell="t|${ti}.${i}.${p[i]}" aria-label="${X.esc(x.n)}, ${p[i]}/${x.m}">${img(x.ic)}${p[i]==='0'?'':`<i>${p[i]}/${x.m}</i>`}</button>`).join('')}</div></section>`}).join('')}</div>`;
}
function talHtml(d,s,k){
  const l=d.specs[s].b,i=Math.min(build[k]||0,l.length-1),b=l[i];
  const gl=(h,a)=>a.length?sub(h,`<ul class="c-gl">${a.map(g=>`<li>${img(d.glyphs[g].ic)}<div><h4>${X.esc(d.glyphs[g].n)}</h4><p>${X.esc(d.glyphs[g].d)}</p></div></li>`).join('')}</ul>`):'';
  return `<div class="g-sec"><div class="c-h"><h3>${b.p.map(sum).join(' / ')}</h3>${choice('cbuild',l.map(x=>x.n),i)}</div>${treesHtml(d,b)}<p class="g-foot">${tr('Peka eller tryck på en talang för att se vad den gör.','Point at or tap a talent to see what it does.')}</p></div><div class="c-two">${gl('Major Glyphs',b.M)}${gl('Minor Glyphs',b.m)}</div>`;
}

/* ---------- gear ---------- */
function from(s){
  const place=s.g?LankCatalog.find(s.g[0]).n:s.z,m=/^\d/.test(s.m||'')?s.m+'-player':s.m;
  const boss=s.g?`<a href="#guides/${s.g.join('/')}">${X.esc(s.b)}</a>`:X.esc(s.b||'');
  const at=[place,m].filter(Boolean).map(X.esc).join(', ');
  switch(s.k){
    case'drop':return boss?`${boss}<small>${at}</small>`:at;
    case'token':return `${boss||'Naxxramas'}<small>Tier token${m?', '+X.esc(m):''}</small>`;
    case'craft':return `${X.esc(s.z)}<small>${tr('Tillverkas','Crafted')}</small>`;
    case'quest':return s.z?`${X.esc(s.z)}<small>Quest</small>`:'Quest';
    case'emblem':return `${X.esc(s.z)}<small>${tr('Säljs i Dalaran','Sold in Dalaran')}</small>`;
    case'sold':return `${X.esc(s.z)}<small>${tr('Säljare','Vendor')}</small>`;
    case'pvp':return 'PvP';
    case'world':return `World drop<small>${tr('Går att köpa på Auction House','Can be bought on the Auction House')}</small>`;
  }
  return `<small>${tr('WowSims anger ingen källa','WowSims gives no source')}</small>`;
}
function gearList(d,s,k){
  const l=d.specs[s].g;if(!l.length)return'';const i=Math.min(gear[k]||0,l.length-1);
  return `<div class="g-sec"><div class="c-h"><h3>${tr('Bästa items','Best items')}</h3>${choice('cgear',l.map(x=>(x.k==='p'?'BiS phase 1':'Pre-raid')+(x.n?', '+x.n:'')),i)}</div><ul class="c-gear">${l[i].l.map(r=>{
    const it=d.items[r.i];
    return `<li><span class="c-slot">${r.s}</span><button type="button" class="g-it" data-item="${r.i}">${img(it.ic,it.q===4?' ep':it.q===3?' ra':'')}<span class="g-in"><b class="${it.q===4?'ep':it.q===3?'ra':'q2'}">${X.esc(it.n)}</b>${r.e?`<small class="en">${X.esc(r.e)}</small>`:''}</span></button><span class="c-gems">${(r.g||[]).map(g=>tipped('m|'+g,`<img src="${BASE}icons/${d.gems[g].ic}.jpg" alt="${X.esc(d.gems[g].n)}" width="24" height="24" loading="lazy">`,'c-gem')).join('')}</span><span class="c-src">${from(it.src)}</span></li>`}).join('')}</ul>
    <p class="g-foot">${tr('Listan kommer från WowSims. Ett item med lite mindre stats gör sällan stor skillnad, men håll hit cap. En del enchants kräver ett yrke, som Engineering eller Tailoring.','The list comes from WowSims. An item with slightly lower stats rarely matters much, but keep your hit cap. Some enchants need a profession, such as Engineering or Tailoring.')}</p></div>`;
}

/* ---------- the pages ---------- */
const bar=(c,si)=>`<div class="g-bar c-bar"><nav class="c-specs" aria-label="Spec">${c.s.map((s,i)=>`<a href="${href(c.id,i)}"${i===si?' aria-current="page"':''}>${X.spec(c.id,i,26)}<span>${s[0]}</span></a>`).join('')}</nav>
  <nav class="g-secs" aria-label="${tr('Delar av sidan','Sections of the page')}">${SECS.map(([k,n,s])=>`<button type="button" data-g="sec" data-v="${k}"><span class="l">${X.esc(n)}</span><span class="s" aria-hidden="true">${s}</span></button>`).join('')}</nav></div>`;
function specHtml(c,si){
  const s=LankLang.view(TEXT[c.id]).specs[si],d=DATA[c.id],k=c.id+si,r=c.s[si][1],heal=r==='H';
  const nx=(si+1)%c.s.length;
  return `<div class="gp c-page" style="--c:${c.c}"><header class="g-top">${X.spec(c.id,si,72)}<div><p class="g-crumb"><a href="#guides/classes">Classes</a> <span><a href="${href(c.id)}">${c.n}</a></span></p><h1 tabindex="-1">${full(c,si)}</h1></div></header>${bar(c,si)}<article>
    ${sec('intro',`<p class="g-lead2">${tx(s.sum)}</p><dl class="g-facts c-facts"><div><dt>${tr('Roll','Role')}</dt><dd>${role(r)}</dd></div><div><dt>${tr('Svårighet','Difficulty')}</dt><dd>${dif(s.d)}</dd></div></dl>
      <div class="c-two">${sub(tr('Styrkor','Strengths'),list(s.good,' yes'))}${sub(tr('Svagheter','Weaknesses'),list(s.bad,' x'))}</div>
      ${s.raid.length?sub(tr('Det här ger du raiden','What you bring to the raid'),rows(s.raid)):''}`)}
    ${sec('quick',`<div class="g-me"><h3>${tr('Börja här','Start here')}</h3>${list(s.quick,' lg')}</div>${sub(tr('Stats i ordning','Stats in order'),`<p class="c-prio">${s.stats.map(x=>`<span>${X.esc(x[0])}</span>`).join(chev)}</p>`)}`)}
    ${sec('rot',`${sub(tr('Öppning','Opener'),`<ol class="c-open">${s.open.map(n=>`<li>${tipped('s|'+n,img(spell(n).ic)+`<span>${X.esc(n)}</span>`,'c-o')}</li>`).join('')}</ol>${s.opennote?`<p class="g-mut">${tx(s.opennote)}</p>`:''}`)}
      <div class="c-two">${sub(heal?tr('På tanken','On the tank'):tr('Ett mål, viktigast först','One target, most important first'),rows(s.rot,1)+(s.rotnote?`<p class="g-mut">${tx(s.rotnote)}</p>`:''))}${sub(heal?tr('På raiden','On the raid'):tr('Flera mål','Several targets'),rows(s.aoe,1))}</div>
      <div class="c-two">${sub('Cooldowns',rows(s.cd))}${sub(tr('Vanliga misstag','Common mistakes'),list(s.err,' x'))}</div>`)}
    ${sec('tal',talHtml(d,si,k))}
    ${sec('gear',`${sub(tr('Stats och caps','Stats and caps'),`<ol class="c-stats">${s.stats.map(([n,t],i)=>`<li><i>${i+1}</i><b>${X.esc(n)}</b><span>${tx(t)}</span></li>`).join('')}</ol>`)}${note(s.statnote)}
      ${sub(tr('Vapen','Weapons'),`<p class="c-p">${tx(s.gear)}</p>`)}${gearList(d,si,k)}${note(s.gearnote)}
      ${sub(tr('Flask, mat och potions','Flask, food and potions'),`<div class="c-cons">${s.cons.map(n=>tipped('c|'+n,img(d.cons[n].ic)+`<span>${X.esc(n)}</span>`,'c-o')).join('')}</div>`)}`)}
    <section class="g-src"><h2>${tr('Källor','Sources')}</h2><p>${tr('Talanger, glyphs och items kommer från WowSims, rotationen är jämförd med Icy Veins. Svårigheten är vår egen bedömning. Phases följer Wrath Classic från 2022.','Talents, glyphs and items come from WowSims, and the rotation is compared with Icy Veins. The difficulty is our own judgement. Phases follow Wrath Classic from 2022.')}</p><p><a href="https://github.com/wowsims/wotlk" target="_blank" rel="noopener">WowSims WotLK</a><br><a href="https://www.icy-veins.com/wotlk-classic/" target="_blank" rel="noopener">Icy Veins, WotLK Classic</a></p></section>
    <nav class="g-pn" aria-label="${tr('Fler guider','More guides')}"><a class="ghostbtn tall" href="#guides/classes">${tr('Alla klasser','All classes')}</a><a class="big" href="${href(c.id,nx)}">${full(c,nx)}</a></nav></article></div>`;
}
/* one class: what it is, and its specs to choose from */
function classHtml(c){
  const t=LankLang.view(TEXT[c.id]),m=mine();
  return `<div class="gp c-page" style="--c:${c.c}"><header class="g-top">${X.crest(c.id,84)}<div><p class="g-crumb"><a href="#guides/classes">Classes</a></p><h1 tabindex="-1">${c.n}</h1><p>${tx(t.lead)}</p></div></header>
    <ul class="c-cards">${t.specs.map((s,i)=>`<li><a href="${href(c.id,i)}">${X.spec(c.id,i,56)}<span><b>${c.s[i][0]}${m&&m.cls===c.id&&m.si===i?`<em>${tr('Din spec','Your spec')}</em>`:''}</b><small class="c-m">${role(c.s[i][1])}${dif(s.d)}</small><small>${tx(s.sum)}</small></span>${chev}</a></li>`).join('')}</ul>
    <nav class="g-pn"><a class="ghostbtn tall" href="#guides/classes">${tr('Alla klasser','All classes')}</a></nav></div>`;
}
/* all classes with their specs, also used on #guides */
function allHtml(){
  const m=mine(),c=m&&cls(m.cls),has=m&&c.s[m.si];
  return `${m?`<p class="c-mine" style="--c:${c.c}"><a href="${href(m.cls,m.si)}">${has?X.spec(m.cls,m.si,48):X.crest(m.cls,48)}<span><small>${tr('Du spelar','You play')}</small><b>${has?full(c,m.si):c.n}</b></span>${chev}</a></p>`:X.me()?'':`<p class="c-who"><button type="button" class="lnk" data-act="me">${tr('Välj vem du är, så får du din egen spec överst','Choose who you are to get your own spec at the top')}</button></p>`}
    <ul class="c-all">${X.classes.map(c=>`<li style="--c:${c.c}"><a class="c-n" href="${href(c.id)}">${X.crest(c.id,40)}<b>${c.n}</b></a><div>${c.s.map((s,i)=>`<a href="${href(c.id,i)}">${X.spec(c.id,i,28)}<span>${s[0]}</span></a>`).join('')}</div></li>`).join('')}</ul>`;
}
function load(id){
  if(loading[id])return;loading[id]=1;failed='';
  for(const f of[id,'data/'+id]){
    const t=document.createElement('script');t.src=BASE+'classes/'+f+'.js?v='+VER;
    t.onerror=()=>{loading[id]=0;failed=id;t.remove();LankGuides.draw()};document.head.appendChild(t);
  }
}
const ready=id=>TEXT[id]&&DATA[id];

window.LankClasses={
  add(id,t){TEXT[id]=t;if(ready(id))LankGuides.draw()},
  data(id,d){DATA[id]=d;if(ready(id))LankGuides.draw()},
  /* the address of a class guide, si = index in CLASSES[..].s. Without si the page of the class */
  href,
  has:id=>!!SPECS[id],
  all(x,base){X=x;BASE=base;return allHtml()},
  /* a page: id = the class, stop = the spec */
  page(id,stop,x,base){
    X=x;BASE=base;cur=id;const c=cls(id);
    if(!ready(id)){const bad=failed===id;if(!bad)load(id);return `<div class="gp">${bad?`<header class="g-head"><h1>${c.n}</h1><p>${tr('Guiden gick inte att hämta. Kontrollera anslutningen och försök igen.','The guide could not be loaded. Check your connection and try again.')}</p></header><p><button type="button" class="big" data-g="cretry">${tr('Försök igen','Try again')}</button></p>`:`<p class="g-mut">${tr('Hämtar guiden…','Loading the guide…')}</p>`}</div>`}
    const si=SPECS[id].indexOf(stop);LankLoot.use({X,base:BASE,role:'A',cls:id,mode:'n'});
    return si<0?classHtml(c):specHtml(c,si);
  },
  /* a button on the page; true when the page has to be drawn again */
  act(g,v,id,stop){
    const k=id+SPECS[id].indexOf(stop);
    if(g==='cbuild')build[k]=+v;else if(g==='cgear')gear[k]=+v;else if(g==='cretry')failed='';else return false;
    return true;
  },
  /* the facts of an item in a gear list, in the format of items.js, and of a set. For loot.js */
  item:id=>DATA[cur]&&DATA[cur].items[id],
  set:id=>DATA[cur]&&DATA[cur].sets[id],
  /* the tooltip of anything else, in English as in the game */
  tip(key){
    const d=DATA[cur],k=key[0],id=key.slice(2);let o,small='',gy='';
    if(k==='t'){const[t,i,p]=id.split('.').map(Number),x=d.trees[t].t[i];o={n:x.n,ic:x.ic,d:x.d[Math.max(0,p-1)]};small=`Rank ${p}/${x.m}`;if(!p)gy=tr('Inte med i den här builden','Not in this build')}
    else{o=({s:d.spells,g:d.glyphs,m:d.gems,c:d.cons})[k][id]||{n:id};small=(o.f||[]).join(' · ')}
    return `<div class="tt-h">${o.ic?img(o.ic):''}<b>${X.esc(o.n)}</b></div>${small?`<p class="gy">${X.esc(small)}</p>`:''}${o.d?`<p class="${k==='m'||k==='c'?'gr':'il'}">${X.esc(o.d)}</p>`:''}${gy?`<p class="gy">${gy}</p>`:''}`;
  },
  /* the column in the menu under Guides. x: {classes,crest,mine} from the site */
  menu(x){
    const m=x.mine(),ok=m&&SPECS[m.cls],c=ok&&x.classes.find(k=>k.id===m.cls),own=ok&&c.s[m.si]?`<li><a class="rdy" href="${href(m.cls,m.si)}"><span>${c.s[m.si][0]} ${c.n}</span><small>${tr('Du','You')}</small></a></li>`:'';
    return `<section class="classes"><h2><a href="#guides/classes">Classes${chev}</a></h2><ul>${own}${x.classes.map(c=>`<li><a href="${href(c.id)}"><span class="cn" style="--c:${c.c}">${x.crest(c.id,22)}${c.n}</span></a></li>`).join('')}</ul></section>`;
  }
};
})();
