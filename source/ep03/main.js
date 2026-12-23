// ===================== Episode 3: Bersambung =====================
const W=1080,H=1920;
const SKIN='#C98B62',SKIN2='#B5754C',INK='#17181A';
const L=window.TL.L.map(([a,b])=>({a,b}));
const DUR=L[14].b+1.3;
const THUMB=0.1;
window.FOOT={scan:114};
window.SUB_CFG={hideLines:[1,9],y:t=>t>=L[8].a-.6&&t<L[13].a-.6?1110:1350}; // the first 3 frames are the cover (thumbnail)
const stage=document.getElementById('stage');
function scene(id,html){const d=document.createElement('div');d.className='scene';d.id=id;d.innerHTML=html+'<div class="shade"></div>';stage.appendChild(d);return d}
const RAKA={shirt:'#2F7F86',shirtDark:'#1F5F66'};
const SARI={shirt:'#D9A441',shirtDark:'#B5852E',hijab:'#C9727A',hijab2:'#A85A62',lashes:true,skin:'#C68E66',skin2:'#B07650'};

INCLUDE_RIG

// ---------------------------------------------------------------- pieces
function speech(id,w,h,lines,fs,tail){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="44" fill="#FFFDF7"/><path d="${tail}" fill="#FFFDF7"/></g>
  <text text-anchor="middle" font-family="Int" font-weight="700" font-size="${fs}" fill="#4A4540">${lines.map((l,i)=>`<tspan x="0" y="${(i-(lines.length-1)/2)*fs*1.25+fs*.35}">${l}</tspan>`).join('')}</text></g>`}
function sticker(id,txt,fill,col,fs=58,w){w=w||txt.length*fs*.72+60;return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="${-fs*.85}" width="${w}" height="${fs*1.7}" rx="${fs*.4}" fill="${fill}"/></g>
  <text y="${fs*.36}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${col}">${txt}</text></g>`}
function bang(id,fill='#D1FD04'){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><circle r="44" fill="${fill}" stroke="#17181A" stroke-width="3"/></g><text y="22" text-anchor="middle" font-family="ArchBlack" font-size="62" fill="${INK}">!</text></g>`}
function tapeLabel(id,txt,fs=40){const w=txt.length*fs*.62+56;return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.8}" width="${w}" height="${fs*1.6}" fill="rgba(232,222,196,.95)" transform="rotate(-2)"/>
  <text y="${fs*.32}" text-anchor="middle" font-family="Type" font-weight="700" font-size="${fs}" fill="${INK}" letter-spacing="2">${txt}</text></g>`}
function card(id,l1,l2,w=640){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="-95" width="${w}" height="190" rx="6" fill="#FBF6EA"/></g>
  <rect x="-80" y="-112" width="160" height="34" fill="rgba(232,222,196,.92)" transform="rotate(-3)"/>
  <text y="-10" text-anchor="middle" font-family="Type" font-weight="700" font-size="44" fill="${INK}">${l1}</text>
  <text y="46" text-anchor="middle" font-family="Type" font-weight="700" font-size="29" fill="#5E554A">${l2}</text></g>`}
function handLabel(id,txt,x,y,arrow,fs=46,col='#E0442B'){return `<g id="${id}" opacity="0"><text x="${x}" y="${y}" text-anchor="middle" font-family="Hand" font-weight="700" font-size="${fs}" fill="${col}">${txt}</text>
  <path id="${id}A" d="${arrow}" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></g>`}
// audience member seen from behind (origin at the neck)
function backHead(id,x,y,s,kind,col){
  const body=`<path d="M-200,300 C-200,130 -130,70 0,70 C130,70 200,130 200,300 Z" fill="${col}"/>`;
  const head=kind==='hijab'
    ?`<path d="M-150,120 C-150,40 -120,-160 0,-160 C120,-160 150,40 150,120 C80,150 -80,150 -150,120 Z" fill="#C9727A"/><path d="M-90,-110 C-40,-140 40,-140 90,-110" stroke="#A85A62" stroke-width="6" fill="none" opacity=".6"/>`
    :`<rect x="-36" y="0" width="72" height="80" fill="${SKIN2}"/><ellipse cx="-92" cy="-30" rx="17" ry="26" fill="${SKIN}"/><ellipse cx="92" cy="-30" rx="17" ry="26" fill="${SKIN}"/>
      <ellipse cx="0" cy="-44" rx="92" ry="108" fill="${kind==='grey'?'#A8A39B':'#2A1E1A'}"/>${kind==='grey'?`<ellipse cx="0" cy="-118" rx="46" ry="26" fill="${SKIN}" opacity=".9"/>`:''}`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g id="${id}"><g filter="url(#sticker)">${body}<g id="${id}h">${head}</g></g></g></g>`}
// jigsaw puzzle, 3x3, one missing piece
const PZ={x:285,y:830,s:170,miss:[2,1]};
function pieceShape(i,j,fill){const s=PZ.s,x=i*s,y=j*s;let k='';
  if(i<2)k+=`<circle cx="${x+s}" cy="${y+s/2}" r="27" fill="${fill}"/>`;if(j<2)k+=`<circle cx="${x+s/2}" cy="${y+s}" r="27" fill="${fill}"/>`;
  return `<rect x="${x+2}" y="${y+2}" width="${s-4}" height="${s-4}" rx="10" fill="${fill}"/>${k}`}
function puzzle(pre){const cols=['#F2B33D','#E9A12E'];let g='';
  for(let j=2;j>=0;j--)for(let i=2;i>=0;i--){if(i===PZ.miss[0]&&j===PZ.miss[1])continue;
    g+=`<g id="${pre}p${i}${j}" opacity="0"><g filter="url(#sticker)">${pieceShape(i,j,cols[(i+j)%2])}</g></g>`}
  const hx=PZ.miss[0]*PZ.s,hy=PZ.miss[1]*PZ.s;
  return `<g id="${pre}" transform="translate(${PZ.x} ${PZ.y})">
    <rect id="${pre}hole" x="${hx+8}" y="${hy+8}" width="${PZ.s-16}" height="${PZ.s-16}" rx="10" fill="#DCD0B8" stroke="#8A7B63" stroke-width="5" stroke-dasharray="16 11" opacity="0"/>
    ${g}</g>`}
function missing(id){const s=PZ.s;return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-s/2+2}" y="${-s/2+2}" width="${s-4}" height="${s-4}" rx="10" fill="#E0442B"/><circle cx="0" cy="${s/2}" r="27" fill="#E0442B"/></g>
  <text y="22" text-anchor="middle" font-family="ArchBlack" font-size="72" fill="#FFF3D6">?</text></g>`}
const HOLE_C=[PZ.x+PZ.miss[0]*PZ.s+PZ.s/2,PZ.y+PZ.miss[1]*PZ.s+PZ.s/2]; // world centre of the gap
// the drama on the TV
function drama(pre){return `<rect width="960" height="540" fill="#2B2350"/>
  <rect x="0" y="420" width="960" height="120" fill="#201A3C"/>
  <rect x="150" y="90" width="170" height="330" fill="#120E26"/><path id="${pre}door" d="M150,90 L320,90 L320,420 L150,420 Z" fill="#FFD98A"/>
  <path id="${pre}wedge" d="M150,420 L320,420 L520,540 L-40,540 Z" fill="#FFD98A" opacity=".45"/>
  <g fill="#0E0B1E"><circle cx="235" cy="190" r="34"/><path d="M190,420 L195,260 C200,228 270,228 275,260 L280,420 Z"/></g>
  <g id="${pre}fg" fill="#0E0B1E"><ellipse cx="740" cy="300" rx="110" ry="128"/><path d="M520,560 C530,450 610,410 740,410 C870,410 950,450 960,560 Z"/></g>
  <circle cx="752" cy="292" r="7" fill="#FFF3D6" id="${pre}tear" opacity="0"/>`}

// ---------------------------------------------------------------- build
function build(){
  const PAPER=makePaper(W,H,'#EDE4D2',31);makeGrain();

  // ===== Cover frame (thumbnail) =====
  scene('thumb',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#1B2238"/>
    <ellipse cx="540" cy="780" rx="760" ry="520" fill="#4B6FB0" opacity=".28"/>
    <g filter="url(#sticker)"><rect x="96" y="548" width="888" height="520" rx="22" fill="#121521"/></g>
    <svg x="120" y="572" width="840" height="472" viewBox="0 0 960 540">${drama('th')}<rect width="960" height="540" fill="#000" opacity=".55"/>
      <text x="480" y="300" text-anchor="middle" font-family="Type" font-weight="700" font-size="104" fill="#FFF3D6" letter-spacing="6">BERSAMBUNG</text>
      <text x="480" y="372" text-anchor="middle" font-family="Type" font-weight="700" font-size="54" fill="#FFF3D6" opacity=".8">. . .</text></svg>
    <g transform="translate(-660 760) scale(1.5)">${makeChar('th',SARI)}</g>
    <g transform="translate(860 590) rotate(9)"><g filter="url(#sticker)"><rect x="-120" y="-56" width="240" height="112" rx="14" fill="#101010"/></g>
      <text y="30" text-anchor="middle" font-family="ArchBlack" font-size="78" fill="#FF5A44">02:00</text></g>
    </svg>
    ${capBlock('thCap',[words('1 kata ini bikin'),words('kamu')+' '+mark('begadang.')],'left:0;width:1080px;text-align:center;top:250px;font-size:118px','cap light')}
    ${logoBadge('thLogo',740,1600,200)}`);

  // ===== Scene 1: the cliffhanger (TV at 2am) =====
  scene('tv',`<svg class="full" viewBox="0 0 1080 1920">
    <g id="shotA"><g id="tvCam">
      <rect width="1080" height="1920" fill="#1B2238"/>
      <g transform="translate(20 200)"><g filter="url(#sticker)"><rect x="660" y="260" width="300" height="360" rx="6" fill="#26304C"/></g>
      <path d="M672,272 L948,272 L948,608 L672,608 Z" fill="#2E3A5C"/><circle cx="880" cy="350" r="40" fill="#F4ECDD" opacity=".85"/><circle cx="866" cy="340" r="40" fill="#2E3A5C"/>
      <path d="M810,272 L810,608 M672,440 L948,440" stroke="#26304C" stroke-width="12"/></g>
      <g transform="translate(-20 230)"><g filter="url(#sticker)"><rect x="110" y="330" width="220" height="170" rx="4" fill="#3A2F45"/></g><path d="M130,480 L190,410 L230,450 L270,400 L310,480 Z" fill="#5A4A6A"/></g>
      <g filter="url(#sticker)"><path d="M90,1140 C90,1060 140,1030 220,1030 L860,1030 C940,1030 990,1060 990,1140 L990,1560 L90,1560 Z" fill="#5B3B5E"/></g>
      <g transform="translate(-300 459) scale(1.05)">${makeChar('sa',SARI)}</g>
      <g filter="url(#sticker)"><path d="M60,1420 C200,1380 880,1380 1020,1420 L1060,1920 L20,1920 Z" fill="#7A5A8C"/></g>
      <g opacity=".3" stroke="#5E4470" stroke-width="5" fill="none"><path d="M140,1520 C380,1490 700,1500 940,1530"/><path d="M110,1640 C400,1610 700,1620 980,1650"/></g>
      <g id="bowl"><g filter="url(#sticker)"><path d="M440,1420 L640,1420 C636,1500 600,1530 540,1530 C480,1530 444,1500 440,1420 Z" fill="#E0442B"/></g>
        <g fill="#FFF3D6">${[[470,1412],[505,1402],[540,1410],[575,1400],[610,1412],[490,1392],[560,1388],[525,1384]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17"/>`).join('')}</g>
        <path d="M470,1440 L476,1500 M520,1440 L522,1510 M570,1440 L566,1508 M615,1440 L606,1496" stroke="#FFF3D6" stroke-width="10" opacity=".7"/></g>
      <g id="pops">${Array.from({length:7},(_,i)=>`<circle id="pk${i}" r="16" fill="#FFF3D6" stroke="${INK}" stroke-width="3" opacity="0"/>`).join('')}</g>
      <g id="tvHand"><g transform="translate(424 1467)">${HAND}</g></g>
      <g filter="url(#sticker)"><rect x="40" y="1240" width="260" height="190" rx="8" fill="#3A2A26"/></g>
      <g filter="url(#sticker)"><rect x="70" y="1160" width="200" height="96" rx="12" fill="#0E0E10"/></g>
      <text id="clockT" x="170" y="1230" text-anchor="middle" font-family="ArchBlack" font-size="60" fill="#FF5A44">01:59</text>
      <rect id="tvGlow" width="1080" height="1920" fill="#7FB0FF" opacity=".1"/>
    </g></g>
    <g id="shotB" style="display:none"><g id="tvbCam">
      <rect width="1080" height="1920" fill="#0F1322"/>
      <ellipse cx="540" cy="960" rx="700" ry="500" fill="#4B6FB0" opacity=".25"/>
      <g filter="url(#sticker)"><rect x="24" y="640" width="1032" height="610" rx="24" fill="#121521"/></g>
      <svg x="60" y="676" width="960" height="540" viewBox="0 0 960 540"><g id="drB">${drama('db')}</g><rect id="tvDark" width="960" height="540" fill="#000" opacity="0"/>
        <g id="bsTxt" opacity="0"><text x="480" y="300" text-anchor="middle" font-family="Type" font-weight="700" font-size="112" fill="#FFF3D6" letter-spacing="6">BERSAMBUNG</text>
        <text x="480" y="376" text-anchor="middle" font-family="Type" font-weight="700" font-size="56" fill="#FFF3D6" opacity=".8">. . .</text></g></svg>
      <rect x="460" y="1250" width="160" height="40" fill="#121521"/><rect x="340" y="1288" width="400" height="24" rx="12" fill="#121521"/>
    </g></g>
    </svg>
    ${capBlock('cKata',[words('Satu kata ini bisa bikin kamu'),mark('begadang sampai jam 2.')],'left:70px;top:180px;font-size:68px','cap light')}
    <div class="abs" id="yah" style="left:600px;top:560px;opacity:0;font:700 120px/1 Hand;color:#FFD93B;text-shadow:0 6px 0 #17181A">Yaaah…!</div>`);

  // ===== Scene 2: same trick, in a meeting =====
  scene('meet',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#2A3048"/>
    <ellipse cx="540" cy="760" rx="640" ry="420" fill="#8FB4E8" opacity=".18"/>
    <g filter="url(#sticker)"><rect x="110" y="500" width="860" height="500" rx="6" fill="#FBF6EA"/></g>
    <rect x="540" y="470" width="0" height="0"/><path d="M500,470 L580,470" stroke="#555" stroke-width="10" stroke-linecap="round"/>
    <g transform="translate(540 700)"><g filter="url(#sticker)"><circle r="120" fill="#D1FD04" stroke="#17181A" stroke-width="4"/></g><text y="62" text-anchor="middle" font-family="ArchBlack" font-size="180" fill="${INK}">?</text></g>
    <text x="540" y="900" text-anchor="middle" font-family="Int" font-weight="800" font-size="40" fill="#3A342C">Kenapa…?</text>
    <rect x="170" y="950" width="740" height="16" rx="8" fill="#DCD3C2"/><rect id="mtBar" x="170" y="950" width="0" height="16" rx="8" fill="#2F7F86"/>
    ${backHead('ma',200,1500,1.15,'grey','#2E3A55')}${backHead('mb',560,1520,1.2,'hijab','#D9A441')}${backHead('mc',900,1500,1.15,'dark','#5E8C6A')}
    </svg>
    ${capBlock('cTrik',[words('Trik yang sama bikin presentasimu'),mark('didengerin sampai akhir.')],'left:70px;top:180px;font-size:58px','cap light')}`);

  // ===== Scene 3: the information gap =====
  scene('gap',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#EFE6D3"/>
    ${card('gCard','George Loewenstein','Psikolog, Carnegie Mellon University',680)}
    ${puzzle('pz')}
    <g id="itch" opacity="0" stroke="#E0442B" stroke-width="6" fill="none" stroke-linecap="round">
      ${[[-120,-60,-150,-90],[120,-70,150,-100],[-120,70,-160,90],[125,60,160,95],[0,-118,0,-156]].map(([a,b,c,d],i)=>`<path id="it${i}" d="M${HOLE_C[0]+a},${HOLE_C[1]+b} q${(c-a)/2},${(d-b)/2-14} ${c-a},${d-b}"/>`).join('')}</g>
    ${handLabel('lbTahu','yang kita tahu',300,752,`M300,770 C310,800 330,830 360,860`)}
    ${handLabel('lbIngin','yang ingin kita tahu',800,752,`M800,770 C790,820 760,880 ${HOLE_C[0]},${HOLE_C[1]-95}`)}
    <g id="gapLbl" opacity="0"><g transform="translate(470 1470)">${tapeLabel('gapT','CELAH INFORMASI',42).replace('opacity="0"','')}</g>
      <path id="gapA" d="M600,1430 C650,1380 690,1300 ${HOLE_C[0]-10},${HOLE_C[1]+100}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></g>
    ${missing('mp')}
    ${sticker('gatal','GATAL!','#E0442B','#FFF3D6',64)}
    </svg>
    <div class="abs tape" id="gTape" style="left:70px;top:170px;opacity:0">TAHUN 1994</div>
    ${capBlock('cKenapa',[words('Kenapa?')],'left:70px;top:190px;font-size:120px')}
    ${capBlock('cJarak',[words('Jarak antara yang kita tahu…'),words('dan yang')+' '+mark('ingin kita tahu.')],'left:70px;top:190px;font-size:62px')}
    ${capBlock('cGaruk',[words('Dan otak kita pengen'),mark('menggaruknya.')],'left:70px;top:190px;font-size:76px')}`);

  // ===== Scene 4: curiosity in the brain =====
  const headP='M330,1190 C262,1066 280,862 402,780 C502,714 652,720 722,800 C772,858 782,920 772,960 L812,1040 C818,1052 806,1060 792,1060 L776,1062 C782,1082 780,1096 772,1106 C780,1116 778,1132 762,1136 C764,1172 746,1196 702,1196 L646,1192 L650,1320 L380,1320 C392,1262 372,1228 330,1190 Z';
  scene('brain',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#E3ECEA"/>
    ${card('bCard','Kang dkk. (Caltech)','Jurnal Psychological Science',680)}
    <g transform="translate(40 0)">
      <g filter="url(#sticker)"><path d="${headP}" fill="#2E4A6B"/></g>
      <clipPath id="headClip"><path d="${headP}"/></clipPath>
      <g filter="url(#sticker)"><path d="M352,930 C340,820 420,770 520,772 C620,774 690,820 690,900 C694,960 660,1010 600,1020 C560,1050 470,1050 420,1020 C376,1000 356,970 352,930 Z" fill="#F4B6B0"/></g>
      <g stroke="#D98A86" stroke-width="7" fill="none" stroke-linecap="round"><path d="M410,850 C440,820 480,840 470,870 C460,900 500,910 520,890"/><path d="M560,820 C590,800 630,830 610,860"/><path d="M380,940 C410,920 440,950 470,935"/><path d="M620,920 C650,900 670,940 650,970"/><path d="M520,950 C540,980 580,975 590,950"/></g>
      <g id="rwG" opacity="0"><circle id="rwR1" cx="520" cy="915" r="40" fill="none" stroke="#F2B33D" stroke-width="6"/><circle id="rwR2" cx="520" cy="915" r="40" fill="none" stroke="#F2B33D" stroke-width="4"/>
        <circle cx="520" cy="915" r="34" fill="#FFD93B" stroke="${INK}" stroke-width="4"/></g>
      <g id="mmG" opacity="0"><circle id="mmR1" cx="575" cy="1000" r="30" fill="none" stroke="#5BC0DE" stroke-width="5"/><circle cx="575" cy="1000" r="26" fill="#8FDDF2" stroke="${INK}" stroke-width="4"/></g>
      <g clip-path="url(#headClip)"><rect id="scan" x="200" y="0" width="34" height="1920" fill="#8FF2E6" opacity="0"/></g>
    </g>
    <g id="meter" opacity="0"><text x="118" y="728" text-anchor="middle" font-family="Type" font-weight="700" font-size="26" fill="${INK}">PENASARAN</text>
      <g filter="url(#sticker)"><rect x="82" y="752" width="72" height="500" rx="36" fill="#FBF6EA"/></g>
      <clipPath id="mClip"><rect x="94" y="764" width="48" height="476" rx="24"/></clipPath>
      <rect id="mFill" x="94" y="1240" width="48" height="0" fill="#E0442B" clip-path="url(#mClip)"/></g>
    ${handLabel('lbHadiah','pusat hadiah',880,752,`M860,770 C830,800 640,840 ${600},${900}`,48,'#C98A1E')}
    ${handLabel('lbMemori','memori',930,1222,`M900,1180 C860,1150 700,1090 ${640},${1020}`,48,'#2D8FB0')}
    <g id="tCard" opacity="0"><g filter="url(#sticker)"><rect x="-440" y="-130" width="880" height="260" rx="10" fill="#FBF6EA"/></g>
      <g id="tQ"><text y="-70" text-anchor="middle" font-family="Type" font-weight="700" font-size="28" fill="#8A8070" letter-spacing="2">CONTOH PERTANYAAN TRIVIA</text>
        <text text-anchor="middle" font-family="Int" font-weight="800" font-size="44" fill="${INK}"><tspan x="0" y="0">Di planet mana satu hari</tspan><tspan x="0" y="58">lebih panjang dari satu tahun?</tspan></text></g>
      <g id="tA" opacity="0"><text y="-50" text-anchor="middle" font-family="Type" font-weight="700" font-size="28" fill="#8A8070" letter-spacing="2">JAWABANNYA</text>
        <text y="40" text-anchor="middle" font-family="ArchBlack" font-size="86" fill="${INK}">Venus.</text></g></g>
    <g id="calT" opacity="0"><g filter="url(#sticker)"><rect x="-170" y="-70" width="340" height="140" rx="10" fill="#FFFDF7"/><rect x="-170" y="-70" width="340" height="42" rx="10" fill="#E0442B"/></g>
      <text y="-40" text-anchor="middle" font-family="Type" font-weight="700" font-size="24" fill="#FFF3D6">2 MINGGU KEMUDIAN</text>
      <text y="38" text-anchor="middle" font-family="Hand" font-weight="700" font-size="52" fill="#2F7F86">✓ masih ingat!</text></g>
    </svg>
    <div class="abs" id="brFoot" style="left:0;top:0;width:1080px;height:1920px">
      <div class="abs" style="inset:0;background:#E3ECEA"></div>
      ${fpan('fpS',118,640,844,1010,1.4)}
      <div class="abs" id="brFlash" style="inset:0;background:#FFF6DA;opacity:0"></div></div>
    <div class="abs tape" id="bTape" style="left:70px;top:170px;opacity:0">TAHUN 2009</div>
    ${capBlock('cNempel',[words('Makin penasaran,'),mark('makin nempel.')],'left:70px;top:190px;font-size:84px')}`);

  // ===== Scene 5: the company presentation =====
  scene('office',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#D8D2C4"/><rect y="1100" width="1080" height="820" fill="#BDB4A2"/>
    <g filter="url(#sticker)"><rect x="330" y="440" width="710" height="430" rx="6" fill="#FFFDF7"/></g>
    <g id="sl1"><rect x="330" y="440" width="710" height="96" fill="#2E4A6B"/><text x="370" y="504" font-family="Type" font-weight="700" font-size="38" fill="#FFF3D6">LAPORAN PENJUALAN · OKTOBER</text>
      <g font-family="Int" font-weight="500" font-size="34" fill="#6A6258">${['• Ringkasan penjualan','• Target vs realisasi','• Rincian per wilayah','• Rencana bulan depan'].map((s,i)=>`<text x="375" y="${604+i*58}">${s}</text>`).join('')}</g>
      <text x="1010" y="846" text-anchor="end" font-family="Int" font-weight="700" font-size="26" fill="#9A9184">1 / 32</text></g>
    <g id="sl2" opacity="0"><rect x="330" y="440" width="710" height="80" fill="#2E4A6B"/><text x="370" y="494" font-family="Type" font-weight="700" font-size="34" fill="#FFF3D6">LAPORAN PENJUALAN · OKTOBER</text>
      <line x1="370" y1="822" x2="650" y2="822" stroke="#9A9184" stroke-width="4"/>
      ${[0,1,2,3].map(i=>`<rect id="bar${i}" x="${385+i*66}" y="732" width="48" height="90" rx="4" fill="${i===3?'#E0442B':'#B9B0A2'}" opacity="0"/>`).join('')}
      <text id="bar3L" x="${385+3*66+24}" y="572" text-anchor="middle" font-family="ArchBlack" font-size="40" fill="#E0442B" opacity="0">3×</text>
      <g font-family="Int" font-weight="800" fill="${INK}"><text id="q1" x="690" y="616" font-size="60" opacity="0">Naik 3×</text><text id="q2" x="690" y="676" font-size="40" opacity="0">tanpa promosi.</text></g>
      <text id="q3" x="690" y="792" font-family="ArchBlack" font-size="64" fill="#E0442B" opacity="0">Kenapa?</text></g>
    <rect id="wipe" x="330" y="440" width="0" height="430" fill="#2F7F86"/>
    <g transform="translate(-419 312) scale(.78)">${makeChar('rk',{...RAKA,handR:`<g>${HAND}<rect x="-14" y="-52" width="28" height="44" rx="8" fill="#222"/></g>`})}</g>
    <g id="phone" opacity="0"><rect x="-26" y="-46" width="52" height="92" rx="9" fill="#111" stroke="#333" stroke-width="3"/><rect x="-20" y="-38" width="40" height="74" rx="5" fill="#9FD3F0"/><ellipse rx="110" ry="70" fill="#9FD3F0" opacity=".18"/></g>
    ${backHead('oa',200,1540,1.15,'grey','#2E3A55')}${backHead('ob',560,1560,1.2,'hijab','#D9A441')}${backHead('oc',900,1540,1.15,'dark','#5E8C6A')}
    <g id="zz" font-family="Hand" font-weight="700" fill="#5E554A">${[0,1,2].map(i=>`<text id="z${i}" font-size="${50+i*10}" opacity="0">z</text>`).join('')}</g>
    ${bang('ex0')}${bang('ex1')}${bang('ex2')}
    ${speech('spB',900,200,['“Selamat pagi. Saya akan memaparkan','laporan penjualan bulan Oktober.”'],38,'M-260,90 L-330,170 L-190,90 Z')}
    </svg>
    ${capBlock('cBanding',[words('Presentasi laporan bulanan.'),words('Biasanya dibuka begini:')],'left:70px;top:180px;font-size:64px')}
    ${capBlock('cCelah',[words('Nggak ada')+' '+mark('celah.'),words('Nggak ada yang bikin penasaran.')],'left:70px;top:180px;font-size:60px')}
    ${capBlock('cCoba',[words('Laporan yang sama,'),words('dibuka begini:')],'left:70px;top:180px;font-size:60px')}
    ${capBlock('cTiba',[words('Tiba-tiba, semua orang'),mark('pengen tahu jawabannya.')],'left:70px;top:180px;font-size:66px')}`);

  // ===== Scene 6: close the gap (or it's clickbait) =====
  scene('close',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#EFE6D3"/>
    <g id="pzWrap">${puzzle('pz2')}${missing('mp2')}
      <g id="spark" opacity="0" stroke="#F2B33D" stroke-width="9" stroke-linecap="round">${Array.from({length:8},(_,i)=>{const a=i/8*Math.PI*2;return `<path d="M${(HOLE_C[0]+Math.cos(a)*120).toFixed(0)},${(HOLE_C[1]+Math.sin(a)*120).toFixed(0)} L${(HOLE_C[0]+Math.cos(a)*165).toFixed(0)},${(HOLE_C[1]+Math.sin(a)*165).toFixed(0)}"/>`}).join('')}</g></g>
    <g id="cb" opacity="0"><g filter="url(#sticker)"><rect x="-420" y="-236" width="840" height="472" rx="14" fill="#FFD93B"/></g>
      <path d="M-420,-236 L-60,-236 L-260,236 L-420,236 Z" fill="#E0442B"/>
      <g transform="translate(-230 10)"><circle r="120" fill="#FFF3D6" stroke="${INK}" stroke-width="6"/><circle cx="-40" cy="-28" r="20" fill="${INK}"/><circle cx="40" cy="-28" r="20" fill="${INK}"/><ellipse cx="0" cy="52" rx="34" ry="44" fill="${INK}"/>
        <path d="M-70,-74 L-20,-62 M70,-74 L20,-62" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></g>
      <g font-family="ArchBlack" fill="#FFFDF7" stroke="${INK}" stroke-width="10" paint-order="stroke" text-anchor="middle"><text x="180" y="-90" font-size="62">KAMU</text><text x="180" y="-12" font-size="62">NGGAK AKAN</text><text x="180" y="66" font-size="62">PERCAYA</text><text x="180" y="150" font-size="80" fill="#E0442B">INI!!</text></g>
      <path d="M330,150 L380,210 L350,214 L362,250" stroke="#E0442B" stroke-width="0"/>
      <rect x="-420" y="250" width="840" height="14" rx="7" fill="#CFC6B6"/><rect x="-420" y="250" width="610" height="14" rx="7" fill="#E0442B"/></g>
    <g id="stamp" opacity="0"><rect x="-300" y="-72" width="600" height="144" rx="14" fill="none" stroke="#C8321E" stroke-width="12"/>
      <text y="34" text-anchor="middle" font-family="ArchBlack" font-size="104" fill="#C8321E" letter-spacing="4">CLICKBAIT</text></g>
    </svg>
    ${capBlock('cTutup',[words('Tapi ingat: celahnya'),words('harus')+' '+mark('kamu tutup.')],'left:70px;top:190px;font-size:72px')}
    ${capBlock('cBukan',[words('Kalau nggak,'),words('itu bukan cerita.')],'left:70px;top:190px;font-size:76px')}`);

  // ===== Scene 7: end =====
  const slats=Array.from({length:9},(_,i)=>{const x=326+i*48,u=(x+20-300)/480,y=1186+128*u*(1-u)-12;return `<rect id="sl${i}" x="${x}" y="${y.toFixed(1)}" width="40" height="26" rx="4" fill="#C98A3E" stroke="${INK}" stroke-width="3" opacity="0"/>`}).join('');
  scene('end',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#EFE6D3"/>
    <g id="bridge" opacity="0" style="display:none">
      <g filter="url(#sticker)"><path d="M0,1180 L300,1180 C320,1260 300,1400 330,1920 L0,1920Z" fill="#8B5A3C"/><path d="M1080,1180 L780,1180 C760,1260 780,1400 750,1920 L1080,1920Z" fill="#8B5A3C"/></g>
      <path d="M300,1186 Q540,1250 780,1186" stroke="#5E4632" stroke-width="5" fill="none"/>
      ${slats}
      <text x="150" y="1300" text-anchor="middle" font-family="ArchBlack" font-size="44" fill="#F4ECDD">KAMU</text><text x="930" y="1300" text-anchor="middle" font-family="ArchBlack" font-size="44" fill="#F4ECDD">MEREKA</text>
    </g></svg>
    ${capBlock('cEnd',[words('Buka celahnya.'),mark('Lalu tutup.')],'left:70px;top:720px;font-size:96px')}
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
function renderThumb(t){
  poseChar('th',{open:1.05,look:[0,-.5],headR:-4,browUp:1.3,brow:0,mouthO:.85,hL:[700,1000],hR:[900,1000]});
  hlp(I('thCap'),1);reveal(I('thCap'),9,0);
}
function renderTV(t){
  const s1=L[1].a,B0=s1-.08,B1=s1+.85;
  const inB=t>=B0&&t<B1;I('shotA').style.display=inB?'none':'';I('shotB').style.display=inB?'':'none';
  const tp=step(t);
  if(!inB){
    const after=t>=B1; // reaction shot
    const z=after?1.12:lerp(1,1.1,E.inOutCubic(P(t,0,s1)));const fx=540,fy=900;
    const sh=after?Math.sin(t*70)*10*(1-P(t,B1,.35)):0;
    tr('tvCam',`translate(${fx-fx*z+sh} ${fy-fy*z}) scale(${z})`);
    I('tvGlow').setAttribute('opacity',(.08+.06*Math.abs(Math.sin(tp*5.3))+.04*Math.sin(tp*13)).toFixed(3));
    I('clockT').textContent=t<L[0].a+3.5?'01:59':'02:00';
    const gasp=P(tp,L[0].a+2.3,.3);
    if(!after){
      const munch=Math.max(0,Math.sin(tp*2.4))*(1-gasp);
      poseChar('sa',{open:.78-blinkAt(tp,[1.3])*.7+gasp*.25,look:[0,-.25],headR:Math.sin(tp*.9)*1.5,headDy:-gasp*6,brow:.2-gasp*.3,browUp:gasp*.6,smile:-.1,mouthO:gasp*.45,
        hL:[690,960],hLr:20,hR:[lerp(910,840,munch),lerp(960,520,munch)],hRr:-30,tt:tp});
      I('tvHand').style.display='none';
    }else{
      const r=E.outBack(P(t,B1,.25));
      poseChar('sa',{open:1.05,look:[0,-.6],headR:-6+Math.sin(tp*9)*2,headDy:-10,browUp:1,brow:-.3,mouthO:1,hL:[lerp(690,705,r),lerp(960,380,r)],hLr:60,hR:[lerp(910,895,r),lerp(960,380,r)],hRr:-60,tt:tp});
      I('tvHand').style.display='none';
    }
    for(let i=0;i<7;i++){const q=P(t,B1+.02+i*.03,.9);const R=mulberry(i*41+5);const vx=(R()-.5)*700,vy=-700-R()*500;
      I('pk'+i).setAttribute('opacity',q>0&&q<1?1:0);I('pk'+i).setAttribute('cx',(540+vx*q).toFixed(1));I('pk'+i).setAttribute('cy',(1400+vy*q+1100*q*q).toFixed(1))}
    reveal(I('cKata'),t,L[0].a+.05,.06,.55);hlp(I('cKata'),E.outCubic(P(t,L[0].a+2.3,.5)));exitWords(I('cKata'),t,s1-.35);
    const y=P(t,B1+.05,.3);I('yah').style.opacity=y>0?(1-P(t,L[2].a+.5,.3)):0;I('yah').style.transform=`rotate(-8deg) scale(${E.outBack(y)||.001})`;
  }else{
    const slam=P(t,s1+.08,.22);const z=lerp(1.0,1.07,P(t,B0,1))*(1+(1-E.outCubic(slam))*0)+0;
    const sh=slam>0?Math.sin(t*80)*14*(1-P(t,s1+.1,.4)):0;
    tr('tvbCam',`translate(${540-540*z+sh} ${960-960*z+sh*.5}) scale(${z})`);
    I('tvDark').setAttribute('opacity',(slam>0?.55:0));
    tr('dbfg',`translate(${-P(t,B0,.4)*30} 0)`);I('dbtear').setAttribute('opacity',P(t,B0,.2));
    I('bsTxt').setAttribute('opacity',slam>0?1:0);tr('bsTxt',`translate(480 300) scale(${lerp(1.8,1,E.outCubic(slam))}) translate(-480 -300)`);
  }
}
function renderMeet(t){
  const tp=step(t),s=L[2].a;
  const lean=E.outCubic(P(t,s+.9,1.2));
  [['ma',0],['mb',.15],['mc',.3]].forEach(([id,d])=>{const l=E.outCubic(P(t,s+.9+d,1.0));tr(id,`translate(0 ${-l*14}) scale(${1+l*.03})`);tr(id+'h',`rotate(${Math.sin(tp*1.3+d*9)*1.5})`)});
  I('mtBar').setAttribute('width',(740*lerp(.15,1,P(t,s+.8,L[3].a-s-1.2))).toFixed(1));
  reveal(I('cTrik'),t,s+.45,.06,.55);hlp(I('cTrik'),E.outCubic(P(t,s+2.5,.5)));
}
function renderGap(t){
  const s3=L[3].a,s4=L[4].a,s5=L[5].a,tp=step(t);
  reveal(I('cKenapa'),t,s3-.1,.07,.5);exitWords(I('cKenapa'),t,s3+.6);
  const tg=P(t,s3+.75,.3);I('gTape').style.opacity=(tg>0?1:0)*(1-P(t,s4-.3,.3));I('gTape').style.transform=`rotate(-2deg) scale(${lerp(1.25,1,E.outBack(tg))})`;
  const cp=P(t,s3+2.7,.35)*(1-P(t,s4-.3,.3));I('gCard').setAttribute('opacity',cp>0?1:0);tr('gCard',`translate(540 560) rotate(${lerp(-8,-2,E.outBack(P(t,s3+2.7,.35)))}) scale(${E.outBack(cp)||.001})`);
  let k=0;for(let j=0;j<3;j++)for(let i=0;i<3;i++){if(i===PZ.miss[0]&&j===PZ.miss[1])continue;const q=P(t,s3+3.2+k*.09,.3);k++;
    const cx=i*PZ.s+PZ.s/2,cy=j*PZ.s+PZ.s/2;I('pzp'+i+j).setAttribute('opacity',q>0?1:0);tr('pzp'+i+j,`translate(${cx} ${cy-(1-E.outCubic(q))*60}) scale(${E.outBack(q)||.001}) translate(${-cx} ${-cy})`)}
  const hp=P(t,s3+4.7,.4);I('pzhole').setAttribute('opacity',hp);
  const gl=P(t,s3+5.0,.3);I('gapLbl').setAttribute('opacity',gl>0?1:0);tr('gapT',`scale(${E.outBack(gl)||.001})`);drawp('gapA',E.outCubic(P(t,s3+5.2,.4)));
  // L4: what we know vs what we want to know
  reveal(I('cJarak'),t,s4+.1,.07,.55);hlp(I('cJarak'),E.outCubic(P(t,s4+5.1,.5)));exitWords(I('cJarak'),t,s5-.2);
  const a1=P(t,s4+2.4,.3);I('lbTahu').setAttribute('opacity',a1);drawp('lbTahuA',E.outCubic(P(t,s4+2.6,.4)));
  const a2=P(t,s4+4.5,.3);I('lbIngin').setAttribute('opacity',a2);drawp('lbInginA',E.outCubic(P(t,s4+4.7,.4)));
  // L5: the itch
  const it=P(t,s5+.5,.2);I('itch').setAttribute('opacity',it);
  for(let i=0;i<5;i++){const b=boil(i+3,t,4);tr('it'+i,`translate(${b.x} ${b.y})`)}
  const gt=P(t,s5+1.0,.3);popIn('gatal',gt,870,1210,8);
  const mp=E.outCubic(P(t,s5+2.0,.6));const trem=Math.sin(t*38)*4*mp;
  I('mp').setAttribute('opacity',mp>0?1:0);tr('mp',`translate(${lerp(1200,880,mp)+trem} ${lerp(1700,1540,mp)}) rotate(${12+trem})`);
  reveal(I('cGaruk'),t,s5+1.65,.06,.55);hlp(I('cGaruk'),E.outCubic(P(t,s5+3.1,.5)));
}
function renderBrain(t){
  const s6=L[6].a,s7=L[7].a,tp=step(t);
  const FS0=s6-.6,FS1=s6+2.5,onS=t<FS1+.1;I('brFoot').style.display=onS||Math.abs(t-FS1)<.2?'block':'none';
  I('fpS').parentNode.firstElementChild.style.display=onS?'block':'none';I('fpS').style.display=onS?'block':'none';
  if(onS){foot('fpSi','scan',FS0,t);const pin=E.outBack(P(t,FS0+.15,.4));I('fpS').style.transform=`rotate(1.4deg) translateY(${(1-pin)*80}px) scale(${lerp(1.08,1,pin)+P(t,FS0,FS1-FS0)*.04})`}
  I('brFlash').style.opacity=Math.max(0,1-Math.abs(t-FS1)/.14);
  const tg=P(t,s6+.1,.3);I('bTape').style.opacity=(tg>0?1:0)*(1-P(t,s7-.2,.3));I('bTape').style.transform=`rotate(-2deg) scale(${lerp(1.25,1,E.outBack(tg))})`;
  const cp=P(t,s6+1.6,.35)*(1-P(t,s7-.2,.3));I('bCard').setAttribute('opacity',cp>0?1:0);tr('bCard',`translate(540 430) rotate(${lerp(-8,-2,E.outBack(P(t,s6+1.6,.35)))}) scale(${E.outBack(cp)||.001})`);
  // scanning bar
  const sc=((t-(s6+2.6))%1.6)/1.6;const on=t>s6+2.6&&t<s7+3.4;I('scan').setAttribute('opacity',on?.55:0);I('scan').setAttribute('x',(260+sc*600).toFixed(1));
  // trivia card
  const tc=P(t,s6+4.0,.35);popIn('tCard',tc,540,1560,-1.5);
  const fl=P(t,s7+3.4,.35);const sx=Math.abs(Math.cos(fl*Math.PI));I('tQ').setAttribute('opacity',fl<.5?1:0);I('tA').setAttribute('opacity',fl>=.5?1:0);
  if(tc>0)tr('tCard',`translate(540 1560) rotate(-1.5) scale(${(E.outBack(tc)||.001)*Math.max(.02,sx)} ${E.outBack(tc)||.001})`);
  // curiosity meter
  const mt=P(t,s7-.2,.3);I('meter').setAttribute('opacity',mt);const lv=E.inOutCubic(P(t,s7+.1,1.3));const hgt=476*lerp(.12,.92,lv)+Math.sin(tp*7)*4*lv;
  I('mFill').setAttribute('y',(1240-hgt).toFixed(1));I('mFill').setAttribute('height',hgt.toFixed(1));
  // reward area glows
  const rw=P(t,s7+1.6,.3);I('rwG').setAttribute('opacity',rw);
  for(const [id,o] of [['rwR1',0],['rwR2',.5]]){const q=(((t-s7-1.6+o)%1)+1)%1;I(id).setAttribute('r',(40+q*70).toFixed(1));I(id).setAttribute('opacity',rw>0?(1-q):0)}
  const lh=P(t,s7+2.2,.3);I('lbHadiah').setAttribute('opacity',lh);drawp('lbHadiahA',E.outCubic(P(t,s7+2.4,.4)));
  const mm=P(t,s7+4.2,.3);I('mmG').setAttribute('opacity',mm);{const q=((((t-s7-4.2)%1.2)+1.2)%1.2)/1.2;I('mmR1').setAttribute('r',(30+q*55).toFixed(1));I('mmR1').setAttribute('opacity',mm>0?(1-q):0)}
  const lm=P(t,s7+4.5,.3);I('lbMemori').setAttribute('opacity',lm);drawp('lbMemoriA',E.outCubic(P(t,s7+4.7,.4)));
  popIn('calT',P(t,s7+6.1,.35),760,1390,4);
  reveal(I('cNempel'),t,s7+3.55,.07,.55);hlp(I('cNempel'),E.outCubic(P(t,s7+4.5,.5)));
}
function renderOffice(t){
  const tp=step(t),s8=L[8].a,s9=L[9].a,s10=L[10].a,s11=L[11].a,s12=L[12].a;
  reveal(I('cBanding'),t,s8+.5,.08,.55);exitWords(I('cBanding'),t,s9-.2);
  const sp=P(t,s9+.05,.3)*(1-P(t,s10-.15,.25));popIn('spB',sp,540,300,-1);
  reveal(I('cCelah'),t,s10+.05,.06,.55);hlp(I('cCelah'),E.outCubic(P(t,s10+.55,.4)));exitWords(I('cCelah'),t,s11-.15);
  reveal(I('cCoba'),t,s11+.6,.09,.5);exitWords(I('cCoba'),t,s11+2.55);
  reveal(I('cTiba'),t,s12+.05,.06,.55);hlp(I('cTiba'),E.outCubic(P(t,s12+1.1,.5)));
  // slide change
  const cl=s11+2.45,wp=P(t,cl-.15,.3);const ww=wp<.5?wp*2:2-wp*2;I('wipe').setAttribute('width',(710*E.inOutCubic(clamp(ww))).toFixed(1));
  if(wp<.5){I('wipe').setAttribute('x',330)}else{I('wipe').setAttribute('x',(330+710*(1-E.inOutCubic(clamp(ww)))).toFixed(1))}
  const two=t>=cl;I('sl1').setAttribute('opacity',two?0:1);I('sl2').setAttribute('opacity',two?1:0);
  [0,1,2,3].forEach(i=>{const q=E.outBack(P(t,cl+.15+i*.1,.3));const h=i===3?lerp(90,235,E.outBack(P(t,s11+4.25,.55))):[110,80,100][i];const hh=h*q;I('bar'+i).setAttribute('opacity',q>0?1:0);I('bar'+i).setAttribute('height',Math.max(0,hh).toFixed(1));I('bar'+i).setAttribute('y',(822-Math.max(0,hh)).toFixed(1))});
  {const q=P(t,s11+4.7,.25);I('bar3L').setAttribute('opacity',q);tr('bar3L',`translate(0 ${(1-E.outBack(q))*20})`)}
  [['q1',s11+4.75],['q2',s11+6.1],['q3',s11+7.45]].forEach(([id,a])=>{const q=P(t,a,.25);I(id).setAttribute('opacity',q);tr(id,`translate(0 ${(1-E.outCubic(q))*14})`)});
  {const q3=E.outBack(P(t,s11+7.45,.35));const ax=+I('q3').getAttribute('x');I('q3').setAttribute('transform',`translate(0 ${(1-P(t,s11+7.45,.25))*14}) translate(${ax} 770) scale(${.6+.4*q3}) translate(${-ax} -770)`)}
  // Raka: monotone, then lively
  const live=P(tp,s11-.1,.4);const click=Math.sin(Math.PI*P(tp,cl-.3,.4));
  const gest=live*Math.sin(Math.PI*clamp((tp-s11-4.2)/1.8))*(tp>s11+4.2&&tp<s11+6?1:0);
  poseChar('rk',{open:lerp(.62,.95,live)-blinkAt(tp,[s8+1.4,s9+2.4,s10+1.2,s11+3.4,s12+1.5])*.6,look:[lerp(.2,0,live),lerp(.4,-.1,live)],headR:lerp(4,-2,live)+Math.sin(tp*1.4)*1.2,
    smile:lerp(-.05,.55,live),brow:lerp(.15,-.1,live),browUp:live*.4+gest*.3,hL:[690,980],hR:[lerp(925,960,click),lerp(980,700,click)+(-gest*120)],hRr:-30,tt:tp,jolt:click*.5});
  // audience: droop, then snap awake, then lean in
  const WK=s11+4.5;const awake=E.outBack(P(t,WK,.35)),lean=E.outCubic(P(t,s12,.8));
  [['oa',.8,14,0],['ob',1.4,-8,.12],['oc',1.1,10,.24]].forEach(([id,d,rot,o],i)=>{const dr=E.inOutCubic(P(t,s9+d,1.6))*(1-P(t,WK+o,.25));
    tr(id+'h',`translate(0 ${dr*26}) rotate(${dr*rot+Math.sin(tp*1.1+i*2)*1.2} 0 40)`);tr(id,`translate(0 ${-lean*16}) scale(${1+lean*.03})`)});
  const ph=P(t,s9+1.9,.3)*(1-P(t,WK,.2));I('phone').setAttribute('opacity',ph);tr('phone',`translate(${560+120} ${1560-40})`);
  for(let i=0;i<3;i++){const q=((t-s9-2.4-i*.55)%1.8)/1.8;const on=t>s9+2.4+i*.55&&t<WK;I('z'+i).setAttribute('opacity',on?Math.sin(q*Math.PI):0);I('z'+i).setAttribute('x',(250+q*60+i*16).toFixed(1));I('z'+i).setAttribute('y',(1310-q*140).toFixed(1))}
  [['ex0',200,1300],['ex1',560,1290],['ex2',900,1300]].forEach(([id,x,y],i)=>{const q=P(t,WK+.2+i*.12,.3)*(1-P(t,s12+1.6,.3));popIn(id,q,x,y,(i-1)*8)});
}
function renderClose(t){
  const s=L[13].a,tp=step(t);
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){if(i===PZ.miss[0]&&j===PZ.miss[1])continue;I('pz2p'+i+j).setAttribute('opacity',1);I('pz2p'+i+j).removeAttribute('transform')}
  I('pz2hole').setAttribute('opacity',1);
  const snap=s+1.75,m=E.inCubic(P(t,snap-.45,.45));const trem=Math.sin(t*38)*4*(1-m);
  I('mp2').setAttribute('opacity',1);tr('mp2',`translate(${lerp(880,HOLE_C[0],m)+trem} ${lerp(1540,HOLE_C[1],m)}) rotate(${lerp(12,0,m)+trem})`);
  const bump=Math.sin(Math.PI*P(t,snap,.3))*.04;const out=E.inCubic(P(t,s+2.45,.4));
  tr('pzWrap',`translate(540 1085) scale(${1+bump}) translate(-540 -1085) translate(0 ${out*1100})`);
  const sk=P(t,snap,.45);I('spark').setAttribute('opacity',sk>0&&sk<1?1-sk:0);
  reveal(I('cTutup'),t,s+.05,.06,.5);hlp(I('cTutup'),E.outCubic(P(t,s+1.6,.4)));exitWords(I('cTutup'),t,s+2.45);
  const cb=P(t,s+2.6,.4);popIn('cb',cb,540,1080,-2);
  reveal(I('cBukan'),t,s+2.85,.06,.5);
  const st=P(t,s+4.6,.18);const sh=st>0?Math.sin(t*80)*10*(1-P(t,s+4.65,.35)):0;
  I('stamp').setAttribute('opacity',st>0?.92:0);tr('stamp',`translate(${560+sh} ${1090}) rotate(-12) scale(${lerp(2.2,1,E.outCubic(st))})`);
  if(st>0)tr('cb',`translate(${540+sh} 1080) rotate(-2)`);
}
function renderEnd(t){
  const s=L[13].b+.3;
  reveal(I('cEnd'),t,s+.2,.06,.55);hlp(I('cEnd'),E.outCubic(P(t,s+1.0,.4)));exitWords(I('cEnd'),t,s+2.1);
  renderEndBrand(t,s+1.9);
  const c=L[14].a,q=P(t,c-.1,.4);I('ctaQ').style.opacity=q;I('ctaQ').style.transform=`translateY(${(1-E.outCubic(q))*24}px)`;
  const bp=P(t,c+.4,.4),tap=c+2.2,pr=P(t,tap,.12)*(1-P(t,tap+.12,.25));I('ctaBtn').style.opacity=bp>0?1:0;
  I('ctaBtn').style.transform=`scale(${(E.outBack(bp)||.001)*(1-.08*pr)})`;I('ctaPill').style.boxShadow=`0 ${10-8*pr}px 0 #17181A`;I('ctaPill').style.top=(8*pr)+'px';
  const done=t>=tap+.1;I('ctaTxt').textContent=done?'✓ Following':'+ Follow';ctaState(done);
  const rp=P(t,tap,.5);I('ctaRip').style.opacity=rp>0&&rp<1?(1-rp):0;I('ctaRip').style.transform=`scale(${1+rp*3.2})`;
}

// ---------------------------------------------------------------- timeline
const SC=[
 {id:'tv',a:THUMB,b:L[2].a+1.0,r:renderTV},
 {id:'meet',a:L[2].a+.4,b:L[3].a,tin:'slide',r:renderMeet},
 {id:'gap',a:L[3].a-.6,b:L[6].a,tin:'slide',r:renderGap},
 {id:'brain',a:L[6].a-.6,b:L[8].a,tin:'slide',r:renderBrain},
 {id:'office',a:L[8].a-.6,b:L[13].a,tin:'slide',r:renderOffice},
 {id:'close',a:L[13].a-.6,b:L[13].b+.9,tin:'slide',r:renderClose},
 {id:'end',a:L[13].b+.3,b:DUR,tin:'up',r:renderEnd},
];
const TR=.6;
async function renderFrame(t){
  PEND=[];
  $$('.scene').forEach(e=>e.style.display='none');
  if(t<THUMB){const el=I('thumb');el.style.display='block';el.style.transform='';renderThumb(t);
    $('#grain').getContext('2d').drawImage(GRAIN[0],0,0);$('#fade').style.opacity=0;renderSubs(t,true);return}
  const vis=SC.filter(s=>t>=s.a&&t<s.b);
  SC.forEach((s,i)=>{if(!vis.includes(s))return;const el=I(s.id);el.style.display='block';let x=0,y=0,shade=0;
    if(s.tin&&t<s.a+TR){const p=E.inOutCubic(P(t,s.a,TR));if(s.tin==='slide')x=(1-p)*W;else y=(1-p)*H}
    const nx=SC[i+1];if(nx&&nx.tin&&t>=nx.a){const p=E.inOutCubic(P(t,nx.a,TR));if(nx.tin==='slide')x=-p*W*.29;else y=-p*H*.3;shade=p*.5}
    el.style.transform=`translate(${x}px,${y}px)`;el.style.zIndex=i+1;$('.shade',el).style.opacity=shade;s.r(t)});
  $('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);
  $('#fade').style.opacity=P(t,DUR-1.0,1.0);
  renderSubs(t);await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();brandCTA();initSubs();await precomputeSubs(renderFrame);await renderFrame(0);return true})();
if(location.hash.startsWith('#play'))window.ready.then(()=>{const t0=performance.now();const loop=()=>{renderFrame(((performance.now()-t0)/1000)%DURATION);requestAnimationFrame(loop)};loop()});
