// The castle, put together from parts the sender picks: its shape, tower tops, masonry, battlements, gate, crest, garlands and flags.
import {R,n,rep,OL,win,ivy,stones,reseed} from './draw.js';
const LINE='#2a1c2c';

/* ---- masonry: how a wall x,y,w,h is laid ---- */
const grid=(x,y,w,h,bw,bh,f)=>{for(let r=0;r*bh<h-2;r++)for(let q=x-(r%2?bw/2:0),i=0;q<x+w;q+=bw,i++){const a=Math.max(q,x),b=Math.min(q+bw,x+w);if(b-a>3)f(a,y+r*bh,b-a,Math.min(bh,y+h-y-r*bh),r,i)}};
const two=(hi,lo,line,lw=1.2)=>`<path d="${hi}" fill="#fff" fill-opacity=".28" stroke="none"/><path d="${lo}" fill="var(--s4)" fill-opacity=".34" stroke="none"/><path d="${line}" fill="none" stroke="var(--s4)" stroke-width="${lw}" stroke-opacity=".75"/>`;
export const walls={
ashlar:(x,y,w,h)=>stones(x,y,w,h,'var(--s4)'),
brick:(x,y,w,h)=>{let a='',b='',l='';grid(x,y,w,h,15,8,(X,Y,W,H)=>{const p=`M${n(X)} ${n(Y)}h${n(W)}v${n(H)}h-${n(W)}z`,k=R();k<.22?a+=p:k<.46?b+=p:0;l+=`M${n(X)} ${n(Y+H)}h${n(W)}v-${n(H)}`});return two(a,b,l,1)},
boulders:(x,y,w,h)=>{let a='',b='',l='';grid(x,y,w,h,24,18,(X,Y,W,H)=>{if(W<8||H<8)return;const r=Math.min(W,H)*.45,p=`M${n(X+r)} ${n(Y+1.5)}H${n(X+W-r)}Q${n(X+W-1)} ${n(Y+1.5)} ${n(X+W-1)} ${n(Y+H/2)}T${n(X+W-r)} ${n(Y+H-1)}H${n(X+r)}Q${n(X+1)} ${n(Y+H-1)} ${n(X+1)} ${n(Y+H/2)}T${n(X+r)} ${n(Y+1.5)}z`,k=R();k<.35?a+=p:k<.7?b+=p:0;l+=p});return two(a,b,l,1.6)},
logs:(x,y,w,h)=>{let l='',a='',b='';for(let Y=y;Y<y+h-3;Y+=14){a+=`M${x} ${n(Y+2)}h${w}v4h-${w}z`;b+=`M${x} ${n(Y+9)}h${w}v5h-${w}z`;l+=`M${x} ${n(Y+14)}h${w}M${n(x+R(w*.6))} ${n(Y+7)}h${n(w*.25)}`}return two(a,b,l,1.8)},
planks:(x,y,w,h)=>{let l='',a='',b='';for(let X=x,i=0;X<x+w-2;X+=13,i++){const W=Math.min(13,x+w-X);if(i%3===0)a+=`M${X} ${y}h${W}v${h}h-${W}z`;if(i%3===1)b+=`M${X} ${y}h${W}v${h}h-${W}z`;l+=`M${X} ${y}v${h}M${n(X+W/2)} ${n(y+R(h*.7))}v${n(h*.2)}`}return two(a,b,l,1.4)},
timber:(x,y,w,h)=>{let l='';const c=Math.max(1,Math.round(w/46)),W=w/c,H=Math.max(38,h/Math.max(1,Math.round(h/52)));for(let Y=y;Y<y+h-4;Y+=H)for(let i=0;i<c;i++){const X=x+i*W,b=Math.min(y+h,Y+H);l+=`M${n(X)} ${n(Y)}h${n(W)}M${n(X)} ${n(i%2?b:Y)}L${n(X+W)} ${n(i%2?Y:b)}M${n(X)} ${n(Y)}V${n(b)}`}
  return`<path d="M${x} ${y}h${w}v${h}h-${w}z" fill="#fff4da" stroke="none"/><path d="${l}M${x+w} ${y}v${h}" fill="none" stroke="${LINE}" stroke-width="8"/><path d="${l}M${x+w} ${y}v${h}" fill="none" stroke="#8a5530" stroke-width="4.6"/>`},
ginger:(x,y,w,h)=>{let l='',s='';for(let Y=y+16,r=0;Y<y+h-4;Y+=34,r++){l+=`M${x} ${n(Y)}`;for(let q=0;q+13<w;q+=14)l+='q3.500 9 7 0t7 0';for(let q=x+12+(r%2)*13;q<x+w-6;q+=27)s+=`<circle cx="${n(q)}" cy="${n(Y+17)}" r="4.600" fill="${['#e8304a','#4fb04a','#ffd43a','#5a9aff','#ff8ac0'][(r*2+Math.abs(Math.round(q/27)))%5]}" stroke-width="1.300"/>`}return`<path d="${l}" fill="none" stroke="#fff" stroke-width="4"/>${s}`},
ice:(x,y,w,h)=>{let a='',b='',l='';grid(x,y,w,h,34,28,(X,Y,W,H,r,i)=>{const k=(r+i)%2;a+=`M${n(X)} ${n(Y)}h${n(W)}L${n(X)} ${n(Y+H*(k?.9:.5))}z`;b+=`M${n(X+W)} ${n(Y+H)}h-${n(W*.7)}L${n(X+W)} ${n(Y+H*.4)}z`;l+=`M${n(X)} ${n(Y)}h${n(W)}M${n(X)} ${n(Y)}v${n(H)}`});return`<path d="${a}" fill="#fff" fill-opacity=".42" stroke="none"/><path d="${b}" fill="var(--s4)" fill-opacity=".3" stroke="none"/><path d="${l}" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.600"/>`}};

/* ---- battlements: one merlon standing on y ---- */
export const edges={
square:(x,y,w,h)=>`M${x} ${y}v-${h}h${w}v${h}`,
swallow:(x,y,w,h)=>`M${x} ${y}v-${n(h*1.2)}q${n(w*.18)} ${n(h*.5)} ${w/2} ${n(h*.5)}t${w/2}-${n(h*.5)}v${n(h*1.2)}`,
round:(x,y,w,h)=>`M${x} ${y}v-${n(h*.5)}a${w/2} ${n(h*.7)} 0 0 1 ${w} 0v${n(h*.5)}`,
point:(x,y,w,h)=>`M${x} ${y}v-${n(h*.6)}l${w/2}-${n(h*.75)} ${w/2} ${n(h*.75)}v${n(h*.6)}`,
steps:(x,y,w,h)=>`M${x} ${y}v-${n(h*.5)}h${n(w*.25)}v-${n(h*.4)}h${n(w*.5)}v${n(h*.4)}h${n(w*.25)}v${n(h*.5)}`,
hearts:(x,y,w,h)=>`M${n(x+w*.2)} ${y}L${x} ${n(y-h*.62)}q0-${n(h*.6)} ${n(w*.27)}-${n(h*.58)} ${n(w*.2)} 0 ${n(w*.23)} ${n(h*.3)} ${n(w*.03)}-${n(h*.3)} ${n(w*.23)}-${n(h*.3)} ${n(w*.27)} 0 ${n(w*.27)} ${n(h*.58)}L${n(x+w*.8)} ${y}`};
const snowcap=(x,y,w)=>`<path class="sn" fill="#fff" stroke-width="1.5" d="M${x-3} ${y+1}q${n(w*.15)}-10 ${n(w/2+3)}-9 ${n(w*.4)}-1 ${n(w/2+3)} 9-5 7-${n(w*.3)} 2-${n(w*.2)} 8-${n(w*.4)} 0-6 5-${n(w*.3+6)}-2z"/>`;

/* ---- tower tops: x centre, y foot, W width → drawing and where the flag stands ---- */
const shadeR=d=>`<path fill="#130a2c" fill-opacity=".28" stroke="none" d="${d}"/>`,tiles=d=>`<path d="${d}" fill="none" stroke="#1a0c20" stroke-width="1.2" stroke-opacity=".5"/>`;
const swoosh=(x,y,W,p,o=5)=>{const L=x-W/2,H=y-p;return`M${n(L-o)} ${y+3}Q${n(x-W*.13)} ${n(y-H*.17)} ${x} ${n(p)}Q${n(x+W*.13)} ${n(y-H*.17)} ${n(L+W+o)} ${y+3}Q${x} ${y+13} ${n(L-o)} ${y+3}z`};
const halfSwoosh=(x,y,W,p,o=5)=>`M${x} ${n(p)}Q${n(x+W*.13)} ${n(y-(y-p)*.17)} ${n(x+W/2+o)} ${y+3}Q${n(x+W*.3)} ${y+9} ${n(x+W*.12)} ${y+8}z`;
const coneSnow=(x,y,W,p)=>{const H=y-p;return`<path class="sn" fill="#fff" stroke-width="1.4" d="M${x} ${n(p-2)}Q${n(x-W*.13)} ${n(y-H*.17)} ${n(x-W/2-6)} ${y+3}q${n(W*.06)} 8 ${n(W*.13)}-2 ${n(W*.05)} 6 ${n(W*.1)}-9 ${n(W*.08)} 2 ${n(W*.09)}-18 ${n(W*.09)}-2 ${n(W*.07)}-${n(W*.35)} ${n(W*.07)}-6 ${n(W*.09)}-${n(W*.6)}z"/>`};
const blob=(x,y,w)=>`<path class="sn" fill="#fff" stroke-width="1.4" d="M${n(x-w/2)} ${n(y)}Q${n(x-w*.35)} ${n(y-w*.34)} ${x} ${n(y-w*.36)}T${n(x+w/2)} ${n(y)}q-${n(w*.12)} ${n(w*.14)}-${n(w*.24)} 0-${n(w*.12)} ${n(w*.2)}-${n(w*.26)} 0-${n(w*.12)} ${n(w*.16)}-${n(w*.24)} 0-${n(w*.14)} ${n(w*.12)}-${n(w*.26)} 0z"/>`;
export const towers={
cone:(x,y,W,c)=>{const p=y-W*1.8,rows=Math.round(W*1.8/12);let t='',a='',b='';
  for(let i=1;i<rows;i++){const f=i/rows,u=(1.4-Math.sqrt(1.96-1.6*f))/.8,hw=(2*u*(1-u)*.13+u*u*.5)*W+3*u,yy=p+(y-p)*f;t+=`M${n(x-hw)} ${n(yy)}q${n(hw)} ${n(9*f)} ${n(2*hw)} 0`;for(let q=-hw+(i%2?5:10);q<hw-3;q+=11){t+=`M${n(x+q)} ${n(yy+4*f)}v7`;const k=R(),e=`M${n(x+q)} ${n(yy+4*f)}h9v6q-4.500 5-9 0z`;if(q+9<hw){if(k<.2)a+=e;else if(k<.42)b+=e}}}
  return[`<path fill="${c}" d="${swoosh(x,y,W,p)}"/><path d="${a}" fill="#fff" fill-opacity=".22" stroke="none"/><path d="${b}" fill="#130a2c" fill-opacity=".24" stroke="none"/>${tiles(t)}${shadeR(halfSwoosh(x,y,W,p))}${coneSnow(x,y,W,p)}`,x,p]},
onion:(x,y,W,c)=>{const p=y-W*1.42,s=(k,o=0)=>`C${n(x+k*W*.86)} ${n(y-W*.42)} ${n(x+k*W*.3)} ${n(y-W*.86)} ${x} ${n(p)}`;
  return[`<path fill="${c}" d="M${n(x-W*.36)} ${y+4}${s(-1)}C${n(x+W*.3)} ${n(y-W*.86)} ${n(x+W*.86)} ${n(y-W*.42)} ${n(x+W*.36)} ${y+4}z"/>${shadeR(`M${n(x+W*.12)} ${y+4}C${n(x+W*.45)} ${n(y-W*.42)} ${n(x+W*.12)} ${n(y-W*.9)} ${x} ${n(p)}C${n(x+W*.3)} ${n(y-W*.86)} ${n(x+W*.86)} ${n(y-W*.42)} ${n(x+W*.36)} ${y+4}z`)}<path d="${[-.5,-.17,.17,.5].map(k=>`M${n(x+k*W*.6)} ${y+3}C${n(x+k*W*1.35)} ${n(y-W*.42)} ${n(x+k*W*.5)} ${n(y-W*.86)} ${x} ${n(p)}`).join('')}" fill="none" stroke="#ffe08a" stroke-width="2.6"/><path d="M${n(x-W*.42)} ${n(y-W*.34)}q${n(W*.02)}-${n(W*.2)} ${n(W*.18)}-${n(W*.34)}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="4"/><path fill="url(#gold)" d="M${n(x-W*.42)} ${y-2}h${n(W*.84)}v8h-${n(W*.84)}z"/>${blob(x,y-W*.66,W*.62)}`,x,p]},
dome:(x,y,W,c)=>{const p=y-W*.98,q=y-W*.64;return[`<path fill="var(--s1)" d="M${n(x-W*.13)} ${n(q+6)}v-${n(W*.18)}h${n(W*.26)}v${n(W*.18)}z"/><path fill="#ffd564" stroke-width="1.4" d="M${n(x-W*.05)} ${n(q+2)}v-${n(W*.1)}h${n(W*.1)}v${n(W*.1)}z"/><path fill="${c}" d="M${n(x-W*.18)} ${n(q-W*.1)}Q${n(x-W*.14)} ${n(p+4)} ${x} ${n(p)}Q${n(x+W*.14)} ${n(p+4)} ${n(x+W*.18)} ${n(q-W*.1)}z"/><path fill="${c}" d="M${n(x-W*.48)} ${y+3}C${n(x-W*.48)} ${n(y-W*.84)} ${n(x+W*.48)} ${n(y-W*.84)} ${n(x+W*.48)} ${y+3}z"/>${tiles([-.3,0,.3].map(k=>`M${n(x+k*W)} ${y+3}Q${n(x+k*W*1.1)} ${n(y-W*.4)} ${x} ${n(q)}`).join('')+`M${n(x-W*.44)} ${n(y-W*.26)}h${n(W*.88)}`)}${shadeR(`M${n(x+W*.14)} ${y+3}Q${n(x+W*.3)} ${n(y-W*.5)} ${x} ${n(q)}C${n(x+W*.34)} ${n(q)} ${n(x+W*.48)} ${n(y-W*.3)} ${n(x+W*.48)} ${y+3}z`)}<path d="M${n(x-W*.36)} ${n(y-W*.2)}q${n(W*.03)}-${n(W*.2)} ${n(W*.18)}-${n(W*.28)}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="4"/>${blob(x,y-W*.42,W*.74)}`,x,p]},
flat:(x,y,W,c,edge)=>{const k=4,w=W/(k+.5),g=(W-k*w)/(k-1);return[`<path fill="var(--s2)" d="${rep(k,i=>edges[edge](n(x-W/2+i*(w+g))*1,y+2,n(w)*1,20)+'z')}"/>${rep(k,i=>snowcap(x-W/2+i*(w+g),y-18,w))}`,x,y]},
helm:(x,y,W,c)=>{const p=y-W*2.05,L=x-W/2-4,Q=x+W/2+4;return[`<path fill="${c}" d="M${n(L)} ${y+4}L${x} ${n(p)}L${n(Q)} ${y+4}z"/><path fill="#fff" fill-opacity=".2" stroke="none" d="M${n(L)} ${y+4}L${x} ${n(p)}L${n(x-W*.16)} ${y+4}z"/>${shadeR(`M${n(x+W*.18)} ${y+4}L${x} ${n(p)}L${n(Q)} ${y+4}z`)}<path d="M${n(x-W*.16)} ${y+4}L${x} ${n(p)}L${n(x+W*.18)} ${y+4}" fill="none" stroke-width="1.4"/>${tiles(rep(7,i=>{const f=.3+i*.1,h=(W/2+4)*f;return`M${n(x-h)} ${n(p+(y-p)*f)}h${n(2*h)}`}))}${[-.33,0,.33].map(k=>`<path fill="${c}" d="M${n(x+k*W-W*.16)} ${y+5}l${n(W*.16)}-${n(W*.36)} ${n(W*.16)} ${n(W*.36)}z"/><circle cx="${n(x+k*W)}" cy="${n(y-W*.06)}" r="${n(W*.045)}" fill="#ffd564" stroke-width="1.2"/>`).join('')}${coneSnow(x,y-W*.36,W*.66,p)}`,x,p]},
tent:(x,y,W,c)=>{const p=y-W*1.5,H=y-p,at=k=>`M${x} ${n(p)}Q${n(x+k*W*.26)} ${n(y-H*.17)} ${n(x+k*(W+10))} ${n(y+9-Math.abs(k)*12)}`;let s='';for(const k of[-.34,0,.34])s+=`${at(k-.085)}L${n(x+(k+.085)*(W+10))} ${n(y+9-Math.abs(k+.085)*12)}Q${n(x+(k+.085)*W*.26)} ${n(y-H*.17)} ${x} ${n(p)}z`;
  return[`<path fill="${c}" d="${swoosh(x,y,W,p)}"/><path d="${s}" fill="#fff6e4" stroke="none"/>${shadeR(halfSwoosh(x,y,W,p))}<path d="${swoosh(x,y,W,p)}" fill="none"/><path fill="${c}" d="${rep(6,i=>`M${n(x-W/2-5+i*(W+10)/6)} ${n(y+3+(i?i===5?3:6:0)*.6)}h${n((W+10)/6)}q0 13-${n((W+10)/12)} 13t-${n((W+10)/12)}-13z`)}"/>${coneSnow(x,y,W,p)}`,x,p]},
cream:(x,y,W,c)=>{const p=y-W*1.3;let s='';[[1.12,.0,.2],[.94,.27,.19],[.7,.52,.17],[.44,.75,.15],[.2,.95,.12]].forEach(([w,u,h],i)=>{const Y=y-W*u-2,a=W*w/2,b=W*h;s+=`<path fill="${i%2?'#fff6ee':c}" d="M${n(x-a)} ${n(Y)}Q${n(x-a*1.06)} ${n(Y-b*1.5)} ${n(x-a*.5)} ${n(Y-b*1.4)}H${n(x+a*.5)}Q${n(x+a*1.06)} ${n(Y-b*1.5)} ${n(x+a)} ${n(Y)}Q${x} ${n(Y+b*1.1)} ${n(x-a)} ${n(Y)}z"/>${shadeR(`M${n(x+a)} ${n(Y)}Q${n(x+a*1.06)} ${n(Y-b*1.5)} ${n(x+a*.5)} ${n(Y-b*1.4)}q${n(a*.2)} ${n(b)}-${n(a*.2)} ${n(b*1.8)}z`)}<path d="M${n(x-a*.72)} ${n(Y-b*.3)}q0-${n(b*.6)} ${n(a*.3)}-${n(b*.7)}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3"/>`});
  return[s+`<circle cx="${x}" cy="${n(p-2)}" r="${n(W*.1)}" fill="#e8304a"/><path d="${rep(9,i=>`M${n(x+(i%3-1)*W*(.3-i*.02)+3)} ${n(y-W*(.08+i*.09))}l${i%2?4:-4} 3`)}" stroke="#ffd43a" stroke-width="3.400" fill="none"/>`,x,p-W*.1]},
mushroom:(x,y,W,c)=>{const p=y-W*.92,a=W*.74;return[`<path fill="#fff1d8" d="M${n(x-a*.8)} ${y-2}q${n(a*.8)} 26 ${n(a*1.6)} 0z"/><path fill="${c}" d="M${n(x-a)} ${y+1}C${n(x-a*1.02)} ${n(y-W*.72)} ${n(x-W*.3)} ${n(p)} ${x} ${n(p)}S${n(x+a*1.02)} ${n(y-W*.72)} ${n(x+a)} ${y+1}Q${x} ${y+15} ${n(x-a)} ${y+1}z"/><g fill="#fff8ea" stroke-width="1.4">${[[-.46,.2,.1],[-.22,.55,.12],[.06,.24,.13],[.26,.6,.08],[.44,.24,.09],[-.02,.8,.06]].map(([u,v,r])=>`<ellipse cx="${n(x+u*W)}" cy="${n(y-v*W)}" rx="${n(r*W)}" ry="${n(r*W*.85)}"/>`).join('')}</g>${shadeR(`M${n(x+a)} ${y+1}C${n(x+a*1.02)} ${n(y-W*.72)} ${n(x+W*.3)} ${n(p)} ${x} ${n(p)}Q${n(x+W*.6)} ${n(y-W*.5)} ${n(x+W*.3)} ${y+8}z`)}${blob(x,y-W*.52,W*.9)}`,x,p]},
crooked:(x,y,W,c)=>{const X=x+W*.3,p=y-W*1.62;return[`<path fill="${c}" d="M${n(x-W/2-9)} ${y+3}Q${n(x-W*.24)} ${n(y-W*.2)} ${n(x-W*.2)} ${n(y-W*.8)}Q${n(x-W*.12)} ${n(y-W*1.4)} ${n(X)} ${n(p)}Q${n(x+W*.02)} ${n(y-W*1.2)} ${n(x+W*.2)} ${n(y-W*.78)}Q${n(x+W*.22)} ${n(y-W*.2)} ${n(x+W/2+9)} ${y+3}Q${x} ${y+15} ${n(x-W/2-9)} ${y+3}z"/>${tiles(`M${n(x-W*.2)} ${n(y-W*.76)}q${n(W*.2)} 8 ${n(W*.4)} 0M${n(x-W*.22)} ${n(y-W*.5)}q${n(W*.22)} 8 ${n(W*.44)} 0M${n(x-W*.3)} ${n(y-W*.22)}q${n(W*.3)} 9 ${n(W*.6)} 0M${n(x-W*.15)} ${n(y-W*1.05)}q${n(W*.12)} 7 ${n(W*.24)} 3`)}${shadeR(`M${n(X)} ${n(p)}Q${n(x+W*.02)} ${n(y-W*1.2)} ${n(x+W*.2)} ${n(y-W*.78)}Q${n(x+W*.22)} ${n(y-W*.2)} ${n(x+W/2+9)} ${y+3}l-${n(W*.4)} 6Q${n(x+W*.06)} ${n(y-W*.6)} ${n(x-W*.02)} ${n(y-W*1.04)}z`)}<path fill="#fff" fill-opacity=".9" stroke-width="1.5" d="M${n(x-W*.1)} ${n(y-W*.42)}l${n(W*.18)}-3 2 ${n(W*.17)}-${n(W*.18)} 3z"/><path fill="url(#gold)" d="M${n(x-W*.42)} ${n(y-W*.06)}Q${x} ${n(y+W*.05)} ${n(x+W*.42)} ${n(y-W*.06)}l3 8Q${x} ${n(y+W*.14)} ${n(x-W*.42-3)} ${n(y-W*.06+8)}z"/>`,X,p]},
leafy:(x,y,W,c)=>{const p=y-W*1.16,b=[[-.44,.1,.27],[.44,.1,.27],[0,.12,.32],[-.34,.48,.28],[.34,.48,.28],[0,.6,.34],[-.14,.88,.24],[.16,.86,.24]];return[b.map(([u,v,r],i)=>`<circle cx="${n(x+u*W)}" cy="${n(y-v*W)}" r="${n(r*W)}" fill="${i%2?'#5aa83c':'#6fc04a'}"/>`).join('')+b.map(([u,v,r])=>`<circle cx="${n(x+u*W)}" cy="${n(y-v*W)}" r="${n(r*W-2)}" fill="url(#vol)" stroke="none"/>`).join('')+rep(8,i=>`<circle cx="${n(x+[-.4,.1,.42,-.2,.3,-.44,.02,.2][i]*W)}" cy="${n(y-[.06,.2,.16,.44,.5,.5,.82,.98][i]*W)}" r="${n(W*.055)}" fill="${c}" stroke-width="1.400"/>`)+blob(x,y-W*.86,W*.66),x,p]}};

/* ---- what flies on the towers (or crowns them) ---- */
const swing=(s,x,y)=>`<g class="flag" style="animation-delay:-${n(R(1))}s">${s}</g>`,pole=(x,y,h=34)=>`<path d="M${x} ${y+4}V${n(y-h)}" stroke-width="2.6"/>`;
export const flags={none:()=>'',
tail:(x,y,c)=>pole(x,y)+`<circle cx="${x}" cy="${n(y-35)}" r="3" fill="url(#gold)"/>`+swing(`<path fill="${c}" d="M${x} ${n(y-33)}q12-5 20 0t20 0l-9 9 9 9q-12 4-20 0t-20 0z"/><path d="M${n(x+7)} ${n(y-25)}h12M${n(x+13)} ${n(y-31)}v12" stroke="#ffe08a" stroke-width="2.4"/>`),
pennon:(x,y,c)=>pole(x,y)+`<circle cx="${x}" cy="${n(y-35)}" r="3" fill="url(#gold)"/>`+swing(`<path fill="${c}" d="M${x} ${n(y-33)}q16-4 28 3t30 5q-16 5-30 5t-28 6z"/><circle cx="${n(x+11)}" cy="${n(y-24)}" r="4" fill="#ffe08a" stroke-width="1.200"/>`),
square:(x,y,c)=>pole(x,y,38)+`<circle cx="${x}" cy="${n(y-39)}" r="3" fill="url(#gold)"/>`+swing(`<path fill="${c}" d="M${x} ${n(y-37)}q10-5 18 0t18 0v25q-10 5-18 0t-18 0z"/><path fill="#ffe08a" stroke="none" d="M${n(x+18)} ${n(y-34)}l3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/>`),
ribbons:(x,y,c)=>pole(x,y)+swing(`<path d="M${x} ${n(y-32)}q14-8 24 0t24-2M${x} ${n(y-26)}q12-4 20 3t22 2M${x} ${n(y-20)}q9 0 15 6t18 4" fill="none" stroke-width="7"/><path d="M${x} ${n(y-32)}q14-8 24 0t24-2" fill="none" stroke="${c}" stroke-width="4"/><path d="M${x} ${n(y-26)}q12-4 20 3t22 2" fill="none" stroke="#ffe08a" stroke-width="4"/><path d="M${x} ${n(y-20)}q9 0 15 6t18 4" fill="none" stroke="#fff" stroke-width="4"/>`)+`<circle cx="${x}" cy="${n(y-35)}" r="4" fill="url(#gold)"/>`,
heart:(x,y)=>pole(x,y,8)+`<path fill="#ff5b8a" d="M${x} ${n(y-6)}q-19-13-12-23 7-7 12 3 5-10 12-3 7 10-12 23z"/><path d="M${n(x-8)} ${n(y-21)}q0-5 4-6" fill="none" stroke="#fff" stroke-width="2.400"/>`,
star:(x,y)=>`<circle cx="${x}" cy="${n(y-20)}" r="26" fill="url(#halo)" stroke="none"/>`+pole(x,y,8)+`<path fill="url(#gold)" d="M${x} ${n(y-37)}l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/>`,
moon:(x,y)=>pole(x,y,8)+`<path fill="url(#gold)" d="M${n(x+3)} ${n(y-37)}a15 15 0 1 0 12 23 13 13 0 0 1-12-23z"/>`,
cock:(x,y)=>pole(x,y,20)+`<path d="M${n(x-15)} ${n(y-10)}h30M${n(x+10)} ${n(y-14)}l6 4-6 4" fill="none" stroke-width="2.400"/>`+swing(`<path fill="url(#gold)" d="M${n(x-20)} ${n(y-39)}q9 0 11 9 8 5 14-2 0-11 9-10 6 1 6 6l5 3-5 1q0 13-12 16h-7q-14-3-21-23z"/><path fill="#e8304a" stroke-width="1.500" d="M${n(x+9)} ${n(y-42)}q0-6 4-4 2-5 5 0 4 0 2 6z"/>`),
orb:(x,y)=>pole(x,y,6)+`<circle cx="${x}" cy="${n(y-14)}" r="11" fill="url(#gold)"/><path d="M${x} ${n(y-25)}v-12M${n(x-6)} ${n(y-32)}h12" stroke-width="6"/><path d="M${x} ${n(y-25)}v-12M${n(x-6)} ${n(y-32)}h12" stroke="#ffd95e" stroke-width="2.800"/>`};

/* ---- garlands ---- */
const G=['#e8304a','#ffd43a','#4fb04a','#5a9aff','#ff8ac0'];
const swag=(x,X,y,k,dip,f,cord=LINE)=>{const w=(X-x)/k;let l=`M${n(x)} ${y}`,s='';for(let i=0;i<k;i++){l+=`q${n(w/2)} ${dip*2} ${n(w)} 0`;const m=Math.max(3,Math.round(w/16));for(let j=0;j<m;j++){const t=(j+.5)/m;s+=f(x+i*w+w*t,y+4*dip*t*(1-t),i*m+j)}}return`<path d="${l}" fill="none" stroke="${cord}" stroke-width="3"/>${s}`};
const heart=(x,y,r,c)=>`<path fill="${c}" stroke-width="1.500" d="M${n(x)} ${n(y+r)}q-${n(r*1.7)}-${n(r*1.1)}-${n(r)}-${n(r*1.9)} ${n(r*.7)}-${n(r*.5)} ${n(r)} ${n(r*.4)} ${n(r*.3)}-${n(r*.9)} ${n(r)}-${n(r*.4)} ${n(r*.7)} ${n(r*.8)}-${n(r)} ${n(r*1.9)}z"/>`;
const rose=(x,y,r,c='#e8304a')=>`<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${c}" stroke-width="1.500"/><path d="M${n(x-r*.4)} ${n(y)}q0-${n(r*.5)} ${n(r*.4)}-${n(r*.5)}t${n(r*.4)} ${n(r*.5)}-${n(r*.5)} ${n(r*.4)}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.400"/>`;
const web=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${f*s} ${s})" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.800"><path d="M0 0 40 0M0 0 36 18M0 0 18 36M0 0 0 42M12 0q-1 5-1 6-6 5-11 6M24 0q-2 9-3 11-9 10-21 13M34 0q-2 14-4 16-12 14-30 19"/></g>`;
const climb=(x,y,h,w)=>ivy(x,y,h,w)+rep(Math.round(h/20),i=>rose(x+Math.sin(i*2.1)*w*.4,y-8-i*19,5.5,i%2?'#ff8ac0':'#e8304a'));
// t: on towers (foot of the wall), w: along the curtain wall, g: over the gate
const line=(f,cord,dip=11)=>({w:()=>swag(-300,1300,568,20,dip,f,cord),g:()=>swag(364,636,461,3,dip,f,cord),t:(x,w,y)=>swag(x-w/2,x+w/2,y+36,1,8,f,cord)});
export const trims={none:{},
ivy:{g:()=>ivy(372,700,120,22)+ivy(628,700,86,22),t:(x,w,y,b)=>b-y>170?ivy(x-w*.38,b,(b-y)*R(.62,.4),w*.3):''},
bunting:line((x,y,i)=>`<path fill="${G[i%5]}" stroke-width="1.500" d="M${n(x-6)} ${n(y)}h12l-6 15z"/>`),
lights:line((x,y,i)=>`<circle cx="${n(x)}" cy="${n(y+6)}" r="11" fill="url(#halo)" stroke="none"/><ellipse cx="${n(x)}" cy="${n(y+6)}" rx="4" ry="5.600" fill="${G[i%5]}" stroke-width="1.300"/><path d="M${n(x-1.4)} ${n(y+4)}v2" stroke="#fff" stroke-width="1.600"/>`),
roses:{g:()=>climb(374,700,190,24)+climb(626,700,170,24),t:(x,w,y,b)=>climb(x-w*.36,b,(b-y)*.55,w*.3),w:()=>swag(-300,1300,566,20,8,(x,y,i)=>rose(x,y+2,5,i%2?'#ff8ac0':'#e8304a'),'#3f7d3a')},
holly:line((x,y,i)=>`<path fill="${i%2?'#3f8a3a':'#2f6f34'}" stroke-width="1.200" d="M${n(x-9)} ${n(y)}q4-8 9-3 5-5 9 3-3 9-9 6-6 3-9-6z"/>${i%2?'':`<circle cx="${n(x)}" cy="${n(y+5)}" r="3.400" fill="#e8304a" stroke-width="1"/>`}`,'#2f6f34'),
hearts:line((x,y,i)=>heart(x,y+8,7,['#e8304a','#ff8ac0','#fff'][i%3])),
webs:{g:()=>web(364,458,1.25,1)+web(636,458,1.25,-1)+`<path d="M560 458v34" stroke="#fff" stroke-width="1.500"/><circle cx="560" cy="497" r="6" fill="#1c1430"/><path d="M554 494l-7-4M554 499l-7 3M566 494l7-4M566 499l7 3" stroke="#1c1430" stroke-width="2"/>`,t:(x,w,y)=>web(x-w/2,y+32,w/80,1)+web(x+w/2,y+32,w/80,-1),w:()=>rep(14,i=>web(-300+i*120,562,.8,1))},
lanterns:line((x,y,i)=>i%2?'':`<circle cx="${n(x)}" cy="${n(y+14)}" r="17" fill="url(#halo)" stroke="none"/><path fill="${['#ff7a4a','#ffc23a','#ff5b8a'][i/2%3]}" stroke-width="1.500" d="M${n(x-5)} ${n(y+5)}h10q6 8 0 17h-10q-6-9 0-17z"/><path d="M${n(x)} ${n(y)}v5M${n(x)} ${n(y+22)}v6" stroke-width="1.600"/>`)};

/* ---- gates: the opening, and what shuts it. `up` = open for good, for the postcard ---- */
const POINT='M440 720V586q4-54 60-74 56 20 60 74v134z',ROUND='M436 720V588a64 66 0 0 1 128 0v132z';
const leaf=(side,s,up)=>`<g class="leaf ${side?'lr':'ll'}"${up?` transform="translate(${side?564:436} 0) scale(.2 1) translate(-${side?564:436} 0)"`:''}>${s}</g>`,both=(s,up)=>leaf(0,s,up)+leaf(1,`<g transform="matrix(-1 0 0 1 1000 0)">${s}</g>`,up);
const drop=(s,up)=>`<g class="lift"${up?' transform="translate(0 -112)"':''}>${s}</g>`;
const wood=(c,d,l)=>`<path fill="${c}" d="M430 490h70v240h-70z"/><path d="M444 490v240M458 490v240M472 490v240M486 490v240" stroke="${d}" stroke-width="2"/>${l}`;
export const gates={
grille:{d:POINT,s:up=>drop(`<g fill="none" stroke-linecap="butt"><path d="${rep(7,i=>`M${446+i*18} 500v186l-4 0 4 12 4-12-4 0`)}${rep(5,i=>`M436 ${540+i*34}h128`)}" stroke="${LINE}" stroke-width="8"/><path d="${rep(7,i=>`M${446+i*18} 500v184`)}${rep(5,i=>`M436 ${540+i*34}h128`)}" stroke="#8d6a3a" stroke-width="4"/></g>`,up)},
doors:{d:POINT,s:up=>both(wood('#a8683a','#6a3a1c',`<path d="M434 572h48q8-8 12 0M434 640h48q8-8 12 0" fill="none" stroke-width="8"/><path d="M434 572h48q8-8 12 0M434 640h48q8-8 12 0" fill="none" stroke="#8f9bb8" stroke-width="4"/><circle cx="489" cy="608" r="6" fill="url(#gold)"/>`),up)},
heart:{d:'M500 742C428 700 420 560 446 526 470 500 496 518 500 546 504 518 530 500 554 526 580 560 572 700 500 742z',s:up=>both(`<path fill="#ff7aa8" d="M420 490h80v260h-80z"/>${heart(470,566,11,'#fff')}${heart(476,620,8,'#ffd0e0')}<circle cx="490" cy="604" r="5" fill="url(#gold)"/>`,up)},
round:{d:'M432 610a68 66 0 1 1 136 0 68 66 0 1 1-136 0z',s:up=>leaf(0,`<circle cx="500" cy="610" r="72" fill="var(--c2)"/><path d="M464 540v140M482 540v140M500 540v140M518 540v140M536 540v140" stroke="#000" stroke-opacity=".25" stroke-width="2.400"/><path d="M432 590h70M432 634h70" stroke-width="8"/><path d="M432 590h70M432 634h70" stroke="#c9ced8" stroke-width="3.600"/><circle cx="500" cy="612" r="8" fill="url(#gold)"/><path fill="#ffd564" d="M518 566a16 16 0 0 1 28 0z"/>`,up)},
bridge:{d:ROUND,s:up=>`<g class="plank"${up?' transform="translate(0 676) scale(1 -.2) translate(0 -676)"':''}><path fill="#b57a42" d="M438 520h124v156h-124z"/><path d="M438 542h124M438 564h124M438 586h124M438 608h124M438 630h124M438 652h124" stroke="#6a3a1c" stroke-width="2.400"/><path d="M452 520v156M548 520v156" stroke-width="8"/><path d="M452 520v156M548 520v156" stroke="#8f9bb8" stroke-width="4"/></g>`},
curtain:{d:ROUND,s:up=>both(`<path fill="var(--c1)" d="M430 500h72q-6 60 0 110t0 120h-72z"/><path d="M446 510q-4 90 0 210M462 510q-5 90 0 210M478 510q-5 90 0 210M492 510q-4 90 0 210" stroke="#000" stroke-opacity=".28" stroke-width="4" fill="none"/><path d="M432 652q34 12 70 0" stroke="#ffd95e" stroke-width="7" fill="none"/>`,up),top:`<path fill="var(--c1)" d="M432 520h136v22q-11 14-23 0-11 14-23 0-11 14-22 0-11 14-22 0-12 14-23 0-12 14-23 0z"/><path d="M432 544q12 12 23 0 11 12 23 0 11 12 22 0 11 12 22 0 12 12 23 0 12 12 23 0" fill="none" stroke="#ffd95e" stroke-width="3"/>`},
jaws:{d:ROUND,s:up=>drop(`<path fill="#fff" d="M434 480h132v96l-10 30-14-30-14 38-14-38-14 42-14-42-14 38-14-38-14 30-10-30z"/>`,up),top:`<path fill="#f0606e" d="M452 730q0-44 48-44t48 44z"/><path d="M500 692v30" stroke="#a82a40" stroke-width="3"/><path fill="#fff" d="M438 690l12-26 12 26zM538 690l12-26 12 26z"/>`}};
const gateSVG=(k,up)=>{const g=gates[k],id='arch-'+k;return`<defs><clipPath id="${id}"><path d="${g.d}"/></clipPath></defs><path d="${g.d}" fill="none" stroke="${LINE}" stroke-width="31"/><path d="${g.d}" fill="none" stroke="var(--s3)" stroke-width="26"/><path d="${g.d}" fill="none" stroke="var(--s4)" stroke-width="26" stroke-dasharray="2 24" stroke-linecap="butt"/><path d="${g.d}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="16" stroke-dasharray="16 36" stroke-dashoffset="-6" stroke-linecap="butt"/><path fill="url(#glow)" d="${g.d}"/><g clip-path="url(#${id})"><path fill="#6b2413" d="M430 730l44-50h52l44 50z" opacity=".7"/>${g.s(up)}${g.top||''}</g><path d="${g.d}" fill="none"/>`};

/* ---- the crest over the gate ---- */
const shield=s=>`<path fill="url(#gold)" d="M-22-22q22 7 44 0v25q-2 19-22 28-20-9-22-28z"/><path fill="var(--c1)" stroke-width="1.600" d="M-16-15q16 4 32 0v18q-2 13-16 21-14-8-16-21z"/>${s}`,Y='fill="#ffe08a" stroke-width="1.500"';
export const crests={none:'',
star:shield(`<path ${Y} d="M0-13q3 12 13 15-10 3-13 15-3-12-13-15 10-3 13-15z"/>`),
heart:shield(heart(0,4,9,'#ffd0e0')),
crown:shield(`<path ${Y} d="M-12 10l-2-18 8 7 6-11 6 11 8-7-2 18z"/>`),
moon:shield(`<path ${Y} d="M3-11a12 12 0 1 0 9 19 10 10 0 0 1-9-19z"/>`),
paw:shield(`<g ${Y}><ellipse cy="8" rx="8" ry="6.500"/><circle cx="-9" cy="-1" r="3.600"/><circle cx="-3.500" cy="-7" r="3.800"/><circle cx="3.500" cy="-7" r="3.800"/><circle cx="9" cy="-1" r="3.600"/></g>`),
lily:shield(`<path ${Y} d="M0-14q7 9 4 16 9-5 11 3-1 8-10 6l2 6h-14l2-6q-9 2-10-6 2-8 11-3-3-7 4-16z"/>`),
key:shield(`<path d="M0-3v18M0 9h7M0 14h6" stroke="#ffe08a" stroke-width="4" fill="none"/><circle cy="-7" r="6" fill="none" stroke="#ffe08a" stroke-width="4"/>`),
rose:shield(`<g ${Y.replace('#ffe08a','#ff8ac0')}>${rep(5,i=>`<circle cx="${n(8*Math.sin(i*1.257))}" cy="${n(2-8*Math.cos(i*1.257))}" r="5.500"/>`)}<circle cy="2" r="5" fill="#ffe08a"/></g>`),
clock:`<circle r="26" fill="url(#gold)"/><circle r="20" fill="#fff8e4" stroke-width="1.800"/><path d="${rep(12,i=>`M${n(17*Math.sin(i*.5236))} ${n(-17*Math.cos(i*.5236))}h.1`)}" stroke-width="3"/><path d="M0 0V-13M0 0l9 6" stroke-width="3.400" fill="none"/><circle r="2.600" fill="#e8304a" stroke="none"/>`,
skull:`<path fill="#fffbee" d="M-20-4q0-20 20-20t20 20q0 10-7 14v10h-26v-10q-7-4-7-14z"/><ellipse cx="-8" cy="-2" rx="6" ry="7"/><ellipse cx="8" cy="-2" rx="6" ry="7"/><path d="M0 5l3 5h-6zM-5 14v6M0 14v6M5 14v6" stroke-width="2"/>`,
eyes:`<g stroke-width="2.400"><ellipse cx="-17" rx="15" ry="17" fill="#fffbd0"/><ellipse cx="17" rx="15" ry="17" fill="#fffbd0"/></g><g class="pup" stroke="none"><circle cx="-14" cy="2" r="7" fill="${LINE}"/><circle cx="14" cy="2" r="7" fill="${LINE}"/><circle cx="-12" cy="-1" r="2.500" fill="#fff"/><circle cx="16" cy="-1" r="2.500" fill="#fff"/></g>`};

/* ---- the shape: [x, width, foot of the roof, foundation, roof colour, lean] ---- */
const pair=(...t)=>t.flatMap(([x,w,y,b,c,a=0])=>[[x,w,y,b,c,a],[1000-x,w,y,b,c%4+1,-a]]);
export const plans={
classic:[[170,62,410,660,2],[832,66,395,660,1],[-60,70,400,660,1],[1066,70,410,660,3],[268,82,424,680,1],[732,82,424,680,2]],
fairy:pair([-90,56,360,660,3],[20,48,400,660,1],[112,60,330,660,2],[196,44,430,660,3],[244,54,300,680,1],[306,48,452,680,2]),
fort:pair([-110,130,470,660,2],[70,116,490,660,1],[262,112,470,680,1]),
grand:pair([-70,84,420,660,3],[60,70,350,660,2],[160,64,440,660,1],[262,104,350,680,2]),
wonky:pair([-70,70,400,660,3,6],[60,62,420,660,1,-7],[160,56,360,660,2,5],[262,76,410,680,1,-6])};

const tower=(S,air,x,w,y,base,c,lean=0)=>{const l=x-w/2,o=w*.14,L=l-o,W=w+2*o,[top,fx,fy]=towers[S.tower](x,y,W,`var(--r${c})`,S.edge),t=lean?` transform="rotate(${lean} ${x} ${base})"`:'',f=flags[S.flag](n(fx)*1,n(fy)*1,`var(--c${c%2+1})`);
  air.push(`<g${t}>${f}</g>`);
  return`<g${t}><path fill="var(--s1)" d="M${l} ${y+26}h${w}V${base}h${-w}z"/>${walls[S.wall](l,y+32,w,base-y-32)}<path fill="url(#cyl)" stroke="none" d="M${l} ${y+26}h${w}V${base}h${-w}z"/><path d="M${l} ${y+26}h${w}V${base}h${-w}z" fill="none"/>`
  +`<path fill="var(--s1)" d="M${L} ${y}h${W}v20l${-o} 10H${l}l${-o}-10z"/><path d="${rep(Math.floor(W/11),i=>`M${n(L+6+i*11)} ${y+20}v-9q5-7 9 0v9`)}" fill="var(--s4)" stroke-width="1.2"/><path fill="url(#cyl)" stroke="none" d="M${L} ${y}h${W}v20l${-o} 10H${l}l${-o}-10z"/>${top}`
  +win(x,y+74,w*.2,w*.42)+(base-y>170?win(x-w*.2,y+130,w*.15,w*.3)+win(x+w*.2,y+142,w*.15,w*.3):'')+(trims[S.trim].t?.(x,w,y,base)||'')+'</g>'};

const front=(S,up)=>`<g ${OL}><path fill="var(--s1)" d="M362 440h276v280H362z"/>${walls[S.wall](362,450,276,250)}<path fill="url(#cyl)" stroke="none" d="M362 440h276v280H362z"/><path d="M362 440h276v280H362z" fill="none"/><path fill="url(#hood)" stroke="none" d="M362 456h276v34H362z"/>
<path fill="var(--s2)" d="${rep(5,i=>edges[S.edge](344+i*67,424,44,34)+'z')}"/>${S.edge==='square'||S.edge==='round'?`<path d="${rep(5,i=>`M${366+i*67} 402v12`)}" stroke-width="4"/>`:''}${rep(5,i=>snowcap(344+i*67,391,44))}
<path fill="var(--s2)" d="M338 420h324v24l-20 14H358l-20-14z"/><path d="${rep(18,i=>`M${345+i*17.6} 446v-10q6-9 13 0v10`)}" fill="var(--s4)" stroke-width="1.3"/><path fill="url(#cyl)" stroke="none" d="M338 420h324v24l-20 14H358l-20-14z"/>
${gateSVG(S.gate,up)}
${[398,602].map((x,i)=>`<path class="cloth" fill="var(--c${i+1})" d="M${x-24} 474h48v78l-12 12-12-10-12 10-12-12z"/><path fill="url(#side)" stroke="none" d="M${x-24} 474h48v78l-12 12-12-10-12 10-12-12z"/><path d="M${x-24} 552l12 12 12-10 12 10 12-12" fill="none" stroke="#e8b53a" stroke-width="3" stroke-dasharray="2 2.400"/><path d="M${x-28} 474h56" stroke="#6b4a1c" stroke-width="5"/><circle cx="${x-29}" cy="474" r="4" fill="url(#gold)" stroke-width="1.300"/><circle cx="${x+29}" cy="474" r="4" fill="url(#gold)" stroke-width="1.300"/><path d="M${x-18} 480v66M${x+18} 480v66" stroke="#e8b53a"/><path fill="url(#gold)" stroke-width="1.4" d="M${x} 490q5 8 4 14 9-6 12 3 0 10-10 10l-3 4 5 14H${x-8}l5-14-3-4q-10 0-10-10 3-9 12-3-1-6 4-14z"/>
<circle cx="${x}" cy="592" r="34" fill="url(#halo)" stroke="none"/><path class="lit" fill="#ffae3a" stroke="#c4283a" d="M${x} 606q-10-12 0-28 10 16 0 28z"/><path fill="#5b3320" d="M${x-5} 604h10l-3 30h-4z"/>`).join('')}
${trims[S.trim].g?.()||''}<g transform="translate(500 484)">${crests[S.crest]}</g>
<path d="${rep(9,i=>`M${372+i*32} 459l3 ${10+i*7%9} 4-${10+i*7%9}`)}" class="sn" fill="#eaf3ff" stroke="#8fa3d6" stroke-width="1"/></g>`;

export const PARTS=['plan','tower','wall','edge','gate','crest','trim','flag'];
export const castle=(S,up=false)=>{reseed(7);const air=[],t=plans[S.plan].map(p=>tower(S,air,...p)).join('');
  return{back:`<g ${OL}>${t}<path fill="var(--s2)" d="${rep(70,i=>edges[S.edge](-900+i*40,561,24,20)+'z')}"/><path fill="var(--s1)" d="M-900 700V560h2800v140z"/><path fill="#0a0a30" fill-opacity=".09" stroke="none" d="M-900 700V560h2800v140z"/>${walls[S.wall](-300,562,1600,100)}${rep(40,i=>snowcap(-300+i*40,541,24))}${trims[S.trim].w?.()||''}</g>`,air:`<g ${OL}>${air.join('')}</g>`,front:front(S,up)}};

/* ---- one small picture of each part, in the colours of the card at hand ---- */
const pic=(box,s)=>`<svg viewBox="${box}" aria-hidden="true"><g ${OL}>${s}</g></svg>`;
export const partThumb=(k,id,S)=>{reseed(7);const c={...S,[k]:id};
  switch(k){
    case'plan':{const p=castle({...c,trim:'none',flag:'tail'});return`<svg viewBox="70 130 860 540" aria-hidden="true">${p.back+p.air+p.front}</svg>`}
    case'tower':{const a=[],t=tower({...c,trim:'none',flag:'none'},a,0,60,0,110,1);return pic('-62 -168 124 262',t)}
    case'wall':return pic('2 2 76 68',`<path d="M0 0h80v72H0z" fill="var(--s1)"/>${walls[id](0,0,80,72)}`);
    case'edge':return pic('0 -34 100 60',`<path fill="var(--s2)" d="${rep(3,i=>edges[id](6+i*32,2,24,20)+'z')}"/><path fill="var(--s1)" d="M-6 0h112v40H-6z"/>${walls[S.wall](-6,2,112,40)}`);
    case'gate':return pic('414 484 172 200',`<path fill="var(--s1)" d="M400 470h200v230H400z"/>${gateSVG(id)}`);
    case'crest':return pic('-32 -34 64 72',crests[id]);
    case'flag':return pic('-28 -50 72 62',flags[id](0,0,'var(--c1)'));
    case'trim':return`<svg viewBox="352 436 296 236" aria-hidden="true">${front({...c,crest:'none'})}</svg>`}
};
