// Tunes by name. A holiday picks one; 'fanfare' leaves room for the recorded voice.
let ac,src,out;const raw={},bufs={};
export const voice=k=>raw[k]??=fetch(`voice-${k}.wav?v=2`).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);
const tone=(type,fr,at,len,v,cut,to)=>{const g=ac.createGain(),l=ac.createBiquadFilter(),t=ac.currentTime+at;l.type='lowpass';l.frequency.value=cut;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.02+len*.05,.3));g.gain.exponentialRampToValueAtTime(.0008,t+len);for(const d of[-6,6]){const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(fr,t);if(to)for(const[a,f]of to)o.frequency.exponentialRampToValueAtTime(f,t+a);o.detune.value=d;o.connect(l);o.start(t);o.stop(t+len)}l.connect(g).connect(out)};
const brass=(f,at,len)=>tone('sawtooth',f,at,len*1.5,.09,1700),bell=(f,at)=>[1,2.4,3.9].forEach((m,i)=>tone('sine',f*m,at,2.4/(i+1),.09/(i+1),9000));
const organ=(f,at,len)=>[1,2,3,4].forEach((m,i)=>tone(i%2?'triangle':'square',f*m,at,len,.035/(i+1),1500)),howl=(at,k=1)=>tone('triangle',290*k,at,2.6,.09,1300,[[.5,560*k],[1.5,520*k],[2.5,250*k]]);
const tunes={
fanfare(){[[392,0,.13],[392,.14,.13],[523,.28,.35],[392,3.9,.16],[523,4.08,.16],[659,4.26,.16],[784,4.44,1.1],[523,4.44,1.1],[659,4.44,1.1]].forEach(a=>brass(...a));[4.4,4.9,5.4,5.9,6.4].forEach((t,i)=>bell([523,440,392,349,523][i],t))},
organ(){[[880,0,.16],[784,.14,.16],[880,.28,1.1],[784,1.5,.13],[698,1.63,.13],[659,1.76,.13],[587,1.89,.13],[554,2.02,.5],[587,2.6,1.3]].forEach(([f,a,l])=>organ(f/2,a,l));[[147,2.6],[220,2.7],[294,2.8],[349,2.9]].forEach(([f,a])=>organ(f,a,2.4));howl(3.4);howl(4.6,1.18);[1.2,5.2,6.2].forEach(t=>bell(196,t))}};
export const play=async(tune,k,still)=>{try{
  try{src?.stop()}catch{}ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();
  out?.disconnect();out=ac.createGain();out.connect(ac.destination);tunes[tune]();
  if(!k)return;const t0=ac.currentTime;if(!bufs[k]){const a=await voice(k);if(a)bufs[k]=await ac.decodeAudioData(a.slice(0))}
  if(!still())return;src=ac.createBufferSource();src.buffer=bufs[k];src.connect(ac.destination);src.start(Math.max(ac.currentTime,t0+.5));
}catch{}};
