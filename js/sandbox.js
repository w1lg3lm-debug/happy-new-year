// The sandbox: any number of little folk on the picture. A card keeps them as text, "cat,320,690,75,0;…": who, x, y, size in %, turned.
import {minis} from './minis.js';
import {chirp} from './sound.js';
export const MAX=60;
const $=i=>document.getElementById(i),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),OL='stroke="#2a1c2c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
export const readMinis=z=>String(z||'').slice(0,4000).split(';').map(s=>{const[i,x,y,k,f]=s.split(',');return{i,x:Math.round(+x),y:Math.round(+y),k:Math.round(+k),f:+f?1:0}})
  .filter(o=>Object.hasOwn(minis,o.i)&&[o.x,o.y,o.k].every(Number.isFinite)).slice(0,MAX).map(o=>({...o,x:clamp(o.x,-700,1700),y:clamp(o.y,-40,716),k:clamp(o.k,30,250)}));
export const writeMinis=a=>a.map(o=>[o.i,Math.round(o.x),Math.round(o.y),o.k,o.f].join()).join(';');
// a wide screen has more room than a postcard: everyone moves closer together so that nobody is cut off
const pull=(a,half)=>Math.min(1,half/Math.max(1,...a.map(o=>Math.abs(o.x-500))));
export const stillMinis=(z,half)=>{const a=readMinis(z),p=pull(a,half);return a.map(o=>`<g transform="translate(${(500+(o.x-500)*p).toFixed(1)} ${o.y}) scale(${o.f?-o.k/100:o.k/100} ${o.k/100})" ${OL}>${minis[o.i][1]}</g>`).join('')};

/* ---- on the page: each one is its own small layer, so sixty can move at once ---- */
let list=[],els=[],p=1,half=285,chosen=-1,tell=null;
const make=o=>{const e=document.createElement('div'),r=(a,b)=>(a+Math.random()*(b-a)).toFixed(2),kind=minis[o.i][0];e.className='mini '+kind;
  e.style.cssText=`--t:${r(9,17)}s;--o:-${r(0,17)}s;--u:-${r(0,3)}s;--w:${r(24,58)}`;
  e.innerHTML=`<div class="go"><div class="fc"><div class="jp"><div class="mir"><svg viewBox="-85 -152 170 162" aria-hidden="true"><g ${OL}>${minis[o.i][1]}</g></svg></div></div></div></div>`;return{i:o.i,e}};
const put=(e,o)=>{const s=e.style;s.setProperty('--x',500+(o.x-500)*p);s.setProperty('--y',o.y);s.setProperty('--z',o.k/100);e.classList.toggle('turned',!!o.f)};
export const paintMinis=(z,h)=>{const box=$('minis'),next=readMinis(z),spare=[...els];half=h;p=pull(next,half);
  // keep whoever is already there: same place first, then same kind
  els=next.map((o,n)=>{const w=writeMinis([o]);let j=spare.findIndex(q=>q&&q.w===w);if(j<0&&spare[n]?.i===o.i&&!next.some(x=>writeMinis([x])===spare[n].w))j=n;if(j>=0){const q=spare[j];spare[j]=null;q.w=w;return q}return null});
  els=els.map((q,n)=>{if(q)return q;const j=spare.findIndex(s=>s&&s.i===next[n].i),m=j>=0?spare[j]:make(next[n]);if(j>=0)spare[j]=null;m.w=writeMinis([next[n]]);return m});
  spare.forEach(q=>q?.e.remove());els.forEach((q,n)=>{if(box.children[n]!==q.e)box.insertBefore(q.e,box.children[n]||null);put(q.e,next[n])});
  list=next;if(chosen>=list.length)chosen=-1;mark()};
const mark=()=>{els.forEach((q,n)=>q.e.classList.toggle('sel',!!tell&&n===chosen));tell?.(null,list,chosen)};
const save=()=>tell?.(writeMinis(list),list,chosen);

/* ---- playing: open(tell) while the sandbox tab is showing ---- */
export const openSandbox=f=>{tell=f;chosen=-1;document.body.classList.add('sandbox');mark()};
export const closeSandbox=()=>{tell=null;chosen=-1;document.body.classList.remove('sandbox');els.forEach(q=>q.e.classList.remove('sel','grab'))};
// the further down, the nearer to us; flyers stay on top
const order=()=>{const c=list[chosen],air=o=>/fly|float/.test(minis[o.i][0])?1000:0;list.sort((a,b)=>a.y+air(a)-b.y-air(b));chosen=list.indexOf(c)};
export const addMini=i=>{if(list.length>=MAX)return;const air=/fly|float/.test(minis[i][0]),free=()=>({x:500+(Math.random()*2-1)*Math.min(half,250)/p,y:air?90+Math.random()*250:668+Math.random()*44});
  let best=free(),far=-1;for(let t=0;t<14;t++){const c=free(),d=Math.min(999,...list.map(o=>Math.hypot(o.x-c.x,(o.y-c.y)*2)),!air?Math.abs(c.x-500)*1.4:999);if(d>far){far=d;best=c}}
  list=[...list,{i,x:Math.round(best.x),y:Math.round(best.y),k:75,f:Math.random()<.5?1:0}];chosen=list.length-1;order();save()};
export const act={bigger(){edit(o=>o.k=clamp(Math.round(o.k*1.18),30,250))},smaller(){edit(o=>o.k=clamp(Math.round(o.k/1.18),30,250))},turn(){edit(o=>o.f=o.f?0:1)},
  twin(){const o=list[chosen];if(!o||list.length>=MAX)return;const c={...o,x:o.x+(o.x>500?-46:46),f:o.f?0:1};list=[...list,c];chosen=list.length-1;order();save()},
  remove(){if(chosen<0)return;list=list.filter((_,n)=>n!==chosen);chosen=-1;save()},clear(){list=[];chosen=-1;save()}};
const edit=f=>{if(chosen<0)return;list=list.map(o=>({...o}));f(list[chosen]);save()};

{const scene=$('scene'),stage=scene.querySelector('.stage');let grab=null;
const point=e=>{const r=stage.getBoundingClientRect(),k=r.width/570;return[215+(e.clientX-r.left)/k,-60+(e.clientY-r.top)/k,k]};
const under=e=>{const n=els.findIndex(q=>q.e.contains(e.target));if(n>=0)return n;let best=-1,near=1;els.forEach((q,j)=>{const r=q.e.querySelector('svg').getBoundingClientRect(),d=Math.hypot(r.x+r.width/2-e.clientX,r.y+r.height*.6-e.clientY)/Math.max(24,r.width*.36);if(d<=near){near=d;best=j}});return best};
scene.addEventListener('pointerdown',e=>{const n=under(e);if(!tell){if(n>=0){chirp(list[n].i);const m=els[n].e;m.classList.remove('poked');void m.offsetWidth;m.classList.add('poked');e.stopImmediatePropagation()}return}e.stopImmediatePropagation();if(n>=0)chirp(list[n].i);if(n<0){chosen=-1;mark();return}e.preventDefault();
  const[x,y,k]=point(e),q=els[n],m=new DOMMatrix(getComputedStyle(q.e.querySelector('.go')).transform);list=list.map(o=>({...o}));const o=list[n];
  o.x+=m.m41/k/p;o.y+=m.m42/k;chosen=n;q.e.classList.add('grab');put(q.e,o);grab={o,q,dx:o.x-x/p,dy:o.y-y,p,id:e.pointerId};scene.setPointerCapture(e.pointerId);mark()},true);
scene.addEventListener('pointermove',e=>{if(!grab||e.pointerId!==grab.id)return;const[x,y]=point(e);grab.o.x=clamp(Math.round(x/grab.p+grab.dx),Math.round(500-half/grab.p),Math.round(500+half/grab.p));grab.o.y=clamp(Math.round(y+grab.dy),-10,716);put(grab.q.e,grab.o)});
const drop=e=>{if(!grab||e.pointerId!==grab.id)return;const g=grab;grab=null;g.q.e.classList.remove('grab');chosen=list.indexOf(g.o);g.o.x=Math.round(g.o.x);g.o.y=Math.round(g.o.y);
  els.forEach((q,n)=>q.w=writeMinis([list[n]]));order();save()};
scene.addEventListener('pointerup',drop);scene.addEventListener('pointercancel',drop);
addEventListener('keydown',e=>{if(!tell||chosen<0||/INPUT|TEXTAREA/.test(e.target.tagName)||e.target.closest?.('[role=tablist]'))return;const d={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];
  if(d){e.preventDefault();edit(o=>{o.x=clamp(o.x+d[0],-700,1700);o.y=clamp(o.y+d[1],-10,716)})}else if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();act.remove()}});}
// now and then somebody speaks up on their own
const chatter=()=>setTimeout(()=>{if(list.length&&!document.hidden)chirp(list[Math.random()*list.length|0].i,.3);chatter()},6000+Math.random()*8000);chatter();
