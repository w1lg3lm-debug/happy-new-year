// Turns a card (plain data) into pictures: apply() paints the live page, compose() writes one still SVG for the postcard.
import {F,rep,n,OL} from './draw.js';
import {defs} from './art.js';
import {figure} from './heroes.js';
import {castle,PARTS} from './castle.js';
import {paintMinis,stillMinis} from './sandbox.js';
import {LIB,fonts,inkOf,cloud} from './parts.js';
import {preset,say} from './holidays.js';

const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// the outline of skin: its shadow, much deeper
export const darker=c=>'#'+[1,3,5].map((i,n)=>Math.round(parseInt(c.slice(i,i+2),16)*.5+[20,6,14][n]).toString(16).padStart(2,'0')).join('');
export const vars=S=>{const v={},put=(names,vals)=>names.forEach((k,i)=>v['--'+k]=vals[i]),g=k=>LIB[k][S[k]];
  put(['sky1','sky2','sky3'],g('sky'));put(['h1','h2','h3','h4','h5'],g('ground'));v['--sn']=g('ground')[5]?'inline':'none';
  put(['s1','s2','s3','s4'],g('stone'));put(['r1','r2','r3','r4'],g('roof'));put(['g1','g2','g3'],g('glow'));put(['c1','c2'],g('cloth'));
  put(['rb','rl'],g('robe'));put(['b1','b2','b3'],g('beard'));put(['k1','k2'],g('skin'));v['--k3']=darker(v['--k2']);put(['p1','p2','p3','p4','p5'],g('ribbon'));
  v['--gl']=g('glove');v['--eye']=g('eye');v['--page']=g('page');v['--panel']=g('panel');v['--ol']='#2a1c2c';v['--gold']='#e8b53a';
  put(['v1','v1b','v2','v2b','v3','vine'],inkOf(S.page));return v};

/* ---- lettering: use the chosen face only where it has the letters ---- */
export const faceFor=(id,text)=>{const cov=fonts[id][2];
  if(/[Ѐ-ӿ]/.test(text)&&(cov<3||id==='ruslan'))return/[әғқңөұүһіӘҒҚҢӨҰҮҺІ]/.test(text)?'kurale':'ruslan';
  return cov<2&&/[Ā-ɏ]/.test(text)?'gotisch':id};
export const titleFace=S=>faceFor(S.h==='ny'&&S.t===undefined&&S.font===preset(S.h,S.l).font?'fraktur':S.font,say(S,'t'));
export const bodyFace=t=>/[Ā-ɏЀ-ӿ]/.test(t)?'Kurale':'IM Fell English';
const css=(id,size)=>`${fonts[id][3]||400} ${size}px "${fonts[id][0]}",Kurale,serif`;
const meter=document.createElement('canvas').getContext('2d');
export const width=(font,t)=>{meter.font=font;return meter.measureText(t).width};
const loaded=new Set;
const family=id=>'family='+fonts[id][0].replace(/ /g,'+')+(fonts[id][3]?':wght@'+fonts[id][3]:'');
export const needFonts=ids=>{const f=[...new Set(ids)].filter(i=>!loaded.has(i));if(!f.length)return;f.forEach(i=>loaded.add(i));const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?'+f.map(family).join('&')+'&display=swap';document.head.append(l);return new Promise(r=>{l.onload=l.onerror=r;setTimeout(r,4000)})};
const wait=(font,t)=>document.fonts?.load(font,t).catch(()=>{});
export const fontsReady=async S=>{const a=titleFace(S),b=faceFor(S.font,say(S,'w'));await needFonts([a,b]);await Promise.all([wait(css(a,40),say(S,'t')),wait(css(b,40),say(S,'w')),wait(`20px "${bodyFace(say(S,'m'))}"`,say(S,'m'))])};

/* ---- pieces that follow the card ---- */
export const motifSVG=S=>`<path fill="var(--rb)" d="M0 0h34v34H0z"/><path d="M17 0 34 17 17 34 0 17z" fill="none" stroke="var(--rl)" stroke-width="2"/>${LIB.motif[S.motif]}`;
export const heroSVG=S=>figure(LIB.held[S.held].p,LIB.held[S.held].h,LIB.mascot[S.mascot],LIB.hat[S.hat],S.body,S.mascot);
const bannerSVG=S=>{const t=say(S,'w'),id=faceFor(S.font,t),w=width(css(id,60),t)||400;
  return`<g stroke="#2a1c2c" stroke-width="3" stroke-linejoin="round"><path fill="var(--p2)" d="M264 2 224 14l16 26-12 32 52-8zM736 2l40 12-16 26 12 32-52-8z"/><path fill="var(--p3)" d="m280 64-22-4 2-14zM720 64l22-4-2-14z"/><path fill="var(--p1)" d="M252-20q248-34 496 0v78q-248-34-496 0z"/><path d="M262-10q238-32 476 0M262 47q238-32 476 0" fill="none" stroke="var(--p4)" stroke-width="2.4"/><path id="arc" fill="none" stroke="none" d="M252 ${w>800?28:36}q248-34 496 0"/><text text-anchor="middle" stroke="none" fill="var(--p5)" font-family="'${fonts[id][0]}',Kurale,serif" font-weight="${fonts[id][3]||400}" font-size="${n(Math.min(fonts[id][1],60*430/w))}"><textPath href="#arc" startOffset="50%">${esc(t)}</textPath></text></g>`};
// Landmarks stand on the horizon; on tall narrow pictures, where the horizon is hidden, they ride clouds in the open sky
const placeSVG=(S,w,h,K,tall=.42)=>{const l=LIB.place[S.place],top=700-(h-30)/K,z=Math.min(.74,(-150-top)/335),high=z>tall,small=!high&&w/K<720;
  const put=(g,x,y,s)=>g&&`<g transform="translate(${x} ${y}) scale(${s})"><g ${OL}>${g}</g>${high||small?cloud:''}</g>`;
  return(l.wide||'')+(high?put(l.a,352,-100,z)+put(l.b,650,-84,z):small?put(l.a,266,112,.42)+put(l.b,736,112,.42):put(l.a,55,478,.98)+put(l.b,950,446,.98))};
const borderSVG=(S,w,h,b,top,bottom)=>{const c=Math.ceil(w/b),q=Math.ceil(h/b),sx=w/c,sy=h/q;let s=`<defs><g id="mo">${LIB.border[S.border]}</g></defs>`;
  for(let i=0;i<c;i++)for(let j=0;j<q;j++){const X=i*sx,Y=j*sy,side=i===0||i===c-1;if(!side&&Y>top&&Y+sy<bottom)continue;
    s+=`<use href="#${(i+j)%2?'mo':'sprigA'}" transform="translate(${n(X+sx/2)} ${n(Y+sy/2)}) rotate(${side?(i?90:-90):0}) scale(${n(sx)/100*(i>c/2?-1:1)} ${sy/100}) translate(-50 -50)"/>`}
  return s};

/* ---- the live page ---- */
const $=i=>document.getElementById(i),scene=$('scene');
{const d=document.createElementNS('http://www.w3.org/2000/svg','svg');d.setAttribute('width',0);d.setAttribute('height',0);d.setAttribute('aria-hidden','true');d.style.position='absolute';d.innerHTML=`<defs>${defs}<pattern id="robe" width="34" height="34" patternUnits="userSpaceOnUse"></pattern></defs>`;document.body.prepend(d)}
for(const k of['sky','twinkle','front','folk'])$(k).innerHTML=F[k];
for(const k of['back','air'])$(k).innerHTML=F[k]+'<g></g>';
export const size={W:0,H:0,K:1};
let now=null,was={},zoom='';
export const setZoom=z=>{zoom=z;paint()};
export const paint=()=>{if(!now)return;
  const view=$('view'),W=size.W=scene.clientWidth,H=size.H=scene.clientHeight,close=zoom&&H<520,fort=zoom==='castle';scene.classList.toggle('building',fort);
  const K=size.K=close?fort?Math.min(W/440,(H-10)/470):Math.min(W/300,(H-24)/385):Math.min(W/570,(H-52)/760);
  scene.classList.toggle('close',close);scene.classList.toggle('narrow',W/K<690);scene.style.setProperty('--k',K);scene.style.setProperty('--btm',(close?fort?-20*K:-265*K:30)+'px');
  const o=view.getBoundingClientRect(),r=scene.getBoundingClientRect(),b=parseFloat(getComputedStyle(view.querySelector('.page')).paddingLeft);
  $('border').innerHTML=borderSVG(now,view.clientWidth,view.clientHeight,b,r.top-o.top+r.height*.22,r.bottom-o.top-4);
  const m=placeSVG(now,W,H,K);if(m!==was.marks){$('marks').innerHTML=was.marks=m;if(was.live&&!matchMedia('(prefers-reduced-motion:reduce)').matches)$('marks').animate([{translate:'0 26%',opacity:0},{translate:'0 0',opacity:1}],{duration:900,easing:'cubic-bezier(.2,1.2,.4,1)'})}
  fitTitle();paintMinis(now.z,W/K/2-36);size.changed?.()};
const fitTitle=()=>{const h=$('title'),t=say(now,'t'),id=titleFace(now);h.style.font='';const base=parseFloat(getComputedStyle(h).fontSize),room=Math.min($('view').clientWidth-($('view').clientWidth>600?130:74),600);
  h.style.fontFamily=`"${fonts[id][0]}",Kurale,serif`;h.style.fontWeight=fonts[id][3]||400;h.style.fontSize=Math.min(base,base*room/(width(css(id,base),t)||1))+'px'};
const letters=()=>{$('title').textContent=say(now,'t');const m=$('sub'),t=say(now,'m');m.textContent=t;m.style.fontFamily=`"${bodyFace(t)}",Kurale,Georgia,serif`;m.classList.toggle('long',t.length>90);$('banner').innerHTML=bannerSVG(now);fitTitle()};
export const apply=(S,live=true)=>{now=S;was.live=live;document.documentElement.classList.toggle('live',live);
  for(const[k,v]of Object.entries(vars(S)))document.documentElement.style.setProperty(k,v);
  const when=(id,key,f)=>{if(was[id]!==key){was[id]=key;f()}};
  when('robe',S.motif,()=>$('robe').innerHTML=motifSVG(S));when('hero',[S.mascot,S.hat,S.held,S.body]+'',()=>$('santa').innerHTML=heroSVG(S));
  when('fort',PARTS.map(k=>S[k])+'',()=>{const c=castle(S);$('back').lastChild.innerHTML=c.back;$('air').lastChild.innerHTML=c.air;$('castle').innerHTML=c.front});
  when('disc',S.disc,()=>['ring','moons','sun'].forEach((e,i)=>$(e).innerHTML=LIB.disc[S.disc][i]));
  when('left',S.left,()=>{$('snail').innerHTML=LIB.left[S.left];$('snail').classList.toggle('rides',/knight/.test(S.left))});when('right',S.right,()=>{$('hare').innerHTML=LIB.right[S.right];$('hare').classList.toggle('blows',S.right==='hare')});when('flyer',S.flyer,()=>$('sleigh').innerHTML=LIB.flyer[S.flyer]);
  letters();paint();fontsReady(S).then(()=>{if(now===S){letters();paint()}})};

/* ---- the postcard: one self-contained SVG ---- */
const b64=async b=>new Promise((y,x)=>{const r=new FileReader;r.onload=()=>y(r.result);r.onerror=x;r.readAsDataURL(b)});
const faces={};
const embed=(q,text)=>faces[q+text]??=(async()=>{let c=await(await fetch(`https://fonts.googleapis.com/css2?${q}&text=${encodeURIComponent(text)}`)).text();
  for(const u of new Set([...c.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1])))c=c.replaceAll(u,await b64(await(await fetch(u)).blob()));return c})().catch(()=>(delete faces[q+text],''));
const letterSet=t=>[...new Set(t)].sort().join('');
const wrap=(font,t,w)=>{const out=[];for(const para of t.split('\n')){let l='';for(const x of para.split(' ')){const q=l?l+' '+x:x;if(l&&width(font,q)>w){out.push(l);l=x}else l=q}out.push(l)}return out};
// same number of lines, but of similar length
const even=(font,t,w)=>{const k=wrap(font,t,w).length;while(w>120&&wrap(font,t,w-12).length===k)w-=12;return wrap(font,t,w)};
// the drawings are written for the forgiving HTML parser; an image file needs strict XML
const strict=s=>{const t=document.createElement('template');t.innerHTML=s;return new XMLSerializer().serializeToString(t.content.firstChild)};
export const compose=async(S,W=540,H=900)=>{
  await fontsReady(S);
  const t=say(S,'t'),m=say(S,'m'),a=titleFace(S),w=say(S,'w'),bf=bodyFace(m),b=Math.max(26,Math.min(104,W*.085));
  const ts=Math.min(46,46*(W-120)/(width(css(a,46),t)||1)),ms=m.length>90?16:19.5,mf=`${ms}px "${bf}",Kurale,serif`,lines=even(mf,m,W-120);
  const hw=Math.max(ts/46*width(css(a,46),t),...lines.map(l=>width(mf,l)))+60,hh=ts+lines.length*ms*1.3+27,hx=(W-hw)/2,hy=14;
  const sx=b,sy=hy+hh-26,sw=W-2*b,sh=H-b*.62-sy,K=Math.min(sw/570,(sh-52)/760),stx=sx+sw/2-285*K,sty=sy+sh-30-760*K;
  const arch=i=>{const x=sx+i,y=sy+i,w=sw-2*i,h=sh-2*i,r=h*.2;return`M${x} ${y+r}A${w/2} ${r} 0 0 1 ${x+w} ${y+r}V${y+h-6}q0 6-6 6H${x+6}q-6 0-6-6z`};
  const stage=s=>`<svg x="${stx}" y="${sty}" width="${570*K}" height="${760*K}" viewBox="215 -60 570 760" overflow="visible">${s}</svg>`,disc=s=>`<svg x="${stx+10*K}" y="${sty+47*K}" width="${550*K}" height="${550*K}" viewBox="-275 -275 550 550" overflow="visible">${s}</svg>`;
  const type=(await Promise.all([embed(family(a),letterSet(t)),embed(family(faceFor(S.font,w)),letterSet(w)),embed('family='+bf.replace(/ /g,'+'),letterSet(m)),/clock/.test(S.disc)?embed(family('fraktur'),'IVX'):''])).join('\n');
  const v=Object.entries(vars(S)).map(([k,x])=>k+':'+x).join(';'),fort=castle(S,true);
  return{svg:strict(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="${v}"><style>${type.replace(/</g,'')}.sn{display:var(--sn)}</style><defs>${defs}<pattern id="robe" width="34" height="34" patternUnits="userSpaceOnUse">${motifSVG(S)}</pattern><linearGradient id="skyfill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--sky1)"/><stop offset=".52" stop-color="var(--sky2)"/><stop offset=".82" stop-color="var(--sky3)"/></linearGradient><clipPath id="window"><path d="${arch(0)}"/></clipPath></defs>
<path fill="var(--page)" d="M0 0h${W}v${H}H0z"/>${borderSVG(S,W,H,b,sy+sh*.22,sy+sh-4)}
<g clip-path="url(#window)"><path fill="url(#skyfill)" d="${arch(0)}"/>${stage(F.sky)}${disc(LIB.disc[S.disc][0])}${disc(LIB.disc[S.disc][1])}${disc(LIB.disc[S.disc][2])}${stage(placeSVG(S,sw,sh,K,.2)+F.back+fort.back+F.air+fort.air+heroSVG(S)+fort.front+F.front+F.folk+`<g transform="translate(${W<600&&/knight/.test(S.left)?26:0})">${LIB.left[S.left]}</g>`+LIB.right[S.right]+stillMinis(S.z,sw/K/2-30)+bannerSVG(S))}</g>
<g fill="none"><path d="${arch(3.5)}" stroke="var(--gold)" stroke-width="7"/><path d="${arch(8)}" stroke="var(--ol)" stroke-width="2"/><path d="${arch(11)}" stroke="var(--panel)" stroke-width="4"/><path d="${arch(14)}" stroke="var(--ol)" stroke-width="2"/></g>
<rect x="${hx-3}" y="${hy-3}" width="${hw+6}" height="${hh+6}" rx="6" fill="var(--ol)"/><rect x="${hx+1.5}" y="${hy+1.5}" width="${hw-3}" height="${hh-3}" rx="3" fill="var(--panel)" stroke="var(--gold)" stroke-width="3"/><rect x="${hx+6.5}" y="${hy+6.5}" width="${hw-13}" height="${hh-13}" fill="none" stroke="var(--gold)"/>
<g fill="#fff" text-anchor="middle"><text x="${W/2}" y="${hy+8+ts*.86}" font-family="'${fonts[a][0]}',Kurale,serif" font-weight="${fonts[a][3]||400}" font-size="${ts}">${esc(t)}</text>${lines.map((l,i)=>`<text x="${W/2}" y="${hy+ts+12+(i+.85)*ms*1.3}" font-family="'${bf}',Kurale,serif" font-size="${ms}">${esc(l)}</text>`).join('')}</g></svg>`),window:arch(15),box:[sx,sy,sw,sh]}};
