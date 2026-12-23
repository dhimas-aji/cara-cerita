// ===================== Episode 4: Satu Nama, Bukan Sejuta Angka =====================
const W=1080,H=1920;
const SKIN='#C98B62',SKIN2='#B5754C',INK='#17181A';
const L=window.TL.L.map(([a,b])=>({a,b}));
const DUR=L[12].a+7.82;
const THUMB=0;
window.FOOT={coins:120};
window.SUB_CFG={hideLines:[0],y:t=>t<L[2].a-.35?(t<L[1].a?1390:985):(t<L[5].a-.35?285:1380)};
const stage=document.getElementById('stage');
function scene(id,html){const d=document.createElement('div');d.className='scene';d.id=id;d.innerHTML=html+'<div class="shade"></div>';stage.appendChild(d);return d}
const RAKA={shirt:'#2F7F86',shirtDark:'#1F5F66'};
const SARI={shirt:'#D9A441',shirtDark:'#B5852E',hijab:'#C9727A',hijab2:'#A85A62',lashes:true,skin:'#C68E66',skin2:'#B07650'};
const BOSS={shirt:'#3B4A6B',shirtDark:'#2A3650',collar:'tie',hair:'boss',glasses:true};
const RINA={shirt:'#8E5BB5',shirtDark:'#6E4595',hijab:'#7FA88A',hijab2:'#5E8C6A',lashes:true,skin:'#D19A70',skin2:'#BC845A'};

INCLUDE_RIG

// ---------------------------------------------------------------- pieces
function cloud(id,w,h,tail,inner=''){const R=mulberry(id.length*53+w);let bumps='';const n=Math.round((w+h)/62);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;bumps+=`<circle cx="${(Math.cos(a)*w*.46).toFixed(1)}" cy="${(Math.sin(a)*h*.42).toFixed(1)}" r="${(h*.2+R()*h*.07).toFixed(1)}"/>`}
  const tl=tail?`<circle cx="${tail[0]*.55}" cy="${tail[1]*.55}" r="16"/><circle cx="${tail[0]}" cy="${tail[1]}" r="10"/>`:'';
  return `<g id="${id}" opacity="0"><g filter="url(#sticker)" fill="#FFFDF7"><ellipse rx="${w*.5}" ry="${h*.45}"/>${bumps}${tl}</g>${inner}</g>`}
function card(id,l1,l2,w=640){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="-95" width="${w}" height="190" rx="6" fill="#FBF6EA"/></g>
  <rect x="-80" y="-112" width="160" height="34" fill="rgba(232,222,196,.92)" transform="rotate(-3)"/>
  <text y="-10" text-anchor="middle" font-family="Type" font-weight="700" font-size="42" fill="${INK}">${l1}</text>
  <text y="46" text-anchor="middle" font-family="Type" font-weight="700" font-size="27" fill="#5E554A">${l2}</text></g>`}
function tapeLabel(id,txt,fs=40){const w=txt.length*fs*.62+56;return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.8}" width="${w}" height="${fs*1.6}" fill="rgba(232,222,196,.95)" transform="rotate(-2)"/>
  <text y="${fs*.32}" text-anchor="middle" font-family="Type" font-weight="700" font-size="${fs}" fill="${INK}" letter-spacing="2">${txt}</text></g>`}
function stamp(id,txt,col,w=520,fs=86){return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.75}" width="${w}" height="${fs*1.5}" rx="14" fill="rgba(255,253,247,.55)" stroke="${col}" stroke-width="11"/>
  <text y="${fs*.34}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${col}" letter-spacing="3">${txt}</text></g>`}
// a polaroid with a rig character inside (head and shoulders)
function polaroid(id,pre,opts,label,bg='#BFD7E6'){return `<g id="${id}"><g filter="url(#sticker)"><rect x="-130" y="-150" width="260" height="310" rx="6" fill="#FFFDF7"/></g>
  <clipPath id="${id}c"><rect x="-108" y="-128" width="216" height="216"/></clipPath><rect x="-108" y="-128" width="216" height="216" fill="${bg}"/>
  <g clip-path="url(#${id}c)"><g transform="translate(${-800*.34} ${-30-420*.34}) scale(.34)">${makeChar(pre,opts)}</g></g>
  <text y="134" text-anchor="middle" font-family="Hand" font-weight="700" font-size="42" fill="${INK}">${label}</text></g>`}
// Rokia: a simple drawn portrait of a child (no rig: she is a photo in a letter)
function rokia(id){return `<g id="${id}"><g filter="url(#sticker)"><rect x="-120" y="-140" width="240" height="290" rx="6" fill="#FFFDF7"/></g>
  <rect x="-100" y="-120" width="200" height="200" fill="#E9C98E"/>
  <clipPath id="${id}c"><rect x="-100" y="-120" width="200" height="200"/></clipPath><g clip-path="url(#${id}c)">
   <path d="M-80,90 C-80,30 -40,10 0,10 C40,10 80,30 80,90 Z" fill="#E07A3A"/>
   <rect x="-14" y="-10" width="28" height="30" fill="#5A3620"/>
   <g fill="#1E1410">${[[-46,-62],[46,-62],[-38,-92],[38,-92],[0,-104],[-20,-100],[20,-100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17"/>`).join('')}</g>
   <ellipse cx="0" cy="-50" rx="46" ry="54" fill="#6B4226"/>
   <circle cx="-16" cy="-56" r="5" fill="#1E1410"/><circle cx="16" cy="-56" r="5" fill="#1E1410"/>
   <path d="M-12,-30 Q0,-24 12,-30" stroke="#1E1410" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  <text y="128" text-anchor="middle" font-family="Hand" font-weight="700" font-size="40" fill="${INK}">Rokia, 7 tahun</text></g>`}
function donut(id,r,pct,col,fs){const c=2*Math.PI*r;return `<g id="${id}"><circle r="${r}" fill="none" stroke="#DCD3C2" stroke-width="${r*.36}"/>
  <circle id="${id}a" r="${r}" fill="none" stroke="${col}" stroke-width="${r*.36}" stroke-dasharray="${(c*pct).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90)"/>
  <text y="${fs*.36}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${INK}">${Math.round(pct*100)}%</text></g>`}
function letter(id,title,body){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="-200" y="-260" width="400" height="520" rx="6" fill="#FBF6EA"/></g>
  <text y="-200" text-anchor="middle" font-family="Type" font-weight="700" font-size="34" fill="#8A8070" letter-spacing="3">${title}</text>
  <path d="M-150,-172 L150,-172" stroke="#D2C7B2" stroke-width="3"/>${body}</g>`}
const lines=(y0,n,w=300)=>Array.from({length:n},(_,i)=>`<rect x="${-w/2}" y="${y0+i*30}" width="${i===n-1?w*.6:w}" height="10" rx="5" fill="#DCD3C2"/>`).join('');

// ---------------------------------------------------------------- build
function build(){
  const PAPER=makePaper(W,H,'#EDE4D2',37);makeGrain();

  // ===== Cover frame (thumbnail) =====
  scene('thumb',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#EFE6D3"/>
    <g transform="translate(290 960) rotate(-8) scale(1.12)"><g filter="url(#sticker)"><rect x="-200" y="-200" width="400" height="400" rx="10" fill="#FBF6EA"/></g>
      <g transform="translate(0 -10)">${donut('thD',110,.37,'#9AA3B5',76)}</g><text y="170" text-anchor="middle" font-family="Int" font-weight="700" font-size="30" fill="#8A8070">karyawan burnout</text>
      <g transform="rotate(-14)">${stamp('thS1','DITOLAK','#9A3A2E',380,62)}</g></g>
    <g transform="translate(730 1150) rotate(6) scale(1.85)">${polaroid('thP','tp',RINA,'Rina')}</g>
    <g transform="translate(720 1500) rotate(-6)">${stamp('thS2','DISETUJUI ✓','#2E7D4F',560,70)}</g>
    </svg>
    ${capBlock('thCap',[words('Satu nama'),mark('ngalahin angka.')],'left:0;width:1080px;text-align:center;top:270px;font-size:124px')}
    ${logoBadge('thLogo',740,1600,200)}`);

  // ===== Hook: the viewer's problem, on screen from frame 0 =====
  scene('hook',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#EFE6D3"/>
    <g transform="translate(300 930) rotate(-8) scale(1.05)"><g filter="url(#sticker)"><rect x="-200" y="-200" width="400" height="400" rx="10" fill="#FBF6EA"/></g>
      <g transform="translate(0 -10)">${donut('hD',110,.37,'#9AA3B5',76)}</g><text y="170" text-anchor="middle" font-family="Int" font-weight="700" font-size="30" fill="#8A8070">tim burnout</text>
      <g transform="rotate(-14)">${stamp('hS1','DITOLAK','#9A3A2E',380,62)}</g></g>
    <g transform="translate(745 1110) rotate(6) scale(1.7)">${polaroid('hP','hp',RINA,'Rina')}</g>
    <g transform="translate(735 1290) rotate(-6)">${stamp('hS2','DISETUJUI ✓','#2E7D4F',520,66)}</g>
    </svg>
    ${capBlock('cH1',[words('Datamu udah bagus,')],'left:70px;top:282px;font-size:76px')}
    ${capBlock('cH2',[words('tapi usulanmu'),mark('ditolak?')],'left:70px;top:366px;font-size:76px')}
    ${capBlock('cH3',[words('Masalahnya bukan'),words('di')+' '+mark('angka.')],'left:70px;top:290px;font-size:92px')}`);

  // ===== Scene 1: two pitches =====
  scene('pitch',`<svg class="full" viewBox="0 0 1080 1920">
    <clipPath id="topC"><rect width="1080" height="960"/></clipPath><clipPath id="botC"><rect y="960" width="1080" height="960"/></clipPath>
    <g clip-path="url(#topC)"><rect width="1080" height="960" fill="#CBD8D0"/>
      <g transform="translate(60 224) scale(.8)">${makeChar('pr',RAKA)}</g>
      <g id="chartC" transform="translate(290 705) rotate(-4)"><g filter="url(#sticker)"><rect x="-190" y="-180" width="380" height="360" rx="10" fill="#FBF6EA"/></g>
        <g transform="translate(0 -20)">${donut('pD',100,.37,'#2F7F86',70)}</g><text y="150" text-anchor="middle" font-family="Int" font-weight="700" font-size="28" fill="#6A6258">tim burnout</text></g></g>
    <g clip-path="url(#botC)"><rect y="960" width="1080" height="960" fill="#EAD9C0"/>
      <g transform="translate(-300 1010) scale(.8)">${makeChar('ps',SARI)}</g>
      <g id="polC" transform="translate(790 1290) rotate(5) scale(1.15)">${polaroid('pP','pp',RINA,'Rina')}</g></g>
    <path d="M0,960 L1080,960" stroke="${INK}" stroke-width="8"/>
    <g transform="translate(290 905)">${tapeLabel('tgA','ANGKA',44)}</g>
    <g transform="translate(790 1475)">${tapeLabel('tgB','NAMA',44)}</g>
    <g id="swing" opacity="0"><g filter="url(#sticker)"><rect x="-250" y="-62" width="500" height="124" rx="16" fill="#FFFDF7"/></g>
      <text y="26" text-anchor="middle" font-family="ArchBlack" font-size="64" fill="#2E7D4F" letter-spacing="2">DISETUJUI?</text></g>
    </svg>
    ${capBlock('cDua',[words('Dua manajer,'),words('usulan sama:'),mark('+1 orang.')],'left:70px;top:280px;font-size:76px')}
    ${capBlock('cBeda',[words('Bedanya?')],'left:70px;top:280px;font-size:96px')}`);

  // ===== Scene 2: the meeting room =====
  scene('room',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#D8D2C4"/><rect y="1200" width="1080" height="720" fill="#BDB4A2"/>
    <g filter="url(#sticker)"><rect x="380" y="380" width="660" height="480" rx="6" fill="#FFFDF7"/></g>
    <rect x="380" y="380" width="660" height="84" fill="#2E4A6B"/><text x="412" y="436" font-family="Type" font-weight="700" font-size="34" fill="#FFF3D6">USULAN: +1 ORANG DI TIM</text>
    <g id="rs1"><g transform="translate(560 640)">${donut('rD',100,.37,'#2F7F86',66)}</g>
      <g font-family="Int" font-weight="800" font-size="36" fill="${INK}"><text x="710" y="600">tim</text><text x="710" y="646">burnout</text></g>
      <g id="rsOT" opacity="0"><g filter="url(#sticker)"><rect x="700" y="690" width="300" height="70" rx="10" fill="#F6D7CF"/></g><text x="850" y="737" text-anchor="middle" font-family="Int" font-weight="800" font-size="30" fill="#9A3A2E">lembur tiap minggu</text></g>
      <text x="1010" y="836" text-anchor="end" font-family="Int" font-weight="700" font-size="24" fill="#9A9184">Sumber: survei internal</text></g>
    <g id="rs2" opacity="0"><g transform="translate(560 620) rotate(-3) scale(.95)">${polaroid('rP','rp',RINA,'Rina')}</g>
      <text x="740" y="600" font-family="ArchBlack" font-size="64" fill="${INK}">Ini Rina.</text>
      <text x="742" y="660" font-family="Int" font-weight="700" font-size="28" fill="#6A6258">Desainer terbaiknya.</text>
      <g id="rsDL" opacity="0"><g filter="url(#sticker)"><rect x="730" y="700" width="280" height="130" rx="10" fill="#FFE9A8"/></g>
        <text x="870" y="750" text-anchor="middle" font-family="ArchBlack" font-size="36" fill="#9A3A2E">Kerjaan</text><text x="870" y="800" text-anchor="middle" font-family="ArchBlack" font-size="36" fill="${INK}">numpuk!</text></g></g>
    ${stamp('ok','DISETUJUI ✓','#2E7D4F',520,74)}
    <g id="presR"><g transform="translate(-366 398) scale(.72)">${makeChar('rr',{...RAKA,handR:`<g>${HAND}<rect x="-14" y="-52" width="28" height="44" rx="8" fill="#222"/></g>`})}</g></g>
    <g id="presS" opacity="0"><g transform="translate(-366 398) scale(.72)">${makeChar('rsa',SARI)}</g></g>
    <g transform="translate(0 1001)">${makeChar('bs',BOSS)}</g>
    <g filter="url(#sticker)"><rect x="-40" y="1660" width="1160" height="300" fill="#8B5A3C"/><rect x="-40" y="1640" width="1160" height="36" rx="8" fill="#A06A47"/></g>
    <g id="mug"><g filter="url(#sticker)"><path d="M180,1600 L260,1600 L252,1660 L188,1660 Z" fill="#F4ECDD"/></g></g>
    ${cloud('hmm',380,240,[120,170],`<text y="18" text-anchor="middle" font-family="Hand" font-weight="700" font-size="58" fill="${INK}">Hmm… oke.</text>`)}
    ${cloud('pantry',500,430,[-120,-250],`<clipPath id="pnC"><ellipse rx="225" ry="182"/></clipPath><g clip-path="url(#pnC)">
      <rect x="-260" y="-220" width="520" height="440" fill="#3A3F5C"/><rect x="-260" y="70" width="520" height="160" fill="#5B4A3E"/>
      <g transform="translate(140 -100)"><circle r="40" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/><path d="M0,0 L0,-26 M0,0 L-18,8" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>
      <text x="140" y="-36" text-anchor="middle" font-family="ArchBlack" font-size="30" fill="#FFD98A">21:00</text>
      <g transform="translate(${-30-800*.34} ${-10-420*.34}) scale(.34)">${makeChar('rn',RINA)}</g>
      <rect x="-260" y="72" width="520" height="16" fill="#7A5E4A"/>
      <g filter="url(#sticker)"><path d="M70,40 L120,40 L115,80 L75,80 Z" fill="#F4ECDD"/></g>
      <path id="tear1" d="M0,0 C5,8 7,13 4,17 C1,20 -4,18 -4,13 C-4,9 -2,5 0,0Z" fill="#9FD3F0" stroke="#4E7E9E" stroke-width="2"/>
      <path id="tear2" d="M0,0 C5,8 7,13 4,17 C1,20 -4,18 -4,13 C-4,9 -2,5 0,0Z" fill="#9FD3F0" stroke="#4E7E9E" stroke-width="2"/></g>`)}
    </svg>`);

  // ===== Scene 3: the 2007 study =====
  const ppl=Array.from({length:60},(_,i)=>{const r=Math.floor(i/10),c=i%10;return `<g transform="translate(${-135+c*30} ${50+r*30})"><circle cy="-8" r="6" fill="#9AA3B5"/><path d="M-9,10 C-9,0 9,0 9,10Z" fill="#9AA3B5"/></g>`}).join('');
  scene('study',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#EFE6D3"/>
    ${card('sCard','Small, Loewenstein &amp; Slovic','Wharton · Carnegie Mellon · Decision Research',760)}
    <g id="letters">
      ${letter('lt1','SURAT 1',`<g font-family="Int" font-weight="700" font-size="26" fill="#4A4540" text-anchor="middle"><text y="-120">Lebih dari 3 juta anak</text><text y="-86">di Malawi kekurangan</text><text y="-52">pangan. Jutaan lainnya</text><text y="-18">di Zambia, Angola, Etiopia…</text></g>
        <g id="ppl" opacity="0">${ppl}</g>`)}
      ${letter('lt2','SURAT 2',`<g id="rkP" opacity="0"><g transform="translate(0 -20) scale(.9)">${rokia('rk')}</g></g>${lines(150,3,280)}`)}
    </g>
    <g transform="translate(0 -230)"><g id="chart" opacity="0">
      <path d="M100,1620 L980,1620" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
      ${[['b1',150,'#9AA3B5','$1,14','Statistik'],['b2',430,'#F2B33D','$2,38','Rokia'],['b3',710,'#E0442B','$1,43','Rokia +']].map(([id,x,col,v,lab])=>`<g id="${id}" opacity="0"><rect id="${id}r" x="${x}" y="1620" width="220" height="0" rx="8" fill="${col}" stroke="${INK}" stroke-width="5"/>
        <text id="${id}v" x="${x+110}" y="1600" text-anchor="middle" font-family="ArchBlack" font-size="56" fill="${INK}">${v}</text>
        <text x="${x+110}" y="1680" text-anchor="middle" font-family="Int" font-weight="800" font-size="36" fill="${INK}">${lab}</text></g>`).join('')}
      <text id="b3s" x="820" y="1722" text-anchor="middle" font-family="Int" font-weight="800" font-size="36" fill="${INK}" opacity="0">statistik</text>
      <text id="avgN" x="540" y="1800" text-anchor="middle" font-family="Type" font-weight="700" font-size="28" fill="#5E554A" opacity="0">rata-rata donasi per peserta</text>
    </g>
    </g><g id="gQ" opacity="0"><g filter="url(#sticker)"><circle r="72" fill="#D1FD04" stroke="${INK}" stroke-width="4"/></g><text y="32" text-anchor="middle" font-family="ArchBlack" font-size="92" fill="${INK}">?</text></g>
    <g id="twoX" opacity="0"><g filter="url(#sticker)"><circle r="78" fill="#D1FD04" stroke="#17181A" stroke-width="4"/></g><text y="20" text-anchor="middle" font-family="ArchBlack" font-size="60" fill="${INK}">2×</text></g>
    <g transform="translate(0 -230)"><g id="downG"><path id="downA" d="M620,1010 C720,980 800,1080 815,1190" stroke="#E0442B" stroke-width="9" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <path id="downH" d="M790,1170 L816,1212 L840,1166" stroke="#E0442B" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/></g></g>
    <g id="heartG" opacity="0"><g id="heart"><g filter="url(#sticker)"><path d="M0,90 C-150,-10 -140,-150 -60,-150 C-20,-150 0,-120 0,-100 C0,-120 20,-150 60,-150 C140,-150 150,-10 0,90Z" fill="#E0442B"/></g></g>
      ${['3.000.000','42%','4 juta','11 juta','Rp','×','÷','%','2,1'].map((s,i)=>`<text id="dg${i}" text-anchor="middle" font-family="ArchBlack" font-size="${46+(i%3)*12}" fill="#4A4540" opacity="0">${s}</text>`).join('')}</g>
    </svg>
    <div class="abs" id="cnFoot" style="left:0;top:0;width:1080px;height:1920px">
      ${fpan('fpC',118,560,844,860,-1.4)}
      <div class="abs" id="cnFlash" style="inset:0;background:#FFF6DA;opacity:0"></div></div>
    <div class="abs" id="gCm" style="left:0;width:1080px;top:645px;text-align:center;opacity:0"><span style="display:inline-block;background:#17181A;color:#FFF3D6;font:800 52px/1 Arch;padding:24px 34px 20px;border-radius:14px;transform:rotate(-1.5deg)">Tulis tebakanmu di komen!</span></div>
    <div class="abs tape" id="sTape" style="left:70px;top:270px;opacity:0">TAHUN 2007</div>
    ${capBlock('cBukan',[words('Ini bukan kebetulan.')],'left:70px;top:290px;font-size:76px')}
    ${capBlock('cHasil',[words('Rokia dapat donasi'),mark('dua kali lipat.')],'left:70px;top:290px;font-size:76px')}
    ${capBlock('cTurun',[words('Digabung statistik,'),words('donasinya malah')+' '+mark('turun.')],'left:70px;top:290px;font-size:72px')}
    ${capBlock('cHitung',[words('Saat mulai menghitung,'),mark('rasa peduli turun.')],'left:70px;top:290px;font-size:70px')}`);

  // ===== Scene 4: the better slide =====
  scene('lesson',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#D8D2C4"/>
    <g filter="url(#sticker)"><rect x="90" y="600" width="900" height="720" rx="8" fill="#FFFDF7"/></g>
    <g id="lsP" opacity="0"><g transform="translate(340 930) rotate(-3) scale(1.35)">${polaroid('lP','lp',RINA,'Rina')}</g></g>
    <g id="lsT" opacity="0"><text x="560" y="880" font-family="ArchBlack" font-size="60" fill="${INK}">Ini Rina.</text>
      <g font-family="Int" font-weight="700" font-size="30" fill="#6A6258"><text x="562" y="940">Minggu lalu nangis</text><text x="562" y="980">di pantry, jam 9 malam.</text></g></g>
    <g id="lsS" opacity="0"><g filter="url(#sticker)"><rect x="560" y="1050" width="380" height="170" rx="16" fill="#E6EEF0"/></g>
      <g transform="translate(640 1135)">${donut('lD',44,.37,'#2F7F86',30)}</g>
      <g font-family="Int" font-weight="700" font-size="26" fill="#4A4540"><text x="710" y="1122">Dan dia nggak</text><text x="710" y="1158">sendirian.</text></g></g>
    </svg>
    ${capBlock('cMulai',[words('Bawa angkanya.'),words('Tapi mulai dari'),mark('satu nama.')],'left:70px;top:290px;font-size:84px')}
    ${capBlock('cPendukung',[words('Angka bikin paham.'),mark('Wajah bikin peduli.')],'left:70px;top:290px;font-size:84px')}`);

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
    ${capBlock('cEnd',[words('Angka bikin paham.'),mark('Wajah bikin peduli.')],'left:70px;top:720px;font-size:84px')}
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
  const bg=document.createElement('div');bg.innerHTML=logoBadge('bugLogo',884,236,74);stage.appendChild(bg.firstElementChild);I('bugLogo').style.zIndex=800;
}

// ---------------------------------------------------------------- renderers
const photo=(pre,smile=.6)=>poseChar(pre,{open:.95,look:[0,0],smile,hL:[700,1000],hR:[900,1000]});
function renderThumb(t){photo('tp',.7);hlp(I('thCap'),1);reveal(I('thCap'),9,0);I('thS1').setAttribute('opacity',1);I('thS2').setAttribute('opacity',1)}
function renderPitch(t){
  const tp=step(t),s0=L[1].a,s1=L[1].a;
  poseChar('pr',{open:.95-blinkAt(tp,[1.7,6.6])*.9,look:[-.6,0],headR:-2+Math.sin(tp*1.4)*1.5,smile:.35,browUp:.2,hL:[690,980],hR:[910,980],tt:tp});
  poseChar('ps',{open:.95-blinkAt(tp,[2.4,7.6])*.9,look:[.6,0],headR:2+Math.sin(tp*1.2)*1.5,smile:.5,hL:[690,980],hR:[910,980],tt:tp});
  photo('pp');
  const sw=0;I('swing').setAttribute('opacity',sw>0?1:0);const ang=Math.sin((t-s0-4.3)*4.2)*14*(sw>0?1:0);
  tr('swing',`translate(540 960) rotate(${ang.toFixed(1)}) scale(${E.outBack(sw)||.001})`);
  popIn('tgA',P(t,s1+2.85,.3),0,0,-3);popIn('tgB',P(t,s1+4.55,.3),0,0,3);
  const pa=Math.sin(Math.PI*P(t,s1+2.85,.6))*.06,pb=Math.sin(Math.PI*P(t,s1+4.55,.6))*.06;
  tr('chartC',`translate(290 705) rotate(-4) scale(${1+pa})`);tr('polC',`translate(790 1290) rotate(5) scale(${1.15*(1+pb)})`);
  reveal(I('cDua'),t,s0,.14,.5);hlp(I('cDua'),E.outCubic(P(t,s0+1.0,.4)));exitWords(I('cDua'),t,s0+1.95);
  I('cBeda').style.display='none';
}
function renderRoom(t){
  const tp=step(t),s2=L[2].a,s3=L[3].a,s4=L[4].a;
  const sw=P(t,s3-.35,.5);
  tr('presR',`translate(${-E.inCubic(clamp(sw*1.6))*520} 0)`);I('presS').setAttribute('opacity',sw>.3?1:0);tr('presS',`translate(${(1-E.outCubic(clamp((sw-.3)/.7)))*-520} 0)`);
  I('rs1').setAttribute('opacity',t<s3-.1?1:0);I('rs2').setAttribute('opacity',t<s3-.1?0:1);
  photo('rp');
  const cl=Math.sin(Math.PI*P(tp,s2+1.0,.4));
  poseChar('rr',{open:.95-blinkAt(tp,[s2+2.2])*.9,look:[.7,-.2],headR:-2+Math.sin(tp*1.5)*1.5,smile:.4,browUp:.3,hL:[690,980],hR:[lerp(930,990,cl),lerp(980,640,cl)],hRr:-30,tt:tp});
  const tell=Math.sin(Math.PI*clamp((tp-s3)/2.2))*.8+Math.sin(Math.PI*clamp((tp-s3-5.3)/1.8))*.6;
  poseChar('rsa',{open:.95-blinkAt(tp,[s3+2.6,s3+5.6,s4+.4])*.9,look:[.6,.2],headR:2+Math.sin(tp*1.1)*1.5-tell*3,smile:lerp(.1,.6,P(tp,s4+.9,.4)),brow:.3*(1-P(tp,s4,.4)),
    hL:[lerp(690,640,tell),lerp(980,760,tell)],hR:[910,980],tt:tp});
  // boss: nods at the chart, moved by the story
  const nod=Math.sin(Math.PI*2*clamp((tp-s2-3.6)/.9))*(tp>s2+3.6&&tp<s2+4.5?1:0);
  const sad=P(tp,s3+2.9,.5)*(1-P(tp,s4+.15,.4)),okk=P(tp,s4+.25,.4),chin=P(tp,s3+3.1,.5)*(1-P(tp,s4+.2,.4));
  poseChar('bs',{open:.9-blinkAt(tp,[s2+1.9,s3+1.6,s4+1.0])*.85,look:[lerp(-.7,-.8,sad),lerp(-.4,-.1,sad)],headR:Math.sin(tp*1.0)*1.2-sad*4,headDy:nod*12,
    brow:lerp(0,-.6,sad),browUp:sad*.5,smile:lerp(0,-.3,sad)+okk*.7,hL:[690,1000],hR:[lerp(910,860,chin),lerp(1000,560,chin)],hRr:lerp(-18,-60,chin),tt:tp});
  popIn('hmm',P(t,s2+3.75,.3)*(1-P(t,s3+.35,.25)),380,1260,-2);
  {const q=P(t,s2+2.0,.3);I('rsOT').setAttribute('opacity',q);tr('rsOT',`translate(850 725) scale(${E.outBack(q)||.001}) translate(-850 -725)`)}
  {const q=P(t,s3+5.35,.3);I('rsDL').setAttribute('opacity',q>0?1:0);tr('rsDL',`translate(870 765) rotate(${-4*q}) scale(${lerp(1.6,1,E.outBack(q))}) translate(-870 -765)`)}
  const pn=P(t,s3+2.6,.35)*(1-P(t,s4-.1,.3));popIn('pantry',pn,300,1250,1);
  poseChar('rn',{open:.15,look:[0,1],headR:-8+Math.sin(tp*7)*1.5,headDy:24,brow:-.8,browUp:.4,smile:-.6,hL:[700,1000],hR:[860,700],hRr:-70});
  for(const [id,x,o] of [['tear1',-28,0],['tear2',38,.35]]){const q=(((t-s3-2.7)+o)%.7+.7)%.7/.7;tr(id,`translate(${x} ${-40+q*70})`);I(id).setAttribute('opacity',1-q)}
  const st=P(t,s4+.25,.2);I('ok').setAttribute('opacity',st>0?1:0);const shk=st>0?Math.sin(t*80)*8*(1-P(t,s4+.3,.3)):0;
  tr('ok',`translate(${710+shk} 760) rotate(-10) scale(${lerp(2.2,1,E.outCubic(st))})`);
}
function renderStudy(t){
  const s5=L[5].a,s6=L[6].a,s7=L[7].a,sG=L[8].a,s8=L[9].a,s9=L[10].a,s10=L[11].a;
  const FC0=s5-.6,FC1=s5+3.05,onC=t<FC1+.1;I('cnFoot').style.display=onC||Math.abs(t-FC1)<.2?'block':'none';I('fpC').style.display=onC?'block':'none';
  if(onC){foot('fpCi','coins',FC0,t);const pin=E.outBack(P(t,FC0+.15,.4));I('fpC').style.transform=`rotate(-1.4deg) translateY(${(1-pin)*80}px) scale(${lerp(1.08,1,pin)+P(t,FC0,FC1-FC0)*.04})`}
  I('cnFlash').style.opacity=Math.max(0,1-Math.abs(t-FC1)/.14);
  reveal(I('cBukan'),t,s5,.07,.5);exitWords(I('cBukan'),t,s5+1.15);
  const tg=P(t,s5+1.27,.3);I('sTape').style.opacity=(tg>0?1:0)*(1-P(t,s8-.4,.3));I('sTape').style.transform=`rotate(-2deg) scale(${lerp(1.25,1,E.outBack(tg))})`;
  const cp=P(t,s5+2.45,.35)*(1-P(t,s8-.4,.3));I('sCard').setAttribute('opacity',cp>0?1:0);tr('sCard',`translate(540 470) rotate(${lerp(-8,-2,E.outBack(P(t,s5+2.45,.35)))}) scale(${E.outBack(cp)||.001})`);
  // letters: appear, focus one at a time, then shrink to the top
  const up=E.inOutCubic(P(t,s8-.4,.6)),gone=P(t,s10-.3,.3);
  const f1=P(t,s6,.3)*(1-P(t,s7,.3)),f2=P(t,s7,.3)*(1-P(t,sG,.3));
  [['lt1',290,s5+3.2,f1,f2],['lt2',790,s5+3.35,f2,f1]].forEach(([id,x,a,me,other])=>{const q=P(t,a,.35);I(id).setAttribute('opacity',(q>0?1:0)*(1-other*.45)*(1-gone));
    const sc=(E.outBack(q)||.001)*lerp(1,.62,up)*(1+me*.06);tr(id,`translate(${lerp(x,lerp(x,x===290?320:760,1),up)} ${lerp(1130,640,up)}) rotate(${(x===290?-3:3)*(1-me)}) scale(${sc})`)});
  I('ppl').setAttribute('opacity',P(t,s6+1.8,.4));
  popIn('gQ',P(t,sG+.1,.3)*(1-P(t,s8-.45,.25)),540,1130,0);{const q=P(t,sG+.7,.3)*(1-P(t,s8-.3,.25));I('gCm').style.opacity=q;I('gCm').style.transform=`scale(${lerp(.85,1,E.outBack(q))})`}
  const rk=P(t,s7+2.4,.3);I('rkP').setAttribute('opacity',rk>0?1:0);tr('rkP',`scale(${E.outBack(rk)||.001})`);
  // bar chart
  I('chart').setAttribute('opacity',P(t,s8-.2,.3)*(1-gone));I('avgN').setAttribute('opacity',P(t,s8+.4,.4));
  [['b1',1.14,s8+.7],['b2',2.38,s8+1.0],['b3',1.43,s9+3.15]].forEach(([id,v,a])=>{const q=E.outCubic(P(t,a,.6));I(id).setAttribute('opacity',P(t,a,.1));const h=v*235*q;
    I(id+'r').setAttribute('y',(1620-h).toFixed(1));I(id+'r').setAttribute('height',h.toFixed(1));I(id+'v').setAttribute('y',(1600-h).toFixed(1));I(id+'v').setAttribute('opacity',P(t,a+.4,.2))});
  I('b3s').setAttribute('opacity',P(t,s9+3.15,.1)*(1-gone));
  popIn('twoX',P(t,s8+1.9,.3)*(1-P(t,s9-.1,.25)),540,960,-8);
  drawp('downA',E.outCubic(P(t,s9+3.6,.4)));I('downH').setAttribute('opacity',P(t,s9+3.95,.1));I('downG').setAttribute('opacity',1-gone);
  reveal(I('cHasil'),t,s8+.8,.06,.5);hlp(I('cHasil'),E.outCubic(P(t,s8+1.8,.45)));exitWords(I('cHasil'),t,s9+.9);
  reveal(I('cTurun'),t,s9+1.1,.06,.5);hlp(I('cTurun'),E.outCubic(P(t,s9+3.3,.4)));exitWords(I('cTurun'),t,s10-.3);
  // the heart and the numbers
  const hg=P(t,s10-.1,.35);I('heartG').setAttribute('opacity',hg>0?1:0);
  const shrink=E.inOutCubic(P(t,s10+3.5,.9));const beat=1+.04*Math.max(0,Math.sin(t*7))*(1-shrink);
  tr('heart',`translate(540 1150) scale(${(E.outBack(hg)||.001)*lerp(2.4,1.1,shrink)*beat})`);
  for(let i=0;i<9;i++){const R=mulberry(i*29+11);const a=s10+.3+i*.33;const q=P(t,a,1.4);const x=180+R()*720;
    I('dg'+i).setAttribute('opacity',q>0&&q<1?Math.min(1,(1-q)*3):0);tr('dg'+i,`translate(${x.toFixed(0)} ${(560+q*560).toFixed(0)}) rotate(${((R()-.5)*30).toFixed(0)})`)}
  reveal(I('cHitung'),t,s10+2.2,.06,.5);hlp(I('cHitung'),E.outCubic(P(t,s10+3.7,.45)));
}
function renderLesson(t){
  const s=L[12].a;photo('lp',.25);
  const q=P(t,s+.65,.35);I('lsS').setAttribute('opacity',q>0?1:0);tr('lsS',`translate(750 1135) scale(${E.outBack(q)||.001}) translate(-750 -1135)`);
  const p=P(t,s+2.2,.35);I('lsP').setAttribute('opacity',p>0?1:0);tr('lsP',`translate(340 930) scale(${E.outBack(p)||.001}) translate(-340 -930)`);
  I('lsT').setAttribute('opacity',P(t,s+2.5,.35));
  reveal(I('cMulai'),t,s+.55,.2,.5);hlp(I('cMulai'),E.outCubic(P(t,s+2.45,.4)));exitWords(I('cMulai'),t,s+3.1);
  reveal(I('cPendukung'),t,s+3.22,.2,.5);hlp(I('cPendukung'),E.outCubic(P(t,s+4.95,.4)));exitWords(I('cPendukung'),t,s+6.0);
}
function renderHook(t){
  photo('hp',.7);const tail=t>L[12].a;
  ['cH1','cH2','cH3'].forEach(id=>I(id).style.display=tail?'none':'');
  if(!tail){reveal(I('cH1'),t,-.25,.28,.5);exitWords(I('cH1'),t,2.85);
    reveal(I('cH2'),t,1.45,.3,.5);hlp(I('cH2'),E.outCubic(P(t,2.35,.35)));exitWords(I('cH2'),t,2.85);
    reveal(I('cH3'),t,2.98,.22,.5);hlp(I('cH3'),E.outCubic(P(t,3.95,.35)));}
  const T=tail?-9:t;
  const a1=P(T,2.35,.18);I('hS1').setAttribute('opacity',a1>0?1:0);const k1=a1>0?Math.sin(t*80)*7*(1-P(T,2.4,.3)):0;tr('hS1',`translate(${k1.toFixed(1)} 0) scale(${lerp(2.1,1,E.outCubic(a1))})`);
  const a2=P(T,3.7,.18);I('hS2').setAttribute('opacity',a2>0?1:0);const k2=a2>0?Math.sin(t*80)*7*(1-P(T,3.75,.3)):0;tr('hS2',`translate(${k2.toFixed(1)} 0) scale(${lerp(2.1,1,E.outCubic(a2))})`);
}
function renderEnd(t){
  const s=L[12].a-.3;
  reveal(I('cEnd'),t,s+.3,.07,.55);hlp(I('cEnd'),E.outCubic(P(t,s+1.85,.45)));exitWords(I('cEnd'),t,s+3.3);
  renderEndBrand(t,s+3.1);
  const c=L[13].a,q=P(t,c-.1,.4);I('ctaQ').style.opacity=q;I('ctaQ').style.transform=`translateY(${(1-E.outCubic(q))*24}px)`;
  const bp=P(t,c+.4,.4),tap=c+2.2,pr=P(t,tap,.12)*(1-P(t,tap+.12,.25));I('ctaBtn').style.opacity=bp>0?1:0;
  I('ctaBtn').style.transform=`scale(${(E.outBack(bp)||.001)*(1-.08*pr)})`;I('ctaPill').style.boxShadow=`0 ${10-8*pr}px 0 #17181A`;I('ctaPill').style.top=(8*pr)+'px';
  const done=t>=tap+.1;I('ctaTxt').textContent=done?'✓ Following':'+ Follow';ctaState(done);
  const rp=P(t,tap,.5);I('ctaRip').style.opacity=rp>0&&rp<1?(1-rp):0;I('ctaRip').style.transform=`scale(${1+rp*3.2})`;
}

// ---------------------------------------------------------------- timeline
const SC=[
 {id:'hook',a:0,b:L[1].a,r:renderHook},
 {id:'pitch',a:L[1].a,b:L[2].a,r:renderPitch},
 {id:'room',a:L[2].a-.35,b:L[5].a,tin:'slide',r:renderRoom},
 {id:'study',a:L[5].a-.35,b:L[12].a,tin:'slide',r:renderStudy},
 {id:'lesson',a:L[12].a-.35,b:L[12].a+6.15,tin:'slide',r:renderLesson},
 {id:'hook',a:L[12].a+6.15,b:DUR+1,r:renderHook},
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
  // punch-in on every new line (cut, not eased); none on the loop frames so the end matches frame 0
  let li=0;for(let i=0;i<L.length;i++)if(t>=L[i].a-.02)li=i;const tail=t>=L[12].a+6.15;
  const z=tail?1:(li%2?1.06:1)*(1+.012*P(t,L[li].a,3));
  vis.forEach(sc=>{const sv=$('svg.full',I(sc.id));if(sv){sv.style.transformOrigin='540px 960px';sv.style.transform=`scale(${z.toFixed(4)})`}});
  renderSubs(t);await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();brandCTA();initSubs();await precomputeSubs(renderFrame);await renderFrame(0);return true})();
if(location.hash.startsWith('#play'))window.ready.then(()=>{const t0=performance.now();const loop=()=>{renderFrame(((performance.now()-t0)/1000)%DURATION);requestAnimationFrame(loop)};loop()});
