// Painter's tools: volume, hair, fur, eyes. Shading is laid over flat colour, so it works with any colour a card picks.
let s=11;
export const rnd=(a=1,b=0)=>{s=s*16807%2147483647;return b+(a-b)*s/2147483647};
export const q=v=>+v.toFixed(1);
export const many=(c,f)=>Array.from({length:c},(_,i)=>f(i)).join('');
export const brushDefs=`<radialGradient id="vol" cx=".36" cy=".26" r=".85"><stop stop-color="#fff" stop-opacity=".45"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#3a1458" stop-opacity=".04"/><stop offset="1" stop-color="#3a1458" stop-opacity=".34"/></radialGradient>
<linearGradient id="side"><stop stop-color="#fff" stop-opacity=".3"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#3a1458" stop-opacity=".06"/><stop offset="1" stop-color="#3a1458" stop-opacity=".32"/></linearGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1c0838" stop-opacity="0"/><stop offset="1" stop-color="#1c0838" stop-opacity=".5"/></linearGradient>
<linearGradient id="hood" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1c0838" stop-opacity=".5"/><stop offset="1" stop-color="#1c0838" stop-opacity="0"/></linearGradient>
<linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="iris" cx=".5" cy=".7" r=".62"><stop stop-color="#fff" stop-opacity=".6"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0a0418" stop-opacity=".65"/></radialGradient>
<radialGradient id="blush"><stop stop-color="#e8503f" stop-opacity=".75"/><stop offset="1" stop-color="#e8503f" stop-opacity="0"/></radialGradient>
<radialGradient id="pit" cx=".5" cy=".6" r=".6"><stop stop-color="#4a2a5e"/><stop offset=".6" stop-color="#1d0f28"/><stop offset="1" stop-color="#0c0614"/></radialGradient>
<radialGradient id="ember" cx=".5" cy=".75" r=".8"><stop stop-color="#fffbd0"/><stop offset=".45" stop-color="#ffd23d"/><stop offset="1" stop-color="#f07a12"/></radialGradient>
<radialGradient id="halo"><stop stop-color="#fff3b0" stop-opacity=".9"/><stop offset=".4" stop-color="#ffc04a" stop-opacity=".4"/><stop offset="1" stop-color="#ffa02a" stop-opacity="0"/></radialGradient>
<linearGradient id="steel" x1="0" y1="0" x2="1" y2=".25"><stop stop-color="#8894b4"/><stop offset=".22" stop-color="#f6f9ff"/><stop offset=".45" stop-color="#b4bfd8"/><stop offset=".72" stop-color="#7f8bab"/><stop offset=".88" stop-color="#d3dcee"/><stop offset="1" stop-color="#5c6788"/></linearGradient>
<linearGradient id="brass"><stop stop-color="#8a5a10"/><stop offset=".22" stop-color="#ffe79a"/><stop offset=".5" stop-color="#e0a52e"/><stop offset=".8" stop-color="#96640f"/><stop offset="1" stop-color="#e8bf5a"/></linearGradient>
<linearGradient id="wood"><stop stop-color="#5a3216"/><stop offset=".35" stop-color="#b0753c"/><stop offset="1" stop-color="#4a2810"/></linearGradient>
<linearGradient id="glass"><stop stop-color="#fff" stop-opacity=".7"/><stop offset=".3" stop-color="#cfeaff" stop-opacity=".25"/><stop offset=".8" stop-color="#9ccbe8" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient>`;
// a filled shape with light and shade on it
export const vol=(d,fill,g='vol',a='')=>`<path d="${d}" fill="${fill}" ${a}/><path d="${d}" fill="url(#${g})" stroke="none"/>`;
export const oval=(x,y,rx,ry,fill,g='vol',a='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${a}/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${g})" stroke="none"/>`;
export const lines=(d,c='#0005',w=1.4,a='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${a}/>`;
export const shade=(d,o=.3,c='#1c0838')=>`<path d="${d}" fill="${c}" fill-opacity="${o}" stroke="none"/>`;
// one curl of hair: root, length, direction, width, bend
export const lock=(x,y,l,a,w,c=0)=>{const X=Math.cos(a),Y=Math.sin(a),P=(t,o)=>q(x+X*l*t-Y*o)+' '+q(y+Y*l*t+X*o);
  return[`M${P(0,-w/2)}C${P(.35,-w*.65+c*.2)} ${P(.7,-w*.45+c)} ${P(1,c*.5)}C${P(.8,w*.2+c)} ${P(.4,w*.65+c*.2)} ${P(0,w/2)}`,`M${P(.12,-w*.16)}C${P(.4,-w*.2+c*.25)} ${P(.65,-w*.12+c*.8)} ${P(.86,c*.7)}M${P(.2,w*.2)}C${P(.45,w*.24+c*.3)} ${P(.6,w*.15+c*.8)} ${P(.74,w*.05+c*.9)}`]};
// a list of curls [x,y,length,direction,width,bend], drawn in order so later ones overlap
export const hair=(a,c1='var(--b1)',c2='var(--b2)',c3='var(--b3)',w=1.8)=>a.map((l,i)=>{const[o,s]=lock(...l);return`<path d="${o}" fill="${c1}" stroke="${c3}" stroke-width="${w}"/><path d="${s}" fill="none" stroke="${c2}" stroke-width="${q(Math.min(3.4,l[4]*.13))}" stroke-opacity=".85"/>`}).join('');
// an oval with a tufted edge
export const tufted=(x,y,rx,ry,c,len,lean=.35)=>{let d='';for(let i=0;i<=c;i++){const a=i/c*Math.PI*2,p=(k,r)=>q(x+Math.cos(k)*(rx+r))+' '+q(y+Math.sin(k)*(ry+r)),h=Math.PI*2/c;d+=i?`Q${p(a-h*(.75-lean),len*.35)} ${p(a-h*(.5-lean),len*rnd(1.2,.7))}Q${p(a-h*(.3-lean),0)} ${p(a,0)}`:`M${p(0,0)}`}return d+'z'};
// short hairs scattered over an oval, combed by dir(x,y)
export const fur=(x,y,rx,ry,c,len,dir)=>many(Math.ceil(c*.16),()=>{const a=rnd(6.283),r=Math.sqrt(rnd()),X=x+Math.cos(a)*rx*r,Y=y+Math.sin(a)*ry*r,t=dir(X,Y)+rnd(.3,-.3),l=len*rnd(1.3,.6);return`M${q(X)} ${q(Y)}q${q(Math.cos(t-.35)*l*.5)} ${q(Math.sin(t-.35)*l*.5)} ${q(Math.cos(t)*l)} ${q(Math.sin(t)*l)}`});
export const away=(x,y)=>(X,Y)=>Math.atan2(Y-y,X-x);
export const eye=(x,y,rx,ry,{iris='var(--eye)',white='#fffdf6',lid='#3d0a18',slit=0,r=ry*.78,side=x<500?-1:1}={})=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${white}" stroke-width="1.6"/>
<circle cx="${x-side}" cy="${y+.5}" r="${r}" fill="${iris}" stroke="#1a0a20" stroke-width="1"/><path d="${many(14,i=>{const a=i/14*6.283;return`M${q(x-side+Math.cos(a)*r*.45)} ${q(y+.5+Math.sin(a)*r*.45)}L${q(x-side+Math.cos(a)*r*.88)} ${q(y+.5+Math.sin(a)*r*.88)}`})}" stroke="#0004" stroke-width=".8"/><circle cx="${x-side}" cy="${y+.5}" r="${r}" fill="url(#iris)" stroke="none"/>
<ellipse cx="${x-side}" cy="${y+.5}" rx="${slit?r*.24:r*.48}" ry="${slit?r*.95:r*.48}" fill="#0c0414" stroke="none"/><path d="M${x-rx} ${y}A${rx} ${ry} 0 0 1 ${x+rx} ${y}Q${x} ${q(y-ry*.7)} ${x-rx} ${y}z" fill="#2a1040" fill-opacity=".3" stroke="none"/><circle cx="${q(x-side+r*.32)}" cy="${q(y-r*.36)}" r="${q(r*.26)}" fill="#fff" stroke="none"/><circle cx="${q(x-side-r*.35)}" cy="${q(y+r*.5)}" r="${q(r*.14)}" fill="#fff" fill-opacity=".8" stroke="none"/>
<path d="M${x-rx-2} ${y+1.5}Q${x-rx*.7} ${q(y-ry*1.25)} ${x} ${q(y-ry*1.1)}T${x+rx+2} ${y+1.5}" fill="none" stroke="${lid}" stroke-width="2.8"/>`;
export const teeth=(x,y,w,h,c,up=1)=>many(c,i=>`<path fill="#fffbea" stroke="#5a3a2a" stroke-width=".9" d="M${q(x+i*w/c)} ${y}h${q(w/c)}v${up*h*.7}q0 ${up*h*.3}-${q(w/c/2)} ${up*h*.3}t-${q(w/c/2)}-${up>0?'':'-'}${q(h*.3)}z"/>`);
export const jewel=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${q(r*1.4)}" fill="url(#brass)" stroke-width="1.2"/>${`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#2a0a18" stroke-width=".9"/><path d="M${q(x-r*.8)} ${y}L${x} ${q(y-r*.8)} ${q(x+r*.8)} ${y} ${x} ${q(y+r*.8)}z" fill="#fff" fill-opacity=".28" stroke="none"/><circle cx="${q(x-r*.35)}" cy="${q(y-r*.4)}" r="${q(r*.24)}" fill="#fff" stroke="none"/>`}`;

/* ---- jack-o'-lantern, used at every size: centred on 0,0, about 100 wide ---- */
export const jack=(face=1)=>{const lobe=(x,rx)=>`<ellipse cx="${x}" cy="${Math.abs(x)*.04}" rx="${rx}" ry="${q(41-Math.abs(x)*.16)}" fill="url(#pump)" stroke="#8a3608" stroke-width="1.6"/><path d="M${x-rx*.45} -${q(27-Math.abs(x)*.2)}q-${q(rx*.4)} 18 0 38" fill="none" stroke="#ffd08a" stroke-opacity=".55" stroke-width="2.2"/>`;
  return`<ellipse rx="51" ry="40" fill="#8a3608"/>${[-36,36,-22,22,0].map(x=>lobe(x,x?15:15)).join('')}<path d="M-40 18q10 20 40 21t40-21q-6 26-40 23t-40-23z" fill="#5a1408" fill-opacity=".35" stroke="none"/>${vol('M-9-36q-1-14-12-20l9-7q8 4 11 12 1 8 11 15-4 6-10 2-5 4-9-2z','#6b8a34','vol','stroke-width="1.8"')}<path d="M-13-56q9 6 9 18M-8-58q8 8 9 19" fill="none" stroke="#3d5218" stroke-width="1.1"/><path d="M8-42q16-14 22-2t-6 8 4-14" fill="none" stroke="#6b8a34" stroke-width="2"/>${face?`<g stroke="#5a1e06" stroke-width="1.6"><path fill="#ffb14a" d="M-33-4-19-26-6-4q-13 5-27 0zM33-4 19-26 6-4q13 5 27 0zM0-5l8 14H-8zM-36 10q36 14 72 0-6 26-21 25l-4-7-5 9-12 0-5-8-5 7q-15-3-20-26z"/><path fill="url(#ember)" stroke="none" d="M-29-7-19-22-10-7q-9 3-19 0zM29-7 19-22 10-7q9 3 19 0zM0-1l5 8H-5zM-31 15q31 11 62 0-6 17-15 17l-4-7-7 9-9 0-5-8-6 7q-11-3-16-18z"/></g>`:''}`};
