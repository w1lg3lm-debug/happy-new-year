// Everything that flies: what falls from the sky, rockets and their stars. Used by the page and by the postcard.
import {LIB} from './parts.js';
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const poly=(c,r,k,i=.35)=>{c.beginPath();for(let j=0;j<k*2;j++){const a=j*Math.PI/k-1.57,q=j%2?r*i:r;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.fill()};
const dot=(c,r)=>{c.beginPath();c.arc(0,0,r,0,7);c.fill()};
// each kind: colours, size, fall speed (negative rises), drift, how to draw at radius r
const kinds={
snow:[['#fff'],1,1,1,dot],
leaves:[['#e8762c','#c43a1c','#e8b53a','#8d5a24'],3.2,.7,3,(c,r)=>{c.beginPath();c.moveTo(-r,0);c.quadraticCurveTo(0,-r,r,0);c.quadraticCurveTo(0,r,-r,0);c.fill()}],
confetti:[['#ff5b6e','#ffe14d','#4fc8ea','#8af04a','#fff'],2.2,.9,2,(c,r)=>c.fillRect(-r,-r*.5,r*2,r)],
stars:[['#ffe38a','#fff','#ffd0f0'],2.6,.35,1,(c,r)=>poly(c,r,4)],
embers:[['#ff8a2c','#ffd23d','#ff4a2e'],1.1,-.8,2,dot],
hearts:[['#ff5b8a','#ff9ab8','#e0263d'],2.8,.6,2,(c,r)=>{c.beginPath();c.moveTo(0,r);c.bezierCurveTo(-r*1.8,-r*.3,-r*.7,-r*1.4,0,-r*.4);c.bezierCurveTo(r*.7,-r*1.4,r*1.8,-r*.3,0,r);c.fill()}],
petals:[['#ffc4d8','#ff9ab8','#fff0f4'],2.6,.6,3,(c,r)=>{c.beginPath();c.ellipse(0,0,r,r*.55,0,0,7);c.fill()}],
bats:[['#1c1430','#2e2050'],5,.18,5,(c,r)=>{c.beginPath();c.moveTo(0,r*.3);for(const s of[-1,1]){c.moveTo(0,r*.4);c.quadraticCurveTo(s*r*.6,-r*.7,s*r*1.7,-r*.4);c.quadraticCurveTo(s*r,0,s*r*.8,r*.5);c.quadraticCurveTo(s*r*.4,r*.1,0,r*.4)}c.fill()}]};
export const makeFx=()=>{
  let bits=[],rockets=[],cols=['#ffe38a'],kind='snow',gust=0,love=false;
  const flakes=Array.from({length:110},()=>({x:Math.random(),y:Math.random(),r:rnd(1,3.6),p:rnd(0,7),c:Math.random()}));
  const fx={
    use(S){cols=LIB.fw[S.fw];love=S.fw==='love';kind=S.fall},clear(){bits=[];rockets=[]},blow(){gust=5},
    burst(x,y,W,m=96){const c=pick(cols),c2=pick(cols),v=rnd(4.2,7)*Math.max(.6,Math.min(1.2,W/800));for(let i=0;i<m;i++){const a=i/m*6.283,s=i%3?v*rnd(.85,1):v*.5,hx=love?Math.sin(a)**3:Math.cos(a),hy=love?-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/15:Math.sin(a);bits.push({x,y,vx:hx*s,vy:hy*s,l:1,d:rnd(.009,.017),c:i%3?c:c2,s:rnd(3,5.5)})}},
    rocket(x,y,W,H){rockets.push({x:W/2+(x-W/2)*.7,y:H*.8,tx:x,ty:y,t:0})},
    step(k,t,W,H){gust*=.985**k;const q=kinds[kind];
      if(q)for(const f of flakes){f.y+=f.r*.0011*k*q[2]*(1+gust);f.x+=(Math.sin(t/900+f.p)*.0007*q[3]+gust*.004)*k;if(f.y>1.02){f.y=-.02;f.x=Math.random()}else if(f.y<-.03){f.y=1.02;f.x=Math.random()}if(f.x>1.02)f.x=-.02}
      for(const r of rockets){r.t+=.028*k;const e=1-(1-Math.min(r.t,1))**2;r.nx=r.x+(r.tx-r.x)*e;r.ny=r.y+(r.ty-r.y)*e;bits.push({x:r.nx,y:r.ny,vx:rnd(-.4,.4),vy:rnd(.2,1),l:.6,d:.03,c:'#ffb03a',s:2});if(r.t>=1)fx.burst(r.tx,r.ty,W)}
      rockets=rockets.filter(r=>r.t<1);
      for(const p of bits){p.x+=p.vx*k;p.y+=p.vy*k;p.vy+=.035*k;p.vx*=.965**k;p.vy*=.972**k;p.l-=p.d*k}bits=bits.filter(p=>p.l>0)},
    draw(c,t,W,H){const q=kinds[kind],at=(x,y,a,f)=>{c.save();c.translate(x,y);if(a)c.rotate(a);f();c.restore()};
      if(q)for(const[i,f]of flakes.entries()){if(kind==='bats'&&i%6)continue;c.globalAlpha=.6+f.r*.11;c.fillStyle=q[0][f.c*q[0].length|0];at(f.x*W,f.y*H,q[4]===dot||kind==='bats'||kind==='hearts'?0:f.p+t/1400*(f.c-.5)*4,()=>q[4](c,f.r*q[1]))}
      for(const r of rockets){c.globalAlpha=1;c.fillStyle='#ffe9a8';at(r.nx??r.x,r.ny??r.y,0,()=>poly(c,5,4))}
      for(const p of bits){c.globalAlpha=Math.max(0,Math.min(1,p.l*1.5));c.fillStyle=c.strokeStyle=p.c;c.lineWidth=1.6;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*5,p.y-p.vy*5);c.stroke();at(p.x,p.y,0,()=>poly(c,p.s*(.6+p.l),4))}
      c.globalAlpha=1}};
  return fx};
