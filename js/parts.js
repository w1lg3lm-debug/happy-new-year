// The library: every choice a card can be made of. LIB[category][id] is a value or a drawing; add a line to add a choice.
import {F,rep,n,OL} from './draw.js';
import {langs as old,looks,peaks,cloud,lit,gem,horn} from './classic.js';
import {vol,oval,lines,many,jack} from './brush.js';
import {heads,bodies} from './heroes.js';
import {hats,held,rose,heart,leaf} from './gear.js';
import {minis} from './minis.js';

const L=(m,f)=>Object.fromEntries(Object.entries(m).map(([k,v])=>[k,f(v,k)]));
const dots=(c,r,...a)=>a.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');

/* ---- beside the gate: anyone from the sandbox who stands on the ground ---- */
const friends=Object.fromEntries(Object.entries(minis).filter(([k,m])=>k==='spook'||!/fly|float/.test(m[0])).map(([k,m])=>[k,m[1]]));
const place1=(x,k)=>`<g transform="translate(${x} 694) scale(1.12)" ${OL}>${friends[k]}</g>`;
const pumpkinSnail=F.snail.replace(/<circle cx="272" cy="642" r="42"[\s\S]*?stroke="#fff3d6" stroke-width="4"\/>/,`<g transform="translate(272 642) scale(.96 1.06)">${jack()}</g>`);

/* ---- what turns inside the clock ---- */
const web=`<g fill="none" stroke="#e9e4ff" stroke-width="2.4">${rep(12,i=>`<path transform="rotate(${i*30})" d="M0 0V-250"/>`)}${[50,90,132,176,222].map(r=>`<path d="${rep(12,i=>{const p=a=>[n(Math.sin(a)*r),n(-Math.cos(a)*r)],a=i*Math.PI/6,m=a+Math.PI/12,q=[n(Math.sin(m)*r*.82),n(-Math.cos(m)*r*.82)];return`M${p(a)}Q${q} ${p(a+Math.PI/6)}`})}"/>`).join('')}</g>`;
const crater=a=>a.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
const craters=crater([[-90,-70,38],[70,-120,24],[110,30,44],[-40,90,30],[-140,50,20],[30,-20,18],[40,140,26]]);
const petal=(k,r,l,w,c)=>rep(k,i=>`<path transform="rotate(${i*360/k})" fill="${c[i%c.length]}" stroke="#2a1c2c" stroke-width="5" d="M0-${r}q${w}-${l*.4} 0-${l}q-${w} ${l*.6} 0 ${l}z"/>`);
const discs={
clock:[F.ring,F.moons,F.sun],
jackclock:[F.ring,F.moons,`<g transform="scale(2)" ${OL}>${jack()}</g>`],
moon:['<circle r="268" fill="#fff6c8" opacity=".16"/>','',`<circle r="236" fill="url(#moonlit)"/><g fill="#c99b4a" opacity=".32">${craters}</g>`],
blood:['<circle r="268" fill="#ff7a4a" opacity=".2"/>','',`<circle r="236" fill="url(#bloody)"/><g fill="#5a0d10" opacity=".32">${craters}</g>`],
rose:[`<circle r="266" fill="#4a4f74" stroke="#2a1c2c" stroke-width="3"/><circle r="246" fill="#152f92"/>${petal(16,150,92,34,['#e0263d','#2f6fe0','#e8b53a','#2f9a57'])}`,`<circle r="146" fill="#4a4f74" stroke="#2a1c2c" stroke-width="3"/>${petal(12,56,82,34,['#2f6fe0','#e8b53a','#8a3ab8'])}`,`<circle r="50" fill="url(#gold)" stroke="#2a1c2c" stroke-width="4"/><path fill="#e0263d" stroke="#2a1c2c" stroke-width="3" d="M0-36 10-10 36 0 10 10 0 36-10 10-36 0-10-10z"/>`],
web:['<circle r="262" fill="#2a1c4e" opacity=".8" stroke="#e9e4ff" stroke-width="3"/>','',web+`<g transform="translate(70 -96)" stroke="#111" stroke-width="5" stroke-linecap="round" fill="none"><path d="M-14-4q-26-20-32 4M-14 2q-30-2-30 22M-10 8q-16 14-8 32M14-4q26-20 32 4M14 2q30-2 30 22M10 8q16 14 8 32"/><ellipse rx="17" ry="20" fill="#1a1424"/><path fill="#e0263d" stroke="none" d="M0-10l6 9-6 9-6-9z"/></g>`],
garland:[`<circle r="238" fill="none" stroke="#1f5a36" stroke-width="44"/>${rep(48,i=>`<path transform="rotate(${i*7.5})" fill="${i%2?'#2f7a48':'#3c9459'}" stroke="#173f26" stroke-width="1.6" d="M0-268q18 14 6 34 14 10-4 30-20-8-12-28-10-18 10-36z"/>`)}${rep(16,i=>`<circle transform="rotate(${i*22.5+6})" cy="-${i%2?226:248}" r="9" fill="${['#e0263d','#ffd95e','#e0263d','#4f8ff0'][i%4]}" stroke="#2a1c2c" stroke-width="2"/>`)}`,'',F.sun],
heart:[`<circle r="256" fill="#ff8ab0" opacity=".16"/>${many(28,i=>`<g transform="rotate(${n(i*360/28)}) translate(0 -238)" ${OL}>${heart(0,0,i%2?.6:.45,i%2?'#ff8ab0':'#ffe0ea')}</g>`)}`,many(24,i=>`<path transform="rotate(${i*15})" d="M0-150V-${i%2?186:214}" stroke="#ffd0e0" stroke-width="5" stroke-linecap="round"/>`),`<g stroke="#5a0820" stroke-width="1.4" stroke-linejoin="round">${heart(0,-8,4.6)}</g>`],
rosering:[`<circle r="240" fill="none" stroke="#1f5a36" stroke-width="30"/>${many(26,i=>`<g transform="rotate(${n(i*360/26)}) translate(0 -240)" ${OL}>${leaf(6,8,i*50,1.1)}${rose(0,0,i%2?25:20,['#d0203c','#ff8ab0','#ff5b8a'][i%3])}</g>`)}`,'',F.sun],
star:['<circle r="250" fill="#ffe9a0" opacity=".12"/>',`${rep(24,i=>`<path transform="rotate(${i*15})" d="M0-150V-${i%2?200:250}" stroke="#ffe9a0" stroke-width="5" stroke-linecap="round"/>`)}`,`<path fill="url(#gold)" stroke="#5a3508" stroke-width="4" d="M0-150 34-46 143-46 56 18 88 121 0 58-88 121-56 18-143-46-34-46z"/>`],
none:['','','']
};

/* ---- far places: a stands left, b stands right (feet at 0,0), wide lies behind both ---- */
const pagoda=rep(4,i=>{const y=-i*50,w=70-i*11;return`<path fill="#f3e3c4" d="M${-w*.62} ${y}v-34h${w*1.24}v34z"/><path fill="#c4283a" d="M${-w-14} ${y-28}q14-2 26-22h${2*w-24}q12 20 26 22-${w+14}-10-${2*w+28} 0z"/>${lit([-w*.3,y-2,9,18],[w*.3,y-2,9,18])}`})+'<path d="M0-196v-44M-8-216h16M-6-226h12" stroke="#e8b53a" stroke-width="4"/>';
const stone=(x,y,w,h,c='#8d93a8')=>`<path fill="${c}" d="M${x-w/2} ${y}v${-h*.7}q0-${h*.3} ${w/2}-${h*.3}t${w/2} ${h*.3}v${h*.7}z"/><path d="M${x} ${y-h*.8}v${h*.4}M${x-w*.2} ${y-h*.66}h${w*.4}" stroke="#4a4f66" stroke-width="4"/>`;
const places={
...looks,
manor:{a:`<path fill="#4a3d66" d="M-74 0v-120h96V0z"/><path fill="#5a4a7a" d="M10 0v-190h52V0z"/><path fill="#2e2446" d="M-86-116l44-74h36l40 74zM0-186l38-82 34 82z"/><path fill="#5a4a7a" d="M-52-150v-34h24v34z"/><path fill="#2e2446" d="M-60-180l20-34 20 34z"/><path d="M38-268v-22M30-282h16M-40-214v-14" stroke-width="3"/>${lit([-54,-66,16,28],[-24,-66,16,28],[36,-130,18,34],[36,-60,18,34],[-40,-156,12,16])}<path fill="#2a1a2e" d="M-50 0v-34q10-14 22 0V0z"/><path d="M-74-90l12 14-8 12M62-40l-14 10" fill="none"/>`,
 b:`<path fill="none" stroke="#2a1a2e" stroke-width="22" d="M0 0q-12-60 6-110"/><path fill="none" stroke="#2a1a2e" stroke-width="11" d="M4-90q-40-20-50-70M6-110q30-30 64-34M6-110q-14-50 6-100"/><path fill="none" stroke="#2a1a2e" stroke-width="6" d="M-34-128q-26 4-44-14M-46-160q-2-24-18-34M40-134q8-28 30-40M70-144q18 2 30-10M8-170q-26-14-34-40M12-210q12-18 30-24"/><g transform="translate(58 -96) scale(.36)">${jack()}</g><path d="M58-138v26" stroke-width="2"/><path fill="#ffd93d" stroke-width="1.6" d="M-8-60q8-10 18 0-8 12-18 0z"/>`},
graves:{a:`<path fill="#7d8299" d="M-70 0v-104H50V0z"/><path fill="#5f647c" d="M-84-100-10-152 64-100z"/><path fill="#241a34" d="M-32 0v-58q22-26 44 0V0z"/><path d="M-10-152v-30M-20-172h20M-56-4v-92M36-4v-92" stroke="#4a4f66" stroke-width="6"/>${stone(92,0,34,56)}`,b:stone(-70,0,40,70,'#7d8299')+stone(-8,4,52,104)+stone(56,0,38,64,'#9aa0b6')+`<path fill="#3a3348" d="M-20-112q12-20 34-10l12-4-6 10q-16 16-40 4zM-4-104v8M4-104v8"/><path fill="#e8b53a" d="M26-126l10 0-9 5z" stroke-width="1.4"/>`},
forest:{a:[-60,10,70].map((x,i)=>`<path fill="${['#1f5a48','#28705a','#1f5a48'][i]}" d="M${x-46} 0 ${x}-${[130,200,150][i]} ${x+46} 0zM${x-34}-${[60,90,70][i]} ${x}-${[180,260,200][i]} ${x+34}-${[60,90,70][i]}z"/>`).join(''),b:[-70,0,64].map((x,i)=>`<path fill="${['#28705a','#1f5a48','#28705a'][i]}" d="M${x-44} 0 ${x}-${[160,130,190][i]} ${x+44} 0zM${x-32}-${[70,60,84][i]} ${x}-${[210,176,250][i]} ${x+32}-${[70,60,84][i]}z"/>`).join('')},
japan:{a:pagoda,b:`<path fill="#6d86bd" d="M-150 0Q-60-80-24-190h48Q60-80 150 0z"/><path fill="#fff" d="M-24-190h48q8 34 24 62l-18-10-10 18-18-20-16 20-14-18-18 12q18-30 22-64z"/><path fill="#c4283a" d="M-56 0v-58h10V0zM46 0v-58h10V0zM-70-72q70 14 140 0v14q-70 10-140 0zM-52-46H52v8H-52z"/>`},
egypt:{a:`<path fill="#e6bd6a" d="M-110 0 0-170 110 0z"/><path fill="#b98a3c" d="M0-170 110 0H26z"/><path d="M-82-40h122M-54-84h86M-26-128h44" stroke="#8d6420"/>`,b:`<path fill="#d9a94e" d="M-90 0v-50q30-20 80-18l4-50q-14-60 34-62t38 62l10 50q14 26 14 68z"/><path fill="#2f6fb0" d="M-12-86q-6-70 40-72t44 72l-16-6q-26 14-52 0z"/><path fill="#e6bd6a" d="M4-120q2-26 24-26t26 26q-2 40-26 42-22-2-24-42z"/><path d="M14-122h8M36-122h8M22-98h14M-90-16h100" stroke-width="3"/>`,wide:`<path fill="#d9a65a" stroke="#a8733c" stroke-width="2" d="M-900 520v-60q240-70 480-10 220-80 460-10 240-60 460 0 260-70 480 10 260-60 920 0v90z"/>`},
rome:{a:`<path fill="#e3cfa4" d="M-100 0v-130q50-26 110-22l40 34 50 10V0z"/>${rep(3,r=>rep(6,i=>`<path fill="#6b4a3a" stroke-width="1.4" d="M${-90+i*31} ${-6-r*42}v-18q9-14 18 0v18z"/>`))}<path d="M-100-44h200M-100-86h200" stroke="#a88a52" stroke-width="3"/>`,b:`<g transform="rotate(7)">${rep(6,i=>`<path fill="${i%2?'#f6eedb':'#e9dcc0'}" d="M-30 ${-i*34}v-34h60v34z"/><path d="M-20 ${-i*34-4}v-22M-7 ${-i*34-4}v-22M7 ${-i*34-4}v-22M20 ${-i*34-4}v-22" stroke="#a88a52" stroke-width="4"/>`)}<path fill="#f6eedb" d="M-22-204v-30h44v30z"/><path d="M0-234v-20" stroke="#c4283a" stroke-width="4"/><path fill="#c4283a" d="M0-254l20 7-20 7z"/></g>`},
verona:{a:`${vol('M-52 0v-214h84V0z','#d8a488','side')}<path fill="#b5563c" d="M-62-212 -10-262 42-212z"/>${lines('M-52-60h84M-52-150h84M-44-30h14M-20-22h16M10-34h14M-46-120h12M12-176h14M-40-190h16','#8a4a38',2)}<path fill="#ffd564" d="M-26-86v-40q16-26 32 0v40z"/><path d="M-10-86v-52" stroke-width="2"/><path fill="#f0dcc0" d="M-46-86h72v9h-72z"/><path fill="#c9a88c" d="M-40-77h10l-4 14zM10-77h10l-4 14z"/>${lines(many(7,i=>`M${-42+i*10.5}-86v-20`)+'M-44-106h68','#5a3a34',3)}${lit([-30,-160,12,24],[8,-160,12,24],[-10,-6,20,40])}${[[-48,-20],[-44,-50],[-50,-82],[-40,-104],[-50,-134],[28,-40],[30,-74]].map((a,i)=>leaf(...a,i*60,.9)).join('')}${rose(-46,-66,7)}${rose(-46,-118,7,'#ff8ab0')}${rose(28,-56,7)}`,
 b:`${vol('M-104 0v-46Q0-122 104-46V0H72q-10-52-72-54T-72 0z','#cfa89a','side')}${lines('M-104-46Q0-122 104-46M-104-58Q0-134 104-58','#7a4a44',4)}${lines(many(11,i=>`M${-95+i*19} ${n(-50-Math.sin((i+.5)/11*3.14)*36)}v-12`),'#7a4a44',3)}${lines('M-90-20h14M-86-34h16M76-20h14M70-36h16M-20-66h16M8-68h14','#8a5a50',1.600)}${many(7,i=>`<g transform="translate(${-60+i*20} ${n(-66-Math.sin((i+1.5)/9*3.14)*24)}) scale(.22)">${heart(0,0,1,['#e0263d','#ffd95e','#ff8ab0'][i%3])}</g>`)}${lines('M-70 0h140','#8ac0f0',5)}`},
alps:{a:'',b:'',wide:peaks('#8fb4d8','#5b82ac')},
volcano:{a:`<path fill="#3a2a44" d="M-130 0Q-50-90-28-190h56Q60-90 130 0z"/><path fill="#ff7a2c" d="M-28-190h56l-8 50-10-16-8 50-14-40-8 20z"/><path fill="#6a5a7a" stroke="none" opacity=".8" d="M-10-200q-30-30 4-50-14-30 22-36 34 0 24 34 26 22-6 40-20 18-44 12z"/>`,b:`<path fill="#3a2a44" d="M-60 0v-110l16-10v-60l20-30 20 30v40h20v-80l22-34 22 34v220z"/>${lit([-24,-140,10,20],[38,-170,12,22],[38,-90,12,22],[-20,-60,12,22])}<path d="M-24-210v-14M38-254v-16" stroke-width="3"/>`},
none:{a:'',b:''}
};

/* ---- who crosses the sky ---- */
const batty=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" fill="#1c1430" stroke="none" d="M0 12Q-6-4-18 0-32-18-56-14-42-6-44 8-32 2-26 12-14 6-8 20-2 14 0 24 2 14 8 20 14 6 26 12 32 2 44 8 42-6 56-14 32-18 18 0 6-4 0 12zM-6 2l2-10 4 5 4-5 2 10z"/>`;
const flyers={sleigh:F.sleigh,
witch:`<g transform="translate(380 40) scale(1.25)" fill="#1c1430" stroke="none"><path d="M-70 26 80 14l1 5-150 13zM-70 20l-40-6 6 14-8 14 44-6z"/><path d="M-20 26q-4-40 14-48l26 12 24 2 1 6-26 2-6 10 16 24-10 8-20-24z"/><circle cx="2" cy="-30" r="10"/><path d="M-22-34l44-6 1 4-44 7zM-8-38 6-74l16 6-10 4 4 24z"/><path d="M-14-26q-24 4-34 22 16-6 30-4z"/></g>`,
bats:`<g>${batty(330,20,.9)}${batty(420,70,.6)}${batty(470,0,.7)}${batty(250,70,.5)}</g>`,
dragon:`<g transform="translate(360 50)" ${OL}><path fill="#3c9459" d="M-110 10q40-30 90-10 40 14 70-10 10-20 36-18l26 14-4 8-24 2q-10 26-46 34-60 16-100-6-24-14-48-14z"/><path fill="#8dd08a" d="M-20-2q-30-60-80-62 20 16 18 36 20 0 26 22zM10 2q0-56 50-72-8 22 2 38-20 8-24 32z"/><circle cx="98" cy="-20" r="3" fill="#ffe25a"/><path fill="#ff8a2c" stroke="none" d="M114-10q20-10 44 0-14 2-18 8 10 0 14 8-26 4-40-10z"/></g>`,
balloon:`<g transform="translate(360 30) scale(1.1)" ${OL}><g transform="translate(0 -20)">${heart(0,0,2)}</g><path d="M-18 26-12 46M18 26l-6 20M0 32v14" fill="none" stroke-width="1.6"/>${vol('M-15 46h30l-4 20h-22z','#a8733c','vol')}${lines('M-14 52h28M-12 59h24','#5b3320',1.500)}<circle cx="-5" cy="41" r="5" fill="#f6c9a6"/><circle cx="6" cy="41" r="5" fill="#f6c9a6"/><path d="M-10 40q5-9 10 0zM1 39q5-8 10 1z" fill="#5b3018" stroke-width="1.200"/></g>`,
doves:`<g ${OL}><g transform="translate(330 80) scale(.62)">${minis.dove[1]}</g><g transform="translate(420 110) scale(.5)">${minis.dove[1]}</g></g>`,
none:''};

/* ---- margins: 100 units square, painted with the card's own colours ---- */
const M=(s,a='stroke="var(--ol)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"')=>`<g ${a}>${s}</g>`;
const spr=k=>`<use href="#${k}"/>`;
const borders={berries:spr('sprigB'),horns:spr('m-kk'),edelweiss:spr('m-de'),tiles:spr('m-es'),lilies:spr('m-fr'),folk:spr('m-pl'),
pumpkins:M(`<path d="M4 90Q20 60 50 70t46-30" fill="none" stroke="var(--vine)" stroke-width="2.6"/><g transform="translate(50 46) scale(.72)">${jack()}</g>${dots('var(--gold)',4,[12,14],[88,14],[86,86],[14,60])}`),
bats:M(`${batty(50,34,.8).replace('#1c1430','var(--v2)')}<path fill="var(--gold)" d="M50 62a15 15 0 1 0 14 22 18 18 0 0 1-14-22z"/>${dots('var(--v1)',3.4,[16,70],[84,72],[24,90],[80,12],[18,14]).trim()}`),
skulls:M(`<path d="M20 74l60 18M80 74 20 92" stroke="var(--v1b)" stroke-width="6"/><path fill="var(--v1b)" d="M50 12q30 2 30 28 0 12-8 16v14H28V56q-8-4-8-16 0-26 30-28z"/>${dots('var(--ol)',7,[39,42],[61,42])}<path fill="var(--ol)" d="M50 50l5 8H45z"/><path d="M40 60v10M50 60v10M60 60v10"/>${dots('var(--v2)',4,[8,10],[92,10],[8,56],[92,56])}`),
webs:M(`<g fill="none" stroke="var(--v1b)">${[0,22,45,68,90].map(a=>`<path transform="rotate(${a})" d="M0 0h96"/>`).join('')}<path d="M30 0q-4 7-2 11.500-6 4-7 9.700-7 0-9.800 6.800Q6 26 0 30M58 0q-6 14-4 22-12 6-13 19-14 0-19.500 13.500Q10 52 0 58M88 0q-10 20-6 33-18 10-20 29-20 0-29 20Q18 80 0 88"/></g><path d="M74 60v14" stroke="var(--v1b)"/><circle cx="74" cy="82" r="8" fill="var(--v2)"/><path d="M67 78l-8-4M67 84l-8 2M81 78l8-4M81 84l8 2" stroke="var(--v2)" stroke-width="2.4"/>`),
flakes:M(`<g transform="translate(50 50)" fill="none" stroke="var(--v1b)" stroke-width="4">${rep(6,i=>`<path transform="rotate(${i*60})" d="M0 0V-40M0-26l-10-9M0-26l10-9M0-14l-7-6M0-14l7-6"/>`)}</g>${dots('var(--v3)',4,[10,10],[90,10],[10,90],[90,90])}`),
roses:M(`<path d="M4 90Q26 70 50 56T96 8" fill="none" stroke="var(--vine)" stroke-width="3"/><path fill="var(--v3)" d="M22 76q-16-2-16-18 18 0 16 18zM74 32q18 4 20 20-18 0-20-20z"/><path fill="var(--v2)" d="M50 20q18-4 24 12 14 14 0 28-10 18-28 10-22 2-24-18-10-18 8-26 8-10 20-6z"/><path d="M32 46q2-18 18-18 18 2 18 16-2 18-18 18-14-2-13-15 3-11 13-10 9 1 8 9-3 7-9 5" fill="none" stroke="var(--ol)" stroke-width="2.400"/><path d="M30 58q8 12 22 10M54 24q12 2 14 12" fill="none" stroke="var(--v2b)" stroke-width="2.400"/>${dots('var(--gold)',4,[10,12],[90,90],[28,94],[88,68])}`),
arrows:M(`<path d="M10 90 90 10" stroke="var(--gold)" stroke-width="4"/><path fill="var(--gold)" d="M92 8 74 14l12 12z"/><path fill="var(--v1b)" d="M10 90l-4-14 12-6 4 8 8 4-6 12z"/><path fill="var(--v2)" d="M50 80Q12 54 20 32q10-18 30 0 20-18 30 0 8 22-30 48z"/><path d="M28 38q3-9 12-6" fill="none" stroke="var(--v2b)" stroke-width="4"/>${dots('var(--v3)',4,[12,14],[88,86],[50,94],[50,8])}`),
stars:M(`<path fill="var(--v1)" d="M50 10l10 28 30 1-24 18 9 29-25-17-25 17 9-29-24-18 30-1z"/>${dots('var(--v2)',5,[10,10],[90,10],[10,90],[90,90])}`),
hearts:M(`<path fill="var(--v2)" d="M50 84Q8 54 16 30q10-20 34 0 24-20 34 0 8 24-34 54z"/><path d="M26 36q4-10 14-6" fill="none" stroke="var(--v2b)" stroke-width="4"/>${dots('var(--gold)',4,[8,8],[92,8],[10,88],[90,88])}`),
checks:M(`<path fill="var(--v1)" d="M50 2 98 50 50 98 2 50z"/><path fill="var(--v2)" d="M50 22 78 50 50 78 22 50z"/><path fill="var(--gold)" d="M50 38l12 12-12 12-12-12z"/>${dots('var(--v3)',6,[8,8],[92,8],[8,92],[92,92])}`),
oak:M(`<path d="M10 94Q40 60 90 10" fill="none" stroke="var(--vine)" stroke-width="3"/><path fill="var(--v1)" d="M46 52q-8-16-26-14 4-10-6-18 12-2 14-12 12 4 16-4 10 10 10 20 6 14-8 28z"/><path fill="var(--v2)" d="M56 44q18 6 14 24 10-4 16 8 4-10 12-10-2-14 2-20-12-6-18-12-16-4-26 10z"/><ellipse cx="30" cy="84" rx="8" ry="10" fill="var(--gold)"/><path fill="var(--v3)" d="M20 80q10-12 20 0z"/>`)
};

/* ---- cloth motifs, 34 units square ---- */
const T=l=>old[l].robe[2];
const motifs={gems:gem(),ramhorn:T('kk'),daisy:T('de'),fruit:T('es'),lily:T('fr'),folk:T('pl'),
pumpkin:`<g transform="translate(17 18) scale(.2)">${jack()}</g>`,
bat:`<path transform="translate(17 14) scale(.24)" fill="#ffa03a" d="M0 12Q-6-4-18 0-32-18-56-14-42-6-44 8-32 2-26 12-14 6-8 20-2 14 0 24 2 14 8 20 14 6 26 12 32 2 44 8 42-6 56-14 32-18 18 0 6-4 0 12z"/>`,
bone:`<path d="M10 24 24 10" stroke="#f4eedd" stroke-width="4"/>${dots('#f4eedd',3,[8,23],[11,26],[23,8],[26,11])}`,
flake:`<path d="M17 7v20M8 12l18 10M26 12 8 22" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
heart:`<path fill="#ff8a9c" d="M17 26q-11-8-9-14 3-6 9 0 6-6 9 0 2 6-9 14z"/>`,
rose:`<g transform="translate(17 17)" stroke="#5a0814">${rose(0,0,8)}</g>`,
crown:`<path fill="#ffd95e" d="M8 24l-2-13 6 5 5-8 5 8 6-5-2 13z"/><path d="M9 26h16" stroke="#ffd95e" stroke-width="2"/>`,
star:`<path fill="#ffd95e" d="M17 7l3 7 7 .600-5.600 4.600 2 7.400-6.400-4.200-6.400 4.200 2-7.400L7 14.600l7-.6z"/>`,
stripe:`<path d="M0 8.500h34M0 25.500h34" stroke="#fff" stroke-opacity=".55" stroke-width="7"/>`,
plain:''};

/* ---- colours ---- */
const sky={dusk:['#28104e','#8a3a7c','#ffc9a0'],lagoon:['#052a4e','#0b8ba6','#ffe2a6'],alpine:['#0a1c3c','#2c6b8f','#f7dfb4'],sunset:['#43124e','#d2502c','#ffd879'],lilac:['#262a6b','#b0659c','#ffdcc6'],frost:['#0c1242','#4454b0','#ffcbd6'],
witching:['#120722','#4a1a6e','#ff8a3c'],swamp:['#07181a','#1f5a3c','#c8e06a'],inferno:['#1c0408','#8a1a1c','#ffb03a'],midnight:['#050818','#141f5a','#6a7ad0'],aurora:['#04142e','#12806a','#c0ffb8'],dawn:['#5a7ac8','#f0a0b0','#fff0c0'],noon:['#2f7ad0','#8cc8f4','#fff6dc'],rosy:['#5a1240','#e0608c','#ffe0d0'],storm:['#1a2030','#56647c','#c4ccd8'],gold:['#4a2408','#c88a1c','#fff0b0']};
const ground={snow:['#dfe8fb','#93aade','#ffffff','#b3c4ec','#8096cc',1],rose:['#fbdfea','#d69abc','#fff4f8','#eeb8cf','#b87a9c',1],ice:['#c2f0f4','#5cb0c8','#effdff','#9adbe6','#4c98b0',1],autumn:['#d98a3a','#94461c','#eeb04e','#bc6424','#7a3a16',0],moor:['#54406e','#2c1e48','#6c5488','#3a2858','#1e1436',0],meadow:['#9ccc62','#4c8c3c','#b8e078','#62a448','#3a6e2e',0],sand:['#f2d08a','#cc9448','#fbe4ac','#dcaa5c','#a87434',0],ash:['#7c8094','#474b60','#9a9eb0','#5c6076','#343850',0]};
const stoneC={granite:['#b9bfd8','#c3c9e0','#e4e7f3','#5e6796'],sand:['#e6cd98','#efdcb2','#fbf0d4','#a07c42'],rosy:['#d8a8a0','#e6bcb2','#f6dcd2','#96584e'],moss:['#a4b494','#b6c4a6','#dce4cc','#5c7050'],night:['#5a5276','#6c638c','#9088b0','#2e2848'],bone:['#e8e2d0','#f2eddf','#fffaf0','#a09878'],brick:['#b4604a','#c47460','#e6b098','#6e2e20'],ivory:['#dce4f0','#e8eef8','#ffffff','#8494b4'],ginger:['#c98246','#d8955a','#f0bc84','#7a4218'],ice:['#a8dcf4','#c0e8fa','#eefaff','#4a90c0'],wood:['#b98a58','#c89a68','#e4c094','#6a4422'],mint:['#a4dcc4','#b8e8d2','#e4fff2','#4a907a'],lilac:['#c4b0e4','#d2c2ee','#f0e6ff','#7458a4']};
const roof={classic:['#a8283a','#3a4f9c','#7a3a6a','#b5532e'],emerald:['#1f7a5a','#2c9a78','#176048','#5a8a3a'],royal:['#2c4ab0','#4668d0','#6a3aa0','#2a7ab0'],clay:['#c8643a','#b04a2a','#d8844a','#a03c2c'],witch:['#3a2a5a','#5a2a6e','#2a2440','#d0641c'],gold:['#d09a24','#b87a16','#e0b040','#a86414'],coal:['#3a3f52','#4c5268','#2e3244','#5a4a5a'],candy:['#e0486e','#4ab0c8','#f0a040','#9a5ad0']};
const page={royal:'#132a80',teal:'#04586b',pine:'#143f2d',terracotta:'#a8421f',parchment:'#f3e6c8',ink:'#1a1420',wine:'#5e1024',plum:'#3a1a5a',orange:'#c8540c',olive:'#4a5418',sky:'#2a78b4',rose:'#b03a68',slate:'#3a465c',ochre:'#b47a14'};
// margin paint: vine/leaf, highlight, flower, its highlight, third colour; dark on the light page
const inks={dark:['#e8b53a','#fff0b0','#d8323c','#ff9c8c','#6fb0f0','#e8b53a'],light:['#2450b8','#7fa4ee','#c4283a','#f08a7c','#3f7d46','#6b4a1c']};
const own={royal:looks.en.v,teal:looks.kk.v,pine:looks.de.v,terracotta:looks.es.v,parchment:looks.fr.v,ink:looks.pl.v,plum:['#ff9a2c','#ffd9a0','#ff7a1c','#ffc080','#8ad04a','#ff9a2c'],orange:['#2a1636','#fff0c8','#6a2a86','#c08ae0','#3a1a4a','#2a1636']};
const panel={scarlet:'#a81c2f',forest:'#1c5a38',violet:'#5b2378',azure:'#1f3c90',bordeaux:'#8f1c26',raven:'#241c30',rust:'#a8480f',teal:'#0b6272',brown:'#5e3a1c',steel:'#46506c',magenta:'#96205e',moss:'#4c5c1c'};
const cloth={gules:['#a81c2f','#2450b8'],turquoise:['#0093b0','#0093b0'],sable:['#1f1a22','#c4182b'],purple:['#aa151b','#6a2a86'],france:['#1f47a8','#d6293e'],red:['#d0203c','#d0203c'],spooky:['#d0641c','#3a1a5a'],poison:['#3a7a1c','#241c30'],white:['#e8e2f0','#c4283a'],amber:['#c88a1c','#7a3a14']};
const glow={amber:['#fff2b0','#ffb43c','#7a2a14'],poison:['#eaffb0','#6ad03a','#164a1c'],violet:['#f4d0ff','#a04ae0','#2e0f5a'],blood:['#ffd0a8','#e0381c','#4a0810'],moon:['#f0faff','#6ab4f0','#143a7a'],rose:['#ffe6f0','#ff7aa8','#7a1a48']};
const robe={crimson:['#bd1f34','#8b1024'],azure:['#0c86ad','#075f80'],loden:['#2f6b45','#1d4a2e'],purple:['#6a2a86','#451a5c'],royal:['#2347a6','#162f78'],cherry:['#d0203c','#97102a'],pumpkin:['#dc6414','#9c3e08'],night:['#2a2240','#120c22'],white:['#e8ecf8','#a4b0d0'],gold:['#d8a020','#96660c'],olive:['#707a24','#464e10'],rose:['#d04a7c','#902450'],teal:['#0e7468','#064a42'],brown:['#7c4a28','#4e2a12']};
const glove={green:'#33724a',cream:'#f4ead2',brick:'#8d2b2b',gold:'#e0a92e',white:'#ffffff',black:'#2a2434',red:'#d0203c',blue:'#2f5fc0',violet:'#7a3a9c',orange:'#e87a1c'};
const beard={snow:['#ffffff','#c3cdea','#8f9dc8'],silver:['#d4d8e2','#949cb0','#626a80'],ginger:['#f0a058','#b85c1c','#843a0c'],chestnut:['#a4683c','#6a3a1a','#40200c'],raven:['#5a5468','#2a2434','#100c18'],gold:['#ffe49a','#d8a83c','#9a6c14'],frost:['#d2f2ff','#7cb8e0','#3c7cb0']};
const skin={rosy:['#ffd9bd','#dd9474'],fair:['#ffe6d2','#e8ae90'],tan:['#eab98c','#b87a4c'],brown:['#b87c50','#7c4a28'],deep:['#8a5636','#4e2c18'],pale:['#eef0ea','#b0b8c4'],green:['#a4cc62','#5c8a34']};
const eye={blue:'#2f5fb0',green:'#3a9a4a',brown:'#7a4a20',amber:'#e8a01c',red:'#e0261c',violet:'#8a3ad0',yellow:'#ffd93d'};
const fw={royal:['#ffe38a','#ff5b5b','#ffffff','#7db4ff'],steppe:['#ffe14d','#4fe0ea','#ffffff','#9af0c8'],ember:['#ffd23d','#ff4d4d','#ffffff','#ffb03a'],sunny:['#ffd21f','#ff4a2e','#ffffff','#ff9a3c'],tricolour:['#7db4ff','#ffffff','#ff5b6e','#ffe38a'],scarlet:['#ff3d5a','#ffffff','#ffd0d8','#ffe38a'],spooky:['#ff8a1c','#a85af0','#8af04a','#ffd23d'],love:['#ff5b8a','#ffb0cc','#ffffff','#ffd95e'],pastel:['#ffb0d0','#b0e0ff','#fff0a0','#c8ffc0']};
const ribbon={parchment:['#fdf3d7','#c9a86a','#8c6a34','#c4283a','#a81c2f'],orange:['#ffb04a','#d0701c','#8a3c08','#5a1e08','#3a1230'],night:['#3a2a5a','#2a1c44','#170e28','#ff9a2c','#ffd08a'],snow:['#ffffff','#b8c8e8','#7488b8','#2450b8','#1c3a90'],scarlet:['#c4283a','#8f1424','#560810','#ffd95e','#fff4d0'],mint:['#d8f8dc','#84c094','#4a8058','#1c6a3a','#144a2a'],gold:['#ffe08a','#d0982c','#8a5c10','#7a3a08','#5a2408'],rose:['#ffe0ea','#e09ab4','#a85a78','#b02058','#8a1040']};
const fall={snow:1,leaves:1,confetti:1,stars:1,embers:1,hearts:1,petals:1,bats:1,none:0};
// size: how large the banner may grow; cov: 1 western Latin, 2 all Latin, 3 Cyrillic too
export const fonts={fraktur:['UnifrakturCook',60,1,'700'],gotisch:['Grenze Gotisch',72,2,'700'],kurale:['Kurale',60,3],ruslan:['Ruslan Display',54,3],fell:['IM Fell English',64,1],medieval:['MedievalSharp',58,1],almendra:['Almendra',66,2,'700'],uncial:['Uncial Antiqua',52,1],pirata:['Pirata One',74,2],rocker:['New Rocker',58,2],creepster:['Creepster',66,1],cinzel:['Cinzel Decorative',50,1,'700']};
const font=L(fonts,f=>f[0]);

const left={knight:F.snail,jackknight:pumpkinSnail,...L(friends,(v,k)=>place1(282,k)),none:''};
const right={hare:F.hare,...L(friends,(v,k)=>place1(720,k)),none:''};
import {plans,towers,walls,edges,gates,crests,trims,flags} from './castle.js';
export const LIB={plan:plans,tower:towers,wall:walls,edge:edges,gate:gates,crest:crests,trim:trims,flag:flags,place:places,sky,ground,fall,flyer:flyers,fw,disc:discs,stone:stoneC,roof,glow,cloth,mascot:heads,body:bodies,hat:hats,robe,motif:motifs,glove,held,beard,skin,eye,left,right,border:borders,page,panel,ribbon,font};
export const inkOf=p=>own[p]||inks.dark;
// different things to choose from; the little folk who may also stand by the gate are counted once
export const total=Object.entries(LIB).reduce((a,[k,c])=>a+(k==='left'?2:k==='right'?1:Object.keys(c).filter(i=>i!=='none').length),0)+Object.keys(minis).length;
export {cloud};
