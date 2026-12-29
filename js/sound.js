// Everything heard: the music in the background, a voice for every character, and the big-moment tunes.
let ac,bus,music,room,src,out,noiseBuf,quiet=false;const raw={},bufs={},strings={};
try{quiet=localStorage.getItem('quiet')==='1'}catch{}
const ready=()=>{if(ac)return;ac=new(window.AudioContext||window.webkitAudioContext)();
  const press=ac.createDynamicsCompressor();press.connect(ac.destination);bus=ac.createGain();bus.gain.value=quiet?0:1;bus.connect(press);
  noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const n=noiseBuf.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;
  // a stone hall
  const len=ac.sampleRate*1.8|0,ir=ac.createBuffer(2,len,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len)**3.2}
  const hall=ac.createConvolver(),wet=ac.createGain();hall.buffer=ir;wet.gain.value=.32;room=ac.createGain();room.connect(bus);room.connect(hall).connect(wet).connect(bus);
  music=ac.createGain();music.gain.value=.55;music.connect(room)};
export const voice=k=>raw[k]??=fetch(`voice-${k}.wav?v=2`).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);

/* ---- the big moment: a card's holiday picks a tune by name ---- */
const tone=(type,fr,at,len,v,cut,to)=>{const g=ac.createGain(),l=ac.createBiquadFilter(),t=ac.currentTime+at;l.type='lowpass';l.frequency.value=cut;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.02+len*.05,.3));g.gain.exponentialRampToValueAtTime(.0008,t+len);for(const d of[-6,6]){const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(fr,t);if(to)for(const[a,f]of to)o.frequency.exponentialRampToValueAtTime(f,t+a);o.detune.value=d;o.connect(l);o.start(t);o.stop(t+len)}l.connect(g).connect(out)};
const brass=(f,at,len)=>tone('sawtooth',f,at,len*1.5,.09,1700),bell=(f,at)=>[1,2.4,3.9].forEach((m,i)=>tone('sine',f*m,at,2.4/(i+1),.09/(i+1),9000));
const organ=(f,at,len)=>[1,2,3,4].forEach((m,i)=>tone(i%2?'triangle':'square',f*m,at,len,.035/(i+1),1500)),howl=(at,k=1)=>tone('triangle',290*k,at,2.6,.09,1300,[[.5,560*k],[1.5,520*k],[2.5,250*k]]);
const tunes={
fanfare(){[[392,0,.13],[392,.14,.13],[523,.28,.35],[392,3.9,.16],[523,4.08,.16],[659,4.26,.16],[784,4.44,1.1],[523,4.44,1.1],[659,4.44,1.1]].forEach(a=>brass(...a));[4.4,4.9,5.4,5.9,6.4].forEach((t,i)=>bell([523,440,392,349,523][i],t))},
organ(){[[880,0,.16],[784,.14,.16],[880,.28,1.1],[784,1.5,.13],[698,1.63,.13],[659,1.76,.13],[587,1.89,.13],[554,2.02,.5],[587,2.6,1.3]].forEach(([f,a,l])=>organ(f/2,a,l));[[147,2.6],[220,2.7],[294,2.8],[349,2.9]].forEach(([f,a])=>organ(f,a,2.4));howl(3.4);howl(4.6,1.18);[1.2,5.2,6.2].forEach(t=>bell(196,t))},
// a harp and a flute for sweethearts
harp(){const pluck=(f,at)=>[1,2,3].forEach((m,i)=>tone('triangle',f*m,at,1.6/(i+1),.1/(i+1),4200));
  [[262,330,392,523],[220,262,330,440],[175,220,262,349],[196,247,294,392],[262,330,392,523]].forEach((c,b)=>[...c,c[2],c[1]].forEach((f,i)=>pluck(f,b*1.32+i*.22)));
  [[659,0,.6],[784,.66,.6],[880,1.32,.9],[784,2.3,.3],[698,2.64,.6],[659,3.3,.6],[587,3.96,.9],[659,4.9,.3],[784,5.28,1.7]].forEach(([f,a,l])=>tone('sine',f,a+.05,l*1.3,.1,3000))},
// trumpets and bells for any feast at all
feast(){[[440,0,.14],[440,.15,.14],[523,.3,.14],[659,.45,.6],[440,.45,.6],[587,1.15,.14],[659,1.3,.14],[784,1.45,1],[523,1.45,1],[659,1.45,1]].forEach(a=>brass(...a));[1.5,2.1,2.7,3.3,3.9].forEach((t,i)=>bell([523,659,784,659,1047][i],t))}};
export const play=async(tune,k,still)=>{try{
  try{src?.stop()}catch{}ready();ac.resume();
  // the music steps back while the trumpets sound
  const g=music.gain,t=ac.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(.1,t,.15);g.setTargetAtTime(.55,t+(tune==='feast'?4.5:7),.9);
  out?.disconnect();out=ac.createGain();out.connect(bus);tunes[tune]();
  if(!k)return;const t0=ac.currentTime;if(!bufs[k]){const a=await voice(k);if(a)bufs[k]=await ac.decodeAudioData(a.slice(0))}
  if(!still())return;src=ac.createBufferSource();src.buffer=bufs[k];src.connect(bus);src.start(Math.max(ac.currentTime,t0+.5));
}catch{}};

/* ---- background music: Greensleeves (16th century, nobody's property) on harp and flute ---- */
const N={E4:329.6,'F#4':370,G4:392,'G#4':415.3,A4:440,B4:493.9,C5:523.3,D5:587.3,E5:659.3,'F#5':740,G5:784};
const verse='C5 2 D5 1|E5 1.5 F#5 .5 E5 1|D5 2 B4 1|G4 1.5 A4 .5 B4 1|C5 2 A4 1|A4 1.5 G#4 .5 A4 1|B4 2 G#4 1|E4 2 A4 1|C5 2 D5 1|E5 1.5 F#5 .5 E5 1|D5 2 B4 1|G4 1.5 A4 .5 B4 1|C5 1.5 B4 .5 A4 1|G#4 1.5 F#4 .5 G#4 1|A4 3|A4 3';
const chorus='G5 3|G5 1.5 F#5 .5 E5 1|D5 2 B4 1|G4 1.5 A4 .5 B4 1|C5 2 A4 1|A4 1.5 G#4 .5 A4 1|B4 2 G#4 1|E4 3|G5 3|G5 1.5 F#5 .5 E5 1|D5 2 B4 1|G4 1.5 A4 .5 B4 1|C5 1.5 B4 .5 A4 1|G#4 1.5 F#4 .5 G#4 1|A4 3|A4 3';
const CH={a:[110,164.8,220,261.6,329.6],g:[98,146.8,196,246.9,293.7],e:[82.4,123.5,164.8,207.7,246.9],c:[130.8,196,261.6,329.6,392],f:[87.3,130.8,174.6,220,261.6]};
const bars=(s,ch,who)=>s.split('|').map((b,i)=>({ch:ch[i],who,notes:b.trim()?b.split(' ').reduce((a,x,j,w)=>j%2?a:[...a,[N[x],+w[j+1]]],[]):[]}));
const V='aaggaaeeaaggaeaa',C='ccggaaeeccggaeaa',rest=c=>bars('|'.repeat(c.length-1),c,'');
const SCORE=[...rest('aaga'),...bars(verse,V,'flute'),...bars(chorus,C,'flute'),...rest('affcggea'),...bars(verse,V,'harp'),...bars(chorus,C,'both'),...rest('afca')];
// a plucked string, computed once for each pitch
const string=f=>strings[f]??=(()=>{const r=ac.sampleRate,p=Math.round(r/f),len=r*2.6|0,b=ac.createBuffer(1,len,r),d=b.getChannelData(0);let last=0;
  for(let i=0;i<p;i++){last=last*.55+(Math.random()*2-1)*.45;d[i]=last}for(let i=p;i<len;i++)d[i]=(d[i-p]*.5+d[i-p+(i>p?-1:0)]*.5)*.9965;for(let i=0;i<len;i++)d[i]*=Math.min(1,(len-i)/r*2);return b})();
const pluck=(f,t,v,to=music)=>{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=string(f);s.playbackRate.value=f*(Math.round(ac.sampleRate/f)+.5)/ac.sampleRate;g.gain.value=v;s.connect(g).connect(to);s.start(t)};
const flute=(f,t,len,v)=>{const g=ac.createGain(),vib=ac.createOscillator(),dep=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.07);g.gain.setValueAtTime(v,t+Math.max(.08,len-.09));g.gain.linearRampToValueAtTime(0,t+len+.05);
  vib.frequency.value=5;dep.gain.setValueAtTime(0,t);dep.gain.linearRampToValueAtTime(f*.006,t+Math.min(len,.6));vib.connect(dep);vib.start(t);vib.stop(t+len+.1);
  for(const[m,k]of[[1,1],[2,.22],[3,.07]]){const o=ac.createOscillator(),h=ac.createGain();o.frequency.value=f*m;h.gain.value=k;dep.connect(o.frequency);o.connect(h).connect(g);o.start(t);o.stop(t+len+.1)}g.connect(music)};
const U=.4;let bar=0,next=0;
const compose=()=>{if(quiet||document.hidden||ac.state!=='running')return;if(next<ac.currentTime)next=ac.currentTime+.15;
  while(next<ac.currentTime+1.6){const b=SCORE[bar],c=CH[b.ch],h=()=>Math.random()*.012;
    pluck(c[0],next+h(),.5);[1,2,3,4,3].forEach((n,i)=>pluck(c[n],next+(i+1)*U/2+h(),i%2?.24:.3));
    let t=next;for(const[f,l]of b.notes){if(b.who!=='harp')flute(f,t,l*U,.13);if(b.who!=='flute')pluck(b.who==='both'?f*2:f,t+h(),b.who==='both'?.22:.62);t+=l*U}
    next+=3*U;bar=(bar+1)%SCORE.length}};
// browsers stay silent until the first tap or key
const wake=()=>{try{ready();ac.resume().then(()=>{compose();if(ac.state==='running')for(const e of WAKE)removeEventListener(e,wake,true)}).catch(()=>{})}catch{}};
const WAKE=['pointerup','touchend','click','keydown'];
export const startMusic=()=>{for(const e of WAKE)addEventListener(e,wake,true);setInterval(()=>{if(ac)compose()},500);
  document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()})};
export const isQuiet=()=>quiet;
export const setQuiet=q=>{quiet=q;try{localStorage.setItem('quiet',q?'1':'0')}catch{}ready();ac.resume();bus.gain.setTargetAtTime(q?0:1,ac.currentTime,.06);if(!q){next=0;compose()}};

/* ---- voices of the characters ---- */
let to,T;
const swell=(at,len,v,hit=.015)=>{const g=ac.createGain(),t=T+at;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(hit,len/2));g.gain.exponentialRampToValueAtTime(.0008,t+len);g.connect(to);return g};
const glide=(p,fs,t,len)=>{fs=[fs].flat();p.setValueAtTime(fs[0],t);fs.slice(1).forEach((f,i)=>p.exponentialRampToValueAtTime(f,t+len*(i+1)/(fs.length-1)))};
// a plain whistle or buzz that slides through the given pitches
const slide=(type,fs,at,len,v,hit)=>{const o=ac.createOscillator();o.type=type;glide(o.frequency,fs,T+at,len);o.connect(swell(at,len,v,hit));o.start(T+at);o.stop(T+at+len)};
// breath, crackle, cloth: noise through a sliding band
const hiss=(fs,at,len,v,q=2,hit)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter();s.buffer=noiseBuf;s.loop=true;b.type='bandpass';b.Q.value=q;glide(b.frequency,fs,T+at,len);s.connect(b).connect(swell(at,len,v,hit));s.start(T+at,Math.random()*.8);s.stop(T+at+len)};
// a throat: a buzz shaped by the two resonances of a vowel
const VOW={a:[750,1150],o:[480,850],u:[330,750],e:[520,1850],i:[310,2300]};
const sing=(vowel,fs,at,len,v,hit=.04)=>{const o=ac.createOscillator(),g=swell(at,len,v*4,hit);o.type='sawtooth';glide(o.frequency,fs,T+at,len);for(const[i,w]of[...vowel].entries())for(const[j,f]of VOW[w].entries()){const b=ac.createBiquadFilter(),m=ac.createGain();b.type='bandpass';b.Q.value=7;b.frequency.value=f;m.gain.value=(j?.55:1)/vowel.length;o.connect(b).connect(m).connect(g)}o.start(T+at);o.stop(T+at+len)};
const laugh=(vowel,f,n,gap,v,drop=.96)=>{for(let i=0;i<n;i++){const k=f*drop**i*(i%2?.94:1);sing(vowel,[k*1.12,k*.86],i*gap,gap*.8,v,.02);hiss(1800,i*gap,.05,v*.25,1)}};
const chime=(fs,gap,v,len=.9)=>fs.forEach((f,i)=>{slide('sine',f,i*gap,len,v);slide('sine',f*2.76,i*gap,len*.4,v*.3)});
const knock=(f,at,v)=>{slide('triangle',[f,f*.8],at,.09,v,.002);hiss(f*3,at,.03,v*.5,2,.002)};
const strum=(fs,gap,v)=>fs.forEach((f,i)=>pluck(f,T+i*gap,v,to));
const magic=()=>chime([784,988,1175,1568,1976,2349],.065,.07);
const V1={
king(){sing('o',[150,170,125],0,.5,.12);sing('a',[165,120],.5,.6,.12)},lady(){sing('a',[440,560,520],0,.35,.08);sing('a',[560,660,470],.38,.7,.08)},
guard(){for(const t of[0,.16])chime([1180,1730],0,.05,.5),hiss(5200,t,.12,.09,3,.002);sing('o',[190,140],.3,.3,.12)},
jester(){laugh('e',330,5,.13,.1,1.05);chime([2100,2500,2100,2800],.11,.035,.3)},bard(){strum([220,261.6,329.6,440,523.3],.07,.6)},
dancer(){for(const t of[0,.18,.3,.48]){hiss(7000,t,.13,.1,2,.002);knock(190,t,.12)}sing('e',[520,780],.5,.25,.07)},elf(){laugh('i',620,5,.1,.08,1.04);chime([1568,2093],.12,.04,.5)},
santa(){laugh('o',145,3,.34,.17,.93)},wizard(){hiss([400,3200],0,.6,.07,3,.4);magic()},witch(){laugh('e',430,8,.105,.1,.93)},
bones(){[620,760,540,880,700,990].forEach((f,i)=>knock(f,i*.085,.16))},
cat(){sing('ea',[520,760,700,430],0,.75,.1,.12)},fox(){for(const t of[0,.19,.38])sing('a',[900,520],t,.13,.09,.01)},owl(){slide('sine',[370,390,350],0,.28,.15,.06);slide('sine',[380,400,330],.42,.6,.16,.1)},
bunny(){for(const t of[0,.11,.3])slide('sine',[1500,2100],t,.07,.05);knock(140,.45,.2);knock(130,.58,.2)},mouse(){for(const t of[0,.09,.18,.34])slide('sine',[2700,3500,2900],t,.07,.05)},
hedgehog(){for(const t of[0,.12,.24,.42,.54])hiss([1600,2600],t,.08,.12,3)},hen(){for(const t of[0,.17,.34])sing('a',[480,380],t,.09,.09,.01);sing('ea',[460,820,520],.52,.38,.1,.03)},
penguin(){sing('a',[300,360,260],0,.22,.12);sing('a',[310,390,250],.28,.4,.12)},dog(){for(const t of[0,.24]){sing('ao',[330,420,170],t,.16,.17,.01);hiss(900,t,.08,.1,1,.005)}},
frog(){for(const t of[0,.3]){for(let i=0;i<5;i++)sing('o',[190,150],t+i*.022,.03,.16,.004);sing('e',[260,380],t+.12,.1,.12,.01)}},deer(){sing('e',[260,310,240],0,.6,.09,.08);chime([1900,2300,1900],.13,.035,.4)},
teddy(){sing('o',[150,210,130],0,.55,.13,.08);slide('triangle',[700,900],.6,.09,.05)},swan(){sing('a',[430,360],0,.2,.1,.02);sing('a',[460,350],.28,.3,.1,.02)},
bat(){for(const t of[0,.06,.12,.24,.3])slide('square',[3600,2500],t,.035,.025)},spook(){sing('u',[290,470,430,240],0,1.5,.12,.4);slide('sine',[580,940,860,480],0,1.5,.03,.4)},
cupid(){strum([523.3,659.3,784,1046.5],.05,.4);slide('sine',[900,2400],.32,.16,.05);laugh('i',560,3,.12,.05)},fairy(){magic();chime([2637,3136],.12,.03)},
butterfly(){for(let i=0;i<7;i++)hiss([700,1500],i*.07,.06,.08,1.5);chime([1760,2217],.15,.025)},dove(){sing('u',[430,520,430],0,.3,.11,.06);sing('u',[440,560,410],.36,.55,.11,.1)},
dragon(){sing('ao',[95,140,70],0,1,.2,.15);hiss([500,1700,300],.1,1,.2,.8,.2)},balloon(){slide('sine',[700,1300,900],0,.16,.06);slide('sine',[900,1500,800],.2,.2,.06)},
star(){chime([1318.5,1568,2093,2637],.09,.05)},lantern(){hiss([300,900,350],0,.8,.13,1,.3);chime([880],0,.04,1.1)},
gifts(){hiss([2500,5000],0,.12,.1);hiss([3000,6000],.16,.16,.1);chime([1046.5,1318.5,1568],.1,.05)},cauldron(){for(const t of[0,.13,.21,.36,.5,.57])slide('sine',[180+Math.random()*160,520+Math.random()*300],t,.09,.13,.01)},
jacks(){laugh('ao',120,5,.19,.16,.95)},fir(){chime([2093,2349,2637,2349,2093,2637],.1,.04,.35)},snowboy(){for(const t of[0,.2])hiss([2200,900],t,.15,.16,1);slide('sine',[600,900],.42,.12,.06);slide('sine',[900,1200],.56,.16,.06)},
tomb(){slide('sawtooth',[70,95,64,88],0,.9,.05,.2);sing('u',[120,150,95],.4,.9,.14,.2)},snowpile(){hiss([800,3000],0,.12,.14,1);slide('sine',[500,1400],.1,.1,.08)},
gingerbread(){for(const t of[0,.17,.34])hiss([1900,900],t,.1,.17,1.2,.003);sing('i',[600,800],.5,.2,.06)},fire(){hiss(420,0,1,.09,.7,.3);for(let i=0;i<11;i++)hiss(1500+Math.random()*3000,Math.random()*.95,.02,.24,2,.001)},
roses(){chime([1046.5,1318.5,1568,1975.5],.13,.045,1.1)},heart(){for(const t of[0,.55]){slide('sine',[95,55],t,.17,.4,.01);slide('sine',[80,48],t+.19,.17,.3,.01)}},spider(){for(let i=0;i<10;i++)knock(1300+i%3*260,i*.045,.045)}};
const HERO={snowman:'snowboy',bear(){sing('ao',[110,150,85],0,.9,.22,.12);hiss([300,600,250],0,.8,.08,1,.15)},queen:'lady',unicorn(){sing('ie',[620,980,760,900,480],0,.8,.08,.05);magic()},pumpkin:'jacks',skeleton:'bones',vampire(){laugh('a',165,5,.21,.13,.94)},ghost:'spook'};
// measured, so that a mouse is heard next to a dragon
const LOUD={balloon:3.7,bard:0.6,bat:6.0,bear:1.2,bones:1.7,bunny:1.6,butterfly:4.3,cat:4.5,cauldron:2.2,cupid:1.0,dancer:2.1,deer:2.8,dog:1.9,dove:4.5,dragon:1.3,elf:3.2,fairy:1.1,fir:3.2,fire:2.8,fox:2.6,frog:1.8,gifts:2.6,gingerbread:3.3,guard:2.4,heart:0.9,hedgehog:6.0,hen:2.1,jacks:1.5,jester:2.6,king:2.2,lady:2.8,lantern:4.0,mouse:4.3,owl:2.0,penguin:2.4,roses:2.8,santa:1.7,snowboy:3.3,snowpile:4.0,spider:5.1,spook:2.1,star:1.6,swan:4.0,teddy:2.1,tomb:2.4,unicorn:1.5,vampire:2.0,witch:2.4,wizard:1.4};
let recent=0;
export const chirp=(who,vol=1)=>{if(quiet||recent>5)return;try{ready();if(ac.state==='suspended')ac.resume();let f=HERO[who]??V1[who];if(typeof f==='string'){who=f;f=V1[f]}if(!f)return;recent++;setTimeout(()=>recent--,700);
  to=ac.createGain();to.gain.value=vol*.8*(LOUD[who]||1);to.connect(room);T=ac.currentTime+.03;f()}catch{}};
