// ===================== Cara Cerita: intro — one continuous zoom through worlds of stories =====================
const W=1080,H=1920,INK='#17181A',CREAM='#EFE6D3',PW='#FFFDF7',TEAL='#2F7F86',RED='#E0442B',MUST='#F2B33D',NAVY='#2E3A55';
const DUR=23.5,THUMB=0.1;
const VO=[0.7,4.15,6.85,9.45,12.15,15.9,19.05];
// each world has a round hole at its origin; the next world lives inside it
const RH=[150,110,120,105,16];
const KZ=RH.map(r=>1250/r);
const LNK=KZ.map(Math.log),LAM=[0];LNK.forEach((l,i)=>LAM.push(LAM[i]+l));
// camera level over time: 'h' = slow drift, 'z' = eased dive into the hole
const KEYS=[[0,.05],[2.9,.18,'h'],[4.2,.97,'z'],[5.6,1.10,'h'],[6.9,1.97,'z'],[8.2,2.10,'h'],[9.5,2.97,'z'],[10.9,3.10,'h'],[12.2,3.985,'z'],[14.0,4.035,'h'],[15.45,5,'z']];
const ZSTART=[2.9,5.6,8.2,10.9,14.0];
function cam(t){for(let k=1;k<KEYS.length;k++){const [t1,c1,ty]=KEYS[k],[t0,c0]=KEYS[k-1];if(t<t1){const p=(t-t0)/(t1-t0);return lerp(c0,c1,ty==='z'?E.inOutCubic(p):p)}}return 5}
function lam(c){const i=Math.min(Math.floor(c),4);return LAM[i]+(c-i)*LNK[i]}

const stage=document.getElementById('stage');
// ---------------------------------------------------------------- drawing helpers
const holeD=r=>`M${r},0A${r},${r} 0 1 0 ${-r},0A${r},${r} 0 1 0 ${r},0Z`;
const rectD=(x,y,w,h)=>`M${x},${y}h${w}v${h}h${-w}Z`;
const rrD=(x,y,w,h,r)=>`M${x+r},${y}h${w-2*r}a${r},${r} 0 0 1 ${r},${r}v${h-2*r}a${r},${r} 0 0 1 ${-r},${r}h${-(w-2*r)}a${r},${r} 0 0 1 ${-r},${-r}v${-(h-2*r)}a${r},${r} 0 0 1 ${r},${-r}Z`;
const holeAt=(cx,cy,r)=>`M${cx+r},${cy}A${r},${r} 0 1 0 ${cx-r},${cy}A${r},${r} 0 1 0 ${cx+r},${cy}Z`;
// cut-out with the portal hole punched through both the shape and its shadow
const cutH=(d,r,fill,dx=8,dy=11)=>`<g class="shd" transform="translate(${dx} ${dy})"><path d="${d}${holeAt(-dx,-dy,r)}" fill-rule="evenodd"/></g><path d="${d}${holeD(r)}" fill="${fill}" fill-rule="evenodd"/>`;
const bg=(col,r)=>`<path d="${rectD(-1800,-1800,3600,3600)}${holeD(r)}" fill="${col}" fill-rule="evenodd"/>`;
// paper cut-out: a soft dark copy underneath, offset like a shadow
const cut=(inner,dx=8,dy=11)=>`<g class="shd" transform="translate(${dx} ${dy})">${inner.replace(/ id="[^"]*"/g,'')}</g>${inner}`;
const tri=(cx,cy,s)=>`${cx-s*.58},${cy+s*.5} ${cx},${cy-s*.5} ${cx+s*.58},${cy+s*.5}`;
const bars=(x0,x1,y0,n,gap,col,R)=>Array.from({length:n},(_,i)=>{const w=(x1-x0)*(i===n-1?.55+R()*.2:.82+R()*.18);return `<rect x="${x0}" y="${y0+i*gap}" width="${w.toFixed(0)}" height="13" rx="6" fill="${col}"/>`}).join('');

// ---------------------------------------------------------------- world 0: a desk, and an empty speech bubble
function world0(){
  return `<g id="w0">${bg(CREAM,RH[0])}
  <g id="d0a"><g transform="translate(250 -560) rotate(-28)">${cut(`<rect x="-170" y="-22" width="300" height="44" rx="6" fill="${MUST}"/><rect x="118" y="-22" width="14" height="44" fill="#B9B0A2"/><rect x="132" y="-22" width="40" height="44" rx="8" fill="#E7A6A0"/><path d="M-170,-22 L-238,0 L-170,22Z" fill="#E8D2A8"/><path d="M-214,-8 L-238,0 L-214,8Z" fill="${INK}"/>`)}</g></g>
  <g id="d0b"><g transform="translate(-290 -420) rotate(-8)">${cut(`<rect x="-105" y="-105" width="210" height="210" fill="${MUST}"/>`)}<rect x="-105" y="-105" width="210" height="34" fill="#E0A42E"/>
    <polygon points="${tri(-30,30,90)}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle cx="50" cy="44" r="26" fill="none" stroke="${INK}" stroke-width="7"/></g></g>
  <g id="d0c"><g transform="translate(300 440) rotate(7)">${cut(`<rect x="-100" y="-100" width="200" height="200" fill="#BFD7E6"/>`)}
    <path d="M0,40 C-70,-5 -55,-60 -20,-55 C-8,-53 0,-42 0,-32 C0,-42 8,-53 20,-55 C55,-60 70,-5 0,40Z" fill="${RED}"/></g></g>
  <g id="d0d"><g transform="translate(-320 520)">${cut(`<circle r="120" fill="${PW}"/>`)}<circle r="84" fill="#F4ECDD" stroke="#D8CDB9" stroke-width="4"/><circle r="64" fill="#6B4226"/><ellipse cx="-20" cy="-22" rx="18" ry="8" fill="#8C5A35"/><rect x="80" y="-16" width="60" height="32" rx="14" fill="#F4ECDD"/></g></g>
  <g id="d0e"><g transform="translate(330 -170)">${cut(`<path d="M-55,-10 L-30,-52 L18,-58 L52,-28 L58,16 L30,52 L-18,56 L-52,30Z" fill="#F7F1E3"/>`)}<path d="M-30,-52 L-5,-8 L52,-28 M-5,-8 L-18,56 M-5,-8 L-52,30" stroke="#C9BFAD" stroke-width="4" fill="none"/></g></g>
  <g id="d0f" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(-345 80)"><path d="M-26,36 C-26,10 -46,0 -46,-28 C-46,-58 -24,-74 0,-74 C24,-74 46,-58 46,-28 C46,0 26,10 26,36Z"/><path d="M-22,54 H22 M-16,70 H16"/><path d="M-80,-40 L-62,-34 M80,-40 L62,-34 M0,-112 L0,-94 M-58,-92 L-46,-78 M58,-92 L46,-78"/></g></g>
  <g id="d0g"><path transform="translate(300 170) rotate(8)" d="M0,-60 L17,-19 L60,-17 L26,10 L37,52 L0,28 L-37,52 L-26,10 L-60,-17 L-17,-19Z" fill="none" stroke="${RED}" stroke-width="8" stroke-linejoin="round"/></g>
  <g id="d0h"><text x="110" y="700" transform="rotate(10 110 640)" font-family="Hand" font-weight="700" font-size="170" fill="${TEAL}">?</text></g>
  <g id="d0i"><path transform="translate(60 -420) rotate(-20)" d="M-50,-12 L40,-12 A14,14 0 0 1 40,16 L-40,16 A8,8 0 0 1 -40,0 L30,0" fill="none" stroke="#8A8F99" stroke-width="6" stroke-linecap="round"/></g>
  <g id="bub">${cut(`<path d="M-118,150 L-215,300 L-30,182Z" fill="${PW}"/>`,10,14)}${cutH('M190,0A190,190 0 1 0 -190,0A190,190 0 1 0 190,0Z',150,PW,10,14)}
    <circle r="151" fill="none" stroke="${INK}" stroke-width="6"/>
    <path id="iris" fill="${PW}" fill-rule="evenodd"/>
    <g id="dots">${[-50,0,50].map((x,i)=>`<circle id="dt${i}" cx="${x}" r="16" fill="${INK}"/>`).join('')}</g></g>
  </g>`;
}
// ---------------------------------------------------------------- world 1: a cinema; the circle on screen is the next hole
function world1(){
  const r=RH[1];let folds='';for(let x=-1700;x<-560;x+=130)folds+=`<rect x="${x}" y="-1800" width="52" height="3600" fill="#6A1E1E"/><rect x="${-x-52}" y="-1800" width="52" height="3600" fill="#6A1E1E"/>`;
  let scal='';for(let x=-1800;x<1800;x+=120)scal+=`<circle cx="${x+60}" cy="-760" r="60" fill="#6A1E1E"/>`;
  let heads='';[[560,72,[-420,-140,140,420],'#0F1322'],[810,88,[-560,-190,190,560],'#0B0E1A'],[1100,108,[-380,0,380],'#07090F']].forEach(([y,hr,xs,col])=>xs.forEach(x=>{heads+=`<ellipse cx="${x}" cy="${y+hr*1.5}" rx="${hr*1.9}" ry="${hr*1.1}" fill="${col}"/><circle cx="${x}" cy="${y}" r="${hr}" fill="${col}"/>`}));
  let dust='';for(let i=0;i<16;i++)dust+=`<circle id="du${i}" r="${3+hash(i)*4}" fill="#FFF3D6" opacity=".5"/>`;
  return `<g id="w1">${bg('#1B2133',r)}
  <path d="M-1800,-1800 H-560 V1800 H-1800Z M1800,-1800 H560 V1800 H1800Z" fill="#8A2C2C"/>${folds}
  <rect x="-1800" y="-1800" width="3600" height="1040" fill="#6A1E1E"/>${scal}
  <polygon points="-50,-1130 50,-1130 470,-300 -470,-300" fill="#FFF3D6" opacity=".11"/><rect x="-70" y="-1190" width="140" height="70" rx="8" fill="#FFE9B0"/>
  <g id="dust">${dust}</g>
  <path id="scr" d="${rectD(-470,-300,940,580)}${holeD(r)}" fill="#F3E8CC" fill-rule="evenodd"/>
  <rect x="-477" y="-307" width="954" height="594" fill="none" stroke="#0E1220" stroke-width="14"/>
  <circle r="${r+3}" fill="none" stroke="${INK}" stroke-width="9"/>
  <g id="tr1"><polygon points="${tri(-300,60,200)}" fill="${RED}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/></g>
  <g id="tr2"><polygon points="${tri(265,110,120)}" fill="${TEAL}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/></g>
  <path d="M230,-250 H410 V-90 H340 M290,-90 H230 Z" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
  <path id="flick" d="${rectD(-470,-300,940,580)}${holeD(r)}" fill-rule="evenodd" fill="#FFF8E6" opacity="0"/>
  ${heads}
  <g transform="translate(330 690) rotate(8)"><path d="M-62,-60 L62,-60 L48,90 L-48,90Z" fill="${PW}"/><path d="M-38,-60 L-30,90 M0,-60 L0,90 M38,-60 L30,90" stroke="${RED}" stroke-width="16"/>
    ${[[-40,-70],[-10,-82],[22,-76],[48,-66],[6,-100],[-26,-96]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="20" fill="#FFF1C9"/>`).join('')}</g>
  </g>`;
}
// ---------------------------------------------------------------- world 2: an open book; a round vignette is the next hole
function world2(){
  const r=RH[2],R=mulberry(22);let leaves='';for(let k=0;k<12;k++){const a=k/12*Math.PI*2;leaves+=`<ellipse cx="${(Math.cos(a)*164).toFixed(1)}" cy="${(Math.sin(a)*164).toFixed(1)}" rx="15" ry="6" transform="rotate(${(a*180/Math.PI+90).toFixed(1)} ${(Math.cos(a)*164).toFixed(1)} ${(Math.sin(a)*164).toFixed(1)})" fill="${TEAL}"/>`}
  let birds='';for(let i=0;i<7;i++)birds+=`<g id="bd${i}"><path id="bdw${i}" d="M0,0 L-50,-22 L-22,5Z M0,0 L50,-22 L22,5Z" fill="${PW}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>`;
  let lets='';['a','k','u','!','c','e'].forEach((c,i)=>lets+=`<text id="lt${i}" font-family="Hand" font-weight="700" font-size="74" fill="${INK}" text-anchor="middle">${c}</text>`);
  const LP='M-1000,-480 Q-600,-540 -200,-470 L-200,520 Q-600,450 -1000,520 Z',RP='M-200,-470 Q190,-540 580,-480 L580,520 Q190,450 -200,520 Z';
  return `<g id="w2">${bg(MUST,r)}
  ${[[-1300,-1200],[1100,-1000],[-1200,1000],[900,1200],[700,-760],[-760,820]].map(([x,y],i)=>`<path transform="translate(${x} ${y}) rotate(${i*25})" d="M0,-34 L9,-9 L34,0 L9,9 L0,34 L-9,9 L-34,0 L-9,-9Z" fill="#FFE29A"/>`).join('')}
  ${cutH('M-1030,-470 Q-600,-525 -200,-455 Q190,-525 610,-470 L610,560 Q190,490 -200,555 Q-600,490 -1030,560Z',r,'#A33A2E',10,18)}
  <path d="${LP}" fill="#FBF6EA"/><path d="${RP}${holeD(r)}" fill="#FBF6EA" fill-rule="evenodd"/>
  <rect x="-240" y="-480" width="40" height="1000" fill="#000" opacity=".06"/><rect x="-200" y="-480" width="26" height="1000" fill="#000" opacity=".04"/>
  <text x="190" y="-320" text-anchor="middle" font-family="Hand" font-weight="700" font-size="68" fill="${INK}">Pada suatu hari…</text>
  <circle r="130" fill="none" stroke="${INK}" stroke-width="6"/><circle r="145" fill="none" stroke="${INK}" stroke-width="3"/>${leaves}
  ${bars(205,520,-110,6,42,'#D5CCB9',R)}${bars(-150,520,215,6,42,'#D5CCB9',R)}
  <text x="-930" y="-280" font-family="ArchBlack" font-size="130" fill="${RED}">D</text>${bars(-800,-280,-380,3,42,'#D5CCB9',R)}
  <g transform="translate(-900 -200)"><rect width="580" height="300" fill="#BFD7E6"/><circle cx="440" cy="80" r="44" fill="${MUST}"/><path d="M0,300 L130,130 L230,230 L340,90 L580,300Z" fill="${TEAL}"/><path d="M0,300 L130,130 L170,180 L90,300Z" fill="#256A70"/><rect width="580" height="300" fill="none" stroke="${INK}" stroke-width="5"/></g>
  ${bars(-940,-280,160,7,42,'#D5CCB9',R)}
  <path d="M-260,-500 L-260,660 L-240,630 L-220,660 L-220,-500Z" fill="${RED}"/>
  ${birds}${lets}</g>`;
}
// ---------------------------------------------------------------- world 3: a meeting; the donut chart's centre is the next hole
function world3(){
  const r=RH[3],C=2*Math.PI*147.5;
  const seg=(col,f,o)=>`<circle r="147.5" fill="none" stroke="${col}" stroke-width="85" stroke-dasharray="${(f*C).toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-o*C).toFixed(1)}"/>`;
  const aud=[[-380,980,'#8E8E8E','#2E3A55',0],[0,1030,'#C9727A','#D9A441',1],[380,980,'#2A1E18','#5E8C6A',0]].map(([x,y,hc,sc,hj],i)=>`<g id="au${i}"><g transform="translate(${x} ${y})"><ellipse cy="190" rx="200" ry="130" fill="${sc}"/>${hj?`<path d="M-118,40 C-125,-90 -70,-125 0,-125 C70,-125 125,-90 118,40 C110,120 60,150 0,150 C-60,150 -110,120 -118,40Z" fill="${hc}"/>`:`<circle r="108" fill="#B07650"/><path d="M-110,10 C-115,-80 -60,-112 0,-112 C60,-112 115,-80 110,10 C100,-30 60,-50 0,-50 C-60,-50 -100,-30 -110,10Z" fill="${hc}"/>`}</g></g>`).join('');
  return `<g id="w3">${bg('#D8D2C4',r)}
  <rect x="-1800" y="700" width="3600" height="1100" fill="#BDB4A2"/>
  <path d="M0,-1800 V-990" stroke="${INK}" stroke-width="6"/><polygon points="-130,-900 130,-900 70,-990 -70,-990" fill="${INK}"/><polygon points="-120,-900 120,-900 560,-430 -560,-430" fill="#FFF3D6" opacity=".18"/>
  ${cutH(rectD(-540,-430,1080,810),r,PW,10,14)}
  <rect x="-540" y="-430" width="1080" height="92" fill="#2E4A6B"/><text x="-500" y="-368" font-family="Type" font-weight="700" font-size="40" fill="#FFF3D6">RAPAT BULANAN</text><text x="500" y="-368" text-anchor="end" font-family="Type" font-weight="700" font-size="40" fill="#FFF3D6">Q3</text>
  <g id="dn">${seg(TEAL,.55,0)}${seg(RED,.25,.55)}${seg(MUST,.20,.80)}</g>
  <line x1="-490" y1="300" x2="-250" y2="300" stroke="#9A9184" stroke-width="5"/>
  ${[0,1,2,3].map(i=>`<rect id="br${i}" x="${-480+i*58}" width="44" rx="4" fill="${i===3?RED:'#B9B0A2'}"/>`).join('')}
  ${[[TEAL,-120],[RED,-40],[MUST,40]].map(([c,y])=>`<rect x="270" y="${y-17}" width="34" height="34" rx="6" fill="${c}"/><rect x="320" y="${y-7}" width="170" height="14" rx="7" fill="#D5CCB9"/>`).join('')}
  <text x="270" y="230" font-family="ArchBlack" font-size="64" fill="${RED}">↑ 3×</text>
  ${aud}
  <rect x="-1800" y="1260" width="3600" height="600" fill="#8B5A3C"/><rect x="-1800" y="1240" width="3600" height="40" rx="8" fill="#A06A47"/>
  <g transform="translate(-200 1330)"><path d="M-46,-60 L46,-60 L40,30 L-40,30Z" fill="#F4ECDD"/><rect x="40" y="-46" width="34" height="50" rx="14" fill="none" stroke="#F4ECDD" stroke-width="12"/></g>
  </g>`;
}
// ---------------------------------------------------------------- world 4: a phone on the dinner table; the dot of "ok." is the portal
function world4(){
  const r=RH[4];let planks='';[-1170,-910,-650,-390,-130,130,390,650,910,1170].forEach(y=>planks+=`<rect x="-1800" y="${y}" width="3600" height="7" fill="#6A4129"/>`);
  return `<g id="w4">${bg('#7A4E33',r)}${planks}
  <g transform="translate(-420 -790)">${cut(`<circle r="175" fill="${PW}"/>`)}<circle r="130" fill="none" stroke="#E6DCC8" stroke-width="5"/>
    ${[[-40,-30],[0,-50],[40,-25],[-60,10],[-20,0],[20,15],[-35,45],[10,50]].map(([x,y])=>`<circle cx="${x-20}" cy="${y}" r="26" fill="#FFFFFF" stroke="#EEE6D6" stroke-width="3"/>`).join('')}
    <ellipse cx="70" cy="30" rx="62" ry="54" fill="#FFFFFF"/><circle cx="72" cy="28" r="26" fill="${MUST}"/></g>
  <g transform="translate(440 -760)">${cut(`<circle r="96" fill="#E9D7B0"/>`)}<circle r="80" fill="#B5652B" opacity=".85"/><rect x="-40" y="-30" width="40" height="40" rx="8" fill="#F4E6CF" opacity=".75" transform="rotate(14)"/><rect x="10" y="0" width="36" height="36" rx="8" fill="#F4E6CF" opacity=".7" transform="rotate(-10)"/></g>
  <g transform="translate(-470 380) rotate(-6)">${cut(`<rect x="-14" y="-200" width="28" height="300" rx="12" fill="#C9C4BA"/><ellipse cy="-230" rx="44" ry="60" fill="#C9C4BA"/>`)}</g>
  <g transform="translate(470 470) rotate(12)">${cut(`<rect x="-120" y="-120" width="240" height="240" fill="${RED}"/>`)}<path d="M-120,-40 H120 M-120,40 H120 M-40,-120 V120 M40,-120 V120" stroke="#F3B1A6" stroke-width="10"/></g>
  ${cutH(rrD(-300,-720,600,1270,70),r,INK,14,20)}
  <path d="${rrD(-276,-694,552,1218,50)}${holeD(r)}" fill="#ECE5DA" fill-rule="evenodd"/>
  <path d="M-276,-644 a50,50 0 0 1 50,-50 h452 a50,50 0 0 1 50,50 v54 h-552Z" fill="${TEAL}"/>
  <circle cx="-216" cy="-640" r="30" fill="#C9727A"/><circle cx="-216" cy="-634" r="15" fill="#C68E66"/><text x="-172" y="-628" font-family="Int" font-weight="800" font-size="36" fill="${PW}">Sari</text>
  <g id="cb1">${cut(`<path d="${rrD(-252,-548,410,118,30)}" fill="${PW}"/>`,4,6)}<g font-family="Int" font-weight="700" font-size="32" fill="${INK}"><text x="-226" y="-500">Gimana tadi</text><text x="-226" y="-458">presentasinya?</text></g></g>
  <g id="cb2">${cut(`<path d="${rrD(-130,-402,382,160,30)}" fill="#DDEFB5"/>`,4,6)}<g font-family="Int" font-weight="700" font-size="32" fill="${INK}"><text x="-104" y="-354">Jadi gini… cerita-</text><text x="-104" y="-312">nya panjang</text><text x="-104" y="-270">banget!</text></g></g>
  ${cutH(rrD(-252,-86,334,152,36),r,PW,4,6)}
  <text x="-26" y="16" text-anchor="end" font-family="Int" font-weight="800" font-size="112" fill="${INK}">ok</text>
  <text x="64" y="54" text-anchor="end" font-family="Int" font-weight="700" font-size="20" fill="#9A9184">21.04</text>
  <circle id="okRing" r="${r}" fill="none" stroke="${LIME}" stroke-width="4" opacity="0"/>
  <circle id="okRing2" r="${r}" fill="none" stroke="${LIME}" stroke-width="4" opacity="0"/>
  </g>`;
}
// ---------------------------------------------------------------- world 5: the portal tunnel
const PAL=[TEAL,CREAM,RED,NAVY,MUST];const NR=18,NI=14;
const ICONS=[
 `<polygon points="${tri(0,0,180)}" fill="${RED}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`,
 `<path d="M-90,-70 h180 a30,30 0 0 1 30,30 v80 a30,30 0 0 1 -30,30 h-110 l-50,40 l10,-40 h-30 a30,30 0 0 1 -30,-30 v-80 a30,30 0 0 1 30,-30Z" fill="${PW}" stroke="${INK}" stroke-width="7"/>`,
 `<path d="M0,-60 Q-60,-80 -110,-60 V70 Q-60,50 0,70 Q60,50 110,70 V-60 Q60,-80 0,-60Z" fill="${MUST}" stroke="${INK}" stroke-width="7"/><path d="M0,-60 V70" stroke="${INK}" stroke-width="6"/>`,
 `<circle r="95" fill="${TEAL}" stroke="${INK}" stroke-width="7"/>${[0,1,2,3,4].map(k=>{const a=k/5*Math.PI*2;return `<circle cx="${(Math.cos(a)*52).toFixed(1)}" cy="${(Math.sin(a)*52).toFixed(1)}" r="20" fill="${INK}"/>`}).join('')}<circle r="12" fill="${PW}"/>`,
 `<path d="M0,-95 L26,-30 L95,-28 L40,14 L58,82 L0,42 L-58,82 L-40,14 L-95,-28 L-26,-30Z" fill="${LIME}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`,
 `<path d="M0,70 C-110,0 -90,-90 -35,-86 C-15,-84 0,-66 0,-50 C0,-66 15,-84 35,-86 C90,-90 110,0 0,70Z" fill="${RED}" stroke="${INK}" stroke-width="7"/>`,
 `<text y="80" text-anchor="middle" font-family="ArchBlack" font-size="260" fill="${PW}">“</text>`,
 `<path d="M-30,50 C-30,20 -60,5 -60,-30 C-60,-70 -30,-92 0,-92 C30,-92 60,-70 60,-30 C60,5 30,20 30,50Z" fill="${MUST}" stroke="${INK}" stroke-width="7"/><rect x="-28" y="54" width="56" height="30" rx="8" fill="#8A8F99"/>`,
 `<circle r="90" fill="${MUST}" stroke="${INK}" stroke-width="8"/><circle cx="-30" cy="-12" r="14" fill="${INK}"/><circle cx="30" cy="-12" r="14" fill="${INK}"/>`,
 `<rect x="-100" y="-30" width="200" height="110" rx="8" fill="${INK}"/><g transform="rotate(-14 -100 -30)"><rect x="-100" y="-80" width="200" height="46" rx="6" fill="${PW}" stroke="${INK}" stroke-width="6"/><path d="M-60,-80 l-30,46 M0,-80 l-30,46 M60,-80 l-30,46" stroke="${INK}" stroke-width="16"/></g>`,
 `<path d="M-100,-60 h200 a30,30 0 0 1 30,30 v60 a30,30 0 0 1 -30,30 h-140 l-40,36 v-36 h-20 a30,30 0 0 1 -30,-30 v-60 a30,30 0 0 1 30,-30Z" fill="${TEAL}" stroke="${INK}" stroke-width="7"/>${[-45,0,45].map(x=>`<circle cx="${x}" r="13" fill="${PW}"/>`).join('')}`,
 `<g transform="rotate(-30)"><rect x="-120" y="-20" width="210" height="40" rx="6" fill="${MUST}" stroke="${INK}" stroke-width="6"/><path d="M-120,-20 L-170,0 L-120,20Z" fill="#E8D2A8" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/></g>`,
 `<polygon points="${tri(0,0,150)}" fill="${TEAL}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`,
 `<circle r="70" fill="${CREAM}" stroke="${INK}" stroke-width="7"/><text y="30" text-anchor="middle" font-family="ArchBlack" font-size="90" fill="${RED}">?</text>`];
function world5(){
  return `<g id="w5"><rect x="-1800" y="-1800" width="3600" height="3600" fill="${INK}"/>
   <g id="rings">${Array.from({length:NR},(_,k)=>`<circle id="rg${k}" r="0"/>`).join('')}</g>
   <g id="icons">${ICONS.map((s,k)=>`<g id="ic${k}" style="display:none">${s}</g>`).join('')}</g>
   <circle id="limeC" r="0" fill="${LIME}"/></g>`;
}

// ---------------------------------------------------------------- build
function build(){
  stage.innerHTML=`<svg id="world" viewBox="0 0 1080 1920">${world5()}${world4()}${world3()}${world2()}${world1()}${world0()}</svg>
   ${capBlock('c0',[words('Setiap hari,'),words('kita')+' '+mark('bercerita.')],'left:70px;top:170px;font-size:92px;z-index:10')}
   ${capBlock('c1',[words('Di')+' '+mark('film.')],'left:70px;top:170px;font-size:116px;z-index:10','cap light')}
   ${capBlock('c2',[words('Di')+' '+mark('buku.')],'left:70px;top:170px;font-size:116px;z-index:10')}
   ${capBlock('c3',[words('Di')+' '+mark('ruang rapat.')],'left:70px;top:170px;font-size:104px;z-index:10')}
   ${capBlock('c4',[words('Bahkan di')+' '+mark('chat.')],'left:70px;top:1700px;font-size:100px;z-index:10','cap light')}
   ${capBlock('c5',[words('Dan setiap cerita'),mark('ada caranya.')],'left:0;width:1080px;text-align:center;top:260px;font-size:96px;z-index:10','cap light')}
   <div class="abs" id="endL" style="z-index:30;left:0;top:0;width:1080px;height:1920px;background:${LIME};display:none">
     <svg class="full" viewBox="0 0 1080 1920" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round">
      <g id="ed0"><polygon points="${tri(0,0,110)}"/></g><g id="ed1"><circle r="48"/></g>
      <g id="ed2"><path d="M0,-55 L15,-17 L55,-16 L24,9 L34,48 L0,25 L-34,48 L-24,9 L-55,-16 L-15,-17Z"/></g>
      <g id="ed3"><path d="M-60,-40 h120 a20,20 0 0 1 20,20 v40 a20,20 0 0 1 -20,20 h-70 l-34,28 l6,-28 h-22 a20,20 0 0 1 -20,-20 v-40 a20,20 0 0 1 20,-20Z"/></g>
      <g id="ed4"><path d="M0,40 C-64,0 -52,-52 -20,-50 C-9,-49 0,-38 0,-29 C0,-38 9,-49 20,-50 C52,-52 64,0 0,40Z"/></g></svg>
     <div class="abs" id="logo" style="left:180px;top:540px;transform-origin:50% 60%">${logoAnimSVG('ccLg',720)}</div>
     <div class="abs" id="tagline" style="left:0;width:1080px;top:1190px;text-align:center;opacity:0"><div style="font:900 70px/1.05 Arch;letter-spacing:-.02em;color:${INK}">${TAGLINE}</div></div>
   </div>
   <div class="abs" id="cover" style="z-index:40;left:0;top:0;width:1080px;height:1920px;display:none">
     <div class="abs" style="left:0;width:1080px;text-align:center;top:560px"><span style="display:inline-block;background:${INK};color:#FFF3D6;font:800 64px/1 Arch;padding:22px 34px 18px;border-radius:14px;transform:rotate(-2deg)">Selamat datang di</span></div>
     ${logoBadge('cvLogo',200,700,620)}
     <div class="abs" style="left:0;width:1080px;text-align:center;top:1300px"><span style="display:inline-block;background:${INK};color:#FFF3D6;font:800 60px/1.1 Arch;padding:24px 36px 20px;border-radius:14px;transform:rotate(1.5deg)">Belajar bercerita,<br>1 menit sehari.</span></div>
   </div>`;
  const st=document.createElement('style');st.textContent='.shd *{fill:#1E140A!important;stroke:#1E140A!important}.shd{opacity:.2}#cover .cap.light{color:#FFF3D6}';document.head.appendChild(st);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  makeGrain();
}

// ---------------------------------------------------------------- per-frame
const wob=(id,seed,t,a=4,rot=1.5,base='')=>{const b=boil(seed,t,a);tr(id,`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${((hash(seed+Math.floor(t*8))-.5)*rot).toFixed(2)}) ${base}`)};
function r0(t){
  const pop=E.outBack(P(t,.15,.45));const b=boil(3,t,2);tr('bub',`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) scale(${Math.max(.001,pop).toFixed(3)})`);
  const q=E.inOutCubic(P(t,2.35,.6));I('iris').style.display=q>=1?'none':'';I('iris').setAttribute('d',`${holeD(152)}${q>0?holeD(Math.max(.1,q*152)):''}`);
  const tp=step(t);[0,1,2].forEach(i=>{at('dt'+i,'cy',(-Math.abs(Math.sin(tp*6-i*.7))*16).toFixed(1))});I('dots').setAttribute('opacity',1-P(t,2.15,.2));
  ['d0a','d0b','d0c','d0d','d0e','d0f','d0g','d0h','d0i'].forEach((id,i)=>wob(id,i+5,t,3,1.6));
}
function r1(t){
  const tp=step(t);
  tr('tr1',`translate(${(Math.sin(tp*1.8)*40).toFixed(1)} ${(-Math.abs(Math.sin(tp*3.4))*26).toFixed(1)})`);
  tr('tr2',`translate(${(Math.sin(tp*2.4+1)*-30).toFixed(1)} ${(-Math.abs(Math.sin(tp*4.1+.5))*20).toFixed(1)})`);
  I('flick').setAttribute('opacity',(hash(Math.floor(t*12))*.07).toFixed(3));
  for(let i=0;i<16;i++){const u=((t*.05+hash(i*7))%1);const y=lerp(-1100,-320,u),sp=lerp(.1,1,u)*(hash(i*3)-.5)*900;tr('du'+i,`translate(${(sp+Math.sin(t*.8+i)*12).toFixed(1)} ${y.toFixed(1)})`)}
}
function r2(t){
  const tp=step(t);
  for(let i=0;i<7;i++){const u=((t*.09+hash(i*11))%1);const x0=lerp(-700,450,hash(i*5));const x=x0+Math.sin(u*6+i)*120+(i%2?1:-1)*u*260,y=lerp(-200,-1300,u);
    tr('bd'+i,`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((i%2?1:-1)*12).toFixed(1)}) scale(${lerp(.8,1.4,u).toFixed(2)})`);tr('bdw'+i,`scale(1 ${(.35+.65*Math.abs(Math.sin(tp*9+i))).toFixed(2)})`)}
  for(let i=0;i<6;i++){const u=((t*.07+hash(i*17+3))%1);const x=lerp(-850,450,hash(i*13))+Math.sin(u*5+i)*60,y=lerp(300,-1200,u);const el=I('lt'+i);el.setAttribute('x',x.toFixed(1));el.setAttribute('y',y.toFixed(1));el.setAttribute('opacity',(Math.sin(u*Math.PI)*.85).toFixed(2))}
}
function r3(t){
  const tp=step(t);tr('dn',`rotate(${(tp*22).toFixed(1)})`);
  [90,130,110,240].forEach((h,i)=>{const hh=h*(1+.12*Math.sin(tp*3+i*1.3));at('br'+i,'height',hh.toFixed(1));at('br'+i,'y',(300-hh).toFixed(1))});
  [0,1,2].forEach(i=>wob('au'+i,40+i,t,3,1.2));
}
function r4(t){
  wob('cb1',61,t,2,.8);wob('cb2',62,t,2,.8);
  [['okRing',0],['okRing2',.6]].forEach(([id,o])=>{const on=t>12.9;const u=(((t-12.9+o)%1.2)+1.2)%1.2/1.2;at(id,'r',(RH[4]+u*48).toFixed(1));at(id,'opacity',on?(1-u)*.95:0)});
}
function ringG(t){return 1.45*t+2.6*(t<16.9?0:t<18.4?(t-16.9)**2/3:.75+(t-18.4))}
function r5(t){
  const RATE=3.3,G=ringG(t),jmax=Math.floor(t*RATE);
  for(let k=0;k<NR;k++){const j=jmax-(NR-1-k);const el=I('rg'+k);if(j<0){el.setAttribute('r',0);continue}
    const rr=10*Math.exp(G-ringG(j/RATE));el.setAttribute('r',Math.min(rr,2600).toFixed(1));el.setAttribute('fill',j/RATE>17.5?(j%2?LIME:'#B8E000'):PAL[((j%5)+5)%5])}
  for(let m=0;m<NI;m++){const tb=13.6+m*.31,el=I('ic'+m),a=t-tb;if(a<0){el.style.display='none';continue}
    const d=40*Math.exp(1.3*a),sc=.1*Math.exp(1.3*a),th=m*2.4;if(d>2200){el.style.display='none';continue}
    el.style.display='';tr(el,`translate(${(Math.cos(th)*d).toFixed(1)} ${(Math.sin(th)*d).toFixed(1)}) rotate(${(m*40+a*70*(m%2?1:-1)).toFixed(1)}) scale(${sc.toFixed(3)})`)}
  const lr=t<18.15?0:14*Math.exp(8.5*(t-18.15));at('limeC','r',Math.min(lr,2600).toFixed(1));
}
const RW=[r0,r1,r2,r3,r4,r5];
function caption(id,t,a,hl,ex,stg=.09){const el=I(id);const on=t>=a-.05&&t<ex+.7;el.style.display=on?'':'none';if(!on)return;reveal(el,t,a,stg,.5);hlp(el,E.outCubic(P(t,hl,.45)));exitWords(el,t,ex)}
function renderEnd(t){
  const s=18.72,on=t>=s;I('endL').style.display=on?'':'none';if(!on)return;
  I('logo').style.opacity=t>=s+.1?1:0;renderLogoAnim('ccLg',t,s+.12);
  const tg=P(t,20.15,.45);I('tagline').style.opacity=tg;I('tagline').style.transform=`translateY(${(1-E.outCubic(tg))*30}px)`;
  [[160,400,-12],[920,430,10],[150,1560,8],[910,1520,-8],[540,1760,0]].forEach(([x,y,r],i)=>{const p=E.outBack(P(t,20.5+i*.12,.35));const b=boil(80+i,t,4);
    tr('ed'+i,`translate(${(x+b.x).toFixed(1)} ${(y+b.y).toFixed(1)}) rotate(${r+Math.sin(t*1.3+i)*6}) scale(${Math.max(.001,p).toFixed(3)})`)});
}
function drawWorlds(t){
  const c=cam(t),L0=lam(c);
  for(let i=0;i<=5;i++){const s=Math.exp(L0-LAM[i]),el=I('w'+i);
    let vis=i<5?RH[i]*s<1130:true;if(i>0)vis=vis&&RH[i-1]*Math.exp(L0-LAM[i-1])>.6;
    el.style.display=vis?'':'none';if(vis){tr(el,`translate(540 960) scale(${s.toPrecision(6)})`);RW[i](t)}}
}
async function renderFrame(t){
  const cover=t<THUMB;const T=cover?16.95:t;
  drawWorlds(T);
  ['c0','c1','c2','c3','c4','c5'].forEach(id=>I(id).style.display='none');
  if(!cover){
    caption('c0',t,.75,2.05,2.95);caption('c1',t,VO[1],VO[1]+.3,5.55);caption('c2',t,VO[2],VO[2]+.3,8.15);
    caption('c3',t,VO[3],VO[3]+.35,10.85);caption('c4',t,VO[4],VO[4]+.85,13.95);caption('c5',t,15.95,17.3,18.4);
  }
  if(cover)I('endL').style.display='none';else renderEnd(t);
  I('cover').style.display=cover?'':'none';
  $('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();await renderFrame(0);return true})();
if(location.hash.startsWith('#play'))window.ready.then(()=>{const t0=performance.now();const loop=()=>{renderFrame(((performance.now()-t0)/1000)%DURATION);requestAnimationFrame(loop)};loop()});
