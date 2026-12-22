// ===================== everything after the hook =====================
const TI=L.map(l=>l.a);
const [,,,,s4,s5,s6,s7,s8,s9,s10,s11,s12,s13,s14]=TI;
const CN=15.52,CT2=31.72,CB=s8-.12,CT3=s9-.12,CR=s11-.12,CV=s12-.14,CN2=s13-.12,CT4=s14-.14;
// [time, world, colour of the light burst on the cut]
const CUTL=[[CUT1,'P','255,214,150'],[CN,'N','255,60,60'],[CT2,'T','255,90,80'],[CB,'B','255,170,90'],[CT3,'T','255,240,215'],[CR,'R','120,150,255'],[CV,'V','255,214,150'],[CN2,'N','209,253,4'],[CT4,'T','255,214,150']];
const punch=t=>{let k=1;for(const [c] of CUTL){if(t>=c)k*=1+.22*Math.exp(-(t-c)/.1);else k*=1+.2*ease.i3((t-c+.22)/.22)}return k};
const hand=(c,t,s,a=1)=>[c[0]+fbm(t*.4,s)*8*a,c[1]+fbm(t*.37,s+1)*8*a,c[2]*punch(t),c[3]+fbm(t*.3,s+2)*.35*a];
const mkCap=(id,lines,fs=92)=>capBlock(id,lines,`left:70px;top:250px;font-size:${fs}px;z-index:20;display:none`,'cap light');
function showCap(id,t,a,b,h){const c=I(id),on=t>=a&&t<b;c.style.display=on?'block':'none';if(!on)return;reveal(c,t,a,.05,.4);hlp(c,ease.o3((t-h)/.32));c.style.opacity=(1-ease.io3((t-b+.2)/.2)).toFixed(3)}

// ---------------------------------------------------------------- N: the neon alley
const SX=[540,1700,2860,4020,5180,6560],SY=900;
const NEON=[
  {id:'fav',c:'#FF4FA0',x:SX[0],svg:`<text y="-20" text-anchor="middle" font-family="Hand" font-weight="700" font-size="210">kata</text><text y="170" text-anchor="middle" font-family="Hand" font-weight="700" font-size="240">favorit</text>`},
  {id:'hrt',c:'#FF8A5A',x:SX[0],svg:`<path d="M0,420 C-150,320 -130,240 -65,240 C-25,240 -5,265 0,290 C5,265 25,240 65,240 C130,240 150,320 0,420Z" fill="none" stroke-width="13"/>`},
  {id:'tol',c:'#4FD6FF',x:SX[1],svg:`<text y="190" text-anchor="middle" font-family="Hand" font-weight="700" font-size="290">tolong</text><g fill="none" stroke-width="12" transform="translate(0 -170)"><circle r="120"/><circle r="56"/><path d="M-85,-85 L-40,-40 M85,-85 L40,-40 M-85,85 L-40,40 M85,85 L40,40"/></g>`},
  {id:'kel',c:'#FFC23A',x:SX[2],svg:`<text y="190" text-anchor="middle" font-family="Hand" font-weight="700" font-size="250">keluarga</text><g fill="none" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" transform="translate(0 -170)"><path d="M-150,-10 L0,-130 L150,-10 M-115,-35 L-115,110 L115,110 L115,-35"/><circle cx="-45" cy="10" r="22"/><circle cx="45" cy="10" r="22"/><circle cy="44" r="15"/><path d="M-80,108 C-80,40 -14,40 -14,84 M80,108 C80,40 14,40 14,84"/></g>`},
  {id:'tuh',c:'#C58BFF',x:SX[3],svg:`<text y="190" text-anchor="middle" font-family="Hand" font-weight="700" font-size="205">demi Tuhan</text><g fill="none" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" transform="translate(0 -170)"><path d="M0,-130 C12,-30 30,-12 130,0 C30,12 12,30 0,130 C-12,30 -30,12 -130,0 C-30,-12 -12,-30 0,-130Z"/><path d="M125,-110 l0,50 M100,-85 l50,0 M-120,75 l0,40 M-140,95 l40,0"/></g>`},
  {id:'jan',c:'#FF3B30',x:SX[4],svg:`<text y="130" text-anchor="middle" font-family="Hand" font-weight="700" font-size="430">janji</text><path d="M-330,230 C-160,190 160,190 340,222" fill="none" stroke-width="15" stroke-linecap="round"/>`},
];
function neonG(n){const g=(w,ex='')=>`<g fill="${w}" stroke="${w}" stroke-width="0" ${ex}>${n.svg.replace(/<text /g,'<text stroke="none" ')}</g>`;
  return `<g transform="translate(${n.x} ${SY})">${n.id==='jan'?'':`<g opacity=".85">${g('#4A3A48')}</g>`}
    <g id="n_${n.id}" opacity="0"><g filter="url(#nb1)" opacity=".95">${g(n.c)}</g><g filter="url(#nb2)">${g(n.c)}</g>${g(n.c)}<g filter="url(#nb3)">${g('#FFF8F4')}</g></g></g>`}
function buildNeon(){
  CUR_W='N';
  const R=mulberry(5);let br='';
  for(let r=0;r<34;r++)for(let c=0;c<10;c++)br+=`<rect x="${c*110+(r%2?-55:0)}" y="${r*48}" width="104" height="42" rx="3" fill="${['#D0A9B4','#BE98A4','#DDB8C2','#AE8A96'][Math.floor(R()*4)]}"/>`;
  layer('nWall',1.12,svgWrap(`<rect x="-1500" y="-1500" width="9900" height="2930" fill="#6A5260"/><rect x="-1500" y="-1500" width="9900" height="2930" fill="url(#brk)"/>
    ${SX.slice(0,5).map((x,k)=>`<path d="M${x-420+k*30},-1500 L${x-420+k*30},1430" stroke="#3A2C38" stroke-width="22"/><path d="M${x-426+k*30},-1500 L${x-426+k*30},1430" stroke="#8A7482" stroke-width="4"/>`).join('')}`,
    `<pattern id="brk" width="990" height="1632" patternUnits="userSpaceOnUse">${br}</pattern>`),{z:1});
  const F=`<filter id="nb1" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="34"/></filter><filter id="nb2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter><filter id="nb3" x="-10%" y="-10%" width="120%" height="120%"><feMorphology operator="erode" radius="2.6"/><feGaussianBlur stdDeviation="1.2"/></filter>`;
  // wet street: the signs are mirrored in it
  layer('nFloor',1.0,svgWrap(`<rect x="-1500" y="1395" width="9900" height="2400" fill="url(#wet)"/>
    ${NEON.map(n=>`<g id="nr_${n.id}" opacity="0" transform="translate(${n.x} 1735) scale(1 -.7)" filter="url(#wetB)"><g fill="${n.c}" stroke="${n.c}" stroke-width="0">${n.svg.replace(/<text /g,'<text stroke="none" ')}</g></g>`).join('')}
    <g id="nr_logo" opacity="0"><ellipse cx="${SX[5]}" cy="1690" rx="620" ry="300" fill="url(#lgR)"/></g>
    ${Array.from({length:60},(_,k)=>{const q=mulberry(k*9+2);return `<path d="M${(-600+q()*8200).toFixed(0)},${(1420+q()*700).toFixed(0)} l${(80+q()*260).toFixed(0)},0" stroke="#FFF" stroke-width="3" opacity="${(.03+q()*.08).toFixed(2)}"/>`}).join('')}`,
    `<radialGradient id="lgR"><stop offset="0" stop-color="${LIME}" stop-opacity=".5"/><stop offset="1" stop-color="${LIME}" stop-opacity="0"/></radialGradient><linearGradient id="wet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E0B18"/><stop offset="1" stop-color="#1A1528"/></linearGradient><filter id="wetB" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12 20"/></filter>`),{z:2});
  layer('nLight',1.0,`<div id="lmapN" style="position:absolute;left:-1500px;top:-1500px;width:9900px;height:2900px"></div>`,{blend:'multiply',z:3});
  layer('nSign',1.0,svgWrap(NEON.map(neonG).join('')+
    `<g id="nQ" transform="translate(${SX[4]} ${SY-330})" opacity="0">${[0,1,2,3,4].map(k=>`<g transform="translate(${(k-2)*132} 0)"><path d="M-46,56 L46,56" stroke="#FFE9E4" stroke-width="11" stroke-linecap="round"/><text y="34" text-anchor="middle" font-family="Hand" font-weight="700" font-size="120" fill="#FFE9E4" id="nq${k}">?</text></g>`).join('')}</g>
    ${Array.from({length:40},(_,k)=>`<circle id="spk${k}" r="5" fill="#FFE2B0" opacity="0"/>`).join('')}`,F)
    +`<div id="nLogo" style="position:absolute;left:${SX[5]-330}px;top:${SY-420}px;width:660px;opacity:.18">${logoSVG(660)}</div>
      <div id="nPill" style="position:absolute;left:${SX[5]-230}px;top:${SY+190}px;width:460px;height:128px;border-radius:64px;box-sizing:border-box;border:9px solid ${LIME};color:${LIME};text-align:center;font:800 66px/108px Arch;opacity:0">+ Ikuti</div>`,{z:4});
  layer('nHaze',.85,svgWrap(Array.from({length:12},(_,k)=>`<ellipse id="hz${k}" cx="${k*620-100}" cy="${1350+(k%3)*130}" rx="520" ry="150" fill="#B8A8D8" opacity=".12"/>`).join('')),{blur:40,blend:'screen',z:5});
  layer('nFg',.5,svgWrap(`${SX.slice(0,5).map((x,k)=>`<path d="M${540+(x-540)*2+900},-1500 C${540+(x-540)*2+870},300 ${540+(x-540)*2+960},1200 ${540+(x-540)*2+900},3400" stroke="#07050C" stroke-width="90" fill="none"/>`).join('')}`),{blur:22,z:6});
  CUR_W='T';
}
// a neon tube striking: stutters, then holds with a faint hum
function strike(t,a,len=.5){if(t<a)return 0;const u=t-a;if(u<len){const k=Math.floor(u*26);return hash(k*3.7+a)>.55-.5*u/len?.55+.45*hash(k+a):.05}return .94+.06*vnoise(t*17,a)}
const ON={fav:17.32,hrt:19.02,tol:21.32,kel:23.3,tuh:25.0,jan:s6+.02};
const NCAM=[[CN,540,820,1.25,-2],[17.2,540,900,1.0,0,1.5,ease.o3],[20.2,540,960,1.1,1,2.8,x=>x],[21.2,SX[1],880,1.22,-2,.85],[22.3,SX[1]+20,870,1.32,-1.2,1.05,x=>x],[23.15,SX[2],880,1.18,2,.8],[24.1,SX[2]+20,870,1.27,1.2,.9,x=>x],[24.9,SX[3],880,1.08,-1.6,.8],[26.2,SX[3]+20,870,1.14,-.8,1.2,x=>x],[27.3,SX[4],820,1.0,0,1.05],[30.4,SX[4],760,1.22,1.5,3.0,x=>x],[30.62,SX[4],930,.92,0,.16,ease.o3],[CT2,SX[4],930,1.08,-1,1.1,x=>x],
  [CN2,SX[4]+60,900,1.0,-2,.01],[65.25,SX[5],900,1.0,0,.75],[CT4,SX[5],880,1.14,.6,2.9,x=>x]];
const hexA=(h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a.toFixed(3)})`;
function renderNeon(t){
  const late=t>=CN2-.1,C=hand(camAt(NCAM,t),t,61);
  const kick=Math.exp(-(t-ON.jan)/.12)*(t>ON.jan?1:0);C[0]+=Math.sin(t*90)*16*kick;C[1]+=Math.cos(t*77)*12*kick;
  applyCam(...C,'N');
  const lm=[],O=1500;
  for(const n of NEON){let v=strike(t,ON[n.id],n.id==='jan'?.16:.45);
    if(n.id==='jan'){if(t<ON.jan)v=(t>27.6&&hash(Math.floor(t*14))>.9)?.07:0;if(late)v=.55*(1-ease.io3((t-64.6)/.25))*(hash(Math.floor(t*20))>.35?1:.2)}
    else if(t>s5+.1&&!late)v*=.8;
    at('n_'+n.id,'opacity',v.toFixed(3));at('nr_'+n.id,'opacity',(v*.8).toFixed(3));
    if(v>.01){const big=n.id==='jan'?1.75:1;lm.push(`radial-gradient(ellipse ${620*big}px ${680*big}px at ${O+n.x}px ${O+SY+(n.id==='hrt'?330:0)}px,${hexA(n.c,v*(n.id==='hrt'?.5:1))},${hexA(n.c,v*.35)} 45%,${hexA(n.c,0)} 100%)`)}}
  // the payoff sign for the follow ask: our own name in lime
  const lg=strike(t,65.0,.35),tapT=67.45,pl=strike(t,65.95,.25),dn=t>=tapT;
  I('nLogo').style.opacity=(.16+.84*lg).toFixed(3);I('nLogo').style.filter=lg>.2?`drop-shadow(0 0 ${(26*lg).toFixed(0)}px rgba(209,253,4,.65))`:'brightness(.35)';at('nr_logo','opacity',lg.toFixed(3));
  if(lg>.01)lm.push(`radial-gradient(ellipse 900px 950px at ${O+SX[5]}px ${O+SY}px,rgba(225,255,90,${lg.toFixed(3)}),rgba(190,230,40,${(lg*.6).toFixed(3)}) 45%,rgba(120,160,0,0) 100%)`);
  const p=I('nPill');p.style.opacity=pl.toFixed(3);p.textContent=dn?'✓ Diikuti':'+ Ikuti';p.style.background=dn?LIME:'rgba(20,24,6,.75)';p.style.color=dn?INK:LIME;
  p.style.boxShadow=`0 0 ${dn?90:46}px rgba(209,253,4,${dn?.85:.5}),inset 0 0 24px rgba(209,253,4,.35)`;p.style.transform=`scale(${(1-.1*Math.sin(Math.PI*sat((t-tapT+.09)/.18))+.12*Math.sin(Math.PI*sat((t-tapT-.05)/.3))).toFixed(3)})`;
  lm.push('#2B2440');I('lmapN').style.background=lm.join(',');
  // five blanks: the clue
  const q=(t>27.5&&t<ON.jan)?1:0;at('nQ','opacity',q);for(let k=0;k<5;k++)at('nq'+k,'opacity',(sat((t-27.6-k*.13)/.12)*(.75+.25*Math.sin(t*6+k))).toFixed(3));
  for(let k=0;k<40;k++){const R=mulberry(k*7+1),u=t-ON.jan-R()*.12,a=R()*Math.PI*2,v=300+R()*700;const on=u>0&&u<.95;at('spk'+k,'opacity',on?(1-u/.95).toFixed(3):0);
    if(on){at('spk'+k,'cx',(SX[4]+Math.cos(a)*(150+v*u)).toFixed(1));at('spk'+k,'cy',(SY+Math.sin(a)*v*u*.7+900*u*u).toFixed(1))}}
  for(let k=0;k<12;k++)tr('hz'+k,`translate(${(Math.sin(t*.25+k)*140).toFixed(1)} ${(Math.cos(t*.2+k*2)*30).toFixed(1)})`);
  showCap('cN5',t,s5+.05,s6-.05,28.95);showCap('cN6',t,s6+.35,CT2,s6+.6);
}

// ---------------------------------------------------------------- silhouettes (rim-lit, never front-lit)
const sil=(id,col,rim,o={})=>`<g id="${id}"><g id="${id}l1" ><path d="M-20,-150 L4,-150 L2,-8 L22,0 L-20,0Z" fill="${col}"/></g><g id="${id}l2"><path d="M-6,-150 L22,-150 L20,-8 L40,0 L0,0Z" fill="${col}"/></g>
  <path d="M-34,-140 C-44,-210 -42,-270 -22,-284 C-6,-292 14,-292 26,-284 C44,-270 42,-206 32,-140Z" fill="${col}"/><g id="${id}arm"><path d="M-6,-272 C10,-280 26,-268 26,-248 L30,-176 C30,-160 10,-160 8,-176Z" fill="${col}"/></g>
  <rect x="-9" y="-304" width="20" height="30" fill="${col}"/><ellipse cx="3" cy="-330" rx="30" ry="35" fill="${col}"/>
  ${o.hair?`<path d="M-32,-338 C-38,-384 40,-386 36,-332 C30,-346 18,-352 8,-350 C-8,-346 -10,-310 -14,-268 C-40,-262 -46,-290 -32,-338Z" fill="${col}"/>`:`<path d="M-30,-334 C-34,-376 38,-380 34,-338 C20,-352 -6,-352 -30,-334Z" fill="${col}"/>`}
  <path d="M${o.flip?-32:33},-338 C${o.flip?-34:36},-318 ${o.flip?-24:26},-300 ${o.flip?-12:16},-296 M${o.flip?-30:34},-270 C${o.flip?-44:42},-240 ${o.flip?-42:40},-190 ${o.flip?-36:35},-144" stroke="${rim}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
const walk=(id,ph,a)=>{tr(id+'l1',`rotate(${(Math.sin(ph)*a).toFixed(2)} -8 -150)`);tr(id+'l2',`rotate(${(-Math.sin(ph)*a).toFixed(2)} 8 -150)`);tr(id+'arm',`rotate(${(-Math.sin(ph)*a*.7).toFixed(2)} 10 -266)`)};

// ---------------------------------------------------------------- B: the bridge
const PL=[['gajian',36.75],['transfer',37.55],['lunas',38.4]];
function buildBridge(){
  CUR_W='B';
  const ridge=(y,a,n,sd,c)=>{const R=mulberry(sd);let d=`M-1600,3000 L-1600,${y}`;for(let k=0;k<=n;k++)d+=` L${(-1600+k*4300/n).toFixed(0)},${(y-R()*a).toFixed(0)}`;return `<path d="${d} L2700,3000Z" fill="${c}"/>`};
  layer('bSky',5,svgWrap(`<rect x="-2500" y="-2500" width="6100" height="7000" fill="url(#dusk)"/><circle cx="560" cy="1010" r="620" fill="url(#sunG)"/><circle cx="560" cy="1010" r="205" fill="#FFF0C2"/>
    ${[[100,560,300],[820,470,360],[420,720,420],[980,800,260]].map(([x,y,w],k)=>`<g id="cl${k}"><ellipse cx="${x}" cy="${y}" rx="${w}" ry="26" fill="#FFB98A" opacity=".55"/><ellipse cx="${x+60}" cy="${y+22}" rx="${w*.7}" ry="16" fill="#FF8A78" opacity=".5"/></g>`).join('')}`,
    `<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#2A2360"/><stop offset=".43" stop-color="#8A3F7E"/><stop offset=".5" stop-color="#F2714E"/><stop offset=".56" stop-color="#FFC06A"/><stop offset="1" stop-color="#FFD88A"/></linearGradient><radialGradient id="sunG"><stop offset=".25" stop-color="#FFE9A8" stop-opacity=".9"/><stop offset="1" stop-color="#FF9A5A" stop-opacity="0"/></radialGradient>`),{z:1});
  layer('bM1',3.4,svgWrap(ridge(1260,300,16,4,'#B0567A')),{blur:3,z:2});
  layer('bM2',2.3,svgWrap(ridge(1420,330,14,9,'#73376A')+`<rect x="-1600" y="1380" width="4300" height="500" fill="url(#mst)"/>`,`<linearGradient id="mst" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB07A" stop-opacity="0"/><stop offset="1" stop-color="#FFB07A" stop-opacity=".7"/></linearGradient>`),{blur:1.5,z:3});
  layer('bMain',1.0,svgWrap(`
    <path d="M-1200,1220 L150,1220 L214,1236 L196,1330 L226,1480 L170,1700 L190,3200 L-1200,3200Z" fill="#241634"/><path d="M-1200,1220 L150,1220 L214,1236" stroke="#FFB36A" stroke-width="7" fill="none"/>
    <path d="M2300,1220 L930,1220 L866,1236 L886,1340 L852,1500 L912,1720 L890,3200 L2300,3200Z" fill="#241634"/><path d="M2300,1220 L930,1220 L866,1236" stroke="#FFB36A" stroke-width="7" fill="none"/>
    ${[[-60,1220],[40,1220],[1040,1220],[1130,1220]].map(([x,y])=>`<path d="M${x},${y} q-8,-40 -20,-52 M${x+8},${y} q0,-46 6,-66 M${x+16},${y} q10,-34 24,-44" stroke="#241634" stroke-width="6" fill="none"/>`).join('')}
    ${PL.map(([w],k)=>`<g id="plk${k}" opacity="0"><rect x="-109" y="0" width="218" height="66" rx="6" fill="#F4C98A"/><rect x="-109" y="0" width="218" height="9" rx="4" fill="#FFF0CC"/><rect x="-109" y="54" width="218" height="12" rx="4" fill="#A86A3E"/><text y="47" text-anchor="middle" font-family="Arch" font-weight="800" font-size="46" fill="#3A1F10">${w}</text></g>`).join('')}
    <g id="bA">${sil('bAs','#1C1028','#FFC27A')}</g><g id="bL" transform="translate(985 1220) scale(-1 1)">${sil('bLs','#1C1028','#FFC27A')}</g>
    <g id="bln" opacity="0"><path d="M0,190 C-14,260 14,300 0,370" stroke="#FFD9B0" stroke-width="4" fill="none"/><g id="blnB"><path d="M0,190 C-170,110 -190,-20 -170,-80 C-140,-190 140,-190 170,-80 C190,-20 170,110 0,190Z" fill="url(#bal)"/><path d="M-16,190 L16,190 L0,170Z" fill="#8A1A14"/><ellipse cx="-78" cy="-92" rx="34" ry="52" fill="#FFF" opacity=".5" transform="rotate(28 -78 -92)"/><text y="30" text-anchor="middle" font-family="ArchBlack" font-size="82" fill="#FFF6EA">JANJI</text></g></g>
    ${Array.from({length:18},(_,k)=>`<path id="shr${k}" d="M-20,-8 L14,-16 L22,10 L-10,18Z" fill="#E8432E" opacity="0"/>`).join('')}`,
    `<radialGradient id="bal" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#FF8A6A"/><stop offset=".5" stop-color="#E8432E"/><stop offset="1" stop-color="#8A1A14"/></radialGradient>`),{z:4});
  layer('bGlow',1.6,svgWrap(`<circle cx="560" cy="1000" r="900" fill="url(#bgG)"/>`,`<radialGradient id="bgG"><stop offset="0" stop-color="#FFC27A" stop-opacity=".5"/><stop offset="1" stop-color="#FF7A4A" stop-opacity="0"/></radialGradient>`),{blend:'screen',z:5});
  layer('bCold',1,`<div id="cold" style="position:absolute;left:-1500px;top:-1500px;width:4100px;height:5000px;background:#4A5A9A;opacity:0"></div>`,{blend:'multiply',z:6});
  layer('bFg',.5,svgWrap(Array.from({length:14},(_,k)=>`<path id="gr${k}" d="M${-500+k*170},2500 q${20+k%3*20},-330 ${-30+(k%5)*24},-${470+(k%4)*70}" stroke="#120A1C" stroke-width="34" fill="none" stroke-linecap="round"/>`).join('')),{blur:16,z:7});
  CUR_W='T';
}
const BCAM=[[CB,470,1080,1.3,-1.5],[36.7,545,1050,.93,0,.9],[39.3,565,1040,1.0,.6,2.5,x=>x],[40.3,270,850,1.12,-1.4,.8],[41.3,270,800,1.2,.5,1.0,x=>x],[CT3,540,1060,1.12,0,.4]];
const T_POP=41.38;
function renderBridge(t){
  applyCam(...hand(camAt(BCAM,t),t,71),'B');
  for(let k=0;k<4;k++)tr('cl'+k,`translate(${(t*6*(k%2?1:-1)).toFixed(1)} 0)`);
  const drop=39.62;
  PL.forEach(([,a],k)=>{const p=spring(t-a,15,.48),q=ease.o3((t-a)/.22),u=Math.max(0,t-drop-k*.07);const x=325+k*215;
    at('plk'+k,'opacity',t<a?0:1);tr('plk'+k,`translate(${x} ${(1220-(1-q)*620+(p-1)*-26*(q>=1?1:0)+1500*u*u).toFixed(1)}) rotate(${((1-q)*(k%2?50:-50)+u*(k%2?70:-90)).toFixed(1)})`)});
  // first borrower lays a plan and walks over; the second only has a balloon
  const w=ease.io3((t-38.45)/1.05),two=t>=drop+.12;
  const ax=two?lerp_(-160,130,ease.o3((t-drop-.12)/.5)):lerp_(110,800,w);
  I('bA').setAttribute('transform',`translate(${ax.toFixed(1)} ${(1220-Math.abs(Math.sin(w*22))*7*(two?0:1)).toFixed(1)})`);walk('bAs',two?(t-drop)*20:w*22,(two?(t<drop+.6?22:0):(w>0&&w<1?26:0)));
  if(two)tr('bAsarm',`rotate(${(-150*ease.o3((t-40.1)/.3)).toFixed(1)} 10 -266)`);
  tr('bLsarm',`rotate(${(-120*ease.o3((t-38.9)/.3)*(1-ease.io3((t-39.6)/.3))+Math.sin(t*16)*9*(t>39&&t<39.6?1:0)).toFixed(1)} 10 -266)`);
  const inf=spring(t-40.2,9,.5),pop=t>=T_POP;at('bln','opacity',t>40.2&&!pop?1:0);
  tr('bln',`translate(${(175+Math.sin(t*2)*10).toFixed(1)} ${(575-(t-40.2)*24).toFixed(1)}) rotate(${(Math.sin(t*2.4)*4).toFixed(2)})`);tr('blnB',`translate(0 190) scale(${(Math.max(.02,inf)*(1+.12*ease.i3((t-41.0)/.38))).toFixed(3)}) translate(0 -190)`);
  for(let k=0;k<18;k++){const R=mulberry(k*5+3),u=t-T_POP,a=R()*6.28,v=300+R()*620;at('shr'+k,'opacity',u>0&&u<1?1-u:0);if(u>0)tr('shr'+k,`translate(${(180+Math.cos(a)*v*u).toFixed(1)} ${(520+Math.sin(a)*v*u+700*u*u).toFixed(1)}) rotate(${(u*600*(R()-.5)).toFixed(0)}) scale(${(1+R()*1.5).toFixed(2)})`)}
  I('cold').style.opacity=(.72*ease.io3((t-39.5)/.6)).toFixed(3);
  for(let k=0;k<14;k++)tr('gr'+k,`rotate(${(Math.sin(t*1.3+k*.6)*3).toFixed(2)} ${-500+k*170} 2500)`);
  showCap('cB1',t,s8+.25,39.55,37.0);showCap('cB2',t,39.7,CT3,40.75);
}

// ---------------------------------------------------------------- T again: the phone flips and becomes yours
const chars=s=>s.split(' ').map(w=>`<span style="white-space:nowrap">${[...w].map(c=>`<span class="fc" style="display:inline-block">${c}</span>`).join('')}</span>`).join(' ');
const NB={old:'Aku janji minggu depan aku balikin',n1:'Aku gajian tanggal 25.',n2:'Hari itu juga aku transfer.'};
function buildMine(){
  const scr=I('phB').firstElementChild;scr.id='scrA';
  const b=(id,top,html,mine=1,w=590)=>`<div id="${id}" style="position:absolute;${mine?'right:30px':'left:30px'};top:${top}px;max-width:${w}px;padding:26px 32px;box-sizing:border-box;border-radius:${mine?'42px 14px 42px 42px':'14px 42px 42px 42px'};background:${mine?LIME:CREAM};transform-origin:${mine?'100%':'0'} 0;font:600 47px/1.3 Int;color:${INK};letter-spacing:-.01em;box-shadow:0 12px 26px rgba(0,0,0,.35)">${html}</div>`;
  const d=document.createElement('div');d.id='scrB';d.style.cssText='position:absolute;inset:18px;border-radius:68px;overflow:hidden;background:#12232B;display:none';
  d.innerHTML=`<div style="position:absolute;inset:0;opacity:.09;background:repeating-linear-gradient(45deg,#FFF 0 3px,transparent 3px 46px),repeating-linear-gradient(-45deg,#FFF 0 3px,transparent 3px 46px)"></div>
    <div style="position:absolute;left:0;right:0;top:0;height:150px;background:#1D343E"><div style="position:absolute;left:40px;top:48px;width:80px;height:80px;border-radius:50%;background:#6AB0F2;font:400 42px/80px ArchBlack;text-align:center;color:#10243A">R</div><div style="position:absolute;left:142px;top:52px;font:700 38px/1 Int;color:#FFF">Raka</div><div id="mSt" style="position:absolute;left:142px;top:98px;font:500 25px/1 Int;color:#8FD0B0">online</div></div>`
    +b('m1',184,'Bro, boleh pinjem 500rb? Motorku mogok, harus masuk bengkel.')+b('m2',500,chars(NB.old))+b('m3',500,`<span id="m3t"></span>`)+b('m4',628,`<span id="m4t"></span>`,1,660)+b('m5',760,'Siap, kirim norek 👍',0,640);
  I('phB').appendChild(d);
  const back=document.createElement('div');back.id='phBack';back.style.cssText='position:absolute;inset:0;border-radius:84px;background:linear-gradient(130deg,#C8F01A,#8FB000);display:none';back.innerHTML=`<div style="position:absolute;left:46px;top:46px;width:220px;height:220px;border-radius:60px;background:#2A3308"><div style="position:absolute;left:26px;top:26px;width:76px;height:76px;border-radius:50%;background:#0A0C10;border:8px solid #55621C;box-sizing:border-box"></div><div style="position:absolute;right:26px;bottom:26px;width:76px;height:76px;border-radius:50%;background:#0A0C10;border:8px solid #55621C;box-sizing:border-box"></div></div>`;I('phB').appendChild(back);
  // typing row for the loop tail, and a tear-off calendar
  const ty=document.createElement('div');ty.id='typ';ty.style.cssText=`position:absolute;left:32px;top:192px;width:170px;height:92px;border-radius:14px 44px 44px 44px;background:${CREAM};display:none`;ty.innerHTML=[0,1,2].map(k=>`<div id="ty${k}" style="position:absolute;left:${40+k*36}px;top:37px;width:20px;height:20px;border-radius:50%;background:#7A7A72"></div>`).join('');scr.appendChild(ty);
  const c=document.createElement('div');c.id='cal';c.style.cssText='position:absolute;left:712px;top:425px;width:260px;height:290px;perspective:900px;display:none';
  const pg=n=>`<div style="position:absolute;left:0;right:0;top:0;height:290px;border-radius:22px;background:#FFFDF6;box-shadow:0 26px 50px rgba(0,0,0,.5)"><div style="height:70px;border-radius:22px 22px 0 0;background:${RED};color:#FFF;font:800 34px/70px Arch;text-align:center">GAJIAN</div><div style="font:400 160px/200px ArchBlack;text-align:center;color:${INK};letter-spacing:-.04em">${n}</div></div>`;
  c.innerHTML=[25,24,23,22].map(n=>`<div id="cp${n}" style="position:absolute;inset:0;transform-origin:50% 0;backface-visibility:hidden">${pg(n)}</div>`).join('');I('tPhone').appendChild(c);
}
function T2CAM(){const j=WPOS.janji;return [[CT2,j.x+20,j.y,2.5,2],[32.9,j.x+30,j.y+10,2.15,-1,1.1,ease.o3],[34.3,540,915,1.2,0,1.15],[35.7,540,905,1.25,-.5,1.4,x=>x],
  [CT3,540,1080,1.1,0,.01],[43.3,540,1040,.92,0,1.1],[45.9,540,985,1.04,-1,2.5,x=>x],[48.0,560,925,1.19,.6,.7],[50.9,556,905,1.25,0,2.8,x=>x],[52.5,545,965,1.08,-.6,.6],[CR,545,970,1.1,-.9,.5,x=>x],
  [CT4,540,1100,.86,2.5,.01],[69.3,540,1040,.98,.5,.9,ease.o3],[DUR,540,1010,1.14,-1.6,1.7]]}
let K2=null;
function renderChat2(t){
  K2=K2||T2CAM();const A=t<CT3,B=t>=CT3&&t<CR+.1,Z=t>=CT4-.01;
  const C=hand(camAt(K2,t),t,81,Z?1-ease.io3((t-69.6)/1.5):1);const bz=Z?Math.exp(-(t-s14)/.3)*(t>s14?1:0):0;C[0]+=Math.sin(t*95)*8*bz;applyCam(...C,'T');
  // flip the phone in real 3D: friend's side → back → your side
  let ry=0,side='A';if(B){const f=ease.io5((t-CT3-.18)/.95);ry=360*f;side=ry<90?'A':ry<270?'K':'B'}
  I('scrA').style.display=side==='A'?'':'none';I('scrB').style.display=side==='B'?'':'none';I('phBack').style.display=side==='K'?'':'none';I('phBack').style.transform='rotateY(180deg)';
  I('phB').style.transform=`perspective(2200px) rotateY(${ry.toFixed(2)}deg) scale(${(1-.13*Math.sin(Math.PI*ry/360)).toFixed(3)}) rotate(${(Math.sin(t*88)*1.3*bz).toFixed(3)}deg)`;
  // friend's bubble / typing dots
  I('bub').style.display=Z?'none':'';I('bub').style.transform='none';I('typ').style.display=Z&&t>s14+.3?'':'none';
  if(Z){I('typ').style.transform=`scale(${spring(t-s14-.3,16,.5).toFixed(3)})`;I('typ').style.transformOrigin='0 0';for(let k=0;k<3;k++)I('ty'+k).style.transform=`translateY(${(-10*Math.max(0,Math.sin(t*9-k*.9))).toFixed(1)}px)`}
  // rings: only "janji" now, the innocent ones fade
  TARGETS.forEach(k=>{const on=A&&k==='janji';at('r_'+k,'opacity',on?1:0);at('q_'+k,'opacity',0);if(k!=='janji')I('w_'+k).style.transform='none'});
  at('r_janji','stroke-dashoffset',(1-ease.io3((t-CT2-.08)/.32)).toFixed(4));
  I('jwrap').style.margin='0 .13em';const jw=I('w_janji'),pu=A?1+.12*Math.sin(Math.PI*sat((t-CT2-.05)/.45))+.05*Math.max(0,Math.sin((t-33)*5))*(t>33?1:0):1;jw.style.transform=`scale(${pu.toFixed(3)})`;jw.style.color=A?'#D8301C':INK;jw.style.textShadow=A?'0 0 22px rgba(255,80,50,.45)':'none';
  const O=1600,m=WPOS.janji,sw=Math.sin(t*1.1)*60,ls=[];
  if(A){const wd=ease.io3((t-33.2)/1.4);ls.push(`radial-gradient(ellipse ${lerp_(250,520,wd)}px ${lerp_(150,520,wd)}px at ${O+m.x}px ${O+m.y}px,rgba(255,250,235,1) 40%,rgba(255,220,190,0) 100%)`,'#4A3C64')}
  else{const warm=B?ease.io3((t-49.4)/.9):0;ls.push(`radial-gradient(ellipse 760px 980px at ${O+560}px ${O+960}px,rgba(255,${Math.round(lerp_(250,240,warm))},${Math.round(lerp_(245,205,warm))},${B?1:.8}),rgba(255,226,176,0) 85%)`,`radial-gradient(ellipse 900px 900px at ${(O+780+sw).toFixed(1)}px ${O+420}px,rgba(255,226,176,1),rgba(255,200,130,0) 78%)`,`rgb(${Math.round(150+50*warm)},${Math.round(132+34*warm)},${150})`)}
  I('lmap').style.background=ls.join(',');at('spotE','opacity',0);at('bulb','opacity',A?.2:1);
  for(let i=0;i<34;i++){const R=mulberry(i*23+5),x=R()*1200-60+Math.sin(t*.6+i)*30,y=300+((R()*1400-t*(14+R()*22))%1400+1400)%1400;at('mo'+i,'cx',x.toFixed(1));at('mo'+i,'cy',y.toFixed(1))}
  if(B){
    const X=47.95;                                     // the promise breaks apart, the plan types in
    const o=I('m2');o.style.transform=`scale(${t>X-.2?(1+.03*Math.sin(t*70)*sat((t-X+.2)/.2)*(t<X?1:0)).toFixed(3):1})`;o.style.background=t<X?LIME:hexA(LIME,1-sat((t-X)/.3));o.style.boxShadow='none';o.style.display=t<49.3?'':'none';
    $$('.fc',o).forEach((e,k)=>{const R=mulberry(k*19+4),u=Math.max(0,t-X-R()*.22);e.style.color=t>X-.2?'#D8301C':INK;e.style.transform=u?`translate(${((R()-.5)*420*u).toFixed(1)}px,${(-160*u+1500*u*u).toFixed(1)}px) rotate(${((R()-.5)*700*u).toFixed(0)}deg)`:'none';e.style.opacity=(1-sat((u-.6)/.3)).toFixed(2)});
    const ty=(id,s,a,d)=>{const n=Math.round(s.length*sat((t-a)/d)),e=I(id),p=e.parentElement;e.textContent=s.slice(0,Math.max(1,n));p.style.display=t<a?'none':'';p.style.transform=`scale(${spring(t-a+.08,18,.55).toFixed(3)})`};
    ty('m3t',NB.n1,49.5,.95);ty('m4t',NB.n2,51.1,.85);
    const r=I('m5');r.style.display=t<52.35?'none':'';r.style.transform=`scale(${spring(t-52.35,17,.42).toFixed(3)})`;I('mSt').textContent=t>51.9&&t<52.35?'sedang mengetik…':'online';
    const cal=I('cal'),cs=spring(t-49.3,13,.5);cal.style.display=t>49.3?'':'none';cal.style.transform=`translateY(${(Math.sin(t*2)*7).toFixed(1)}px) rotate(${(7+(1-cs)*30).toFixed(1)}deg) scale(${(.88*Math.max(.01,cs)).toFixed(3)})`;
    [22,23,24].forEach((n,k)=>{const q=ease.io3((t-49.72-k*.27)/.3);I('cp'+n).style.transform=`rotateX(${(q*115).toFixed(1)}deg)`;I('cp'+n).style.opacity=(1-sat((q-.75)/.25)).toFixed(2)});
    I('cp25').style.transform=`scale(${(1+.12*Math.sin(Math.PI*sat((t-50.6)/.35))).toFixed(3)})`;
  }else I('cal').style.display='none';
  showCap('cT7',t,33.75,CB,34.3);showCap('cT9',t,43.25,47.35,46.4);showCap('cT10',t,s10+.05,CR,48.9);
  // the opening caption is already back on the last frames, so the loop has no seam
  if(Z){const c=I('qCap'),a=DUR-.6;c.style.display=t>a?'block':'none';if(t>a){reveal(c,t,a,.03,.3);hlp(c,ease.o3((t-a-.12)/.28));c.style.opacity=1;c.style.transform='none'}}else I('qCap').style.display='none';
}

// ---------------------------------------------------------------- R: rain → sunrise
function buildRain(){
  CUR_W='R';
  const city=(sd,y,h,c,win)=>{const R=mulberry(sd);let o='';for(let x=-900;x<2100;){const w=110+R()*130,hh=h*(.5+R()*.6);o+=`<rect x="${x.toFixed(0)}" y="${(y-hh).toFixed(0)}" width="${(w+2).toFixed(0)}" height="${(hh+900).toFixed(0)}" fill="${c}"/>`;if(win)for(let a=20;a<w-30;a+=36)for(let b=26;b<hh-20;b+=50)if(R()<.4)o+=`<rect class="rw" x="${(x+a).toFixed(0)}" y="${(y-hh+b).toFixed(0)}" width="18" height="24" fill="#FFD27A" opacity="${(.35+R()*.6).toFixed(2)}"/>`;x+=w}return o};
  layer('rNight',6,`<div style="position:absolute;left:-1200px;top:-1200px;width:3500px;height:4400px;background:linear-gradient(#0C1030 20%,#232A66 52%,#4A3F86 66%)"></div>`,{z:1});
  layer('rDay',6,`<div id="rDayI" style="position:absolute;left:-1200px;top:-1200px;width:3500px;height:4400px;background:linear-gradient(#1F6FC4 24%,#5FB0EA 38%,#FFD3A0 53%,#FFF0C0 61%)"></div>`,{z:1});
  layer('rSun',5,svgWrap(`<g id="sunR"><circle r="560" fill="url(#srG)"/><circle r="150" fill="#FFF6D6"/></g>`,`<radialGradient id="srG"><stop offset=".2" stop-color="#FFE9A8" stop-opacity=".95"/><stop offset="1" stop-color="#FFB86A" stop-opacity="0"/></radialGradient>`),{z:2});
  layer('rC1',2.8,svgWrap(city(3,1300,560,'#3A3A78',0)),{blur:4,z:3});layer('rC2',1.8,svgWrap(city(8,1340,430,'#24245A',1)),{blur:1.6,z:4});
  layer('rTint',1.8,`<div id="rTi" style="position:absolute;left:-1200px;top:-1200px;width:3500px;height:4400px;background:linear-gradient(#8A5A50,#C87A50);opacity:0"></div>`,{blend:'screen',z:5});
  const sc=`<g id="scoo"><path id="beamS" d="M150,-120 L900,-250 L900,40Z" fill="url(#hd)"/><circle cx="-120" cy="-42" r="42" fill="#14102A"/><circle cx="130" cy="-42" r="42" fill="#14102A"/><circle cx="-120" cy="-42" r="17" fill="#8A86A8"/><circle cx="130" cy="-42" r="17" fill="#8A86A8"/>
    <path d="M-170,-70 C-176,-130 -110,-150 -40,-140 L-20,-84 L40,-84 C66,-90 76,-150 84,-216 L112,-216 C116,-150 136,-104 164,-84 L150,-66 L100,-60 L60,-44 L-60,-44 C-90,-96 -140,-90 -170,-70Z" fill="${LIME}"/><path d="M-168,-146 C-120,-168 -50,-166 -22,-150 L-30,-134 L-160,-130Z" fill="#14102A"/><path d="M74,-216 L104,-250 M96,-216 L62,-236" stroke="#14102A" stroke-width="11" stroke-linecap="round"/><circle cx="118" cy="-170" r="17" fill="#FFF6D6"/>
    <g transform="translate(-52 0)"><path d="M-34,-150 C-44,-230 -34,-280 0,-292 C34,-292 44,-262 40,-210 L36,-150Z" fill="#1B1638"/><path d="M14,-268 C60,-252 90,-236 128,-240" stroke="#1B1638" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M0,-152 L76,-138 L66,-62 L100,-60" stroke="#1B1638" stroke-width="32" stroke-linejoin="round" stroke-linecap="round" fill="none"/><ellipse cx="14" cy="-338" rx="42" ry="42" fill="#F2F0E6"/><path d="M26,-354 L57,-346 C58,-330 54,-318 40,-314 L24,-320Z" fill="#1B1638"/><path d="M-26,-350 C-20,-388 44,-386 52,-352" stroke="${RED}" stroke-width="9" fill="none"/></g></g>`;
  layer('rMain',1.0,svgWrap(`<rect x="-1200" y="1330" width="3500" height="1900" fill="url(#road)"/><rect x="-1200" y="1322" width="3500" height="16" fill="#8A86B8"/>
    <rect id="rDayR" x="-1200" y="1338" width="3500" height="1900" fill="#E8A888" opacity="0"/>${Array.from({length:16},(_,k)=>`<ellipse id="rip${k}" fill="none" stroke="#C8D6FF" stroke-width="3" opacity="0"/>`).join('')}
    <g id="rfl" opacity=".55"><path d="M235,1345 L345,1345 L430,2100 L150,2100Z" fill="url(#lmR)"/></g>
    ${Array.from({length:9},(_,k)=>`<rect x="${-900+k*340}" y="1610" width="190" height="16" rx="8" fill="#D8D4F0" opacity=".45"/>`).join('')}
    <g transform="translate(290 1330)"><path id="cone2" d="M-26,-690 L26,-690 L330,10 L-330,10Z" fill="url(#lmC)"/><path d="M-8,0 L-8,-700 L8,-700 L8,0Z" fill="#120E26"/><path d="M-60,-716 L60,-716 L34,-690 L-34,-690Z" fill="#120E26"/><ellipse id="lampB" cy="-688" rx="32" ry="10" fill="#FFF1C0"/></g>
    <g id="rG" transform="translate(690 1335)"><g transform="scale(1.12)">${sil('rGs','#15102C','#FFD79A',{hair:1,flip:1})}</g></g><g id="rM" transform="translate(400 1335)"><g transform="scale(1.16)">${sil('rMs','#15102C','#FFD79A',{flip:1})}</g></g>${sc}`,
    `<linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A3870"/><stop offset=".4" stop-color="#1C1A40"/></linearGradient><linearGradient id="lmC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".75"/><stop offset="1" stop-color="#FFE9A8" stop-opacity=".05"/></linearGradient><linearGradient id="lmR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE0A0" stop-opacity=".7"/><stop offset="1" stop-color="#FFE0A0" stop-opacity="0"/></linearGradient><linearGradient id="hd" x1="0" x2="1"><stop offset="0" stop-color="#FFF3C4" stop-opacity=".8"/><stop offset="1" stop-color="#FFF3C4" stop-opacity="0"/></linearGradient>`)
    +`<div id="rB1" class="rb" style="left:90px;top:690px;width:620px;background:#C9C6DA;color:#3A3656">“Aku janji berubah.”</div><div id="rB2" class="rb" style="left:110px;top:640px;width:720px;background:${LIME};color:${INK}">“Mulai besok, aku yang jemput.”</div>`,{z:6});
  document.head.insertAdjacentHTML('beforeend','<style>.rb{position:absolute;box-sizing:border-box;padding:34px 40px;border-radius:46px;font:800 62px/1.12 Arch;text-align:center;box-shadow:0 26px 50px rgba(8,6,30,.45);transform-origin:50% 120%}</style>');
  layer('rDrops',.8,svgWrap(`<g id="rdg">${Array.from({length:120},(_,k)=>`<path id="rd${k}" d="M0,0 l-12,${50+k%4*22}" stroke="#C8D6FF" stroke-width="${2+k%3}" stroke-linecap="round" opacity="${.2+(k%5)*.1}"/>`).join('')}</g>`),{z:7});
  CUR_W='T';
}
const RCAM=[[CR,500,1110,1.22,-1.5],[54.8,540,1080,1.08,0,1.5,ease.o3],[57.1,540,1060,1.16,.6,2.2,x=>x],[58.1,560,1040,1.0,0,.9],[CV,570,1040,1.1,-.5,1.6,x=>x]];
function renderRain(t){
  applyCam(...hand(camAt(RCAM,t),t,91),'R');
  const d=ease.io3((t-57.2)/1.0);I('rDay').style.opacity=d.toFixed(3);I('rTi').style.opacity=(d*.42).toFixed(3);tr('sunR',`translate(760 ${lerp_(1700,1010,ease.o3((t-57.25)/1.5)).toFixed(1)})`);I('rSun').style.opacity=sat(d*2);
  at('cone2','opacity',(1-d).toFixed(3));at('rfl','opacity',(.55*(1-d)).toFixed(3));at('lampB','opacity',(1-.8*d).toFixed(3));at('rdg','opacity',(1-sat(d*1.6)).toFixed(3));$$('.rw').forEach(e=>{e.style.visibility=d>.6?'hidden':''});
  for(let k=0;k<120;k++){const R=mulberry(k*3+9),sp=1700+R()*900,y=((R()*2400+t*sp)%2400)-300,x=-250+R()*1600-y*.2;tr('rd'+k,`translate(${x.toFixed(0)} ${y.toFixed(0)})`)}
  at('rDayR','opacity',(.62*d).toFixed(3));
  for(let k=0;k<16;k++){const u=(t*1.6+hash(k*3.1))%1,n=Math.floor(t*1.6+hash(k*3.1)),e='rip'+k;at(e,'cx',(-60+hash(n*7+k)*1200).toFixed(0));at(e,'cy',(1400+hash(n*5+k*2)*420).toFixed(0));at(e,'rx',(8+u*62).toFixed(1));at(e,'ry',(3+u*17).toFixed(1));at(e,'opacity',((1-u)*.6*(1-d)).toFixed(3))}
  // the promise: heavy, soaked, sinks. She doesn't turn around.
  const p1=spring(t-55.2,14,.5),sag=ease.io3((t-56.1)/1.0),o1=I('rB1');o1.style.opacity=t<55.2?0:(1-ease.io3((t-57.15)/.35)).toFixed(3);o1.style.transform=`translateY(${(sag*56).toFixed(1)}px) rotate(${(-2-sag*5).toFixed(2)}deg) scale(${Math.max(.01,p1).toFixed(3)})`;
  const p2=spring(t-57.55,14,.45),o2=I('rB2');o2.style.opacity=t<57.55?0:1;o2.style.transform=`rotate(${(2-(1-p2)*10).toFixed(2)}deg) scale(${Math.max(.01,p2).toFixed(3)})`;
  // him on foot at night; on the scooter in the morning
  at('rM','opacity',(1-sat(d*2.4)).toFixed(3));tr('rM',`translate(${(400-sag*26).toFixed(1)} 1335)`);tr('rMsarm',`rotate(${(-55*sat((t-55.2)/.3)*(1-sag)).toFixed(1)} 10 -266)`);
  const sx=lerp_(-520,330,ease.o5((t-57.85)/1.15));tr('scoo',`translate(${sx.toFixed(1)} ${(1345+Math.sin(t*40)*1.3).toFixed(1)}) rotate(${(-3*Math.exp(-Math.pow((t-58.5)/.2,2))).toFixed(2)}) scale(1.16)`);at('beamS','opacity',(t<57.7?0:.8*(1-d*.75)).toFixed(2));
  // she turns towards him
  const f=ease.io3((t-58.35)/.35);tr('rG',`translate(${(700+f*50).toFixed(1)} ${(1335-Math.abs(Math.sin((t-58.7)*9))*14*(t>58.7&&t<59.4?1:0)).toFixed(1)}) scale(${(1-2*f||.01).toFixed(3)} 1)`);
  tr('rGsarm',`rotate(${(-140*ease.o3((t-58.75)/.25)+Math.sin(t*15)*10*(t>58.9?1:0)).toFixed(1)} 10 -266)`);
  showCap('cR1',t,s11+.05,57.2,54.1);showCap('cR2',t,57.3,CV,57.6);
}

// ---------------------------------------------------------------- V: everyone's unpaid loans, floating up
const CM=[['500rb, dari 2023',-20,760,-40],['1,2 juta. Udah nikah orangnya 🥲',10,985,-110],['50rb tapi nyesek',25,1205,-50],['3 juta. Dia baru beli iPhone',-15,1430,-120],['200rb. Pura-pura lupa 🙃',10,1660,-60]];
function buildDebt(){
  CUR_W='V';
  layer('vBg',1,`<div style="position:absolute;inset:-300px;background:radial-gradient(ellipse 80% 45% at 50% 88%,#7A9A10 0%,#2A4A3A 38%,#0E1A30 78%)"></div>`,{z:1});
  const av=['#F2A23A','#6AB0F2','#C77ACF','#F26A5A','#5AC8A0'];const card=(id,tx,k,fs,w)=>`<div id="${id}" style="position:absolute;left:${-w/2}px;top:-85px;width:${w}px;height:170px;border-radius:44px;background:linear-gradient(135deg,#FFFFFF,#EAF0E4);box-shadow:0 30px 60px rgba(0,0,0,.4)"><div style="position:absolute;left:30px;top:35px;width:100px;height:100px;border-radius:50%;background:${av[k%5]}"></div><div class="cen" style="position:absolute;left:156px;top:38px;width:${190+k%3*40}px;height:32px;border-radius:6px;background:${INK}"></div><div style="position:absolute;left:156px;top:86px;font:700 ${fs}px/1.1 Int,'Noto Color Emoji';color:${INK};white-space:nowrap;letter-spacing:-.02em">${tx}</div></div>`;
  let h='';const R=mulberry(31);window.DB=[];
  for(let i=0;i<34;i++){DB.push({x:(R()-.5)*2300,y:R()*3400,z:-500-R()*2300,r:(R()-.5)*16});h+=card('db'+i,['100rb','750rb 😭','2 juta','25rb doang','400rb, 3 tahun'][i%5],i,46,600)}
  layer('v3d',1,`<div style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;perspective:1100px;perspective-origin:540px 900px"><div id="vCam" style="position:absolute;left:540px;top:0;transform-style:preserve-3d">${h}${CM.map((c,k)=>card('cm'+k,c[0],k,c[0].length>24?41:50,800)).join('')}</div></div>`,{z:2});
  layer('vGl',1,svgWrap(`<ellipse cx="540" cy="1750" rx="900" ry="620" fill="url(#vg)"/>${Array.from({length:40},(_,k)=>`<circle id="vm${k}" r="${2+k%4}" fill="#E8FF9A"/>`).join('')}`,`<radialGradient id="vg"><stop offset="0" stop-color="${LIME}" stop-opacity=".35"/><stop offset="1" stop-color="${LIME}" stop-opacity="0"/></radialGradient>`),{blend:'screen',z:3});
  CUR_W='T';
}
function renderDebt(t){
  applyCam(540,960,punch(t),0,'V');const u=t-CV;
  I('vCam').style.transform=`rotateX(${(7-u*1.6).toFixed(2)}deg) rotateY(${(fbm(t*.4,3)*6).toFixed(2)}deg) translateZ(${(u*42).toFixed(1)}px)`;
  const cen=ease.io3((t-61.55)/.3);$$('.cen').forEach((e,k)=>{e.style.transform=`scaleX(${cen.toFixed(3)})`;e.style.transformOrigin='0 50%'});
  DB.forEach((d,i)=>{const e=I('db'+i),y=((d.y-u*150)%3400+3400)%3400-700;e.style.transform=`translate3d(${d.x.toFixed(1)}px,${y.toFixed(1)}px,${d.z.toFixed(1)}px) rotate(${d.r.toFixed(1)}deg)`;const b=Math.min(7,(-d.z-300)/300);e.style.filter=`blur(${b.toFixed(1)}px) brightness(${(1-b*.075).toFixed(2)})`;const sy=900+(y-900)*1100/(1100-d.z);e.style.opacity=(.75*sat((sy-560)/160)).toFixed(3)});
  CM.forEach((c,k)=>{const a=CV+.08+k*.3,p=spring(t-a,11,.74),y=c[2]-ease.io3((t-61.5)/2.6)*340+(1-p)*700;const e=I('cm'+k);e.style.opacity=t<a?0:sat((y-560)/110).toFixed(3);e.style.transform=`translate3d(${c[1]}px,${y.toFixed(1)}px,${c[3]}px) rotateX(${((1-p)*-50).toFixed(1)}deg) rotateZ(${((k%2?1:-1)*(1.6+(1-p)*14)+Math.sin(t*1.4+k)*.7).toFixed(2)}deg)`});
  for(let k=0;k<40;k++){const R=mulberry(k*11+6);at('vm'+k,'cx',(R()*1200-60+Math.sin(t+k)*20).toFixed(1));at('vm'+k,'cy',(((R()*2000-t*(60+R()*90))%2000+2000)%2000).toFixed(1));at('vm'+k,'opacity',(.2+.5*Math.abs(Math.sin(t*1.5+k))).toFixed(2))}
  showCap('cV1',t,CV+.05,62.72,60.9);showCap('cV2',t,62.75,CN2,63.1);
}
function buildRest(){
  buildNeon();buildBridge();buildMine();buildRain();buildDebt();
  const c=document.createElement('div');c.innerHTML=mkCap('cN5',[words('Udah'),mark('ketemu?')])+mkCap('cN6',[words('Itu dia.')])+mkCap('cT7',[words('Kata paling'),mark('meyakinkan?')])+mkCap('cB1',[words('Punya rencana:'),mark('ceritain.')],86)+mkCap('cB2',[words('Nggak punya:'),mark('cuma janji.')],86)
    +mkCap('cT9',[words('Gimana biar'),mark('dipercaya?')])+mkCap('cT10',[words('Ganti janji'),mark('pakai rencana.')],78)+mkCap('cR1',[words('Minta maaf'),mark('ke pacar')])+mkCap('cR2',[words('Kasih'),mark('rencananya.')])+mkCap('cV1',[words('Siapa yang'),mark('masih utang?')])+mkCap('cV2',[words('Tulis'),mark('nominalnya.')]);
  [...c.children].forEach(e=>stage.appendChild(e));
}
const ALLCAP={T:['qCap','cT7','cT9','cT10'],P:['cnt'],N:['cN5','cN6'],B:['cB1','cB2'],R:['cR1','cR2'],V:['cV1','cV2']};
const RND={P:renderLoans,N:renderNeon,B:renderBridge,R:renderRain,V:renderDebt};
