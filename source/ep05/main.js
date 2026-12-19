// ===================== Episode 5: Puncak dan Akhir (peak-end rule) =====================
const W=1080,H=1920;
const SKIN='#C98B62',SKIN2='#B5754C',INK='#17181A';
const L=window.TL.L.map(([a,b])=>({a,b}));
const TAIL=L[11].a+4.6;          // "Karena kalau nggak..." -> back to the hook layout (loop)
const DUR=L[11].b-.04;
window.FOOT={ice:108,plane:120};
window.SUB_CFG={hideLines:[0],y:t=>t<L[7].a-.35?285:(t<L[9].a-.35?1400:(t<L[11].a-.35?285:1400))};
const stage=document.getElementById('stage');
function scene(id,html){const d=document.createElement('div');d.className='scene';d.id=id;d.innerHTML=html+'<div class="shade"></div>';stage.appendChild(d);return d}
const RAKA={shirt:'#2F7F86',shirtDark:'#1F5F66'};
const PT={shirt:'#C0603F',shirtDark:'#9A4A30'};
const BOSS={shirt:'#3B4A6B',shirtDark:'#2A3650',collar:'tie',hair:'boss',glasses:true};

INCLUDE_RIG

// ---------------------------------------------------------------- pieces
function cloud(id,w,h,tail,inner=''){const R=mulberry(id.length*53+w);let bumps='';const n=Math.round((w+h)/62);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;bumps+=`<circle cx="${(Math.cos(a)*w*.46).toFixed(1)}" cy="${(Math.sin(a)*h*.42).toFixed(1)}" r="${(h*.2+R()*h*.07).toFixed(1)}"/>`}
  const tl=tail?`<circle cx="${tail[0]*.55}" cy="${tail[1]*.55}" r="16"/><circle cx="${tail[0]}" cy="${tail[1]}" r="10"/>`:'';
  return `<g id="${id}" opacity="0"><g filter="url(#sticker)" fill="#FFFDF7"><ellipse rx="${w*.5}" ry="${h*.45}"/>${bumps}${tl}</g>${inner}</g>`}
function card(id,l1,l2,w=640){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="-95" width="${w}" height="190" rx="6" fill="#FBF6EA"/></g>
  <rect x="-80" y="-112" width="160" height="34" fill="rgba(232,222,196,.92)" transform="rotate(-3)"/>
  <text y="-10" text-anchor="middle" font-family="Type" font-weight="700" font-size="44" fill="${INK}">${l1}</text>
  <text y="46" text-anchor="middle" font-family="Type" font-weight="700" font-size="28" fill="#5E554A">${l2}</text></g>`}
function tapeLabel(id,txt,fs=40){const w=txt.length*fs*.62+56;return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.8}" width="${w}" height="${fs*1.6}" fill="rgba(232,222,196,.95)" transform="rotate(-2)"/>
  <text y="${fs*.32}" text-anchor="middle" font-family="Type" font-weight="700" font-size="${fs}" fill="${INK}" letter-spacing="2">${txt}</text></g>`}
function stamp(id,txt,col,w=520,fs=86){return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.75}" width="${w}" height="${fs*1.5}" rx="14" fill="rgba(255,253,247,.6)" stroke="${col}" stroke-width="11"/>
  <text y="${fs*.34}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${col}" letter-spacing="3">${txt}</text></g>`}
const STAR=r=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=(i?'L':'M')+(Math.cos(a)*rr).toFixed(1)+','+(Math.sin(a)*rr).toFixed(1)}return d+'Z'};
function smooth(pts){let d=`M${pts[0][0]},${pts[0][1]}`;for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
  const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];d+=` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`}return d}

// the "your presentation" chart, used by the hook, the cover and the lesson
const GOOD='M150,1100 C200,1000 230,930 280,900 S360,860 400,880 S470,830 520,850 S600,790 640,780 S720,830 760,850';
function chartCard(inner){return `<g transform="rotate(-1.5 500 930)"><g filter="url(#sticker)"><rect x="90" y="620" width="820" height="620" rx="10" fill="#FBF6EA"/></g>
  <text x="130" y="684" font-family="Type" font-weight="700" font-size="30" fill="#8A8070" letter-spacing="2">PRESENTASI KAMU · 30 MENIT</text>
  <path d="M150,730 L150,1160 L872,1160" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="166" y="752" font-family="Int" font-weight="700" font-size="26" fill="#8A8070">seru</text>
  <text x="150" y="1204" text-anchor="middle" font-family="Int" font-weight="700" font-size="26" fill="#8A8070">0</text>
  <text x="872" y="1204" text-anchor="end" font-family="Int" font-weight="700" font-size="26" fill="#8A8070">30 mnt</text>${inner}</g>`}
const starAt=(x,y,r=26)=>`<g transform="translate(${x} ${y})"><path d="${STAR(r)}" fill="${LIME}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>`;
function badChart(pre){return chartCard(`<path d="${GOOD} S800,860 815,858" stroke="#2F7F86" stroke-width="10" fill="none" stroke-linecap="round"/>
  <path d="M815,858 C835,900 845,1080 868,1130" stroke="#E0442B" stroke-width="10" fill="none" stroke-linecap="round"/>${starAt(640,780)}
  <ellipse id="${pre}Mk" cx="846" cy="1000" rx="58" ry="172" fill="none" stroke="#E0442B" stroke-width="7" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-6 846 1000)"/>
  <g id="${pre}MkL" opacity="0"><text x="770" y="1092" text-anchor="end" font-family="Hand" font-weight="700" font-size="46" fill="#C43A26">1 menit terakhir</text>
   <path d="M776,1070 L800,1050" stroke="#C43A26" stroke-width="6" stroke-linecap="round"/></g>`)}

// a holiday polaroid (simple drawings)
function vacPol(id,i,label){const sky=['#9FD3F0','#A9DDF2','#8CCBEA','#B5E2F5','#F4B27E','#9FD3F0','#C9C5BF'][i];
  const sea=i===6?'#7E8C96':'#3E8FB8';
  const art=[`<circle cx="44" cy="-62" r="22" fill="#FFD54A"/>`,
    `<path d="M-30,30 C-26,0 -20,-30 -12,-58" stroke="#7A5233" stroke-width="9" fill="none"/><g fill="#3F8F4F"><path d="M-12,-58 C-40,-70 -60,-60 -66,-46 C-48,-58 -30,-58 -12,-58Z"/><path d="M-12,-58 C10,-78 34,-74 44,-62 C24,-68 6,-66 -12,-58Z"/><path d="M-12,-58 C-24,-84 -10,-100 4,-102 C-6,-88 -10,-74 -12,-58Z"/></g><circle cx="50" cy="-70" r="16" fill="#FFD54A"/>`,
    `<path d="M-50,30 L-50,-30" stroke="#5E4632" stroke-width="5"/><path d="M-100,-30 A50,40 0 0 1 0,-30 Z" fill="#E0442B"/><path d="M-66,-30 A16,40 0 0 1 -34,-30 Z" fill="#FFFDF7"/><circle cx="50" cy="-70" r="16" fill="#FFD54A"/>`,
    `<path d="M0,-70 L0,0 L-40,0 Z" fill="#FFFDF7"/><path d="M6,-56 L6,0 L36,0 Z" fill="#FFFDF7"/><path d="M-48,4 L48,4 L36,18 L-36,18 Z" fill="#8B5A3C"/>`,
    `<circle cx="0" cy="5" r="44" fill="#FF8A3D"/>`,
    `<ellipse cx="-20" cy="5" rx="70" ry="42" fill="#4E9A5C"/><ellipse cx="40" cy="5" rx="50" ry="30" fill="#3F8A4D"/><circle cx="50" cy="-72" r="16" fill="#FFD54A"/>`,
    `<g transform="translate(30 -60) rotate(-14) scale(1.3)"><path d="M-30,0 L30,-4 L38,0 L30,4 Z M0,-2 L-10,-18 L-4,-18 L10,-2 Z M0,2 L-10,18 L-4,18 L10,2 Z" fill="#3A3F5C"/></g>`][i];
  return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="-100" y="-125" width="200" height="245" rx="5" fill="#FFFDF7"/></g>
   <clipPath id="${id}c"><rect x="-88" y="-113" width="176" height="168"/></clipPath>
   <g clip-path="url(#${id}c)"><rect x="-88" y="-113" width="176" height="168" fill="${sky}"/>${i===4?art:''}<rect x="-88" y="5" width="176" height="50" fill="${sea}"/><rect x="-88" y="38" width="176" height="20" fill="#EBD39A"/>${i===4?'':art}</g>
   <text y="98" text-anchor="middle" font-family="Hand" font-weight="700" font-size="38" fill="${i===6?'#C43A26':INK}">${label}</text>
   ${i<6?`<rect id="vg${i}" x="-100" y="-125" width="200" height="245" rx="5" fill="#4E4943" opacity="0"/>`:`<rect id="vmR" x="-104" y="-129" width="208" height="253" rx="7" fill="none" stroke="#E0442B" stroke-width="8" opacity="0"/>`}</g>`}

// ---------------------------------------------------------------- build
function build(){
  const PAPER=makePaper(W,H,'#EDE4D2',41);makeGrain();

  // ===== Cover frame (thumbnail) =====
  scene('thumb',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#EFE6D3"/>
    <g transform="translate(0 40)">${badChart('th')}</g>
    <g transform="translate(500 1420) rotate(-6)">${stamp('thS','KESAN: JELEK','#C43A26',600,68)}</g></svg>
    ${capBlock('thCap',[words('Bagus 30 menit,'),mark('rusak 1 menit.')],'left:0;width:1080px;text-align:center;top:290px;font-size:108px')}
    ${logoBadge('thLogo',760,1600,190)}`);

  // ===== Hook: the viewer's problem, on screen from frame 0 =====
  scene('hook',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#EFE6D3"/>
    ${badChart('h')}
    <g transform="translate(500 1370) rotate(-6)">${stamp('hS','KESAN: JELEK','#C43A26',600,68)}</g></svg>
    ${capBlock('cH1',[words('Presentasimu'),words('bagus 30 menit,')],'left:70px;top:282px;font-size:80px')}
    ${capBlock('cH2',[words('tapi orang ingatnya'),mark('jelek?')],'left:70px;top:282px;font-size:80px')}
    ${capBlock('cH3',[words('Masalahnya di'),mark('1 menit terakhir.')],'left:70px;top:282px;font-size:84px')}`);

  // ===== Scene 1: the 1993 cold-water study =====
  const ppl=Array.from({length:32},(_,i)=>{const r=Math.floor(i/8),c=i%8;return `<g id="pi${i}" fill="#9AA3B5" transform="translate(${250+c*70} ${1240+r*58})"><circle cy="-12" r="11"/><path d="M-17,20 C-17,2 17,2 17,20Z"/></g>`}).join('');
  const drops=Array.from({length:7},(_,i)=>`<circle id="dr${i}" r="${7+i%3*3}" fill="#BFE3F2" stroke="#4E7E9E" stroke-width="2" opacity="0"/>`).join('');
  scene('lab',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#D3E2E6"/><rect y="1180" width="1080" height="740" fill="#BFD0D5"/>
    <g id="labP">
      <ellipse cx="610" cy="1262" rx="130" ry="26" fill="#BFE3F2" stroke="#7E929B" stroke-width="6"/>
      <g fill="#F4FBFF" stroke="#9CC4D6" stroke-width="3"><rect x="520" y="1246" width="34" height="28" rx="6" transform="rotate(-12 537 1260)"/><rect x="640" y="1240" width="30" height="26" rx="6" transform="rotate(10 655 1253)"/><rect x="585" y="1258" width="28" height="22" rx="5"/></g>
      <g transform="translate(-220 656) scale(.8)">${makeChar('pt',PT)}</g>
      <g filter="url(#sticker)"><path d="M480,1262 L740,1262 L715,1440 L505,1440 Z" fill="#9DB0B9"/></g>
      <path d="M484,1290 L736,1290 M492,1400 L722,1400" stroke="#7E929B" stroke-width="5"/>
      <ellipse cx="610" cy="1262" rx="130" ry="26" fill="none" stroke="#7E929B" stroke-width="8" stroke-dasharray="0 0"/>
      ${drops}
      <g filter="url(#sticker)"><rect x="-40" y="1440" width="1160" height="520" fill="#8B5A3C"/><rect x="-40" y="1424" width="1160" height="32" rx="8" fill="#A06A47"/></g>
      <g id="thermo" opacity="0"><g filter="url(#sticker)"><rect x="-58" y="-150" width="116" height="300" rx="20" fill="#FFFDF7"/></g>
        <rect x="-12" y="-126" width="24" height="170" rx="12" fill="#E8EEF0" stroke="${INK}" stroke-width="3"/><circle cy="70" r="26" fill="#E0442B" stroke="${INK}" stroke-width="3"/>
        <rect id="merc" x="-6" y="0" width="12" height="70" fill="#E0442B"/>
        <text id="th14" y="132" text-anchor="middle" font-family="ArchBlack" font-size="40" fill="${INK}">14°C</text>
        <text id="th15" y="132" text-anchor="middle" font-family="ArchBlack" font-size="40" fill="#C9761A" opacity="0">15°C</text></g>
      <g id="brrr" opacity="0"><g filter="url(#sticker)"><rect x="-120" y="-52" width="240" height="104" rx="18" fill="#FFFDF7"/></g>
        <text y="22" text-anchor="middle" font-family="ArchBlack" font-size="62" fill="#3E7FA6">BRRR!</text></g>
    </g>
    <g id="cards">
      <g id="cA" opacity="0"><g filter="url(#sticker)"><rect x="-170" y="-180" width="340" height="360" rx="10" fill="#FBF6EA"/></g>
        <text y="-138" text-anchor="middle" font-family="Type" font-weight="700" font-size="28" fill="${INK}" letter-spacing="2">PERCOBAAN 1</text>
        <path d="M-145,-100 L-145,130 L158,130" stroke="${INK}" stroke-width="4" fill="none"/><text x="-138" y="-88" font-family="Int" font-weight="700" font-size="20" fill="#8A8070">sakit</text>
        <path id="aA" d="M-145,110 L-138,-60 C-100,-72 -60,-58 -20,-66 S60,-58 100,-66 S140,-60 155,-64 L155,130 L-145,130 Z" fill="#E0442B" opacity="0"/>
        <path id="lnA" d="M-145,110 L-138,-60 C-100,-72 -60,-58 -20,-66 S60,-58 100,-66 S140,-60 155,-64" stroke="#E0442B" stroke-width="9" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
        <text x="-145" y="164" font-family="Int" font-weight="800" font-size="24" fill="${INK}">14°C</text><text x="158" y="164" text-anchor="end" font-family="Int" font-weight="800" font-size="24" fill="${INK}">60 dtk</text>
        <rect id="oA" x="-178" y="-188" width="356" height="376" rx="14" fill="none" stroke="${LIME}" stroke-width="12" opacity="0"/>
        ${tapeLabel('ckA','LOGIS ✓',30)}</g>
      <g id="cB" opacity="0"><g filter="url(#sticker)"><rect x="-245" y="-180" width="490" height="360" rx="10" fill="#FBF6EA"/></g>
        <text y="-138" text-anchor="middle" font-family="Type" font-weight="700" font-size="28" fill="${INK}" letter-spacing="2">PERCOBAAN 2</text>
        <path d="M-220,-100 L-220,130 L233,130" stroke="${INK}" stroke-width="4" fill="none"/><text x="-213" y="-88" font-family="Int" font-weight="700" font-size="20" fill="#8A8070">sakit</text>
        <path id="aB" d="M-220,110 L-213,-60 C-175,-72 -135,-58 -95,-66 S-15,-58 25,-66 S65,-60 80,-64 C120,-55 180,-30 230,-15 L230,130 L-220,130 Z" fill="#E0442B" opacity="0"/>
        <path id="lnB1" d="M-220,110 L-213,-60 C-175,-72 -135,-58 -95,-66 S-15,-58 25,-66 S65,-60 80,-64" stroke="#E0442B" stroke-width="9" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
        <path id="lnB2" d="M80,-64 C120,-55 180,-30 230,-15" stroke="#F2A12D" stroke-width="9" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
        <g id="bX" opacity="0"><path d="M80,-100 L80,130" stroke="#8A8070" stroke-width="3" stroke-dasharray="8 8"/>
          <text x="155" y="-96" text-anchor="middle" font-family="Int" font-weight="800" font-size="23" fill="#B5761A">+30 dtk · 15°C</text></g>
        <text x="-220" y="164" font-family="Int" font-weight="800" font-size="24" fill="${INK}">14°C</text><text x="80" y="164" text-anchor="middle" font-family="Int" font-weight="800" font-size="24" fill="${INK}">60</text>
        <rect id="oB" x="-253" y="-188" width="506" height="376" rx="14" fill="none" stroke="${LIME}" stroke-width="12" opacity="0"/>
        ${stamp('stB','DIPILIH','#2E7D4F',330,62)}</g>
    </g>
    <g id="gQ" opacity="0"><g filter="url(#sticker)"><circle r="72" fill="${LIME}" stroke="${INK}" stroke-width="4"/></g><text y="32" text-anchor="middle" font-family="ArchBlack" font-size="92" fill="${INK}">?</text></g>
    <g id="pplG" opacity="0"><text id="pplL" x="495" y="1180" text-anchor="middle" font-family="ArchBlack" font-size="58" fill="${INK}">0 dari 32 orang</text>${ppl}</g>
    </svg>
    <div class="abs" id="cnFoot" style="left:0;top:0;width:1080px;height:1920px">
      ${fpan('fpI',118,560,844,860,-1.4)}
      <div class="abs" id="cnFlash" style="inset:0;background:#F2FBFF;opacity:0"></div></div>
    <div class="abs tape" id="lTape" style="left:70px;top:430px;opacity:0">TAHUN 1993</div>
    <div class="abs" id="gCm" data-cap="1" style="left:0;width:1080px;top:540px;text-align:center;opacity:0"><span style="display:inline-block;background:#17181A;color:#FFF3D6;font:800 52px/1 Arch;padding:24px 34px 20px;border-radius:14px;transform:rotate(-1.5deg)">Tulis tebakanmu di komen!</span></div>`);

  // ===== Scene 2: memory keeps two moments =====
  const MP=[[80,955],[140,930],[200,912],[260,925],[320,900],[380,880],[440,872],[490,828],[540,868],[600,905],[660,895],[720,915],[780,900],[850,905],[900,885]];
  const CURVE=smooth(MP);
  const frames=Array.from({length:7},(_,i)=>{const x=80+i*120;return `<g id="fr${i}"><clipPath id="frc${i}"><rect x="${x}" y="815" width="100" height="160"/></clipPath>
    <rect x="${x}" y="815" width="100" height="160" fill="#FBF6EA"/><g clip-path="url(#frc${i})"><path d="${CURVE}" stroke="${i===3?'#E0442B':i===6?'#2F7F86':'#6A6258'}" stroke-width="7" fill="none" stroke-linecap="round"/></g>
    <rect id="frW${i}" x="${x}" y="815" width="100" height="160" fill="#FFFFFF" opacity="0"/>
    <rect id="frB${i}" x="${x-6}" y="809" width="112" height="172" rx="6" fill="none" stroke="${LIME}" stroke-width="10" opacity="0"/>
    ${i===3?`<g id="pkStar" opacity="0">${starAt(0,0,22)}</g>${tapeLabel('tg3','PUNCAK',30)}`:''}
    ${i===6?`<g id="enFlag" opacity="0"><path d="M0,0 L0,-46" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M0,-46 L34,-36 L0,-26 Z" fill="${LIME}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>${tapeLabel('tg6','AKHIR',30)}`:''}</g>`}).join('');
  const holes=y=>Array.from({length:28},(_,i)=>`<rect x="${72+i*30.5}" y="${y}" width="16" height="12" rx="3" fill="#E9E1CF"/>`).join('');
  scene('memory',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#E9E1CF"/>
    <g id="stripB"><g filter="url(#sticker)"><rect x="60" y="780" width="860" height="230" rx="10" fill="#2A2724"/></g>${holes(790)}${holes(988)}</g>
    ${frames}
    <rect id="playH" x="0" y="790" width="7" height="210" rx="3" fill="${LIME}" opacity="0"/>
    <text id="plus" x="540" y="962" text-anchor="middle" font-family="ArchBlack" font-size="96" fill="${INK}" opacity="0">+</text>
    <g transform="translate(540 470)">${card('kCard','Daniel Kahneman','Psikolog · Nobel Ekonomi 2002',720)}</g>
    <g id="sw" opacity="0"><g filter="url(#sticker)"><circle r="96" fill="#FFFDF7"/><rect x="-20" y="-132" width="40" height="30" rx="6" fill="#FFFDF7"/></g>
      <circle r="78" fill="none" stroke="${INK}" stroke-width="6"/><path id="swHand" d="M0,0 L0,-58" stroke="#E0442B" stroke-width="7" stroke-linecap="round"/><circle r="9" fill="${INK}"/>
      <text x="140" y="16" font-family="Hand" font-weight="700" font-size="54" fill="${INK}">durasi</text>
      <path id="swX1" d="M-110,-110 L110,110" stroke="#E0442B" stroke-width="16" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <path id="swX2" d="M110,-110 L-110,110" stroke="#E0442B" stroke-width="16" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></g>
    </svg>
    ${capBlock('cOtak',[words('Yang diingat'),words('cuma')+' '+mark('dua.')],'left:70px;top:300px;font-size:92px')}
    ${capBlock('cRule',[words('Aturan'),mark('puncak &amp; akhir.')],'left:70px;top:1120px;font-size:86px')}`);

  // ===== Scene 3: the holiday =====
  const VP=[[200,560,-6],[430,545,4],[660,566,-3],[860,552,5],[250,790,3],[480,800,-4],[720,788,6]];
  scene('trip',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#F5E6C8"/>
    ${VP.map((_,i)=>vacPol('vp'+i,i,['Sen','Sel','Rab','Kam','Jum','Sab','Min'][i])).join('')}
    </svg>
    ${fpan('fpP',190,950,700,430,2)}
    <svg class="ov" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"><g transform="translate(540 1190) rotate(-8)">${stamp('ktS','KETINGGALAN!','#C43A26',660,76)}</g></svg>`);

  // ===== Scene 4: the presentation that ends badly =====
  scene('present',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#D8D2C4"/><rect y="1200" width="1080" height="720" fill="#BDB4A2"/>
    <g filter="url(#sticker)"><rect x="380" y="380" width="620" height="480" rx="6" fill="#FFFDF7"/></g>
    <rect x="380" y="380" width="620" height="84" fill="#2E4A6B"/>
    <g id="slGood"><text x="412" y="436" font-family="Type" font-weight="700" font-size="34" fill="#FFF3D6">Q3 · HASIL KITA</text>
      ${[[440,90],[520,140],[600,200],[680,290]].map(([x,h])=>`<rect x="${x}" y="${810-h}" width="60" height="${h}" rx="5" fill="#2F7F86"/>`).join('')}
      <path d="M430,810 L760,810" stroke="${INK}" stroke-width="4"/>
      <text x="880" y="640" text-anchor="middle" font-family="ArchBlack" font-size="92" fill="#2E7D4F">+40%</text>
      <text x="880" y="690" text-anchor="middle" font-family="Int" font-weight="800" font-size="30" fill="#6A6258">penjualan</text></g>
    <g id="slEnd" opacity="0"><text x="412" y="436" font-family="Type" font-weight="700" font-size="34" fill="#FFF3D6">PENUTUP</text>
      <text x="690" y="680" text-anchor="middle" font-family="Int" font-weight="700" font-size="48" fill="#A39A8C">Sekian.</text></g>
    <g transform="translate(-366 398) scale(.72)">${makeChar('pz',{...RAKA,handR:`<g>${HAND}<rect x="-14" y="-52" width="28" height="44" rx="8" fill="#222"/></g>`})}</g>
    <g transform="translate(0 880)">${makeChar('bz',BOSS)}</g>
    <g filter="url(#sticker)"><rect x="-40" y="1560" width="1160" height="400" fill="#8B5A3C"/><rect x="-40" y="1540" width="1160" height="36" rx="8" fill="#A06A47"/></g>
    <g filter="url(#sticker)"><path d="M180,1480 L260,1480 L252,1540 L188,1540 Z" fill="#F4ECDD"/></g>
    <g id="wow" opacity="0"><g filter="url(#sticker)"><rect x="-110" y="-50" width="220" height="100" rx="16" fill="${LIME}"/></g><text y="22" text-anchor="middle" font-family="ArchBlack" font-size="60" fill="${INK}">WOW!</text></g>
    ${cloud('ehm',580,250,[-220,-130],`<text id="ehm1" y="18" text-anchor="middle" font-family="Hand" font-weight="700" font-size="58" fill="${INK}">Ehm… segitu aja.</text>
      <text id="ehm2" y="18" text-anchor="middle" font-family="Hand" font-weight="700" font-size="58" fill="${INK}" opacity="0">Ada pertanyaan?</text>`)}
    <text id="krik" x="320" y="1250" text-anchor="middle" font-family="Hand" font-weight="700" font-size="64" fill="#5E574D" opacity="0">krik… krik…</text>
    </svg>`);

  // ===== Scene 5: the fix =====
  scene('lesson',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#EFE6D3"/>
    ${chartCard(`<path id="lsLine" d="${GOOD} C800,862 830,790 868,722" stroke="#2F7F86" stroke-width="10" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <g id="lsStar" opacity="0"><path d="${STAR(26)}" fill="${LIME}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>${tapeLabel('lsTp','PUNCAK',30)}
      <g id="lsFlag" opacity="0"><path d="M0,0 L0,-80" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M0,-80 L46,-66 L0,-52 Z" fill="${LIME}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>${tapeLabel('lsTe','PENUTUP',30)}`)}
    </svg>
    ${capBlock('cL1',[words('Siapkan'),mark('1 momen puncak.')],'left:70px;top:290px;font-size:86px')}
    ${capBlock('cL2',[words('Rancang'),mark('penutupmu,'),words('sejak awal.')],'left:70px;top:270px;font-size:80px')}`);

  const ov=document.createElement('div');ov.id='paperOv';ov.style.backgroundImage=`url(${PAPER})`;stage.appendChild(ov);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  const v=document.createElement('div');v.id='vig';stage.appendChild(v);
  const f=document.createElement('div');f.id='fade';stage.appendChild(f);
  const bg=document.createElement('div');bg.innerHTML=logoBadge('bugLogo',884,236,74);stage.appendChild(bg.firstElementChild);I('bugLogo').style.zIndex=800;
}

// ---------------------------------------------------------------- renderers
function slam(id,a,t,x,y,rot,dur=.2){const st=P(t,a,dur);I(id).setAttribute('opacity',st>0?1:0);const k=st>0?Math.sin(t*80)*7*(1-P(t,a+.05,.3)):0;
  tr(id,`translate(${(x+k).toFixed(1)} ${y}) rotate(${rot}) scale(${lerp(2.1,1,E.outCubic(st))})`)}
function renderThumb(t){hlp(I('thCap'),1);reveal(I('thCap'),9,0);I('thS').setAttribute('opacity',1);drawp('thMk',1);I('thMkL').setAttribute('opacity',1)}
function renderHook(t){
  const tail=t>=TAIL;
  ['cH1','cH2','cH3'].forEach(id=>I(id).style.display=tail?'none':'');
  if(!tail){reveal(I('cH1'),t,-.25,.2,.5);exitWords(I('cH1'),t,1.42);
    reveal(I('cH2'),t,1.5,.13,.5);hlp(I('cH2'),E.outCubic(P(t,2.6,.35)));exitWords(I('cH2'),t,3.22);
    reveal(I('cH3'),t,3.38,.13,.5);hlp(I('cH3'),E.outCubic(P(t,4.15,.4)))}
  const T=tail?-9:t;
  slam('hS',2.6,T,0,0,0);
  drawp('hMk',E.outCubic(P(T,3.5,.45)));I('hMkL').setAttribute('opacity',P(T,4.0,.25));
}
function renderLab(t){
  const tp=step(t),s1=L[1].a,s2=L[2].a,s3=L[3].a,s4=L[4].a,s5=L[5].a,s6=L[6].a;
  // ice footage, then a flash into the lab
  const FC0=s1-.3,FC1=s1+2.45,onC=t<FC1+.1;I('cnFoot').style.display=onC||Math.abs(t-FC1)<.2?'block':'none';I('fpI').style.display=onC?'block':'none';
  if(onC){foot('fpIi','ice',FC0,t);const pin=E.outBack(P(t,FC0+.15,.4));I('fpI').style.transform=`rotate(-1.4deg) translateY(${(1-pin)*80}px) scale(${lerp(1.08,1,pin)+P(t,FC0,FC1-FC0)*.04})`}
  I('cnFlash').style.opacity=Math.max(0,1-Math.abs(t-FC1)/.14);
  const tg=P(t,s1+.1,.3);I('lTape').style.opacity=(tg>0?1:0)*(1-P(t,s2-.1,.25));I('lTape').style.transform=`rotate(-2deg) scale(${lerp(1.25,1,E.outBack(tg))})`;
  // the participant dips a hand into the ice water
  const out=E.inCubic(P(t,s4-.2,.5));tr('labP',`translate(0 ${(out*1350).toFixed(1)})`);
  const raise=E.inOutCubic(P(tp,s1+3.0,.35)),plunge=E.inCubic(P(tp,s1+3.38,.22)),cold=P(tp,s1+3.6,.3),rel=P(tp,s3+4.6,.5)*.4;
  const hx=lerp(lerp(910,1000,raise),1037,plunge),hy=lerp(lerp(1000,700,raise),862,plunge);
  const shiver=Math.sin(tp*41)*1.8*cold*(1-rel*.6);
  poseChar('pt',{open:lerp(.95,.42,cold)+rel*.35-blinkAt(tp,[s1+2.7,s2+1.4,s3+2.6])*.8,look:[.55,.75],headR:-3+shiver,brow:lerp(0,-.75,cold)+rel*.35,browUp:cold*.25,
    smile:lerp(.25,-.65,cold)+rel*.3,hL:[690,1000],hR:[hx,hy],hRr:lerp(-18,-40,raise),jolt:Math.sin(Math.PI*P(tp,s1+3.6,.4)),tt:tp});
  for(let i=0;i<7;i++){const q=P(t,s1+3.58,.6),a=Math.PI*(.2+.6*i/6);I('dr'+i).setAttribute('opacity',q>0&&q<1?1-q:0);
    I('dr'+i).setAttribute('cx',(610+Math.cos(a)*190*q).toFixed(1));I('dr'+i).setAttribute('cy',(1262-Math.sin(a)*230*q+330*q*q).toFixed(1))}
  popIn('thermo',P(t,s2+2.15,.3),850,1130,4);
  const wm=P(t,s3+4.55,.25);I('th14').setAttribute('opacity',1-wm);I('th15').setAttribute('opacity',wm);
  const lv=70+lerp(0,8,wm);I('merc').setAttribute('y',(70-lv).toFixed(1));I('merc').setAttribute('height',lv.toFixed(1));
  const b1=P(t,s2+3.15,.25)*(1-P(t,s3-.2,.2)),b2=P(t,s3+6.1,.25)*(1-P(t,s4-.35,.2));popIn('brrr',Math.max(b1,b2),205,905,-8);
  // the two trials as charts
  const mv=E.inOutCubic(P(t,s4-.15,.6));tr('cards',`translate(0 ${(210*mv).toFixed(1)})`);
  const pa=P(t,s2+.15,.35),pb=P(t,s3+.15,.35);
  I('cA').setAttribute('opacity',(pa>0?1:0)*(1-.5*P(t,s6+2.0,.3)));tr('cA',`translate(240 690) rotate(-2) scale(${E.outBack(pa)||.001})`);
  I('cB').setAttribute('opacity',pb>0?1:0);tr('cB',`translate(675 690) rotate(1.5) scale(${E.outBack(pb)||.001})`);
  drawp('lnA',E.outCubic(P(t,s2+1.05,1.0)));drawp('lnB1',E.outCubic(P(t,s3+1.0,1.0)));drawp('lnB2',E.inOutSine(P(t,s3+2.25,1.6)));
  I('bX').setAttribute('opacity',P(t,s3+2.3,.3));
  // guess
  popIn('gQ',P(t,s4+.35,.3)*(1-P(t,s5-.15,.2)),457,900,0);
  {const q=P(t,s4+2.35,.3)*(1-P(t,s5-.1,.25));I('gCm').style.opacity=q;I('gCm').style.transform=`scale(${lerp(.85,1,E.outBack(q))})`}
  // the logical choice
  I('oA').setAttribute('opacity',P(t,s5+.6,.15)*(1-P(t,s6+1.85,.2)));popIn('ckA',P(t,s5+.7,.3)*(1-P(t,s6+1.85,.2)),-40,-205,-6);
  I('aA').setAttribute('opacity',.2*P(t,s5+1.75,.4));I('aB').setAttribute('opacity',.2*P(t,s5+1.95,.4));
  // 22 of 32
  I('pplG').setAttribute('opacity',P(t,s6-.05,.3));let n=0;
  for(let i=0;i<32;i++){const on=i<22&&t>=s6+.35+i*.075;if(on)n++;const g=I('pi'+i);g.setAttribute('fill',on?LIME:'#9AA3B5');g.setAttribute('stroke',on?INK:'none');g.setAttribute('stroke-width',on?3:0)}
  I('pplL').textContent=`${n} dari 32 orang`;
  I('oB').setAttribute('opacity',P(t,s6+1.9,.15));slam('stB',s6+2.15,t,0,10,-10);
}
function renderMemory(t){
  const s7=L[7].a,s8=L[8].a;
  const ph=P(t,s7+.8,2.0),hx=lerp(76,904,ph);I('playH').setAttribute('opacity',ph>0&&ph<1?1:0);I('playH').setAttribute('x',hx.toFixed(1));
  I('stripB').setAttribute('opacity',1-P(t,s7+2.9,.4));
  const pk=P(t,s7+4.05,.3),en=P(t,s7+4.7,.3),mv=E.inOutCubic(P(t,s8+1.9,.6));
  for(let i=0;i<7;i++){const cx=130+i*120,cy=895;I('frW'+i).setAttribute('opacity',.7*Math.max(0,1-Math.abs(hx-cx)/55)*(ph>0&&ph<1?1:0));
    if(i===3||i===6){const me=i===3?pk:en,tx=lerp(cx,i===3?380:700,mv),ty=lerp(cy,930,mv),sc=lerp(1+.25*(E.outBack(me)||0),1.6,mv);
      tr('fr'+i,`translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${sc.toFixed(3)}) translate(${-cx} ${-cy})`);I('frB'+i).setAttribute('opacity',me)}
    else{const k=[0,1,2,,4,5].indexOf(i),q=E.inCubic(P(t,s7+2.95+k*.07,.7)),R=(i%2?1:-1)*(18+i*3);
      I('fr'+i).setAttribute('opacity',1-q);tr('fr'+i,`translate(0 ${(q*900).toFixed(1)}) rotate(${(R*q).toFixed(1)} ${cx} ${cy})`)}}
  popIn('pkStar',pk,490,828,0);popIn('tg3',P(t,s7+4.12,.3),490,780,-3);
  popIn('enFlag',en,885,890,0);popIn('tg6',P(t,s7+4.78,.3),850,780,3);
  I('plus').setAttribute('opacity',P(t,s8+2.3,.3));
  reveal(I('cOtak'),t,s7+2.8,.13,.5);hlp(I('cOtak'),E.outCubic(P(t,s7+3.55,.35)));exitWords(I('cOtak'),t,s8-.3);
  const kc=P(t,s8+.05,.35);I('kCard').setAttribute('opacity',kc>0?1:0);tr('kCard',`rotate(${lerp(-8,-2,E.outBack(kc))}) scale(${E.outBack(kc)||.001})`);
  reveal(I('cRule'),t,s8+2.0,.15,.5);hlp(I('cRule'),E.outCubic(P(t,s8+2.95,.4)));exitWords(I('cRule'),t,s8+3.85);
  popIn('sw',P(t,s8+3.95,.3),420,1230,-6);tr('swHand',`rotate(${((t-s8)*220)%360})`);
  drawp('swX1',E.outCubic(P(t,s8+4.95,.2)));drawp('swX2',E.outCubic(P(t,s8+5.12,.2)));
}
function renderTrip(t){
  const s9=L[9].a,VP=[[200,560,-6],[430,545,4],[660,566,-3],[860,552,5],[250,790,3],[480,800,-4],[720,788,6]];
  const droop=P(t,s9+3.9,.5);
  VP.forEach(([x,y,r],i)=>{popIn('vp'+i,P(t,s9+.05+i*.16,.3),x,y+(i<6?droop*14:0),r+(i<6?droop*(i%2?3:-3):0));if(i<6)I('vg'+i).setAttribute('opacity',.62*P(t,s9+3.9+i*.05,.4))});
  I('vmR').setAttribute('opacity',P(t,s9+2.15,.2));
  const FC0=s9+2.3,on=t>=FC0;I('fpP').style.display=on?'block':'none';
  if(on){foot('fpPi','plane',FC0,t);const pin=E.outBack(P(t,FC0,.35));I('fpP').style.transform=`rotate(2deg) translateY(${(1-pin)*90}px) scale(${lerp(1.1,1,pin)})`}
  slam('ktS',s9+3.5,t,0,0,0);
}
function renderPresent(t){
  const tp=step(t),s=L[10].a;
  const end=t>=s+2.3;I('slGood').setAttribute('opacity',end?0:1);I('slEnd').setAttribute('opacity',end?1:0);
  const pt=Math.sin(Math.PI*clamp((tp-s-.1)/2.2)),aw=P(tp,s+3.2,.35);
  poseChar('pz',{open:.95-blinkAt(tp,[s+1.6,s+4.4])*.9-aw*.15,look:[lerp(.7,-.4,aw),lerp(-.2,.5,aw)],headR:-2+Math.sin(tp*1.5)*1.5+aw*4,smile:lerp(.55,-.15,aw),browUp:lerp(.35,.5,aw),brow:aw*.3,
    hL:[lerp(690,712,aw),lerp(980,352,aw)],hLr:lerp(18,150,aw),hR:[lerp(910,990,pt),lerp(980,640,pt)],hRr:-30,sweat:aw,tt:tp});
  const meh=P(tp,s+3.4,.4),wow=P(tp,s+.45,.3)*(1-meh);
  poseChar('bz',{open:lerp(.92,.42,meh)-blinkAt(tp,[s+1.9,s+5.0])*.4,look:[lerp(-.7,.35,meh),lerp(-.45,.25,meh)],headR:Math.sin(tp*1.0)*1.2-meh*5,
    brow:-.25*meh,browUp:.5*wow,smile:lerp(.1,.85,wow)-.15*meh,mouthO:0,hL:[690,1000],hR:[910,1000],tt:tp});
  popIn('wow',P(t,s+.5,.3)*(1-P(t,s+2.3,.2)),620,1120,-8);
  popIn('ehm',P(t,s+3.25,.3),590,1010,0);const q2=t>=s+4.8;I('ehm1').setAttribute('opacity',q2?0:1);I('ehm2').setAttribute('opacity',q2?1:0);
  const kr=P(t,s+5.2,.25);I('krik').setAttribute('opacity',kr*(.55+.45*(Math.floor(t*3)%2)));
}
function renderLesson(t){
  const s=L[11].a;
  drawp('lsLine',E.inOutSine(P(t,s+.25,1.55)));
  popIn('lsStar',P(t,s+1.45,.3),640,780,0);popIn('lsTp',P(t,s+1.6,.3),640,724,-3);
  popIn('lsFlag',P(t,s+3.0,.3),868,724,0);popIn('lsTe',P(t,s+3.12,.3),740,640,2);
  reveal(I('cL1'),t,s+.35,.15,.5);hlp(I('cL1'),E.outCubic(P(t,s+1.5,.4)));exitWords(I('cL1'),t,s+2.05);
  reveal(I('cL2'),t,s+2.15,.15,.5);hlp(I('cL2'),E.outCubic(P(t,s+3.0,.4)));exitWords(I('cL2'),t,s+4.4);
}

// ---------------------------------------------------------------- timeline
const SC=[
 {id:'hook',a:0,b:L[1].a,r:renderHook},
 {id:'lab',a:L[1].a-.3,b:L[7].a,tin:'slide',r:renderLab},
 {id:'memory',a:L[7].a-.35,b:L[9].a,tin:'slide',r:renderMemory},
 {id:'trip',a:L[9].a-.35,b:L[10].a,tin:'slide',r:renderTrip},
 {id:'present',a:L[10].a-.35,b:L[11].a,tin:'slide',r:renderPresent},
 {id:'lesson',a:L[11].a-.35,b:TAIL,tin:'slide',r:renderLesson},
 {id:'hook',a:TAIL,b:DUR+1,r:renderHook},
];
const TR=.35;
async function renderFrame(t){
  PEND=[];
  $$('.scene').forEach(e=>e.style.display='none');
  if(t<0){I('bugLogo').style.display='none';const el=I('thumb');el.style.display='block';el.style.transform='';renderThumb(t);
    $('#grain').getContext('2d').drawImage(GRAIN[0],0,0);$('#fade').style.opacity=0;renderSubs(t,true);return}
  I('bugLogo').style.display='';
  const vis=SC.filter(s=>t>=s.a&&t<s.b);
  SC.forEach((s,i)=>{if(!vis.includes(s))return;const el=I(s.id);el.style.display='block';let x=0,y=0,shade=0;
    if(s.tin&&t<s.a+TR){const p=E.inOutCubic(P(t,s.a,TR));if(s.tin==='slide')x=(1-p)*W;else y=(1-p)*H}
    const nx=SC[i+1];if(nx&&nx.tin&&t>=nx.a){const p=E.inOutCubic(P(t,nx.a,TR));if(nx.tin==='slide')x=-p*W*.29;else y=-p*H*.3;shade=p*.5}
    el.style.transform=`translate(${x}px,${y}px)`;el.style.zIndex=i+1;$('.shade',el).style.opacity=shade;s.r(t)});
  $('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);
  $('#fade').style.opacity=0;
  // punch-in on every new line (a cut, not eased); none on the loop frames so the end matches frame 0
  let li=0;for(let i=0;i<L.length;i++)if(t>=L[i].a-.02)li=i;const tail=t>=TAIL;
  const z=tail?1:(li%2?1.06:1)*(1+.012*P(t,L[li].a,3));
  vis.forEach(sc=>{const sv=$('svg.full',I(sc.id));if(sv){sv.style.transformOrigin='540px 960px';sv.style.transform=`scale(${z.toFixed(4)})`}});
  renderSubs(t);await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();initSubs();await precomputeSubs(renderFrame);await renderFrame(0);return true})();
if(location.hash.startsWith('#play'))window.ready.then(()=>{const t0=performance.now();const loop=()=>{renderFrame(((performance.now()-t0)/1000)%DURATION);requestAnimationFrame(loop)};loop()});
