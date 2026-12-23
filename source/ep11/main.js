// ===================== Episode 11: Aku Bisa Baca Kamu (Barnum effect) =====================
// Engine v2: layered world with a real camera (parallax + depth of field + handheld drift),
// a light pass (multiply light map + screen glows), and spring-based movement.
const W=1080,H=1920;
const INK='#17181A',GOLD='#E2B866',CREAM='#F7EEDC';
const SKIN='#C98B62',SKIN2='#B5754C';
const L=window.TL.L.map(([a,b])=>({a,b}));
const CLIP=window.CLIP_END||0;
const DUR=CLIP||L[15].b-.04;
const [s0,s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11,s12,s13,s14,s15]=L.map(l=>l.a);
window.SUB_CFG={hideLines:[1,2,3],y:()=>1560};
const stage=document.getElementById('stage');

// ---------------------------------------------------------------- motion toolkit
const sat=x=>Math.max(0,Math.min(1,x));
const ease={
  io5:x=>{x=sat(x);return x<.5?16*x**5:1-Math.pow(-2*x+2,5)/2},
  io3:x=>{x=sat(x);return x<.5?4*x**3:1-Math.pow(-2*x+2,3)/2},
  o3:x=>1-Math.pow(1-sat(x),3), o5:x=>1-Math.pow(1-sat(x),5), i3:x=>sat(x)**3,
};
// damped spring from 0 to 1 (overshoot + settle); k = stiffness, z = damping ratio
function spring(t,k=14,z=.45){if(t<=0)return 0;const w=k,wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z*w/wd*Math.sin(wd*t))}
const lerp_=(a,b,p)=>a+(b-a)*p;
// smooth value noise for handheld + flicker
function vnoise(x,seed=0){const i=Math.floor(x),f=x-i,h=n=>{const s=Math.sin((n+seed*57.3)*127.1)*43758.5453;return s-Math.floor(s)};const u=f*f*(3-2*f);return lerp_(h(i),h(i+1),u)*2-1}
const fbm=(x,seed)=>vnoise(x,seed)*.6+vnoise(x*2.3,seed+3)*.3+vnoise(x*5.1,seed+7)*.1;
// keyframed camera: [time, cx, cy, zoom, roll]; eased between keys with ease.io5 unless key says otherwise
function camAt(keys,t){
  let k=0;while(k<keys.length-1&&t>=keys[k+1][0])k++;
  const a=keys[k],b=keys[Math.min(k+1,keys.length-1)];
  if(b===a||t<=a[0])return a.slice(1,5);
  const dur=(b[5]||b[0]-a[0]),p=(b[6]||ease.io5)(sat((t-(b[0]-dur))/dur));
  return [0,1,2,3].map(i=>lerp_(a[i+1],b[i+1],p));
}

// ---------------------------------------------------------------- layers
const LAYERS=[];   // {el,d,w}
let CUR_W='T';
function layer(id,d,html,{blur=0,blend='',z=0,w=CUR_W}={}){
  const el=document.createElement('div');el.id=id;el.className='lyr';
  el.style.cssText=`position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0;overflow:visible;z-index:${z};${blend?`mix-blend-mode:${blend};`:''}${blur?`filter:blur(${blur}px);`:''}`;
  el.innerHTML=html;stage.appendChild(el);LAYERS.push({el,d,w});return el}
function showWorld(w){for(const L_ of LAYERS){const on=L_.w===w;if(L_.on!==on){L_.el.style.display=on?'':'none';L_.on=on}}}
function applyCam(cx,cy,z,r,w='T'){
  for(const {el,d,w:lw} of LAYERS){if(lw!==w)continue;
    const zl=1+(z-1)/d,px=540+(cx-540)/d,py=960+(cy-960)/d;
    el.style.transform=`translate(540px,960px) rotate(${r}deg) scale(${zl}) translate(${-px}px,${-py}px)`}
}
const svgWrap=(inner,defs='')=>`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;left:0;top:0;overflow:visible"><defs>${defs}</defs>${inner}</svg>`;

// ---------------------------------------------------------------- art
const BALL={x:540,y:930,r:165};
const SLOTS=[[300,1440,-9],[540,1415,0],[780,1440,9]];
const CW=270,CH=420;
const CARDS=[
  {sym:'☾',num:'I',txt:'Kamu kelihatan santai… tapi sebenernya sering *overthinking.*'},
  {sym:'✦',num:'II',txt:'Kamu bisa seru bareng teman, tapi kadang butuh *waktu* *sendiri.*'},
  {sym:'☼',num:'III',txt:'Kamu punya *potensi* yang belum kamu pakai sepenuhnya.'},
];
function cardHTML(k,c){
  return `<div class="cd" id="cd${k}" style="position:absolute;left:${-CW/2}px;top:${-CH/2}px;width:${CW}px;height:${CH}px;transform-style:preserve-3d">
    <div class="fc" style="position:absolute;inset:0;backface-visibility:hidden;border-radius:16px;background:linear-gradient(160deg,#FFF8EA,#EFE2C6);box-shadow:inset 0 0 0 7px #FFF8EA,inset 0 0 0 9px ${GOLD},inset 0 0 0 15px #FFF8EA,inset 0 0 0 16px ${GOLD}">
      <div style="position:absolute;top:30px;width:100%;text-align:center;font:400 44px/1 serif;color:${GOLD}">${c.sym}</div>
      <div id="cdt${k}" style="position:absolute;left:30px;right:30px;top:96px;bottom:70px;display:flex;align-items:center;justify-content:center;text-align:center;font:700 35px/1.25 Hand;color:#2A2238"><div>${c.txt.split(' ').map(w=>`<span class="cw" style="opacity:0;display:inline-block;${w.includes('*')?'color:#8A2E7A':''}">${w.replace(/\*/g,'')}</span>`).join(' ')}</div></div>
      <div style="position:absolute;bottom:26px;width:100%;text-align:center;font:700 24px/1 Type;letter-spacing:4px;color:${GOLD}">${c.num}</div>
      <div id="cdl${k}" style="position:absolute;inset:0;border-radius:16px;background:linear-gradient(115deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.55) 45%,rgba(255,255,255,0) 60%);background-size:300% 100%;mix-blend-mode:soft-light"></div>
    </div>
    <div class="bk" style="position:absolute;inset:0;backface-visibility:hidden;transform:rotateY(180deg);border-radius:16px;background:radial-gradient(circle at 50% 45%,#2E2A66,#17153A 70%);box-shadow:inset 0 0 0 8px #17153A,inset 0 0 0 10px ${GOLD}">
      <svg width="${CW}" height="${CH}" style="position:absolute;inset:0">${Array.from({length:14},(_,i)=>{const R=mulberry(i*7+k);return `<circle cx="${(30+R()*210).toFixed(0)}" cy="${(30+R()*360).toFixed(0)}" r="${(1.5+R()*2).toFixed(1)}" fill="${GOLD}" opacity=".7"/>`}).join('')}
        <g transform="translate(${CW/2} ${CH/2})"><path d="M-70,0 Q0,-58 70,0 Q0,58 -70,0Z" fill="none" stroke="${GOLD}" stroke-width="4"/><circle r="24" fill="#D1FD04"/><circle r="10" fill="#17153A"/>
        ${Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2;return `<path d="M${(Math.cos(a)*86).toFixed(1)},${(Math.sin(a)*86).toFixed(1)} L${(Math.cos(a)*104).toFixed(1)},${(Math.sin(a)*104).toFixed(1)}" stroke="${GOLD}" stroke-width="3"/>`}).join('')}</g></svg>
    </div></div>`}
// a fortune-teller's hand, palm down, fingers toward -y; drawn round 0,0 (wrist at +y)
const FHAND=(id,flip=1)=>`<g id="${id}"><g transform="scale(${flip} 1)">
  <path d="M-62,150 L-58,40 L58,40 L64,150Z" fill="#3B1F5C"/><path d="M-60,60 L60,60" stroke="${GOLD}" stroke-width="10"/><path d="M-60,78 L60,78" stroke="#2A1442" stroke-width="5"/>
  <g id="${id}F">
  <path d="M-42,44 C-50,0 -48,-34 -36,-50 L36,-50 C48,-34 50,0 42,44Z" fill="${SKIN}"/>
  ${[[-28,-46,-122,0],[-9,-50,-150,1],[10,-50,-146,2],[29,-44,-112,3]].map(([x,y,l,i])=>`<g id="${id}f${i}" transform="translate(${x} ${y})"><rect x="-8.5" y="${l-y}" width="17" height="${-(l-y)+12}" rx="8.5" fill="${SKIN}"/><rect x="-6" y="${l-y+2}" width="12" height="14" rx="6" fill="#7A2E5A"/><path d="M-6,${(l-y)*.45} l12,0 M-6,${(l-y)*.2} l12,0" stroke="${SKIN2}" stroke-width="2" opacity=".6"/></g>`).join('')}
  <g id="${id}th" transform="translate(-38 8)"><rect x="-52" y="-10" width="56" height="20" rx="10" fill="${SKIN}" transform="rotate(-30)"/></g>
  <path d="M-30,-20 C-10,-8 14,-8 30,-22" stroke="${SKIN2}" stroke-width="3" fill="none" opacity=".5"/>
  <circle cx="10" cy="-70" r="8" fill="none" stroke="${GOLD}" stroke-width="4"/>
  </g></g></g>`;

// ---------------------------------------------------------------- build
function build(){
  makeGrain();
  // background wall + curtains (far)
  const folds=(x0,w,n,col)=>Array.from({length:n},(_,i)=>`<rect x="${x0+i*w/n}" y="-700" width="${w/n+1}" height="3400" fill="url(#fold)" opacity="${.65+.35*((i*37)%5)/5}"/>`).join('');
  layer('lBg',2.4,svgWrap(`
    <rect x="-900" y="-900" width="2900" height="3800" fill="#191735"/>
    ${Array.from({length:70},(_,i)=>{const R=mulberry(i*13+5);return `<text x="${(-500+R()*2100).toFixed(0)}" y="${(-500+R()*2400).toFixed(0)}" font-size="${(14+R()*16).toFixed(0)}" fill="${GOLD}" opacity="${(.12+R()*.18).toFixed(2)}">✦</text>`}).join('')}
    <g>${folds(-700,820,9,'#4A1630')}</g><g>${folds(960,820,9,'#4A1630')}</g>`,
    `<linearGradient id="fold" x1="0" x2="1"><stop offset="0" stop-color="#2A0C1E"/><stop offset=".5" stop-color="#6A2246"/><stop offset="1" stop-color="#2A0C1E"/></linearGradient>`),{blur:3,z:1});
  // the table
  layer('lTable',1.12,svgWrap(`
    <path d="M-260,1450 L-320,2700 L1400,2700 L1340,1450Z" fill="url(#skirt)"/>
    <ellipse cx="540" cy="1450" rx="800" ry="330" fill="url(#velvet)"/>
    <ellipse cx="540" cy="1450" rx="800" ry="330" fill="none" stroke="${GOLD}" stroke-width="6" stroke-dasharray="3 14" opacity=".8"/>
    ${Array.from({length:40},(_,i)=>{const x=-250+i*40;return `<path d="M${x},${1600+Math.sin(i)*6} l0,${70+(i%3)*10}" stroke="#7A2A48" stroke-width="10" stroke-linecap="round"/>`}).join('')}
    <ellipse cx="${BALL.x}" cy="${BALL.y+250}" rx="230" ry="44" fill="rgba(0,0,0,.45)" filter="url(#sb)"/>`,
    `<radialGradient id="velvet" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#7B2550"/><stop offset=".7" stop-color="#4A1432"/><stop offset="1" stop-color="#2A0A1C"/></radialGradient>
     <linearGradient id="skirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E1029"/><stop offset="1" stop-color="#14040C"/></linearGradient>
     <filter id="sb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>`),{z:2});
  // props: crystal ball, candles
  const candle=(id,x,y,h)=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="6" rx="60" ry="14" fill="rgba(0,0,0,.45)" filter="url(#sb2)"/><rect x="-44" y="-10" width="88" height="18" rx="8" fill="${GOLD}"/>
    <rect x="-24" y="${-h}" width="48" height="${h}" rx="6" fill="url(#wax)"/><path d="M-24,${-h+4} q8,22 0,40" stroke="#F4E6CC" stroke-width="8" fill="none" opacity=".7"/>
    <path d="M0,${-h} l0,-16" stroke="#2A2238" stroke-width="4"/><g id="${id}" transform="translate(0 ${-h-16})"><path d="M0,0 C-16,-20 -10,-46 0,-70 C10,-46 16,-20 0,0Z" fill="#FFB54A"/><path d="M0,-4 C-7,-16 -5,-30 0,-42 C5,-30 7,-16 0,-4Z" fill="#FFF3C4"/></g></g>`;
  layer('lProps',1.05,svgWrap(`
    ${candle('fl0',150,1330,150)}${candle('fl1',935,1350,110)}
    <g transform="translate(${BALL.x} ${BALL.y})">
      <path d="M-120,${BALL.r-30} C-120,${BALL.r+40} 120,${BALL.r+40} 120,${BALL.r-30} L150,${BALL.r+95} L-150,${BALL.r+95}Z" fill="url(#gold)"/>
      <ellipse cx="0" cy="${BALL.r+95}" rx="150" ry="22" fill="#8C6A2E"/>
      <circle r="${BALL.r}" fill="url(#orb)"/>
      <g id="mist" opacity=".8" filter="url(#mb)">${Array.from({length:6},(_,i)=>`<ellipse id="ms${i}" rx="${60+i*12}" ry="${22+i*4}" fill="${['#7FE3FF','#B79CFF','#D1FD04','#7FE3FF','#FFFFFF','#B79CFF'][i]}" opacity=".45"/>`).join('')}</g>
      <circle r="${BALL.r}" fill="url(#orbEdge)"/>
      <ellipse cx="-55" cy="-70" rx="48" ry="26" fill="#FFFFFF" opacity=".55" transform="rotate(-30 -55 -70)"/>
      <circle cx="58" cy="78" r="10" fill="#FFFFFF" opacity=".35"/>
    </g>`,
    `<radialGradient id="orb" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#4FA8D8"/><stop offset=".6" stop-color="#2B3C8A"/><stop offset="1" stop-color="#14174A"/></radialGradient>
     <radialGradient id="orbEdge" cx="50%" cy="50%" r="50%"><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0A0C2A" stop-opacity=".55"/></radialGradient>
     <linearGradient id="gold" x1="0" x2="1"><stop offset="0" stop-color="#7A5A22"/><stop offset=".45" stop-color="#F0CF7E"/><stop offset="1" stop-color="#6A4C1A"/></linearGradient>
     <linearGradient id="wax" x1="0" x2="1"><stop offset="0" stop-color="#D9C7A6"/><stop offset=".5" stop-color="#F6ECD6"/><stop offset="1" stop-color="#BFAA86"/></linearGradient>
     <filter id="mb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
     <filter id="sb2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>`),{z:3});
  // cards (HTML with real 3D flips) + their shadows
  layer('lCardSh',1.0,SLOTS.map((_,k)=>`<div id="csh${k}" style="position:absolute;left:${-CW/2}px;top:${-CH/2}px;width:${CW}px;height:${CH}px;border-radius:18px;background:rgba(8,4,16,.6);filter:blur(14px);opacity:0"></div>`).join(''),{z:4});
  layer('lCards',1.0,SLOTS.map((_,k)=>`<div id="cw${k}" style="position:absolute;left:0;top:0;perspective:1300px;opacity:0">${cardHTML(k,CARDS[k])}</div>`).join(''),{z:5});
  // hands
  layer('lHands',.95,svgWrap(`<g id="hShL" opacity=".5" filter="url(#hb)">${FHAND('hSL',1)}</g><g id="hShR" opacity=".5" filter="url(#hb)">${FHAND('hSR',-1)}</g>${FHAND('hL',1)}${FHAND('hR',-1)}`,
    `<filter id="hb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/><feColorMatrix type="matrix" values="0 0 0 0 .03  0 0 0 0 .01  0 0 0 0 .06  0 0 0 .8 0"/></filter>`),{z:6});
  // light pass: a multiply light map (ambient + lamp pool + candles + orb) ...
  layer('lLightMul',1.0,`<div id="lmap" style="position:absolute;left:-1400px;top:-1400px;width:3880px;height:4720px"></div>`,{blend:'multiply',z:7});
  // ... and screen glows (lamp cone, orb bloom, flames, dust)
  layer('lGlow',1.0,svgWrap(`
    <path id="cone" d="M440,-400 L640,-400 L1120,1700 L-40,1700Z" fill="url(#coneG)" opacity=".5"/>
    <circle id="orbGlow" cx="${BALL.x}" cy="${BALL.y}" r="420" fill="url(#orbG)"/>
    <circle id="fg0" cx="150" cy="1110" r="150" fill="url(#flG)"/><circle id="fg1" cx="935" cy="1170" r="130" fill="url(#flG)"/>
    ${SLOTS.map((_,k)=>`<ellipse id="spot${k}" cx="${SLOTS[k][0]}" cy="${SLOTS[k][1]}" rx="230" ry="300" fill="url(#spotG)" opacity="0"/>`).join('')}
    <g id="dust">${Array.from({length:46},(_,i)=>`<circle id="du${i}" r="${(1.5+(i%4)*1.1).toFixed(1)}" fill="#FFE9C2"/>`).join('')}</g>`,
    `<linearGradient id="coneG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE2A8" stop-opacity=".7"/><stop offset="1" stop-color="#FFE2A8" stop-opacity="0"/></linearGradient>
     <radialGradient id="orbG"><stop offset="0" stop-color="#7FD8FF" stop-opacity=".55"/><stop offset=".4" stop-color="#6A7CFF" stop-opacity=".18"/><stop offset="1" stop-color="#6A7CFF" stop-opacity="0"/></radialGradient>
     <radialGradient id="flG"><stop offset="0" stop-color="#FFC76A" stop-opacity=".75"/><stop offset=".35" stop-color="#FF9A3C" stop-opacity=".2"/><stop offset="1" stop-color="#FF9A3C" stop-opacity="0"/></radialGradient>
     <radialGradient id="spotG"><stop offset="0" stop-color="#FFF2D0" stop-opacity=".55"/><stop offset="1" stop-color="#FFF2D0" stop-opacity="0"/></radialGradient>`),{blend:'screen',z:8});
  // out-of-focus foreground: a candle and the curtain edge, right in front of the lens
  layer('lFg',.55,svgWrap(`
    <path d="M-500,-400 C-200,300 -120,900 -260,2400 L-700,2400 L-700,-400Z" fill="#14040C"/>
    <g transform="translate(1180 1900)"><rect x="-40" y="-260" width="80" height="260" fill="#8C7A62"/><circle id="fgFl" cx="0" cy="-310" r="46" fill="#FFB54A"/></g>
    <circle cx="1040" cy="1550" r="160" fill="#FFB54A" opacity=".16"/>`),{blur:18,z:9});
  // caption + overlays
  const cap=document.createElement('div');cap.innerHTML=capBlock('qCap',[words('Aku tebak'),mark('kepribadianmu.')],'left:70px;top:250px;font-size:96px;z-index:20','cap light')
    +capBlock('c4',[words('Berapa yang'),mark('kena?')],'left:70px;top:250px;font-size:96px;z-index:20;display:none','cap light');
  [...cap.children].forEach(c=>stage.appendChild(c));
  const PAPER=makePaper(W,H,'#EDE4D2',23);
  const ov=document.createElement('div');ov.id='paperOv';ov.style.backgroundImage=`url(${PAPER})`;ov.style.opacity=.18;stage.appendChild(ov);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  const v=document.createElement('div');v.id='vig';v.style.background='radial-gradient(ellipse 80% 70% at 50% 50%,rgba(0,0,0,0) 50%,rgba(6,4,16,.55) 100%)';stage.appendChild(v);
  const f=document.createElement('div');f.id='fade';stage.appendChild(f);
  const fl=document.createElement('div');fl.id='flashT';fl.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;z-index:700;pointer-events:none';stage.appendChild(fl);
  const bg=document.createElement('div');bg.innerHTML=logoBadge('bugLogo',884,236,74);stage.appendChild(bg.firstElementChild);I('bugLogo').style.zIndex=800;
}

// ---------------------------------------------------------------- timeline of the hook
const DEAL=[s1-.15,s2-.3,s3-.3];          // card lands on the table
const FLIP=DEAL.map(d=>d+.55);
// camera keys: [t, cx, cy, zoom, roll, transitionDur, ease]
const CAM=[
  [0,   540, 905, 1.62, 0],
  [2.35,540, 960, 1.42, 0],                         // slow push-in on the orb while "Aku tebak…"
  [s1+.55,305,1350,1.42,-1.2, 1.05],                // tilt down to card I
  [s2+.45,540,1335,1.42,0, .95],                    // dolly across to card II
  [s3+.4, 775,1350,1.42,1.2, .95],                  // to card III
  [s4+.35,540,1250,1.04,0, 1.1],                    // pull back: all three
  [s4+3.6,540,1240,1.0,0, 3.2, x=>x],
  [49.47,330,1360,1.62,-1.2,.01],                   // D: back at the table, on card I
  [50.9, 320,1385,1.75,-1.5, 1.2, x=>x],            //    push in while it blurs
  [52.0, 340,1290,1.45,-.6, 1.1],                   //    pull back for the polaroids
  [55.9, 330,1300,1.55,-.8, 3.8, x=>x],
  [63.74,540,1330,1.25,0,.01],                      // F: the story card
  [64.5, 540,1200,1.42,0, .9],
  [69.6, 540,1190,1.5,0, 5.0, x=>x],
  [70.7, 775,1330,1.55,1, 1.0],                     // G: "Oh, satu lagi" → card III
  [73.5, 780,1440,1.62,0, .9],                      //    the follow card, front and centre
  [76.4, 780,1430,1.68,0, 2.9, x=>x],
  [DUR, 540, 905,1.62,0, 1.5],                     // tail: back to the orb = frame 0
];
const TT=76.62;
function renderTable(t){
  // ---- camera, with a little handheld life
  let [cx,cy,z,r]=camAt(CAM,t);
  cx+=fbm(t*.35,1)*7;cy+=fbm(t*.3,2)*6;r+=fbm(t*.25,3)*.25;
  applyCam(cx,cy,z,r);
  // ---- the orb: lights up in the first half second, mist swirls
  const wake=ease.o3(t/.5),orbE=lerp_(.25,1,wake)*(1-.55*ease.io3((t-s1-.2)/.8))*(1-(1-.25/.45)*ease.io3((t-TT)/1.4));
  for(let i=0;i<6;i++){const a=t*(.6+i*.17)+i*1.7;at('ms'+i,'cx',(Math.cos(a)*55).toFixed(1));at('ms'+i,'cy',(Math.sin(a*1.3)*45).toFixed(1));tr('ms'+i,`rotate(${(a*40%360).toFixed(1)})`)}
  at('mist','opacity',(.35+.55*orbE).toFixed(3));
  at('orbGlow','opacity',(orbE*(.85+.15*Math.sin(t*5))).toFixed(3));at('orbGlow','r',(380+60*orbE+10*Math.sin(t*3)).toFixed(1));
  // ---- candle flames flicker; their light follows
  for(let k=0;k<2;k++){const f=.82+.18*fbm(t*6+k*9,k+4);tr('fl'+k,`translate(0 ${k?-126:-166}) scale(${(.9+.12*f).toFixed(3)} ${f.toFixed(3)}) rotate(${(fbm(t*3,k+8)*6).toFixed(2)})`);at('fg'+k,'opacity',f.toFixed(3))}
  at('fgFl','opacity',(.7+.3*fbm(t*5,11)).toFixed(3));
  // ---- dust drifting through the lamp cone
  for(let i=0;i<46;i++){const R=mulberry(i*29+3);const x0=380+R()*340,y0=R()*1700,sp=8+R()*14;const y=(y0+t*sp)%1700-100,x=x0+(y/1700)*((x0-540)*1.1)+Math.sin(t*.7+i)*14;
    at('du'+i,'cx',x.toFixed(1));at('du'+i,'cy',y.toFixed(1));at('du'+i,'opacity',((.25+.5*Math.abs(Math.sin(t*.9+i)))*(1-Math.abs(x-540)/520)).toFixed(3))}
  // ---- the hands: hover over the orb (fingers alive), then the right one deals
  const hover=1-ease.io3((t-s1+.6)/.7);
  const handL=[lerp_(-120,330,ease.o5(t/.9)),lerp_(1250,1110,ease.o5(t/.9))];
  const hL=[lerp_(handL[0],-260,1-hover),lerp_(handL[1],1500,1-hover)];
  tr('hL',`translate(${hL[0].toFixed(1)} ${hL[1].toFixed(1)}) rotate(${(28+4*Math.sin(t*2)).toFixed(2)}) scale(1.25)`);
  tr('hShL',`translate(${(hL[0]+40).toFixed(1)} ${(hL[1]+60).toFixed(1)}) rotate(28) scale(1.25)`);
  // right hand: hover at the orb, then fetch + deal each card along an arc, then rest off-table
  let hR=[lerp_(1200,750,ease.o5((t-.1)/.9)),lerp_(1250,1110,ease.o5((t-.1)/.9))],hRr=-28+4*Math.sin(t*2.3);
  for(let k=0;k<3;k++){const d0=DEAL[k]-.6,p=sat((t-d0)/.6),back=sat((t-DEAL[k]-.05)/.45);
    if(t>=d0-.3){const [sx,sy,sr]=SLOTS[k];const from=[1240,980];
      const pp=ease.io3(p);const hx=lerp_(from[0],sx+40,pp),hy=lerp_(from[1],sy-120,pp)-Math.sin(Math.PI*pp)*120;
      hR=[lerp_(hx,1260,ease.io3(back)),lerp_(hy,1100,ease.io3(back))];hRr=lerp_(-35,-10,pp)}}
  const tapIn=ease.io3((t-74.0)/.5),tapOut=ease.io3((t-75.15)/.55),press=Math.sin(Math.PI*sat((t-74.5)/.22));
  if(t>73.9&&t<75.8){const cam=camAt(CAM,t);const pill=[780,1440+148*1.3];const rr=-24;const a=rr*Math.PI/180;
    const tip=[11*1.25,-187*1.25*(1-.06*press)];const tx=tip[0]*Math.cos(a)-tip[1]*Math.sin(a),ty=tip[0]*Math.sin(a)+tip[1]*Math.cos(a);
    const [lx,ly]=toLayer(pill[0],pill[1],.95,cam);const tgt=[lx-tx,ly-ty+press*6];const home=[1300,1900];
    const m=tapIn*(1-tapOut);hR=[lerp_(home[0],tgt[0],m),lerp_(home[1],tgt[1],m)];hRr=rr}
  tr('hR',`translate(${hR[0].toFixed(1)} ${hR[1].toFixed(1)}) rotate(${hRr.toFixed(2)}) scale(1.25)`);
  tr('hShR',`translate(${(hR[0]+40).toFixed(1)} ${(hR[1]+70).toFixed(1)}) rotate(${hRr.toFixed(2)}) scale(1.25)`);
  ['hL','hR'].forEach((h,j)=>{for(let i=0;i<4;i++)tr(h+'f'+i,`translate(${[-28,-9,10,29][i]} ${[-46,-50,-50,-44][i]}) rotate(${(Math.sin(t*4.5+i*.9+j)*6*hover).toFixed(2)})`)});
  // ---- cards: dealt along an arc with a spring landing, then a lifted 3D flip
  for(let k=0;k<3;k++){const [sx,sy,sr]=SLOTS[k],d0=DEAL[k]-.6;const cw=I('cw'+k),cd=I('cd'+k),sh=I('csh'+k);
    if(t<d0){cw.style.opacity=0;sh.style.opacity=0;continue}
    const p=sat((t-d0)/.6),pp=ease.io3(p);const land=spring(t-DEAL[k],16,.42);
    const x=lerp_(1240,sx,pp),y=lerp_(980,sy,pp)-Math.sin(Math.PI*pp)*120;
    const rot=t<DEAL[k]?lerp_(-38,sr,pp):sr+(1-land)*-6;
    const lift=t<DEAL[k]?Math.sin(Math.PI*pp)*.18+.04*(1-pp):0;
    const fp=ease.io5((t-FLIP[k])/.5),fl=Math.sin(Math.PI*fp)*.12;     // flip with a lift
    const s=1+lift+fl;
    let X=x,Y=y,ROT=rot,S=s,RY=180-180*fp,OP=1;
    if(k===2&&t>72.8){const lp=ease.io3((t-72.84)/.45);ROT=lerp_(rot,0,lp);S=lerp_(1,1.3,lp);RY=-90*ease.i3(sat((t-72.95)/.22));}
    if(t>TT){const a=TT+(2-k)*.22,q=ease.io3((t-a)/.6),fd=ease.io3((t-a)/.25);
      if(k!==2)RY=180*fd;X=lerp_(X,1240,q);Y=lerp_(Y,980,q)-Math.sin(Math.PI*q)*140;ROT=lerp_(ROT,-38,q);S=lerp_(S,1.1,q);OP=1-sat((q-.85)/.15)}
    cw.style.opacity=OP;cw.style.transform=`translate(${X}px,${Y}px) rotate(${ROT}deg) scale(${S})`;
    cd.style.transform=`rotateY(${RY}deg) rotateX(${(fl*60).toFixed(2)}deg)`;
    if(k===2){const cta=I('ctaW'),on=t>72.95;const cp=ease.o3(sat((t-73.17)/.3));
      let cRY=on?lerp_(90,0,cp):90;if(t>TT){const a=TT,fd=ease.io3((t-a)/.25);cRY=-180*fd}
      cta.style.opacity=on&&t<TT+.8?OP:0;cta.style.transform=cw.style.transform;I('ctaC').style.transform=`rotateY(${cRY}deg)`;
      cw.style.opacity=(t>73.17&&t<TT+.8)?0:OP;
      const tapped=t>=74.6;const pl=I('ctaPill');pl.textContent=tapped?'✓ Diikuti':'+ Ikuti';pl.style.background=tapped?'#FFF8EA':INK;pl.style.color=tapped?INK:LIME;
      pl.style.transform=`scale(${(1-.08*Math.sin(Math.PI*sat((t-74.5)/.22))+.1*Math.sin(Math.PI*sat((t-74.62)/.3))).toFixed(3)})`}
    if(k===0){const bl=ease.io3((t-50.05)/.6)*(1-ease.io3((t-54.4)/.5));I('cdt0').style.filter=bl>.01?`blur(${(bl*7).toFixed(2)}px)`:'none'}
    if(k===2){const pw=[...cd.querySelectorAll('.cw')].find(w=>w.textContent==='potensi');const hp=ease.io3((t-70.95)/.45)*(1-sat((t-TT)/.2));
      pw.style.background=hp>0?`linear-gradient(${LIME},${LIME}) no-repeat 0 60%/${(hp*100).toFixed(1)}% 70%`:'none'}
    const hgt=lift+fl+(S-1-lift-fl)*.6;sh.style.opacity=((.85-.4*hgt*3)*OP).toFixed(3);sh.style.transform=`translate(${X+24+90*hgt}px,${Y+30+140*hgt}px) rotate(${ROT}deg) scale(${S*(1+hgt*.4)})`;
    // the words write themselves in, in step with the voice
    const ws=[...cd.querySelectorAll('.cw')],line=L[k+1],w0=Math.max(FLIP[k]+.35,line.a),w1=line.b-.4;
    ws.forEach((w,i)=>{const a=lerp_(w0,w1,i/ws.length);const q=ease.o3((t-a)/.25);w.style.opacity=q.toFixed(3);w.style.filter=`blur(${((1-q)*6).toFixed(2)}px)`});
    I('cdl'+k).style.backgroundPosition=`${(100-ease.io3((t-FLIP[k]-.3)/.8)*100).toFixed(1)}% 0`;
  }
  // ---- lights: lamp pool, candles, orb, card spots ("Satu? Dua? Atau semuanya?")
  const fA=.8+.2*fbm(t*6,4),fB=.8+.2*fbm(t*6+9,5);
  const sp=[s4+1.0,s4+1.4,s4+1.85].map(a=>ease.o3((t-a)/.18)*(1-ease.io3((t-s5+.2)/.4)));
  if(t<s5){sp[0]=Math.max(sp[0],ease.o3((t-s4-1.85)/.18));sp[1]=Math.max(sp[1],ease.o3((t-s4-1.85)/.18))}
  sp[0]=Math.max(sp[0],ease.o3((t-54.44)/.3)*(1-sat((t-55.95)/.1)));
  sp[1]=Math.max(sp[1],ease.o3((t-64.2)/.5)*(1-ease.io3((t-69.8)/.5))*.8);
  sp[2]=Math.max(sp[2],ease.o3((t-70.2)/.5)*(1-ease.io3((t-TT)/.4)));
  SLOTS.forEach((_,k)=>at('spot'+k,'opacity',(sp[k]*.9).toFixed(3)));
  const reading=(t>=s1?1:0)*(1-ease.io3((t-TT)/1.4));
  I('lmap').style.background=[
    `radial-gradient(ellipse 520px 380px at ${1400+540}px ${1400+930}px, rgba(160,210,255,${(.95*orbE).toFixed(3)}), rgba(160,210,255,0) 70%)`,
    ...SLOTS.map((s,k)=>`radial-gradient(ellipse 260px 320px at ${1400+s[0]}px ${1400+s[1]}px, rgba(255,240,210,${(sp[k]).toFixed(3)}), rgba(255,240,210,0) 75%)`),
    `radial-gradient(ellipse 330px 300px at ${1400+150}px ${1400+1150}px, rgba(255,190,110,${(.85*fA).toFixed(3)}), rgba(255,190,110,0) 70%)`,
    `radial-gradient(ellipse 300px 280px at ${1400+935}px ${1400+1200}px, rgba(255,190,110,${(.8*fB).toFixed(3)}), rgba(255,190,110,0) 70%)`,
    `radial-gradient(ellipse 620px 520px at ${1400+540}px ${1400+1420}px, rgba(255,228,180,${(.55+.35*reading).toFixed(3)}), rgba(255,228,180,0) 75%)`,
    `#3A3566`].join(',');
  at('cone','opacity',(.35+.15*reading).toFixed(3));
  // ---- captions
  const c=I('qCap');c.style.display=t<s1?'block':'none';reveal(c,t,.05,.05,.45);hlp(c,ease.o3((t-1.25)/.35));c.style.opacity=1-ease.io3((t-s1+.4)/.3);
  const cDv=I('cD');const onD=t>=49.68&&t<51.05;cDv.style.display=onD?'block':'none';
  if(onD){reveal(cDv,t,49.7,.06,.45);hlp(cDv,ease.o3((t-50.3)/.3));I('kabur').style.filter=`blur(${(ease.io3((t-50.4)/.4)*6).toFixed(2)}px)`;cDv.style.opacity=1-ease.io3((t-50.8)/.25)}
  const cFv=I('cF');const onF=t>=67.0&&t<69.75;cFv.style.display=onF?'block':'none';
  if(onF){reveal(cFv,t,67.05,.06,.45);hlp(cFv,ease.o3((t-67.6)/.35));cFv.style.opacity=1-ease.io3((t-69.45)/.3)}
  // polaroids: your own life pinned around the vague sentence
  POL.forEach((p,k)=>{const e=I('pol'+k);if(t<p.a||t>=63.7){e.style.opacity=0;return}
    const q=spring(t-p.a,12,.5),pp=ease.o3((t-p.a)/.35);const fx=p.x+(k===1?520:-520)*(1-pp),fy=p.y-700*(1-pp);
    e.style.opacity=1;e.style.transform=`translate(${fx}px,${fy}px) rotate(${(p.r+(1-q)*(k%2?40:-40)).toFixed(2)}deg) scale(${(1+(1-Math.min(1,q))*.5).toFixed(3)})`});
  // the story card with blanks the listener fills
  const sc=I('stc'),sa=63.95,sq=spring(t-sa,13,.5),sout=ease.io3((t-69.8)/.5);
  sc.style.opacity=(t>=sa&&t<70.4)?1:0;
  sc.style.transform=`translate(${(540-sout*900).toFixed(1)}px,${(1250-(1-Math.min(1,ease.o3((t-sa)/.4)))*-600+sout*200).toFixed(1)}px) rotate(${(-2+(1-sq)*-14-sout*20).toFixed(2)}deg) scale(${(1+(1-Math.min(1,sq))*.25).toFixed(3)})`;
  const fi=t<65.5?-1:Math.min(2,Math.floor((t-65.5)/1.05));
  [0,1].forEach(j=>{const f=I('sf'+j);if(fi<0){f.textContent='';return}const [w0,w1,c]=STORY[fi];const a=65.5+fi*1.05+j*.25;
    f.textContent=j?w1:w0;f.style.color=c;const q=ease.o3((t-a)/.3);f.style.opacity=q.toFixed(3);f.style.filter=`blur(${((1-q)*5).toFixed(2)}px)`;f.style.transform=`translate(-50%,${((1-q)*14).toFixed(1)}px) rotate(-2deg)`});
  const c4=I('c4');c4.style.display=(t>=s4&&t<s5)?'block':'none';if(t>=s4){reveal(c4,t,s4,.05,.45);hlp(c4,ease.o3((t-s4-.6)/.35))}
}
INCLUDE_REST
const OVL={B:['pP0','pP1','pP2','pRate','pMag','cB1','cB2'],C:['cC'],T:['qCap','c4','cD','cF']};
function worldAt(t){return t<TB?'T':t<C0?'B':t<D0?'C':t<E0?'T':t<F0?'E':'T'}
async function renderFrame(t){
  PEND=[];
  const cover=t<0;if(cover)t=s4+2.3;
  I('bugLogo').style.display=cover?'none':'';
  const w=worldAt(t);showWorld(w);
  for(const k in OVL)if(k!==w)OVL[k].forEach(id=>I(id).style.display='none');else if(k==='B')['pP0','pP1','pP2','pRate','pMag'].forEach(id=>I(id).style.display='');
  if(w==='T')renderTable(t);else if(w==='B')renderClass(t);else if(w==='C')renderPhones(t);else renderFeed(t);
  // warm light-leak at every cut
  let lk=0;for(const c of CUTS)lk=Math.max(lk,Math.exp(-(((t-c)/.11)**2)));
  const L_=I('leak');L_.style.opacity=(lk*.95).toFixed(3);L_.style.background=`radial-gradient(ellipse 70% 60% at ${(30+40*lk).toFixed(0)}% 40%,rgba(255,200,120,1),rgba(255,90,60,.6) 45%,rgba(255,60,40,0) 80%)`;
  I('flashT').style.opacity=(lk*.35).toFixed(3);
  $('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);
  $('#fade').style.opacity=0;
  renderSubs(cover?-1:t,cover);await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','600 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();buildClass();buildBPanels();buildPhones();buildFeed();buildTableExtras();initSubs();await precomputeSubs(renderFrame);await renderFrame(0);return true})();
