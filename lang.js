/* Swedish and English. The visitor picks with the flags in the header; the choice stays on the device.
   ------------------------------------------------------------------
   tr('svenska','english')  the text in the language chosen now. Only inside code that draws, never in a constant,
                            or it stays in the language the page was opened in.
   L('svenska','english')   both texts, for data (guide files, lists). LankLang.view(data) gives the data in the chosen language.
   A plain string in data means the same text in both languages (names of bosses, spells and items). */
(function(){
'use strict';
let lang='sv';
try{const s=localStorage.getItem('lank-lang');if(s==='en'||s==='sv')lang=s}catch(e){}
class Two{constructor(sv,en){this.sv=sv;this.en=en}toString(){return this[lang]}toJSON(){return this[lang]}}
const views=new WeakMap();
const walk=v=>{
  if(v instanceof Two)return v[lang];
  if(Array.isArray(v))return v.map(walk);
  if(v&&Object.getPrototypeOf(v)===Object.prototype){const o={};for(const k in v)o[k]=walk(v[k]);return o}
  return v;
};
const page=()=>{document.documentElement.lang=lang};
page();
window.L=(sv,en)=>new Two(sv,en);
window.tr=(sv,en)=>lang==='en'?en:sv;
window.LankLang={
  get now(){return lang},
  /* same object back for the same data and language, so results can be compared and kept */
  view(data){let c=views.get(data);if(!c)views.set(data,c={});return c[lang]||(c[lang]=walk(data))},
  /* what a function gives in each language, for texts that are sent to other screens */
  both(f){const l=lang;try{lang='sv';const sv=walk(f());lang='en';return{sv,en:walk(f())}}finally{lang=l}},
  get locale(){return lang==='en'?'en-GB':'sv-SE'},
  /* tells everything that draws through the event 'lank-lang' on window */
  set(l){if(l===lang||(l!=='sv'&&l!=='en'))return;lang=l;try{localStorage.setItem('lank-lang',l)}catch(e){}page();dispatchEvent(new Event('lank-lang'))}
};
})();
