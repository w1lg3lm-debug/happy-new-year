// The page itself: which card is showing, the big moment, the address bar, sending.
import {LIB} from './parts.js';
import {HOLIDAYS,LANGS,LIMIT,OFFER,preset,say,word} from './holidays.js';
import {apply,size,compose,vars} from './scene.js';
import {makeFx} from './fx.js';
import {play,voice,chirp,startMusic,isQuiet,setQuiet} from './sound.js';
import {openStudio} from './studio.js';
import {readMinis,writeMinis} from './sandbox.js';

const $=i=>document.getElementById(i),scene=$('scene'),root=document.documentElement;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,photo=new URLSearchParams(location.search).has('card');
export let S=preset('own','en');

/* ---- cards in links: only what differs from the ready-made card is written down ---- */
const same=(a,b)=>Object.keys({...a,...b}).every(k=>a[k]===b[k]||k==='z'&&!a[k]&&!b[k]);
export const stock=c=>same(c,preset(c.h,c.l));
export const encode=c=>{const p=preset(c.h,c.l),d={h:c.h,l:c.l};for(const k in c)if(c[k]!==p[k]&&c[k]!==undefined)d[k]=c[k];return btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(d)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
export const decode=s=>{try{const d=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
  if(!Object.hasOwn(HOLIDAYS,d.h)||!Object.hasOwn(LANGS,d.l))return null;const c=preset(d.h,d.l);
  for(const k in LIB)if(typeof d[k]==='string'&&Object.hasOwn(LIB[k],d[k]))c[k]=d[k];for(const k in LIMIT)if(typeof d[k]==='string')c[k]=d[k].slice(0,LIMIT[k]);if(typeof d.z==='string')c.z=writeMinis(readMinis(d.z));return c}catch{return null}};
const hash=c=>stock(c)?(HOLIDAYS[c.h].link?HOLIDAYS[c.h].link+'-':'')+c.l:'c='+encode(c);
const read=()=>{const q=location.hash.slice(1);if(q.startsWith('c='))return decode(q.slice(2));const[a,b]=q.split('-');
  if(LANGS[a])return preset('ny',a);const h=Object.keys(HOLIDAYS).find(h=>HOLIDAYS[h].link&&HOLIDAYS[h].link===a);return h?preset(h,LANGS[b]?b:'en'):null};

/* ---- showing a card ---- */
const fx=makeFx(),emblem={};
for(const h in HOLIDAYS)emblem[h]=`<svg style="${Object.entries(vars(preset(h,'en'))).map(x=>x.join(':')).join(';')}" viewBox="400 86 200 258" aria-hidden="true"><g stroke="#3d0a18" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${LIB.mascot[HOLIDAYS[h].icon]}${LIB.hat[HOLIDAYS[h].base.hat]}</g></svg>`.replaceAll('url(#skin)','var(--k1)').replaceAll('url(#beard)','var(--b1)').replaceAll('url(#robe)','var(--rb)');
$('langs').innerHTML=Object.entries(LANGS).map(([k,t])=>`<button type="button" data-l="${k}" lang="${k}">${t}</button>`).join('');
$('days').hidden=!OFFER;if(OFFER)$('days').innerHTML=Object.keys(HOLIDAYS).map(h=>`<button type="button" data-h="${h}">${emblem[h]}<span></span></button>`).join('');
const callWord=()=>S.h==='ny'&&S.mascot!=='santa'?word('open',S.l):HOLIDAYS[S.h].call[S.l];
export const show=(c,{live=true,url=true}={})=>{S=c;const l=S.l;root.lang=l;fx.use(S);apply(S,live&&!still);
  document.title=say(S,'w')||say(S,'t')||'Medieval Cards';if(!scene.classList.contains('up'))$('call').textContent=callWord();
  $('share').lastElementChild.textContent=word('postcard',l);$('make').lastElementChild.textContent=word('make',l);
  $('langs').setAttribute('aria-label',word('language',l));$('sound').setAttribute('aria-label',word('sound',l));$('sound').title=word('sound',l);$('days').setAttribute('aria-label',word('holiday',l));
  for(const b of $('langs').children)b.setAttribute('aria-pressed',b.dataset.l===l);
  for(const b of $('days').children){b.setAttribute('aria-pressed',b.dataset.h===S.h);b.lastElementChild.textContent=HOLIDAYS[b.dataset.h].name[l]}
  if(HOLIDAYS[S.h].voice)voice(l);if(url)try{history.replaceState(null,'','#'+hash(S))}catch{}};
export const draft={get(){try{return decode(localStorage.getItem('card')||'')}catch{return null}},set(c){try{localStorage.setItem('card',encode(c))}catch{}}};

/* ---- the summoning ---- */
let timers=[],busy=false;
export const calm=()=>{timers.forEach(clearTimeout);timers=[];scene.classList.remove('up')};
const summon=()=>{
  calm();void scene.offsetWidth;scene.classList.add('up');const{W,H,K}=size,h=HOLIDAYS[S.h],l=S.l,at=(ms,f)=>timers.push(setTimeout(f,ms));
  $('say').textContent='';$('call').textContent=S.h==='ny'&&S.mascot!=='santa'?word('open',l):h.again[l];fx.blow();play(h.tune,h.voice&&S.w===undefined?l:null,()=>S.l===l&&S.h===h.id);
  at(h.tune==='feast'?2300:3300,()=>{if(!h.voice||S.w!==undefined||S.mascot!=='santa')chirp(S.mascot,1.3)});
  at(400,()=>$('say').textContent=say(S,'w'));
  if(!still){for(const[id,turn]of[['ring',2],['moons',-3]])$(id).animate([{rotate:'0turn'},{rotate:turn+'turn'}],{duration:3800,easing:'cubic-bezier(.15,.7,.2,1)'});
    at(420,()=>{for(let i=0;i<3;i++)fx.burst(W/2+(i-1)*150*K,H-30-(330+i%2*60)*K,W,46)});
    for(let i=0;i<14;i++)at(700+i*430,()=>fx.rocket(W*(.08+Math.random()*.84),H*(.12+Math.random()*.3),W,H))}
  at(7800,()=>scene.classList.remove('up'))};
for(const h in HOLIDAYS)HOLIDAYS[h].id=h;
$('call').addEventListener('click',summon);
$('langs').addEventListener('click',e=>{const l=e.target.closest('button')?.dataset.l;if(!l)return;calm();show(stock(S)?preset(S.h,l):{...S,l});summon()});
$('days').addEventListener('click',e=>{const h=e.target.closest('button')?.dataset.h;if(!h)return;calm();show(preset(h,S.l));summon()});
$('make').addEventListener('click',()=>{calm();openStudio()});
document.querySelector('.page header').addEventListener('click',()=>{calm();openStudio('words')});
const ear=()=>$('sound').setAttribute('aria-pressed',!isQuiet());ear();$('sound').addEventListener('click',()=>{setQuiet(!isQuiet());ear()});
addEventListener('hashchange',()=>{const c=read();if(c&&encode(c)!==encode(S)){calm();show(c,{url:false})}});

/* ---- particles ---- */
const cv=$('fx'),cx=cv.getContext('2d',{willReadFrequently:photo}),layers=[...document.querySelectorAll('[data-d]')];let last=0,mx=0,my=0,px=0,py=0;
const fitCanvas=()=>{const d=Math.min(devicePixelRatio||1,2);cv.width=size.W*d;cv.height=size.H*d;cx.setTransform(d,0,0,d,0,0)};
size.changed=()=>{const d=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.floor(size.W*d)||cv.height!==Math.floor(size.H*d))fitCanvas()};
const tick=t=>{const k=Math.min((t-last)/16.7,3)||1,{W,H}=size;last=t;px+=(mx-px)*.06*k;py+=(my-py)*.06*k;
  if(Math.abs(mx-px)+Math.abs(my-py)>.004)for(const e of layers)e.style.transform=`translate(${(px*e.dataset.d).toFixed(2)}px,${(py*e.dataset.d*.4).toFixed(2)}px)`;
  cx.clearRect(0,0,W,H);fx.step(k,t,W,H);fx.draw(cx,t,W,H);requestAnimationFrame(tick)};
const where=e=>{const r=scene.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
scene.addEventListener('pointermove',e=>{const[x,y]=where(e);mx=x/size.W*2-1;my=y/size.H*2-1});
// the hero's eyes follow the pointer anywhere on the page
addEventListener('pointermove',e=>{const[x,y]=where(e),dx=x-size.W/2,dy=y-size.H*.4,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/90)*3.2,st=$('santa').style;st.setProperty('--lx',(dx/d*k).toFixed(1)+'px');st.setProperty('--ly',(dy/d*k).toFixed(1)+'px')});
scene.addEventListener('pointerdown',e=>{if(!still)fx.rocket(...where(e),size.W,size.H)});

/* ---- the postcard picture ---- */
const stars=(f,W,H,spots)=>{f.clear();for(const[x,y,m]of spots)f.burst(W*x,H*y,W,m);for(let i=0;i<17;i++)f.step(1,i*16.7,W,H)};
const load=src=>new Promise((y,x)=>{const i=new Image;i.onload=()=>y(i);i.onerror=x;i.src=src});
export const picture=async c=>{
  const q=await compose(c),url=URL.createObjectURL(new Blob([q.svg],{type:'image/svg+xml'}));
  try{const i=await load(url),m=document.createElement('canvas');m.width=1080;m.height=1800;const g=m.getContext('2d');
    g.drawImage(i,0,0,1080,1800);await new Promise(r=>setTimeout(r,120));g.drawImage(i,0,0,1080,1800); // Safari needs the second pass for embedded lettering
    const[x,y,w,h]=q.box,f=makeFx();f.use(c);stars(f,w,h,[[.5,.17,90],[.13,.42,60],[.87,.4,60]]);
    g.save();g.scale(2,2);g.clip(new Path2D(q.window));g.beginPath();g.rect(x,y+26,w,h);g.clip();g.translate(x,y);f.draw(g,0,w,h);g.restore();
    const out=t=>new Promise((y,x)=>m.toBlob(b=>b?y(b):x(),t,.88));return{jpg:await out('image/jpeg'),png:await out('image/png')}}
  finally{URL.revokeObjectURL(url)}};

/* ---- sending ----
   send: phones hand the file to the system share menu; copy: computers put it on the clipboard and open the messenger;
   link: browsers that can do neither (some in-app ones) send a link instead */
const site='https://w1lg3lm-debug.github.io/happy-new-year/',paste=/Mac/.test(navigator.platform)?'⌘V':'Ctrl+V',phone=matchMedia('(pointer:coarse)').matches;
const address=c=>c.h==='own'&&stock(c)?site+'#'+hash(c):stock(c)?site+(HOLIDAYS[c.h].link?HOLIDAYS[c.h].link+'/':'')+c.l+'/':site+'#c='+encode(c);
const way=()=>{try{if(phone&&navigator.canShare?.({files:[new File(['x'],'x.jpg',{type:'image/jpeg'})]}))return'send'}catch{}return!phone&&window.ClipboardItem&&navigator.clipboard?.write?'copy':'link'};
let made=null,mode='link',turn=0,shown='';
const note=t=>{$('hint').textContent=t;$('hint').hidden=!t};
export const share=async()=>{const c=S,l=c.l,me=++turn,url=address(c),hi=say(c,'w');mode=way();made=null;
  $('posth').textContent=word('postcard',l);$('shut').setAttribute('aria-label',word('close',l));$('card').alt=hi;$('card').removeAttribute('src');$('post').classList.add('painting');note(word('painting',l));
  $('tg').hidden=$('wa').hidden=mode==='send';$('link').textContent=word('link',l);
  $('pic').innerHTML=mode==='send'?$('tg').firstElementChild.outerHTML+$('wa').firstElementChild.outerHTML+word('picture',l):word('save',l);$('pic').disabled=true;
  $('tg').href=mode==='copy'?'https://web.telegram.org/':'https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent(hi);
  $('wa').href=mode==='copy'?'https://web.whatsapp.com/':'https://wa.me/?text='+encodeURIComponent(hi+' '+url);
  $('post').showModal();
  // made ahead of the tap: browsers only allow sharing and copying straight after one
  let p=null;try{p=await picture(c)}catch{}if(me!==turn)return;$('post').classList.remove('painting');
  if(!p){note(word('failed',l));return}
  made={...p,name:(c.h==='ny'?'happy-new-year':c.h==='own'?'card':c.h)+'-'+l+'.jpg'};URL.revokeObjectURL(shown);$('card').src=shown=URL.createObjectURL(p.jpg);$('pic').disabled=false;note(mode==='copy'?word('paste',l)+' '+paste:'')};
const save=()=>{if(!made)return;const a=document.createElement('a');a.href=shown;a.download=made.name;a.click()};
$('share').addEventListener('click',share);
for(const id of['tg','wa'])$(id).addEventListener('click',async e=>{if(mode!=='copy')return;e.preventDefault();if(!made)return;
  try{await navigator.clipboard.write([new ClipboardItem({'image/png':made.png})]);note('✓ '+word('copied',S.l)+' '+paste)}catch{save()}
  const t=open($(id).href,'_blank');if(t)t.opener=null});
$('pic').addEventListener('click',async()=>{if(!made)return;
  if(mode==='send'){try{await navigator.share({files:[new File([made.jpg],made.name,{type:'image/jpeg'})]});return}catch(e){if(e.name==='AbortError')return}}save()});
$('link').addEventListener('click',async()=>{const u=address(S);try{await navigator.clipboard.writeText(u);note('✓ '+word('linked',S.l))}catch{prompt(word('link',S.l),u)}});
$('shut').addEventListener('click',()=>$('post').close());$('post').addEventListener('close',()=>turn++);
$('post').addEventListener('click',e=>{if(e.target===$('post'))$('post').close()});

/* ---- start ---- */
const first=read();show(first||!photo&&draft.get()||S,{live:false,url:!!first});if(!photo){startMusic();if(!first)openStudio()}
import('./scene.js').then(m=>new ResizeObserver(m.paint).observe(scene));
if(photo){ // ?card: a frozen frame of the page, photographed for link previews
  root.classList.add('card');scene.classList.add('posed');const pic=new Image;pic.className='fxpic';scene.append(pic);
  setTimeout(()=>{const{W,H}=size;stars(fx,W,H,[[.1,.3,90],[.9,.27,90],[.27,.33,60],[.73,.3,60]]);cx.clearRect(0,0,W,H);fx.draw(cx,0,W,H);pic.src=cv.toDataURL();cv.hidden=true},1500);
}else if(!still)requestAnimationFrame(tick);
