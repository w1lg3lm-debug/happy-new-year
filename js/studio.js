// The workshop: every category of the library as rows of pictures and swatches, and the sender's own words.
import {LIB,fonts,inkOf} from './parts.js';
import {HOLIDAYS,LIMIT,OFFER,templates,say,word} from './holidays.js';
import {compose,vars,needFonts,setZoom,darker} from './scene.js';
import {bodyThumb} from './heroes.js';
import {partThumb,PARTS} from './castle.js';
import {S,show,share,draft,stock} from './main.js';
import {minis} from './minis.js';
import {MAX,addMini,act,openSandbox,closeSandbox} from './sandbox.js';
import {chirp} from './sound.js';

const $=i=>document.getElementById(i),TABS={...(OFFER&&{ready:[]}),minis:[],castle:['plan','tower','wall','stone','roof','gate','glow','edge','crest','trim','flag','cloth'],who:['mascot','body','hat','robe','motif','glove','held','beard','skin','eye'],scene:['place','disc','sky','ground','fall','flyer','fw'],words:['font','ribbon'],friends:['left','right'],frame:['border','page','panel']};
const hasBeard=S=>/santa|cupid|queen|elf/.test(S.mascot),needs={beard:hasBeard,skin:S=>/santa|vampire|witch|cupid|queen|elf/.test(S.mascot),eye:()=>true};
// what a hero wears by nature, put on when that hero is chosen
const SUIT={santa:{skin:'rosy',beard:'snow',eye:'blue'},witch:{skin:'green',eye:'yellow'},vampire:{skin:'pale',eye:'red'},cat:{eye:'yellow'},skeleton:{eye:'red'},snowman:{eye:'blue'},bear:{eye:'brown'},elf:{skin:'fair',beard:'ginger',eye:'green'},deer:{eye:'brown'},cupid:{skin:'rosy',beard:'gold',eye:'blue'},queen:{skin:'fair',beard:'chestnut',eye:'green'},frog:{eye:'amber'},unicorn:{eye:'violet'},dragon:{eye:'yellow'},ghost:{eye:'violet'},pumpkin:{eye:'green'}};
// a wall looks best in its own colour
const HUE={ginger:'ginger',ice:'ice',logs:'wood',planks:'wood',brick:'brick'};
let tab='minis',from=null;

/* ---- one small picture per choice ---- */
const ol='stroke="#2a1c2c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"',svg=(box,s,a=ol)=>`<svg viewBox="${box}" aria-hidden="true"><g ${a}>${s}</g></svg>`;
const stripes=c=>`<i style="background:linear-gradient(${c.map((x,i)=>`${x} ${i*100/c.length}% ${(i+1)*100/c.length}%`)})"></i>`,none='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 32 32 8" stroke="#a81c2f" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="20" r="16" fill="none" stroke="#a81c2f" stroke-width="3"/></svg>';
const fallIcon={snow:['#fff','M20 6v28M8 13l24 14M32 13 8 27'],leaves:['#e8762c','M6 20Q20 2 34 20 20 38 6 20zM6 20h28'],confetti:['#ff5b6e','M8 10h8v5H8zM24 8h8v5h-8zM15 22h8v5h-8zM28 28h8v5h-8zM5 30h8v5H5z'],stars:['#ffe38a','M20 4l4 12 12 4-12 4-4 12-4-12-12-4 12-4z'],embers:['#ff8a2c','M12 30h.1M20 12h.1M28 26h.1M30 8h.1M9 15h.1'],hearts:['#ff5b8a','M20 34Q2 20 9 11q7-6 11 3 4-9 11-3 7 9-11 23z'],petals:['#ffb0cc','M8 14q8-8 14 0-8 8-14 0zM20 28q8-8 14 0-8 8-14 0z'],bats:['#1c1430','M20 26q-2-8-7-3-5-8-11-6 8-9 15-5l3 3 3-3q7-4 15 5-6-2-11 6-5-5-7 3z']};
const thumb=(k,id,v)=>{
  if(id==='none')return none;
  if(PARTS.includes(k))return partThumb(k,id,S);
  switch(k){
    case'sky':return`<i style="background:linear-gradient(${v.join()})"></i>`;
    case'ground':return`<i style="background:linear-gradient(${v[0]},${v[1]} 45%,${v[2]} 46%,${v[3]})"></i>`;
    case'fall':return`<svg viewBox="0 0 40 40" class="night" aria-hidden="true"><path d="${fallIcon[id][1]}" fill="${id==='snow'||id==='embers'?'none':fallIcon[id][0]}" stroke="${fallIcon[id][0]}" stroke-width="${id==='embers'?5:3}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    case'fw':case'roof':case'cloth':case'glow':return stripes(v);
    case'stone':return`<i style="background:linear-gradient(${v[2]} 20%,${v[0]} 20% 80%,${v[3]} 80%)"></i>`;
    case'robe':case'skin':case'beard':return`<i style="background:linear-gradient(135deg,${v[0]} 50%,${v[1]})"></i>`;
    case'glove':case'page':case'panel':return`<i style="background:${v}"></i>`;
    case'eye':return`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="#fff" stroke="#2a1c2c" stroke-width="2"/><circle cx="20" cy="20" r="10" fill="${v}"/><circle cx="20" cy="20" r="5" fill="#111"/></svg>`;
    case'ribbon':return`<i style="background:${v[0]};color:${v[4]};border:4px solid ${v[1]}">Aa</i>`;
    case'font':return`<b style="font-family:'${v}',Kurale,serif;font-weight:${fonts[id][3]||400}">Ab</b>`;
    case'place':return svg('-115 -345 230 350',v.a||`<svg x="-115" y="-300" width="230" height="300" viewBox="700 220 260 300">${v.wide}</svg>`,'stroke="#2a1c2c" stroke-width="2" stroke-linejoin="round"');
    case'flyer':return svg(id==='sleigh'?'310 -10 260 110':'210 -30 340 160',v);
    case'disc':return svg('-275 -275 550 550',v.join(''));
    case'mascot':{const o=SUIT[id]||{};return`<div style="${[['k1','k2'],['b1','b2','b3']].map((n,i)=>{const c=i?LIB.beard[o.beard||'snow']:LIB.skin[o.skin||'rosy'];return n.map((x,j)=>`--${x}:${c[j]}`).join(';')}).join(';')};--k3:${darker(LIB.skin[o.skin||'rosy'][1])};--eye:${LIB.eye[o.eye||'blue']}">${svg('376 120 248 300',v)}</div>`}
    case'body':return svg('340 320 320 230',bodyThumb(id),'');
    case'hat':return svg(/^(en|kk|de|es|fr)$/.test(id)?'410 90 200 160':id==='pl'?'410 60 180 180':/bats|flowers|horns|wreath/.test(id)?'400 126 200 130':'386 66 228 190',v);
    case'held':return svg(id==='dombra'?'540 90 170 300':id==='grapes'||id==='pail'?'560 170 160 180':id==='crozier'||id==='broom'?'540 30 170 260':'550 36 146 220',v.p+v.h);
    case'motif':return`<svg viewBox="0 0 68 68" aria-hidden="true"><path d="M0 0h68v68H0z" fill="var(--rb)"/>${[[0,0],[34,0],[0,34],[34,34]].map(([x,y])=>`<g transform="translate(${x} ${y})">${v}</g>`).join('')}</svg>`;
    case'left':return svg(/knight/.test(id)?'196 486 220 216':'196 530 172 172',v);
    case'right':return svg(id==='hare'?'600 496 170 204':'634 530 172 172',v);
    case'border':return svg('0 0 100 100',v,'')}
  return''};

/* ---- panel ---- */
const row=k=>`<section data-k="${k}"><h3 id="h-${k}">${word(k,S.l)}</h3><div class="grid g-${k}" role="group" aria-labelledby="h-${k}">${Object.entries(LIB[k]).map(([id,v],i)=>`<button type="button" data-k="${k}" data-id="${id}" aria-pressed="${S[k]===id}" aria-label="${word(k,S.l)} ${i+1}">${thumb(k,id,v)}</button>`).join('')}</div></section>`;
let cards=[],round=0;const urls=[];
const ready=()=>{cards=[];const mine=from;const group=(name,list)=>`<section><h3>${name}</h3><div class="cards">${list.map(c=>{cards.push(c);return`<button type="button" data-card="${cards.length-1}" aria-label="${name} ${list.indexOf(c)+1}"><img alt="" width="540" height="900"></button>`}).join('')}</div></section>`;
  return(mine?group(word('mine',S.l),[mine]):'')+Object.keys(HOLIDAYS).filter(h=>h!=='own').sort((a,b)=>(b===S.h)-(a===S.h)).map(h=>group(HOLIDAYS[h].name[S.l],templates(h,S.l))).join('')};
const paintCards=async()=>{const me=++round;urls.splice(0).forEach(URL.revokeObjectURL);
  for(const b of $('tray').querySelectorAll('[data-card]')){const c={...cards[b.dataset.card]};const{svg}=await compose(c);if(me!==round)return;const u=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));urls.push(u);b.firstChild.src=u;await b.firstChild.decode().catch(()=>{});await new Promise(r=>setTimeout(r))}};
const field=k=>`<label for="f-${k}"><span>${word(k,S.l)}</span><output id="n-${k}"></output></label>${k==='m'?`<textarea id="f-m" rows="4" maxlength="${LIMIT.m}"></textarea>`:`<input id="f-${k}" maxlength="${LIMIT[k]}" autocomplete="off">`}`;
const GROUPS={people:'king',beasts:'cat',air:'bat',things:'gifts'};
const play=()=>{const ids=Object.keys(minis),from=Object.values(GROUPS).map(i=>ids.indexOf(i));
  return`<div class="kit"><p id="tip">${word('minisHint',S.l)}</p><div class="tools" role="toolbar" aria-label="${word('minis',S.l)}">${Object.entries(TOOLS).map(([k,d])=>`<button type="button" data-act="${k}" aria-label="${word(k,S.l)}" title="${word(k,S.l)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`).join('')}<output id="crowd"></output></div></div>`
  +Object.keys(GROUPS).map((g,n)=>`<section><h3>${word(g,S.l)}</h3><div class="grid g-mini">${ids.slice(from[n],from[n+1]).map((id,i)=>`<button type="button" data-mini="${id}" aria-label="${word(g,S.l)} ${i+1}">${svg('-82 -152 164 160',minis[id][1],ol.replace('"3"','"2.2"'))}</button>`).join('')}</div></section>`).join('')};
const TOOLS={bigger:'M12 5v14M5 12h14',smaller:'M5 12h14',turn:'M10 5 4 12l6 7zM14 5l6 7-6 7z',twin:'M4 8h12v12H4zM8 8V4h12v12h-4',remove:'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5',clear:'M5 5l14 14M19 5 5 19'};
const watch=(z,all,n)=>{if(z!==null){const c={...S,z};change(c)}
  if(!$('crowd'))return;$('crowd').textContent=all.length+'/'+MAX;for(const b of document.querySelectorAll('[data-act]'))b.disabled=b.dataset.act==='clear'?!all.length:n<0||b.dataset.act==='twin'&&all.length>=MAX;for(const b of document.querySelectorAll('[data-mini]'))b.disabled=all.length>=MAX};
const count=k=>$('n-'+k).textContent=$('f-'+k).value.length+'/'+LIMIT[k];
const fill=()=>{round++;const t=$('tray');
  $('tabs').innerHTML=Object.keys(TABS).map(k=>`<button type="button" role="tab" id="t-${k}" data-t="${k}" aria-selected="${k===tab}" aria-controls="tray" tabindex="${k===tab?0:-1}">${word(k,S.l)}</button>`).join('');
  t.setAttribute('aria-labelledby','t-'+tab);
  closeSandbox();t.innerHTML=tab==='ready'?ready():tab==='minis'?play():(tab==='words'?`<section class="fields">${['t','w','m'].map(field).join('')}</section>`:'')+TABS[tab].filter(k=>!needs[k]||needs[k](S)).map(row).join('');
  if(tab==='ready')paintCards();
  if(tab==='words'){needFonts(Object.keys(fonts));for(const k in LIMIT){const f=$('f-'+k);f.value=say(S,k);count(k);f.addEventListener('input',()=>{count(k);const v=f.value;const c={...S,[k]:v};if(v===say({...S,[k]:undefined},k))delete c[k];change(c)})}}
  if(tab==='minis')openSandbox(watch);t.scrollTop=0;setZoom(tab==='who'||tab==='castle'?tab:'');$('t-'+tab).scrollIntoView({block:'nearest',inline:'center'})};
let later=0;const change=c=>{show(c,{live:false,url:false});clearTimeout(later);later=setTimeout(()=>{show(S,{live:false});if(!stock(S))draft.set(S)},400)};
const texts=c=>{const o={};for(const k in LIMIT)if(c[k]!==undefined)o[k]=c[k];return o};
$('tray').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.mini){chirp(b.dataset.mini);return addMini(b.dataset.mini)}if(b.dataset.act)return act[b.dataset.act]();
  if(b.dataset.card){const c=cards[b.dataset.card];change(c===from?{...c}:{...c,l:S.l,...texts(S)});for(const x of $('tray').querySelectorAll('[data-card]'))x.setAttribute('aria-pressed',x===b);return}
  const{k,id}=b.dataset;change({...S,[k]:id,...(k==='mascot'?SUIT[id]:k==='wall'&&HUE[id]?{stone:HUE[id]}:{})});for(const x of b.parentNode.children)x.setAttribute('aria-pressed',x===b);
  if(k==='left'||k==='right'||k==='mascot')chirp({knight:'guard',jackknight:'jacks',hare:'bunny'}[id]||id);
  if(k==='mascot'||PARTS.includes(k)){const y=$('tray').scrollTop;fill();$('tray').scrollTop=y;$('tray').querySelector(`[data-k=${k}][data-id=${id}]`).focus({preventScroll:true})}});
$('tabs').addEventListener('click',e=>{const t=e.target.closest('button')?.dataset.t;if(t){tab=t;fill()}});
$('tabs').addEventListener('keydown',e=>{const k=Object.keys(TABS),d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();tab=k[(k.indexOf(tab)+d+k.length)%k.length];fill();$('t-'+tab).focus()});
$('dice').addEventListener('click',()=>{const c={h:S.h,l:S.l,...texts(S),z:S.z};for(const k in LIB){const ids=Object.keys(LIB[k]).filter(i=>i!=='none'||Math.random()<.4);c[k]=ids[Math.random()*ids.length|0]}change(c);if(tab!=='ready'&&tab!=='words'&&tab!=='minis'){const y=$('tray').scrollTop;fill();$('tray').scrollTop=y}});
const close=()=>{closeSandbox();clearTimeout(later);if(!stock(S))draft.set(S);show(S,{live:false});round++;document.body.classList.remove('studio');$('scene').classList.remove('posed');$('studio').hidden=true;setZoom('');$('make').focus()};
$('done').addEventListener('click',close);$('give').addEventListener('click',()=>share());
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('studio').hidden&&!$('post').open)close()});
export const openStudio=(t=OFFER?'ready':'minis')=>{const l=S.l;from=stock(S)?draft.get():{...S};if(from&&stock(from))from=null;
  $('studio').setAttribute('aria-label',word('workshop',l));$('tabs').setAttribute('aria-label',word('workshop',l));$('done').textContent=word('done',l);$('dice').lastChild.textContent=word('random',l);$('give').textContent=word('send',l);
  $('studio').hidden=false;document.body.classList.add('studio');$('scene').classList.add('posed');tab=t;fill();t==='words'?$('f-t').select():$('done').focus({preventScroll:true})};
