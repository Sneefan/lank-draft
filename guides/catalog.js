/* All WotLK dungeons and raids, and the page that lists them.
   ------------------------------------------------------------------
   p  the phase it opens in. Blizzard has not published phases for our version, so these are the ones from Wrath Classic 2022 to 2024.
   b  bosses in order; [name,phase] when a boss comes later than the place itself, [name,0,note] for a note
   A guide is switched on with ready:1, hero (image in guides/img) and t (the line on its card). */
(function(){
'use strict';
const HC=L('bara heroic','heroic only');
const CATALOG=[
  {id:'raids',n:'Raids',l:[
    {slug:'naxxramas',n:'Naxxramas',p:1,at:'Dragonblight',ready:1,hero:'nx-hero.webp',t:L('Femton bossar, fyra flyglar och Kel\'Thuzad','Fifteen bosses, four wings and Kel\'Thuzad'),b:['Anub\'Rekhan','Grand Widow Faerlina','Maexxna','Noth the Plaguebringer','Heigan the Unclean','Loatheb','Instructor Razuvious','Gothik the Harvester','The Four Horsemen','Patchwerk','Grobbulus','Gluth','Thaddius','Sapphiron','Kel\'Thuzad']},
    {slug:'the-obsidian-sanctum',n:'The Obsidian Sanctum',p:1,at:'Dragonblight',ready:1,hero:'os-hero.webp',t:L('Sartharion, med noll till tre drakar','Sartharion, with zero to three drakes'),b:['Tenebron','Shadron','Vesperon','Sartharion']},
    {slug:'the-eye-of-eternity',n:'The Eye of Eternity',p:1,at:'Borean Tundra',ready:1,hero:'eoe-hero.webp',t:L('Malygos i tre faser, den sista på drake','Malygos in three phases, the last one on a drake'),b:['Malygos']},
    {slug:'vault-of-archavon',n:'Vault of Archavon',p:1,at:'Wintergrasp',about:L('En ny boss kommer i varje phase till och med phase 4.','A new boss is added in each phase up to phase 4.'),b:['Archavon the Stone Watcher',['Emalon the Storm Watcher',2],['Koralon the Flame Watcher',3],['Toravon the Ice Watcher',4]]},
    {slug:'ulduar',n:'Ulduar',p:2,at:'The Storm Peaks',b:['Flame Leviathan','Ignis the Furnace Master','Razorscale','XT-002 Deconstructor','The Assembly of Iron','Kologarn','Auriaya','Hodir','Thorim','Freya','Mimiron','General Vezax','Yogg-Saron','Algalon the Observer']},
    {slug:'trial-of-the-crusader',n:'Trial of the Crusader',p:3,at:'Icecrown',b:['The Northrend Beasts','Lord Jaraxxus','Faction Champions','Twin Val\'kyr','Anub\'arak']},
    {slug:'onyxias-lair',n:'Onyxia\'s Lair',p:3,at:'Dustwallow Marsh',b:['Onyxia']},
    {slug:'icecrown-citadel',n:'Icecrown Citadel',p:4,at:'Icecrown',b:['Lord Marrowgar','Lady Deathwhisper','Gunship Battle','Deathbringer Saurfang','Festergut','Rotface','Professor Putricide','Blood Prince Council','Blood-Queen Lana\'thel','Valithria Dreamwalker','Sindragosa','The Lich King']},
    {slug:'the-ruby-sanctum',n:'The Ruby Sanctum',p:5,at:'Dragonblight',b:['Baltharus the Warborn','Saviana Ragefire','General Zarithrian','Halion']}]},
  {id:'dungeons',n:'Dungeons',l:[
    {slug:'utgarde-keep',n:'Utgarde Keep',p:1,at:'Howling Fjord',ready:1,hero:'uk-hero.webp',t:L('Prince Keleseth, Skarvald och Dalronn, Ingvar the Plunderer','Prince Keleseth, Skarvald and Dalronn, Ingvar the Plunderer'),b:['Prince Keleseth','Skarvald & Dalronn','Ingvar the Plunderer']},
    {slug:'the-nexus',n:'The Nexus',p:1,at:'Borean Tundra',ready:1,hero:'nex-hero.webp',t:L('Grand Magus Telestra, Anomalus, Ormorok och Keristrasza','Grand Magus Telestra, Anomalus, Ormorok and Keristrasza'),b:[['Commander Kolurg',0,HC],'Grand Magus Telestra','Anomalus','Ormorok the Tree-Shaper','Keristrasza']},
    {slug:'azjol-nerub',n:'Azjol-Nerub',p:1,at:'Dragonblight',ready:1,hero:'an-hero.webp',t:L('Krik\'thir, Hadronox och Anub\'arak','Krik\'thir, Hadronox and Anub\'arak'),b:['Krik\'thir the Gatewatcher','Hadronox','Anub\'arak']},
    {slug:'ahnkahet',n:'Ahn\'kahet: The Old Kingdom',p:1,at:'Dragonblight',ready:1,hero:'ak-hero.webp',t:L('Elder Nadox, Prince Taldaram, Jedoga och Herald Volazj','Elder Nadox, Prince Taldaram, Jedoga and Herald Volazj'),b:['Elder Nadox','Prince Taldaram',['Amanitar',0,HC],'Jedoga Shadowseeker','Herald Volazj']},
    {slug:'draktharon-keep',n:'Drak\'Tharon Keep',p:1,at:'Grizzly Hills',ready:1,hero:'dtk-hero.webp',t:L('Trollgore, Novos, King Dred och Tharon\'ja','Trollgore, Novos, King Dred and Tharon\'ja'),b:['Trollgore','Novos the Summoner','King Dred','The Prophet Tharon\'ja']},
    {slug:'the-violet-hold',n:'The Violet Hold',p:1,at:'Dalaran',ready:1,hero:'vh-hero.webp',t:L('Två av sex slumpade bossar, sedan Cyanigosa','Two of six random bosses, then Cyanigosa'),about:L('Två av de sex första bossarna kommer varje gång, och alltid Cyanigosa sist.','Two of the first six bosses appear each run, and Cyanigosa always comes last.'),b:['Erekem','Moragg','Ichoron','Xevozz','Lavanthor','Zuramat the Obliterator','Cyanigosa']},
    {slug:'gundrak',n:'Gundrak',p:1,at:'Zul\'Drak',ready:1,hero:'gd-hero.webp',t:L('Slad\'ran, Drakkari Colossus, Moorabi och Gal\'darah','Slad\'ran, Drakkari Colossus, Moorabi and Gal\'darah'),b:['Slad\'ran','Drakkari Colossus','Moorabi',['Eck the Ferocious',0,HC],'Gal\'darah']},
    {slug:'halls-of-stone',n:'Halls of Stone',p:1,at:'The Storm Peaks',ready:1,hero:'hos-hero.webp',t:L('Krystallus, Maiden of Grief, Tribunal of Ages och Sjonnir','Krystallus, Maiden of Grief, Tribunal of Ages and Sjonnir'),b:['Krystallus','Maiden of Grief','Tribunal of Ages','Sjonnir the Ironshaper']},
    {slug:'halls-of-lightning',n:'Halls of Lightning',p:1,at:'The Storm Peaks',ready:1,hero:'hol-hero.webp',t:L('Bjarngrim, Volkhan, Ionar och Loken','Bjarngrim, Volkhan, Ionar and Loken'),b:['General Bjarngrim','Volkhan','Ionar','Loken']},
    {slug:'the-oculus',n:'The Oculus',p:1,at:'Borean Tundra',ready:1,hero:'oc-hero.webp',t:L('Drakos, Varos, Urom och Eregos','Drakos, Varos, Urom and Eregos'),b:['Drakos the Interrogator','Varos Cloudstrider','Mage-Lord Urom','Ley-Guardian Eregos']},
    {slug:'the-culling-of-stratholme',n:'The Culling of Stratholme',p:1,at:'Caverns of Time',ready:1,hero:'cos-hero.webp',t:L('Meathook, Salramm, Epoch och Mal\'Ganis','Meathook, Salramm, Epoch and Mal\'Ganis'),b:['Meathook','Salramm the Fleshcrafter','Chrono-Lord Epoch',['Infinite Corruptor',0,HC],'Mal\'Ganis']},
    {slug:'utgarde-pinnacle',n:'Utgarde Pinnacle',p:1,at:'Howling Fjord',ready:1,hero:'up-hero.webp',t:L('Svala, Gortok, Skadi och Ymiron','Svala, Gortok, Skadi and Ymiron'),b:['Svala Sorrowgrave','Gortok Palehoof','Skadi the Ruthless','King Ymiron']},
    {slug:'trial-of-the-champion',n:'Trial of the Champion',p:3,at:'Icecrown',about:L('I den andra striden möter ni antingen Eadric eller Paletress.','The second fight is either Eadric or Paletress.'),b:['Grand Champions','Eadric the Pure','Argent Confessor Paletress','The Black Knight']},
    {slug:'the-forge-of-souls',n:'The Forge of Souls',p:4,at:'Icecrown',b:['Bronjahm','Devourer of Souls']},
    {slug:'pit-of-saron',n:'Pit of Saron',p:4,at:'Icecrown',b:['Forgemaster Garfrost','Ick & Krick','Scourgelord Tyrannus']},
    {slug:'halls-of-reflection',n:'Halls of Reflection',p:4,at:'Icecrown',b:['Falric','Marwyn','The Lich King']}]}
];
const ALL=CATALOG.flatMap(c=>c.l),view=()=>LankLang.view(CATALOG);
const opens=p=>tr(`Släpps i phase ${p}`,`Released in phase ${p}`);
const chev='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const note=()=>`<p class="g-foot">${tr('Blizzard har inte släppt någon phase-plan för vår version, så det här följer Wrath Classic från 2022.','Blizzard has not published phases for our version, so these follow Wrath Classic from 2022.')}</p>`;
window.LankCatalog={
  all:ALL,
  find:slug=>ALL.find(g=>g.slug===slug),
  /* where a guide belongs: ['#guides/raids','Raids'] */
  home(slug){const c=CATALOG.find(x=>x.l.some(g=>g.slug===slug));return['#guides/'+c.id,c.n]},
  /* #guides, or only one kind: #guides/raids, #guides/dungeons and #guides/classes */
  list(X,base,only){
    const cl=only==='classes',kind=cl?{n:'Classes'}:CATALOG.find(c=>c.id===only),all=view(),tab=(h,n,on)=>`<a href="#guides${h}"${on?' aria-current="page"':''}>${n}</a>`;
    return `<div class="gp"><header class="g-head"><h1 tabindex="-1">${kind?kind.n:'Guides'}</h1><p>${cl?tr('Välj din spec: rotation, talanger, glyphs och bästa items i phase 1.','Pick your spec: rotation, talents, glyphs and the best items in phase 1.'):tr('Välj din roll, så visar guiden bara det du behöver veta.','Pick your role and the guide shows only what you need to know.')}</p>
      <nav class="g-kinds" aria-label="${tr('Typ av guide','Kind of guide')}">${tab('',tr('Alla','All'),!kind)}${all.map(c=>tab('/'+c.id,c.n,c.id===only)).join('')}${tab('/classes','Classes',cl)}</nav></header>
      ${all.filter(c=>!kind||c.id===only).map(c=>{const ready=c.l.filter(g=>g.ready),rest=c.l.filter(g=>!g.ready);return `<section class="g-cat">${kind?'':`<h2>${c.n}</h2>`}
        ${ready.length?`<div class="g-cards">${ready.map(g=>`<a class="g-card" href="#guides/${g.slug}"><img src="${base}img/${g.hero}" alt=""><span><b>${X.esc(g.n)}</b><small>${X.esc(g.t)}</small></span>${chev}</a>`).join('')}</div>`:''}
        ${rest.length?`<ul class="g-all2">${rest.map(g=>`<li><a href="#guides/${g.slug}"${g.p>1?` class="later" data-tip="${opens(g.p)}"`:''}><span>${X.esc(g.n)}</span><small>${g.p>1?'Phase '+g.p:tr('Guide på väg','Guide coming')}</small></a></li>`).join('')}</ul>`:''}</section>`}).join('')}
      ${!kind||cl?`<section class="g-cat">${kind?'':'<h2>Classes</h2>'}${LankClasses.all(X,base)}</section>`:''}
      ${note()}</div>`;
  },
  /* the menu under Guides in the header: each kind on its own. x is for the classes, see classes.js */
  menu(x){
    const row=g=>`<li><a href="#guides/${g.slug}" class="${g.ready?'rdy':g.p>1?'later':''}"><span>${g.n}</span>${g.ready||g.p>1?`<small>${g.ready?'Guide':'Phase '+g.p}</small>`:''}</a></li>`;
    return CATALOG.map(c=>`<section class="${c.id}"><h2><a href="#guides/${c.id}">${c.n}${chev}</a></h2><ul>${[...c.l].sort((a,b)=>(b.ready||0)-(a.ready||0)).map(row).join('')}</ul></section>`).join('')+LankClasses.menu(x)+`<p><a href="#guides">${tr('Visa alla guider','Show all guides')}</a></p>`;
  },
  /* a place without a guide yet: when it opens and who is in there */
  page(slug,X){
    const g=view().flatMap(c=>c.l).find(x=>x.slug===slug),later=g.p>1;
    return `<div class="gp g-later"><header class="g-head"><a class="g-back" href="${LankCatalog.home(slug)[0]}">${LankCatalog.home(slug)[1]}</a><h1 tabindex="-1">${X.esc(g.n)}</h1><p class="g-when${later?' later':''}">${later?opens(g.p):tr('Öppen från phase 1. Guiden är inte skriven än.','Open from phase 1. The guide is not written yet.')}</p></header>
      <section class="g-sec"><h2>${g.b.length>1?tr('Bossar','Bosses'):'Boss'}</h2>${g.about?`<p class="g-mut">${X.esc(g.about)}</p>`:''}<ol class="g-bosses">${g.b.map(b=>{const[n,p,t]=[].concat(b);return `<li><span>${X.esc(n)}</span>${p&&p>g.p?`<small>${opens(p)}</small>`:t?`<small>${t}</small>`:''}</li>`}).join('')}</ol><p class="g-mut">${tr('Ingång','Entrance')}: ${X.esc(g.at)}</p></section>
      ${note()}</div>`;
  }
};
})();
