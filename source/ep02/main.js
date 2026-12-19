// ===================== Episode 2: Tebak Lagu Ini =====================
const W=1080,H=1920;
const SKIN='#C98B62',SKIN2='#B5754C',INK='#17181A';
const L=window.TL.L.map(([a,b])=>({a,b}));
const TAP0=window.TL.TAP0,TAP1=window.TL.TAP1,TAPS=window.TL.TAPS;
const DUR=L[12].b+1.3;
const THUMB=0.1;
window.FOOT={hall:186};
window.SUB_CFG={y:t=>t>=L[9].a-.6&&t<L[11].b+.3?1530:(t>=L[6].a-.6&&t<L[9].a-.6?1185:1350)};
const FH0=L[2].a-.6,FH1=L[3].a-.25; // study-hall footage, then flash to the lab diagram
const stage=document.getElementById('stage');
function scene(id,html){const d=document.createElement('div');d.className='scene';d.id=id;d.innerHTML=html+'<div class="shade"></div>';stage.appendChild(d);return d}
const show=(id,on)=>{I(id).style.display=on?'':'none'};
const RAKA={shirt:'#2F7F86',shirtDark:'#1F5F66'};
const SARI={shirt:'#D9A441',shirtDark:'#B5852E',hijab:'#C9727A',hijab2:'#A85A62',lashes:true,skin:'#C68E66',skin2:'#B07650'};
const NOTE_COL=['#E0442B','#2F7F86','#F2B33D','#2E4A6B','#8E5BB5'];
const NOTE=(c)=>`<g fill="${c}"><ellipse cx="0" cy="0" rx="17" ry="13" transform="rotate(-22)"/><rect x="12" y="-62" width="6" height="62"/><path d="M18,-62 C34,-52 40,-40 34,-26 C32,-38 26,-44 18,-46 Z"/></g>`;

// tapping helpers: position of the hand between taps, and per-tap pop progress
function tapLift(t,t0,n=TAPS.length){const u=t-t0;if(u<-.4||u>TAPS[n-1]+.5)return 0;
  let k=-1;for(let i=0;i<n;i++)if(TAPS[i]<=u)k=i;const nx=k+1<n?TAPS[k+1]:(k<0?TAPS[0]:TAPS[k]+.45);const pv=k<0?nx-.4:TAPS[k];
  const ph=clamp((u-pv)/Math.max(.12,nx-pv));return Math.sin(Math.PI*ph)*(k<0&&u<pv?0:1)}
function tapHit(t,t0,i){return P(t,t0+TAPS[i],.45)}

INCLUDE_RIG

// ---------------------------------------------------------------- pieces
function tokWords(pre,n,font='ArchBlack',fs=64,col=INK){return Array.from({length:n},(_,i)=>`<text id="${pre}${i}" opacity="0" text-anchor="middle" font-family="${font}" font-size="${fs}" fill="${col}">tok</text>`).join('')}
function poster(id,x,y,s){ // the "wah" poster
  return `<g id="${id}" transform="translate(${x} ${y}) scale(${s})"><rect x="-120" y="-160" width="240" height="320" rx="10" fill="#1E2A44" stroke="${INK}" stroke-width="5"/>
   <circle cx="0" cy="-40" r="78" fill="#F2B33D"/><text x="0" y="-18" text-anchor="middle" font-family="ArchBlack" font-size="62" fill="#1E2A44">50%</text>
   <text x="0" y="80" text-anchor="middle" font-family="ArchBlack" font-size="48" fill="#FFF3D6">PROMO</text><rect x="-80" y="104" width="160" height="16" rx="8" fill="#E0442B"/>
   ${[[-92,-128,1],[96,-110,.8],[-96,40,.7],[92,40,1.1]].map(([a,b,c])=>`<path d="M${a},${b-16*c} L${a+5*c},${b-5*c} L${a+16*c},${b} L${a+5*c},${b+5*c} L${a},${b+16*c} L${a-5*c},${b+5*c} L${a-16*c},${b} L${a-5*c},${b-5*c}Z" fill="#FFF3D6"/>`).join('')}</g>`}
function speech(id,x,y,w,h,txt,fs,tail){return `<g id="${id}" data-cap opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="40" fill="#FFFDF7"/><path d="${tail}" fill="#FFFDF7"/></g>
  <text y="${fs*.35}" text-anchor="middle" font-family="Int" font-weight="800" font-size="${fs}" fill="${INK}">${txt}</text></g>`}
function cloud(id,w,h,tail,inner=''){const R=mulberry(id.length*53+w);let bumps='';const n=Math.round((w+h)/62);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;bumps+=`<circle cx="${(Math.cos(a)*w*.46).toFixed(1)}" cy="${(Math.sin(a)*h*.42).toFixed(1)}" r="${(h*.2+R()*h*.07).toFixed(1)}"/>`}
  const tl=tail?`<circle cx="${tail[0]*.55}" cy="${tail[1]*.55}" r="16"/><circle cx="${tail[0]}" cy="${tail[1]}" r="10"/>`:'';
  return `<g id="${id}" opacity="0"><g filter="url(#sticker)" fill="#FFFDF7"><ellipse rx="${w*.5}" ry="${h*.45}"/>${bumps}${tl}</g>${inner}</g>`}
function staff(id,w){ // five lines + notes for the melody bubble
  const notes=[[0,0],[1,0],[2,1],[3,0],[4,3],[5,2],[6.5,0],[7.5,0],[8.5,1],[9.5,0],[10.5,4],[11.5,3]];
  return `<g id="${id}"><clipPath id="${id}cl"><rect x="${-w/2}" y="-120" width="${w}" height="240"/></clipPath>
   <g stroke="${INK}" stroke-width="3" opacity=".55">${[0,1,2,3,4].map(i=>`<path d="M${-w/2},${-40+i*20} L${w/2},${-40+i*20}"/>`).join('')}</g>
   <g clip-path="url(#${id}cl)"><g id="${id}sc">${notes.map(([x,p],i)=>`<g id="${id}n${i}" opacity="0"><g transform="translate(${-w/2+50+x*58} ${40-p*12}) scale(.8)">${NOTE(NOTE_COL[i%5])}</g></g>`).join('')}</g></g></g>`}

// ---------------------------------------------------------------- build
function build(){
  const PAPER=makePaper(W,H,'#EDE4D2',23);makeGrain();

  // ===== Scene 1: cafe, someone taps a song =====
  scene('cafe',`<svg class="full" viewBox="0 0 1080 1920">
    <g id="cfCam">
      <rect width="1080" height="1920" fill="#E2B57E"/>
      <rect y="0" width="1080" height="1330" fill="url(#none)"/>
      <g opacity=".22" stroke="#9C6B3C" stroke-width="6">${Array.from({length:12},(_,i)=>`<path d="M${i*96},0 L${i*96},1330"/>`).join('')}</g>
      <g filter="url(#sticker)"><rect x="380" y="300" width="320" height="230" rx="6" fill="#F4ECDD"/></g>
      <path d="M410,500 L490,400 L540,450 L590,380 L670,500 Z" fill="#2F7F86"/><circle cx="620" cy="350" r="24" fill="#F2B33D"/>
      <path d="M540,0 L540,150" stroke="${INK}" stroke-width="4"/><path d="M480,210 C480,160 600,160 600,210 Z" fill="#2E4A6B"/><ellipse cx="540" cy="214" rx="40" ry="10" fill="#FFE9A8"/>
      <!-- table (behind the characters' arms) -->
      <path d="M-40,1330 L1120,1330 L1120,1640 L-40,1640 Z" fill="#A06A47"/><path d="M-40,1330 L1120,1330" stroke="#7A4E33" stroke-width="6"/>
      <g opacity=".25" stroke="#6E452D" stroke-width="3" fill="none"><path d="M0,1400 C300,1390 700,1420 1080,1400"/><path d="M0,1480 C400,1470 600,1500 1080,1480"/><path d="M0,1560 C300,1550 800,1580 1080,1560"/></g>
      <path d="M-40,1640 L1120,1640 L1120,1920 L-40,1920 Z" fill="#7A4E33"/>
      <g filter="url(#sticker)"><path d="M820,1440 L900,1440 L892,1530 L828,1530 Z" fill="#F4ECDD"/><path d="M900,1460 C930,1460 930,1505 896,1505" stroke="#F4ECDD" stroke-width="12" fill="none"/></g>
      <ellipse cx="860" cy="1444" rx="38" ry="8" fill="#5A3A24"/>
      <g transform="translate(-420 547) scale(.9)">${makeChar('rk',{...RAKA,cut:870})}</g>
      <g transform="translate(60 547) scale(.9)">${makeChar('sr',{...SARI,cut:870})}</g>
      <g id="rings">${TAPS.map((_,i)=>`<ellipse id="ring${i}" cx="0" cy="0" rx="40" ry="12" fill="none" stroke="#FFF3D6" stroke-width="5" opacity="0"/>`).join('')}</g>
      <g id="toks">${tokWords('tk',TAPS.length,'ArchBlack',58,'#FFF3D6')}</g>
      <g id="srQ" opacity="0"><g filter="url(#sticker)"><circle r="46" fill="#D1FD04" stroke="#17181A" stroke-width="3"/></g><text y="22" text-anchor="middle" font-family="ArchBlack" font-size="62" fill="${INK}">?</text></g>
      <g id="rkN" opacity="0"><g filter="url(#sticker)"><circle r="46" fill="#FFFDF7"/></g><g transform="translate(-6 22) scale(.8)">${NOTE('#2F7F86')}</g></g>
    </g></svg>
    ${logoBadge('thLogo',390,1560)}
    ${capBlock('thCap',[words('Coba tebak…'),mark('ini lagu apa?')],'left:0;width:1080px;text-align:center;top:230px;font-size:116px;display:none','cap')}
    ${capBlock('cTebak',[words('Coba tebak…'),words('ini lagu apa?')],'left:70px;top:190px;font-size:84px')}
    ${capBlock('cSusah',[words('Susah, ya?')],'left:70px;top:190px;font-size:84px')}
    ${capBlock('cYakin',[words('Padahal yang ngetuk'),mark('yakin banget')+' '+words('ini gampang.')],'left:70px;top:190px;font-size:66px')}`);

  // ===== Scene 2: the 1990 study =====
  const fig=(x,col,ear)=>`<g transform="translate(${x} 1060)"><g filter="url(#sticker)"><circle cy="-190" r="70" fill="${SKIN}"/><path d="M-110,40 C-110,-60 -60,-100 0,-100 C60,-100 110,-60 110,40 Z" fill="${col}"/></g>
     ${ear?`<circle cx="-62" cy="-180" r="22" fill="${SKIN2}"/>`:''}<circle cx="-22" cy="-196" r="7" fill="${INK}"/><circle cx="22" cy="-196" r="7" fill="${INK}"/></g>`;
  const dots=Array.from({length:120},(_,i)=>{const r=Math.floor(i/12),c=i%12;return `<circle id="d${i}" cx="${188+c*64}" cy="${1920+560+r*64}" r="23" fill="#CFC6B6"/>`}).join('');
  scene('study',`<svg class="full" viewBox="0 0 1080 1920"><g id="stCam">
    <rect width="1080" height="3840" fill="#EFE6D3"/>
    <g id="card" opacity="0"><g filter="url(#sticker)"><rect x="-300" y="-95" width="600" height="190" rx="6" fill="#FBF6EA"/></g>
      <rect x="-80" y="-112" width="160" height="34" fill="rgba(232,222,196,.92)" transform="rotate(-3)"/>
      <text y="-12" text-anchor="middle" font-family="Type" font-weight="700" font-size="44" fill="${INK}">Elizabeth Newton</text>
      <text y="44" text-anchor="middle" font-family="Type" font-weight="700" font-size="30" fill="#5E554A">Psikologi, Stanford University</text></g>
    <g id="lab" opacity="0" transform="translate(-135 -40) scale(1.25)">
      <path d="M90,1080 L990,1080" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M180,1080 L160,1300 M900,1080 L920,1300" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
      ${fig(300,'#2F7F86',false)}${fig(780,'#D9A441',true)}
      <g id="tapHand"><g filter="url(#sticker)"><circle r="26" fill="${SKIN}"/></g></g>
      <g id="labToks">${tokWords('lt',6,'ArchBlack',40,INK)}</g>
      <g id="hbBub" opacity="0"><g filter="url(#sticker)"><rect x="-190" y="-48" width="380" height="96" rx="48" fill="#FFFDF7"/><circle cx="60" cy="70" r="14" fill="#FFFDF7"/><circle cx="84" cy="100" r="9" fill="#FFFDF7"/></g>
        <text y="16" text-anchor="middle" font-family="Hand" font-weight="700" font-size="48" fill="${INK}">♪ Happy Birthday ♪</text></g>
      <g id="lisQ" opacity="0"><g filter="url(#sticker)"><circle r="44" fill="#D1FD04" stroke="#17181A" stroke-width="3"/></g><text y="20" text-anchor="middle" font-family="ArchBlack" font-size="58" fill="${INK}">?</text></g>
      <g font-family="Type" font-weight="700" fill="${INK}">
        <g id="tgA" opacity="0"><rect x="-130" y="-30" width="260" height="60" fill="#D1FD04"/><text y="12" text-anchor="middle" font-size="34">PENGETUK</text></g>
        <g id="tgB" opacity="0"><rect x="-150" y="-30" width="300" height="60" fill="#F4ECDD" stroke="${INK}" stroke-width="3"/><text y="12" text-anchor="middle" font-size="34">PENDENGAR</text></g></g>
    </g>
    <!-- section 2 -->
    <g id="dotsG" opacity="0">${dots}</g>
    <path id="halfBox" d="M150,${1920+522} L930,${1920+522} L930,${1920+850} L150,${1920+850} Z" fill="none" stroke="#C98A1E" stroke-width="6" stroke-dasharray="18 12" opacity="0"/>
    <g id="lgA" opacity="0"><rect x="150" y="${1920+1240}" width="780" height="96" rx="48" fill="none" stroke="#C98A1E" stroke-width="5" stroke-dasharray="14 10"/>
      <text x="540" y="${1920+1302}" text-anchor="middle" font-family="Int" font-weight="800" font-size="40" fill="#8A6A2A">Perkiraan: 60 lagu (50%)</text></g>
    <g id="lgB" opacity="0"><g filter="url(#sticker)"><rect x="150" y="${1920+1370}" width="780" height="110" rx="55" fill="#D1FD04"/></g>
      <text x="540" y="${1920+1442}" text-anchor="middle" font-family="Int" font-weight="800" font-size="46" fill="${INK}">Kenyataan: 3 lagu (2,5%)</text></g>
    <g id="n120" opacity="0"><text x="540" y="${1920+1210}" text-anchor="middle" font-family="Type" font-weight="700" font-size="34" fill="#5E554A">● = 1 lagu yang diketuk</text></g>
    </g></svg>
    <div class="abs" id="stFoot" style="left:0;top:0;width:1080px;height:1920px">
      ${fpan('fpH',118,650,844,1010,-1.4)}
      <div class="abs" id="flash" style="inset:0;background:#FFF6DA;opacity:0"></div></div>
    <div class="abs tape" id="sTape" style="left:70px;top:170px">TAHUN 1990</div>
    ${capBlock('cBerapa',[words('Kira-kira berapa'),words('yang bakal')+' '+mark('ketebak?')],'left:70px;top:200px;font-size:76px')}
    ${capBlock('cTiga',[words('Dari 120 lagu…'),words('cuma')+' '+mark('3 yang ketebak.')],'left:70px;top:200px;font-size:76px')}`);

  // ===== Scene 3: what each one hears =====
  scene('heads',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#22304A"/>
    <g transform="translate(-460 1120) scale(.95)">${makeChar('rk3',RAKA)}</g>
    <g transform="translate(80 1120) scale(.95)">${makeChar('sr3',SARI)}</g>
    <g id="bA">${cloud('bAc',410,410,[40,240],`<g id="bAin">${staff('stf',360)}<text id="hbTxt" y="120" text-anchor="middle" font-family="Hand" font-weight="700" font-size="44" fill="${INK}" opacity="0">♪ Happy Birthday ♪</text></g>`)}</g>
    <g id="bB">${cloud('bBc',410,410,[-40,240],`<g id="bBin">${tokWords('bt',6,'ArchBlack',62,'#8A8F98')}</g>`)}</g>
    <g font-family="Type" font-weight="700">
      <g id="tg3A" opacity="0"><rect x="-130" y="-30" width="260" height="60" fill="#D1FD04"/><text y="12" text-anchor="middle" font-size="34" fill="${INK}">PENGETUK</text></g>
      <g id="tg3B" opacity="0"><rect x="-150" y="-30" width="300" height="60" fill="#F4ECDD"/><text y="12" text-anchor="middle" font-size="34" fill="${INK}">PENDENGAR</text></g></g>
    </svg>
    ${capBlock('cKenapa',[words('Kenapa bisa'),mark('meleset')+' '+words('sejauh itu?')],'left:70px;top:190px;font-size:80px','cap light')}
    <div class="abs tape" id="cokTape" style="left:70px;top:170px;font:700 46px/1 Type;padding:20px 30px 16px;opacity:0">CURSE OF KNOWLEDGE</div>
    ${capBlock('cLupa',[words('Begitu tahu sesuatu,'),words('kita lupa rasanya'),mark('nggak tahu.')],'left:70px;top:270px;font-size:66px','cap light')}`);

  // ===== Scene 4: briefing a designer =====
  scene('office',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#CBD8D0"/><rect y="1560" width="1080" height="360" fill="#AFC0B6"/>
    <g opacity=".35"><rect x="80" y="1080" width="160" height="200" rx="8" fill="#F4ECDD"/><rect x="270" y="1130" width="120" height="150" rx="8" fill="#F4ECDD"/></g>
    <g transform="translate(-470 1030) scale(.95)">${makeChar('rk4',{...RAKA,handR:`<g>${HAND}</g>`})}</g>
    <g transform="translate(70 1060) scale(.92)">${makeChar('sr4',SARI)}</g>
    <g filter="url(#sticker)"><rect x="560" y="1690" width="560" height="260" fill="#8B5A3C"/><rect x="540" y="1670" width="580" height="34" rx="8" fill="#A06A47"/>
      <path d="M690,1670 L720,1560 L960,1560 L990,1670 Z" fill="#3B4252"/><rect x="660" y="1662" width="360" height="16" rx="6" fill="#2A2F3A"/></g>
    <circle cx="840" cy="1615" r="16" fill="#9AA3B5"/>
    <g id="refCard" opacity="0"><g filter="url(#sticker)"><rect x="-80" y="-105" width="160" height="210" rx="8" fill="#FBF6EA"/></g>${poster('refP',0,0,.58)}</g>
    ${speech('spR',330,900,560,150,'“Bikin yang lebih WAH, ya!”',40,'M-120,70 L-170,140 L-60,70 Z')}
    <g id="tbA">${cloud('tbAc',405,390,[30,230],poster('posA',0,0,.95))}</g>
    <g id="tbB">${cloud('tbBc',405,390,[-30,230],`<g id="tbBe">${tokWords('ot',3,'ArchBlack',60,'#8A8F98')}</g>${poster('posB',0,0,.95)}`)}</g>
    <g id="mnA">${[0,1,2].map(i=>`<g id="mna${i}" opacity="0"><g transform="scale(.8)">${NOTE(NOTE_COL[i])}</g></g>`).join('')}</g>
    <g id="mnB">${[0,1,2].map(i=>`<g id="mnb${i}" opacity="0"><g transform="scale(.8)">${NOTE(NOTE_COL[i+2])}</g></g>`).join('')}</g>
    </svg>
    ${capBlock('cPengetuk',[words('Kita semua pernah'),mark('jadi pengetuk.')],'left:70px;top:190px;font-size:80px')}
    ${capBlock('cLagu',[words('Orang lain nggak dengar'),mark('lagu di kepalamu.')],'left:70px;top:190px;font-size:70px')}`);

  // ===== Scene 5: end =====
  const slats=Array.from({length:9},(_,i)=>{const x=326+i*48,u=(x+20-300)/480,y=1186+128*u*(1-u)-12;return `<rect id="sl${i}" x="${x}" y="${y.toFixed(1)}" width="40" height="26" rx="4" fill="#C98A3E" stroke="${INK}" stroke-width="3" opacity="0"/>`}).join('');
  scene('end',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#EFE6D3"/>
    <g id="bridge" opacity="0" style="display:none">
      <g filter="url(#sticker)"><path d="M0,1180 L300,1180 C320,1260 300,1400 330,1920 L0,1920Z" fill="#8B5A3C"/><path d="M1080,1180 L780,1180 C760,1260 780,1400 750,1920 L1080,1920Z" fill="#8B5A3C"/></g>
      <path d="M300,1186 Q540,1250 780,1186" stroke="#5E4632" stroke-width="5" fill="none"/>
      ${slats}
      <text x="150" y="1300" text-anchor="middle" font-family="ArchBlack" font-size="44" fill="#F4ECDD">KAMU</text><text x="930" y="1300" text-anchor="middle" font-family="ArchBlack" font-size="44" fill="#F4ECDD">MEREKA</text>
    </g></svg>
    ${capBlock('cEnd',[words('Kamu sudah dengar lagunya.'),mark('Mereka belum.')],'left:70px;top:720px;font-size:74px')}
    ${endBrandHTML()}
    <div class="abs" id="ctaQ" style="left:0;width:1080px;top:860px;text-align:center;opacity:0;font:700 42px/1.1 Int;color:#3A342C">Mau belajar bercerita kayak gini lagi?</div>
    <div class="abs" id="ctaBtn" style="left:340px;top:950px;width:400px;height:116px;opacity:0">
      <div id="ctaRip" style="position:absolute;left:50%;top:50%;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;border:6px solid #17181A;opacity:0"></div>
      <div id="ctaPill" style="position:absolute;left:0;right:0;top:0;height:116px;border-radius:58px;background:#FFD93B;border:5px solid #17181A;box-shadow:0 10px 0 #17181A;display:flex;align-items:center;justify-content:center;font:900 54px/1 Arch;color:#17181A;letter-spacing:-.01em"><span id="ctaTxt">+ Follow</span></div>
    </div>`);

  const ov=document.createElement('div');ov.id='paperOv';ov.style.backgroundImage=`url(${PAPER})`;stage.appendChild(ov);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  const v=document.createElement('div');v.id='vig';stage.appendChild(v);
  const f=document.createElement('div');f.id='fade';stage.appendChild(f);
}

// ---------------------------------------------------------------- renderers
const HANDW=[390,1429]; // Raka's tapping hand on the cafe table (world)
function renderCafe(t){
  const tp=step(t);
  // camera: close on the tapping hand, then pull back
  const z=E.inOutCubic(P(t,L[1].a-.4,1.3));const S=lerp(2.3,1.3,z),cx=lerp(470,540,z),cy=lerp(1380,1150,z);
  tr('cfCam',`translate(${540-cx*S} ${960-cy*S}) scale(${S})`);
  const lift=tapLift(t,TAP0);
  const lx=(HANDW[0]+420)/.9,ly=(HANDW[1]-547)/.9;
  const smug=P(tp,L[1].a+.1,.5);
  poseChar('rk',{open:.92-blinkAt(tp,[1.4,L[1].a+2.9])*.9,look:[lerp(.5,.8,smug),lerp(.6,0,smug)],headR:-3+Math.sin(tp*1.6)*1.5+smug*3,brow:-smug*.3,browUp:smug*.5,smile:.5+smug*.4,
    hL:[700,980],hLr:20,hR:[lx,ly-lift*46],hRr:-30,tt:tp});
  const conf=P(tp,TAP0+1.0,.6);
  poseChar('sr',{open:.95-blinkAt(tp,[2.2,TAP0+3.3,L[1].a+3.4])*.9,look:[lerp(0,-.7,conf),lerp(.3,-.5,conf)],headR:lerp(0,7,conf)+Math.sin(tp*1.3)*1.2,brow:conf*.8,browUp:conf*.3,smile:lerp(.3,-.3,conf),
    hL:[700,980],hR:[900,980],tt:tp});
  TAPS.forEach((_,i)=>{const p=tapHit(t,TAP0,i);const R=mulberry(i*91+7);const rx=HANDW[0]+(R()-.5)*170,ry=HANDW[1]-70-R()*90;
    I('ring'+i).setAttribute('opacity',p>0&&p<1?(1-p)*.9:0);tr('ring'+i,`translate(${HANDW[0]+8} ${HANDW[1]+22}) scale(${1+p*2.2})`);
    const q=P(t,TAP0+TAPS[i],.7);I('tk'+i).setAttribute('opacity',q>0&&q<1?Math.min(1,(1-q)*2.2):0);tr('tk'+i,`translate(${rx.toFixed(0)} ${(ry-q*30).toFixed(0)}) rotate(${((R()-.5)*24).toFixed(0)}) scale(${E.outBack(P(t,TAP0+TAPS[i],.18))*.9||.001})`)});
  popIn('srQ',P(tp,L[1].a+.7,.3),900,790,8);popIn('rkN',P(tp,L[1].a+2.2,.3),190,790,-8);
  reveal(I('cTebak'),t,L[0].a+.1,.07,.6);exitWords(I('cTebak'),t,L[1].a-.6);
  reveal(I('cSusah'),t,L[1].a+.5,.07,.6);exitWords(I('cSusah'),t,L[1].a+1.4);
  reveal(I('cYakin'),t,L[1].a+1.6,.06,.6);hlp(I('cYakin'),E.outCubic(P(t,L[1].a+2.5,.45)));
}
function renderStudy(t){
  const pan=E.inOutCubic(P(t,L[4].a-.5,.9));tr('stCam',`translate(0 ${(-pan*1920).toFixed(1)})`);
  const onH=t<FH1+.1;I('stFoot').style.display=onH||Math.abs(t-FH1)<.2?'block':'none';I('fpH').style.display=onH?'block':'none';
  if(onH){foot('fpHi','hall',FH0,t);const pin=E.outBack(P(t,FH0+.15,.4));I('fpH').style.transform=`rotate(-1.4deg) translateY(${(1-pin)*80}px) scale(${lerp(1.08,1,pin)+P(t,FH0,FH1-FH0)*.04})`}
  I('flash').style.opacity=Math.max(0,1-Math.abs(t-FH1)/.14);
  const tp=P(t,L[2].a+.1,.3);I('sTape').style.opacity=(tp>0?1:0)*(1-P(t,L[4].a-.5,.3));I('sTape').style.transform=`rotate(-2deg) scale(${lerp(1.2,1,E.outBack(tp))})`;
  const cp=P(t,L[2].a+1.9,.35);I('card').setAttribute('opacity',cp>0?1:0);tr('card',`translate(540 480) rotate(${lerp(-8,-2,E.outBack(cp))}) scale(${E.outBack(cp)||.001})`);
  const lb=P(t,L[3].a-.2,.5);I('lab').setAttribute('opacity',lb);
  // looping taps in the lab
  const u=(t-L[3].a)%1.1,hit=u<.12;tr('tapHand',`translate(420 ${1062-Math.sin(Math.PI*clamp(u/1.1))*40})`);
  for(let i=0;i<6;i++){const k=Math.floor((t-L[3].a)/1.1)-i;const q=((t-L[3].a)%1.1+i*1.1)/1.4;const on=k>=0&&q<1&&t>L[3].a;
    I('lt'+i).setAttribute('opacity',on?(1-q):0);tr('lt'+i,`translate(${470+(k%3)*40} ${1010-q*60})`)}
  popIn('tgA',P(t,L[3].a+.3,.35),300,1380,-3);popIn('hbBub',P(t,L[3].a+1.9,.35),330,720,-2);popIn('tgB',P(t,L[3].a+3.4,.35),780,1380,3);popIn('lisQ',P(t,L[3].a+4.0,.3),860,760,8);
  // section 2: 120 dots
  const dp=P(t,L[4].a+.1,1.0);for(let i=0;i<120;i++){const r=Math.floor(i/12);const s=E.outBack(P(t,L[4].a+.1+r*.07+(i%12)*.012,.3));
    const pred=P(t,L[4].a+3.6+r*.05,.25)*(1-P(t,L[5].a+.9+(9-r)*.04,.35));const hitI=(i===17||i===66||i===103);const win=hitI?E.outBack(P(t,L[5].a+3.0+(i===66?.15:i===103?.3:0),.35)):0;
    const el=I('d'+i);el.setAttribute('fill',win>0?'#F2B33D':pred>.5&&r<5?'#F6D98A':'#CFC6B6');el.setAttribute('r',(23*(s||0)*(1+win*.45)).toFixed(1));
    if(win>0){el.setAttribute('stroke',INK);el.setAttribute('stroke-width',4)}else el.removeAttribute('stroke')}
  I('dotsG').setAttribute('opacity',dp>0?1:0);I('n120').setAttribute('opacity',P(t,L[4].a+1.2,.4));
  I('halfBox').setAttribute('opacity',P(t,L[4].a+3.6,.3));I('lgA').setAttribute('opacity',P(t,L[4].a+3.8,.3));
  const lgb=P(t,L[5].a+3.3,.35);I('lgB').setAttribute('opacity',lgb>0?1:0);tr('lgB',`translate(540 ${1920+1425}) scale(${E.outBack(lgb)||.001}) translate(-540 ${-(1920+1425)})`);
  reveal(I('cBerapa'),t,L[4].a+1.0,.06,.6);hlp(I('cBerapa'),E.outCubic(P(t,L[4].a+2.2,.45)));exitWords(I('cBerapa'),t,L[5].a+.3);
  reveal(I('cTiga'),t,L[5].a+.7,.06,.6);hlp(I('cTiga'),E.outCubic(P(t,L[5].a+3.0,.45)));
}
function renderHeads(t){
  const tp=step(t);const lift=tapLift(t,TAP1,6);
  const tapping=t>TAP1-.5&&t<TAP1+3;
  poseChar('rk3',{open:.92-blinkAt(tp,[L[6].a+1.0,L[7].a+1.8,L[8].a+3.1])*.9,look:[.6,-.6],headR:-4+Math.sin(tp*1.5)*1.5,smile:.6,brow:-.1,browUp:.3,
    hL:[700,990],hR:tapping?[930,1000-lift*50]:[910,990],hRr:-25,tt:tp});
  const blank=P(tp,TAP1+.3,.5);
  poseChar('sr3',{open:.95-blinkAt(tp,[L[6].a+1.6,L[7].a+2.6,L[8].a+4.0])*.9,look:[lerp(-.4,0,blank),-.7],headR:lerp(2,8,blank)+Math.sin(tp*1.2)*1.2,brow:.6*blank,smile:lerp(.2,-.3,blank),hL:[700,990],hR:[900,990],tt:tp});
  const ba=P(t,L[7].a+.9,.35),bb=P(t,L[7].a+3.5,.35);
  popIn('bAc',ba,290,1010,-2);popIn('bBc',bb,795,1010,2);
  for(let i=0;i<12;i++){const p=E.outBack(P(t,L[7].a+2.2+i*.1,.3));const bounce=tapping?Math.max(0,1-Math.abs(t-(TAP1+TAPS[Math.min(i,5)]))*6)*10:0;
    I('stfn'+i).setAttribute('opacity',p>0?1:0);tr('stfn'+i,`translate(0 ${(-bounce).toFixed(1)}) scale(1)`)}
  tr('stfsc',`translate(${(-((t-L[7].a)*14)%58).toFixed(1)} 0)`);I('hbTxt').setAttribute('opacity',P(t,L[7].a+3.0,.4));
  for(let i=0;i<6;i++){const q=P(t,TAP1+TAPS[i],.3);const R=mulberry(i*17+3);I('bt'+i).setAttribute('opacity',q>0?1:0);
    tr('bt'+i,`translate(${((i%3)-1)*120+(R()-.5)*30} ${(Math.floor(i/3)*90-40)}) rotate(${((R()-.5)*20).toFixed(0)}) scale(${E.outBack(q)||.001})`)}
  popIn('tg3A',P(t,L[7].a+1.1,.3),300,1800,-3);popIn('tg3B',P(t,L[7].a+3.7,.3),800,1800,3);
  
  reveal(I('cKenapa'),t,L[6].a+.05,.07,.6);hlp(I('cKenapa'),E.outCubic(P(t,L[6].a+.8,.45)));exitWords(I('cKenapa'),t,L[7].a+.6);
  const ct=P(t,L[8].a+.2,.3);I('cokTape').style.opacity=ct>0?1:0;I('cokTape').style.transform=`rotate(-2deg) scale(${lerp(1.3,1,E.outBack(ct))})`;
  reveal(I('cLupa'),t,L[8].a+1.6,.06,.6);hlp(I('cLupa'),E.outCubic(P(t,L[8].a+4.2,.45)));
}
function renderOffice(t){
  const tp=step(t),s9=L[9].a,s10=L[10].a,s11=L[11].a;
  const sp=P(t,s9+3.3,.3)*(1-P(t,s10+.1,.3));popIn('spR',sp,330,900,-2);
  const ta=P(t,s10+.2,.35);popIn('tbAc',ta,292,830,-2);
  const tb=P(t,s10+2.5,.35);popIn('tbBc',tb,790,830,2);
  for(let i=0;i<3;i++){const q=P(t,s10+3.3+i*.2,.25);I('ot'+i).setAttribute('opacity',q>0?1:0);tr('ot'+i,`translate(${(i-1)*120} ${i===1?-40:20}) rotate(${(i-1)*10}) scale(${E.outBack(q)||.001})`)}
  const got=E.outCubic(P(t,s11+3.5,.5));I('tbBe').setAttribute('opacity',1-got);I('posB').setAttribute('opacity',got);
  const show=P(t,s11+2.7,.4);
  // Raka: briefing gesture, then holds up the reference card
  const gest=Math.sin(P(tp,s9+3.3,1.4)*Math.PI);
  const hr=show>0?[lerp(930,1020,E.outBack(show)),lerp(990,700,E.outBack(show))]:[lerp(930,1000,gest),lerp(990,760,gest)];
  poseChar('rk4',{open:.95-blinkAt(tp,[s9+2.2,s10+2.0,s11+1.6])*.9,look:[.8,-.4],headR:-3+Math.sin(tp*1.6)*1.5+gest*3,smile:.5+P(tp,s11+3.7,.5)*.3,browUp:gest*.4,
    hL:[690,980],hR:hr,hRr:-40,tt:tp,jolt:gest*.4});
  const rcx=-470+hr[0]*.95,rcy=1030+hr[1]*.95-120;I('refCard').setAttribute('opacity',show>0?1:0);tr('refCard',`translate(${rcx.toFixed(1)} ${rcy.toFixed(1)}) rotate(${lerp(-20,-6,show)}) scale(${E.outBack(show)||.001})`);
  const conf=P(tp,s10+2.6,.5)*(1-got),aha=P(tp,s11+3.5,.3);
  poseChar('sr4',{open:.95+aha*.1-blinkAt(tp,[s9+3.0,s10+1.6,s11+2.2])*.9,look:[lerp(-.7,-.8,conf),lerp(-.3,-.6,conf)],headR:lerp(0,7,conf)-aha*3+Math.sin(tp*1.2)*1.2,brow:conf*.9-aha*.2,browUp:aha*.6,
    smile:lerp(.2,-.4,conf)+aha*.9*(1-P(tp,s11+7.2,.3)*.0),mouthO:aha*(1-P(tp,s11+4.1,.4))*.6,sweat:conf,hL:[700,1000],hR:[900,1000],tt:tp});
  // notes rising from both bubbles ("ikut dengar melodinya")
  for(let i=0;i<3;i++){for(const [k,x0] of [['a',280],['b',800]]){const q=P(t,s11+4.5+i*.35+(k==='b'?.18:0),1.6);
    I('mn'+k+i).setAttribute('opacity',q>0&&q<1?Math.min(1,(1-q)*2):0);tr('mn'+k+i,`translate(${x0-120+i*120+Math.sin(q*6+i)*14} ${630-q*200})`)}}
  reveal(I('cPengetuk'),t,s9+.15,.07,.6);hlp(I('cPengetuk'),E.outCubic(P(t,s9+.9,.45)));exitWords(I('cPengetuk'),t,s9+2.6);
  reveal(I('cLagu'),t,s11+.45,.06,.6);hlp(I('cLagu'),E.outCubic(P(t,s11+1.6,.45)));exitWords(I('cLagu'),t,s11+2.6);
}
function renderEnd(t){
  const s=L[11].b+.3;
  reveal(I('cEnd'),t,s+.2,.05,.55);hlp(I('cEnd'),E.outCubic(P(t,s+1.0,.4)));exitWords(I('cEnd'),t,s+2.1);
  renderEndBrand(t,s+1.9);
  const c=L[12].a,q=P(t,c-.1,.4);I('ctaQ').style.opacity=q;I('ctaQ').style.transform=`translateY(${(1-E.outCubic(q))*24}px)`;
  const bp=P(t,c+.4,.4),tap=c+2.2,pr=P(t,tap,.12)*(1-P(t,tap+.12,.25));I('ctaBtn').style.opacity=bp>0?1:0;
  I('ctaBtn').style.transform=`scale(${(E.outBack(bp)||.001)*(1-.08*pr)})`;I('ctaPill').style.boxShadow=`0 ${10-8*pr}px 0 #17181A`;I('ctaPill').style.top=(8*pr)+'px';
  const done=t>=tap+.1;I('ctaTxt').textContent=done?'✓ Following':'+ Follow';ctaState(done);
  const rp=P(t,tap,.5);I('ctaRip').style.opacity=rp>0&&rp<1?(1-rp):0;I('ctaRip').style.transform=`scale(${1+rp*3.2})`;
}

// ---------------------------------------------------------------- timeline
const SC=[
 {id:'cafe',a:0,b:L[2].a,r:renderCafe},
 {id:'study',a:L[2].a-.6,b:L[6].a,tin:'slide',r:renderStudy},
 {id:'heads',a:L[6].a-.6,b:L[9].a,tin:'slide',r:renderHeads},
 {id:'office',a:L[9].a-.6,b:L[11].b+.9,tin:'slide',r:renderOffice},
 {id:'end',a:L[11].b+.3,b:DUR,tin:'up',r:renderEnd},
];
const TR=.6;
function renderThumb(){
  const el=I('cafe');el.style.display='block';el.style.transform='';el.style.zIndex=1;$('.shade',el).style.opacity=0;
  renderCafe(TAP0+3.2);I('cTebak').style.display='none';I('thCap').style.display='block';reveal(I('thCap'),99,0);hlp(I('thCap'),1);I('thLogo').style.display='block';
}
async function renderFrame(t){
  PEND=[];I('thLogo').style.display='none';I('thCap').style.display='none';I('cTebak').style.display='';
  $$('.scene').forEach(e=>e.style.display='none');
  if(t<THUMB){renderThumb();$('#grain').getContext('2d').drawImage(GRAIN[0],0,0);$('#fade').style.opacity=0;renderSubs(t,true);await Promise.all(PEND);return}
  const vis=SC.filter(s=>t>=s.a&&t<s.b);
  SC.forEach((s,i)=>{if(!vis.includes(s))return;const el=I(s.id);el.style.display='block';let x=0,y=0,shade=0;
    if(s.tin&&t<s.a+TR){const p=E.inOutCubic(P(t,s.a,TR));if(s.tin==='slide')x=(1-p)*W;else y=(1-p)*H}
    const nx=SC[i+1];if(nx&&nx.tin&&t>=nx.a){const p=E.inOutCubic(P(t,nx.a,TR));if(nx.tin==='slide')x=-p*W*.29;else y=-p*H*.3;shade=p*.5}
    el.style.transform=`translate(${x}px,${y}px)`;el.style.zIndex=i+1;$('.shade',el).style.opacity=shade;s.r(t)});
  $('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);
  $('#fade').style.opacity=Math.max(P(t,DUR-1.0,1.0),1-P(t,THUMB,.4));
  renderSubs(t);await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();brandCTA();initSubs();await precomputeSubs(renderFrame);await renderFrame(0);return true})();
if(location.hash.startsWith('#play'))window.ready.then(()=>{const t0=performance.now();const loop=()=>{renderFrame(((performance.now()-t0)/1000)%DURATION);requestAnimationFrame(loop)};loop()});
