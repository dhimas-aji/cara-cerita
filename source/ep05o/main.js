// ===================== Episode 5: Bintang Dua (peak-end rule, told with an ojol ride) =====================
const W=1080,H=1920;
const SKIN='#C98B62',SKIN2='#B5754C',INK='#17181A';
const L=window.TL.L.map(([a,b])=>({a,b}));
const TAIL=L[9].a+5.6;           // "...kayak" -> straight back to the driver's rating screen (loop)
const DUR=L[9].b-.04;
const RIDE2=L[4].a+3.15;         // replay: fast ride until "Di akhir,"
window.FOOT={ice:108,rain:108};
window.SUB_CFG={hideLines:[0],y:t=>t>=L[9].a+5.6?285:t<L[6].a-.35?285:(t<L[7].a-.35?1400:(t<L[8].a-.35?285:1400))};
const stage=document.getElementById('stage');
function scene(id,html){const d=document.createElement('div');d.className='scene';d.id=id;d.innerHTML=html+'<div class="shade"></div>';stage.appendChild(d);return d}
const RAKA={shirt:'#2F7F86',shirtDark:'#1F5F66'};
const RAKAH={...RAKA,helmet:'#E9E1D0'};
const DRIVER={shirt:'#2E9E6B',shirtDark:'#227A52',skin:'#B97A52',skin2:'#A0663F'};
const DRIVERH={...DRIVER,helmet:'#2E9E6B'};
const SARI={shirt:'#D9A441',shirtDark:'#B5852E',hijab:'#C9727A',hijab2:'#A85A62',lashes:true,skin:'#C68E66',skin2:'#B07650'};
const DIMAS={shirt:'#8E5BB5',shirtDark:'#6E4595',skin:'#D19A70',skin2:'#BC845A'};

INCLUDE_RIG

// ---------------------------------------------------------------- pieces
function cloud(id,w,h,tail,inner=''){const R=mulberry(id.length*53+w);let bumps='';const n=Math.round((w+h)/62);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;bumps+=`<circle cx="${(Math.cos(a)*w*.46).toFixed(1)}" cy="${(Math.sin(a)*h*.42).toFixed(1)}" r="${(h*.2+R()*h*.07).toFixed(1)}"/>`}
  const tl=tail?`<circle cx="${tail[0]*.55}" cy="${tail[1]*.55}" r="16"/><circle cx="${tail[0]}" cy="${tail[1]}" r="10"/>`:'';
  return `<g id="${id}" opacity="0"><g filter="url(#sticker)" fill="#FFFDF7"><ellipse rx="${w*.5}" ry="${h*.45}"/>${bumps}${tl}</g>${inner}</g>`}
function bubble(id,w,h,tail,inner){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="30" fill="#FFFDF7"/><path d="${tail}" fill="#FFFDF7"/></g>${inner}</g>`}
function card(id,l1,l2,w=640){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="-95" width="${w}" height="190" rx="6" fill="#FBF6EA"/></g>
  <rect x="-80" y="-112" width="160" height="34" fill="rgba(232,222,196,.92)" transform="rotate(-3)"/>
  <text y="-10" text-anchor="middle" font-family="Type" font-weight="700" font-size="44" fill="${INK}">${l1}</text>
  <text y="46" text-anchor="middle" font-family="Type" font-weight="700" font-size="28" fill="#5E554A">${l2}</text></g>`}
function tapeLabel(id,txt,fs=40){const w=txt.length*fs*.62+56;return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.8}" width="${w}" height="${fs*1.6}" fill="rgba(232,222,196,.95)" transform="rotate(-2)"/>
  <text y="${fs*.32}" text-anchor="middle" font-family="Type" font-weight="700" font-size="${fs}" fill="${INK}" letter-spacing="2">${txt}</text></g>`}
function stamp(id,txt,col,w=520,fs=86){return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.75}" width="${w}" height="${fs*1.5}" rx="14" fill="rgba(255,253,247,.6)" stroke="${col}" stroke-width="11"/>
  <text y="${fs*.34}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${col}" letter-spacing="3">${txt}</text></g>`}
function sticker(id,txt,bg,fg,w,fs=50){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="${-fs*.95}" width="${w}" height="${fs*1.9}" rx="18" fill="${bg}"/></g>
  <text y="${fs*.36}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${fg}">${txt}</text></g>`}
const STAR=r=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=(i?'L':'M')+(Math.cos(a)*rr).toFixed(1)+','+(Math.sin(a)*rr).toFixed(1)}return d+'Z'};
const BALL=`<circle r="34" fill="#FFFDF7" stroke="${INK}" stroke-width="5"/><path d="M0,-12 L11,-4 L7,10 L-7,10 L-11,-4Z" fill="${INK}"/><path d="M0,-12 L0,-33 M11,-4 L31,-10 M7,10 L19,27 M-7,10 L-19,27 M-11,-4 L-31,-10" stroke="${INK}" stroke-width="4"/>`;

// the ojol app's rating screen
function phoneUI(pre){return `<g id="${pre}Ph"><g filter="url(#sticker)"><rect x="-320" y="-420" width="640" height="840" rx="56" fill="#1E2030"/></g>
  <rect x="-296" y="-396" width="592" height="792" rx="40" fill="#F7F5F0"/>
  <path d="M-296,-356 A40,40 0 0 1 -256,-396 L256,-396 A40,40 0 0 1 296,-356 L296,-300 L-296,-300Z" fill="#2E9E6B"/>
  <text y="-336" text-anchor="middle" font-family="Int" font-weight="800" font-size="34" fill="#fff">Perjalanan selesai</text>
  <clipPath id="${pre}avC"><circle cy="-180" r="100"/></clipPath><circle cy="-180" r="108" fill="#fff" stroke="#DCD3C2" stroke-width="6"/>
  <g clip-path="url(#${pre}avC)"><rect x="-110" y="-290" width="220" height="220" fill="#CFE3EA"/><g transform="translate(${-800*.34} ${-178-430*.34}) scale(.34)">${makeChar(pre+'av',DRIVERH)}</g></g>
  <text y="-22" text-anchor="middle" font-family="ArchBlack" font-size="52" fill="${INK}">Pak Joko</text>
  <text y="30" text-anchor="middle" font-family="Int" font-weight="700" font-size="30" fill="#6A6258">40 menit · tiba dengan selamat</text>
  <text y="112" text-anchor="middle" font-family="Int" font-weight="800" font-size="32" fill="${INK}">Beri rating</text>
  ${[0,1,2,3,4].map(i=>`<path id="${pre}s${i}" d="${STAR(48)}" transform="translate(${(i-2)*112} 200)" fill="#ECE7DC" stroke="#C9BFAE" stroke-width="5" stroke-linejoin="round"/>`).join('')}
  <circle id="${pre}rip" cx="-112" cy="200" r="40" fill="none" stroke="${INK}" stroke-width="5" opacity="0"/>
  <rect x="-200" y="300" width="400" height="76" rx="38" fill="#2E9E6B"/><text y="350" text-anchor="middle" font-family="Int" font-weight="800" font-size="32" fill="#fff">Kirim</text>
  <g id="${pre}tip" opacity="0"><g filter="url(#sticker)"><rect x="-170" y="-44" width="340" height="88" rx="16" fill="${LIME}" stroke="${INK}" stroke-width="4"/></g>
   <text y="16" text-anchor="middle" font-family="ArchBlack" font-size="44" fill="${INK}">+ TIP 10 RIBU</text></g></g>`}
function setStars(pre,n,col='#F2B33D'){for(let i=0;i<5;i++){const on=i<n;at(pre+'s'+i,'fill',on?col:'#ECE7DC');at(pre+'s'+i,'stroke',on?INK:'#C9BFAE')}}
function avatar(pre,mood){poseChar(pre+'av',{open:.95,look:[0,0],smile:mood,brow:mood<0?-.5:0,browUp:mood<0?.3:0,hL:[700,1000],hR:[900,1000]})}

// motorbike (faces right). wheels get spun from the renderer
function bike(pre){const wheel=(id,x)=>`<g transform="translate(${x} 1330)"><circle r="72" fill="#22242A"/><circle r="50" fill="#B9BCC2"/><circle r="40" fill="#8F939A"/>
   <g id="${id}">${[0,60,120].map(a=>`<path d="M-40,0 L40,0" stroke="#5E6168" stroke-width="7" transform="rotate(${a})"/>`).join('')}</g><circle r="11" fill="#5E6168"/></g>`;
  return `<g id="${pre}Bk"><ellipse cx="545" cy="1404" rx="300" ry="20" fill="rgba(0,0,0,.18)"/>${wheel(pre+'w1',360)}${wheel(pre+'w2',730)}
   <path d="M300,1302 L430,1302" stroke="#8F939A" stroke-width="20" stroke-linecap="round"/>
   <path d="M720,1330 L768,1150" stroke="#3A3D44" stroke-width="14" stroke-linecap="round"/><path d="M752,1148 L800,1124" stroke="#22242A" stroke-width="12" stroke-linecap="round"/>
   <g filter="url(#sticker)"><path d="M318,1262 C340,1196 470,1190 560,1204 L640,1208 C690,1180 734,1172 772,1214 L748,1270 L604,1292 L420,1300 Z" fill="#C8322B"/></g>
   <path d="M356,1204 C404,1176 560,1176 604,1198 L594,1218 L366,1222Z" fill="#26272B"/>
   <circle cx="790" cy="1208" r="18" fill="#FFF3B0" stroke="#3A3D44" stroke-width="4"/></g>`}
function riders(pre,lean=0){return `<g id="${pre}Pg"><g transform="translate(10 663) scale(.55)">${makeChar(pre+'p',RAKAH)}</g></g>
  <g id="${pre}Dg"><g transform="translate(205 640) scale(.55)">${makeChar(pre+'d',DRIVERH)}</g></g>`}

// the road and the city behind it
function road(pre,night=false){const R=mulberry(pre.length*31+5);
  const blds=(id,n,col,y0,hmin,hmax,win)=>`<g id="${id}">${Array.from({length:n},(_,i)=>{const w=120+R()*110,h=hmin+R()*(hmax-hmin),x=i*230;
    return `<g filter="url(#sticker)"><rect x="${x}" y="${y0-h}" width="${w}" height="${h}" fill="${col}"/></g>${Array.from({length:Math.floor(h/70)},(_,k)=>`<rect x="${x+22}" y="${y0-h+24+k*70}" width="${w-44}" height="26" fill="${win}" opacity=".55"/>`).join('')}`}).join('')}</g>`;
  return `<rect width="1080" height="1920" fill="${night?'#56606E':'#CFE3EA'}"/>
   ${night?'':'<circle cx="840" cy="560" r="90" fill="#FFE07A" opacity=".9"/>'}
   ${blds(pre+'bf',12,night?'#465060':'#B5C7CE',1300,300,620,night?'#FFD98A':'#E8F1F4')}
   ${blds(pre+'bn',12,night?'#3C4552':'#9DB2BA',1300,180,380,night?'#FFD98A':'#DCE8EC')}
   <rect y="1290" width="1080" height="640" fill="${night?'#4A4D53':'#6B6E73'}"/><rect y="1290" width="1080" height="18" fill="${night?'#6E7178':'#9A9CA0'}"/>
   <g id="${pre}dash">${Array.from({length:12},(_,i)=>`<rect x="${i*180}" y="1440" width="100" height="14" rx="6" fill="#E9E4D8" opacity=".8"/>`).join('')}</g>`}

// the alley gate, the far house, rain
function gang(pre){return `<rect width="1080" height="1920" fill="#5B6573"/>
   <g filter="url(#sticker)"><rect x="-20" y="700" width="350" height="600" fill="#6E6A60"/><rect x="750" y="700" width="350" height="600" fill="#6E6A60"/></g>
   <rect x="330" y="860" width="420" height="440" fill="#3E4652"/>
   <path d="M330,1300 L470,980 L610,980 L750,1300Z" fill="#5A5E66"/>
   <g id="${pre}hs" transform="translate(540 980)"><g filter="url(#sticker)"><path d="M-70,0 L-70,-80 L0,-130 L70,-80 L70,0Z" fill="#D9C7A6"/></g>
     <rect id="${pre}door" x="-20" y="-56" width="40" height="56" fill="#7A5233"/><rect id="${pre}win" x="30" y="-66" width="26" height="24" fill="#FFD98A"/></g>
   <g filter="url(#sticker)"><rect x="300" y="770" width="60" height="540" fill="#B9A27A"/><rect x="720" y="770" width="60" height="540" fill="#B9A27A"/>
     <rect x="280" y="730" width="520" height="120" rx="8" fill="#2E6A4F"/></g>
   <text x="540" y="812" text-anchor="middle" font-family="ArchBlack" font-size="58" fill="#FFF3D6" letter-spacing="3">GANG MAWAR</text>
   <rect y="1290" width="1080" height="640" fill="#4A4D53"/><rect y="1290" width="1080" height="18" fill="#6E7178"/>
`}
function rain(pre,n=90){const R=mulberry(pre.length*97+3);return `<g id="${pre}rain" opacity="0">${Array.from({length:n},(_,i)=>`<path id="${pre}r${i}" d="M0,0 L-14,64" stroke="#D6E4F0" stroke-width="${(2+R()*3).toFixed(1)}" stroke-linecap="round" opacity="${(.35+R()*.5).toFixed(2)}"/>`).join('')}</g>`}
function rainFrame(pre,t,amt){I(pre+'rain').setAttribute('opacity',amt);if(amt<=0)return;const R=mulberry(pre.length*97+11);
  for(let i=0;i<90;i++){const x0=R()*1240,sp=1400+R()*700,ph=R();const y=((t*sp/1920+ph)%1)*2100-120;tr(pre+'r'+i,`translate(${(x0-((y+120)*.22)).toFixed(1)} ${y.toFixed(1)})`)}}

// ---------------------------------------------------------------- build
function build(){
  const PAPER=makePaper(W,H,'#EDE4D2',43);makeGrain();

  // ===== Cover =====
  scene('thumb',`<svg class="full" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#EFE6D3"/>
    <g transform="translate(540 1060) rotate(-3)">${phoneUI('th')}</g></svg>
    ${capBlock('thCap',[words('40 menit aman,'),mark('dapet bintang 2?')],'left:0;width:1080px;text-align:center;top:280px;font-size:100px')}
    ${logoBadge('thLogo',800,1560,170)}`);

  // ===== Hook: the rating screen =====
  scene('hook',`<svg class="full" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#EFE6D3"/>
    <g transform="translate(540 1030)">${phoneUI('h')}</g></svg>
    ${capBlock('cH1',[words('Dia nganterin kamu'),words('40 menit, selamat…')],'left:70px;top:282px;font-size:76px')}
    ${capBlock('cH2',[words('…dan kamu kasih'),mark('bintang 2.')],'left:70px;top:282px;font-size:84px')}`);

  // ===== The ride =====
  const rideScene=(id,pre)=>scene(id,`<svg class="full" viewBox="0 0 1080 1920">${road(pre)}
    <g id="${pre}Rd">${riders(pre)}${bike(pre)}</g>
    <g transform="translate(300 560)"><g id="${pre}map" opacity="0"><g filter="url(#sticker)"><rect x="-190" y="-150" width="380" height="300" rx="10" fill="#FBF6EA"/></g>
      <path d="M-160,90 L160,90" stroke="#9A9184" stroke-width="26" stroke-linecap="round"/>${[-120,-70,-20,30,80].map(x=>`<rect x="${x}" y="78" width="38" height="24" rx="5" fill="#E0442B"/>`).join('')}
      <path id="${pre}mapP" d="M-160,90 C-150,20 -60,40 -40,-20 C-20,-80 80,-60 100,0 C120,50 150,70 160,90" stroke="${LIME}" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1" pathLength="1"/>
      <path d="M-160,90 C-150,20 -60,40 -40,-20 C-20,-80 80,-60 100,0 C120,50 150,70 160,90" stroke="${INK}" stroke-width="3" fill="none" stroke-dasharray="10 10"/>
      <text y="-108" text-anchor="middle" font-family="Type" font-weight="700" font-size="34" fill="${INK}" letter-spacing="2">JALAN TIKUS</text></g></g>
    ${bubble(pre+'bola',460,150,'M60,70 L20,120 L100,70Z',`<g transform="translate(-160 0)">${BALL}</g><text x="40" y="-6" text-anchor="middle" font-family="Hand" font-weight="700" font-size="46" fill="${INK}">Semalem nonton</text><text x="40" y="42" text-anchor="middle" font-family="Hand" font-weight="700" font-size="46" fill="${INK}">bola, Kak?</text>`)}
    ${sticker(pre+'seru','HAHA!',LIME,INK,220,52)}
    <g id="${pre}sw" opacity="0"><g filter="url(#sticker)"><circle r="86" fill="#FFFDF7"/></g><circle r="66" fill="none" stroke="${INK}" stroke-width="6"/><path id="${pre}swH" d="M0,0 L0,-48" stroke="#E0442B" stroke-width="7" stroke-linecap="round"/>
      <g transform="translate(0 112)">${sticker(pre+'m15','-15 MENIT',LIME,INK,300,46).replace('opacity="0"','')}</g></g>
    ${pre==='r2'?`<g id="r2rew" opacity="0"><rect x="0" y="0" width="1080" height="1920" fill="rgba(20,20,30,.35)"/><g transform="translate(540 820)"><g filter="url(#sticker)"><rect x="-260" y="-80" width="520" height="160" rx="18" fill="#17181A"/></g>
       <path d="M-190,-40 L-240,0 L-190,40Z M-130,-40 L-180,0 L-130,40Z" fill="${LIME}"/><text x="40" y="26" text-anchor="middle" font-family="ArchBlack" font-size="72" fill="${LIME}">ULANG</text></g></g>
       ${sticker('r2one','BEDANYA CUMA 1',LIME,INK,600,58)}`:''}
    </svg>`);
  rideScene('ride','r1');
  rideScene('ride2','r2');

  // ===== The alley: bad ending, and the replay's good ending =====
  const gangScene=(id,pre,good)=>scene(id,`<svg class="full" viewBox="0 0 1080 1920">${gang(pre)}
    <g id="${pre}Std" opacity="0"><g transform="translate(-190 0)"><g transform="translate(10 663) scale(.55)">${makeChar(pre+'s',{...RAKA})}</g>
      <rect x="400" y="1180" width="34" height="150" rx="14" fill="#2B2E3A"/><rect x="448" y="1180" width="34" height="150" rx="14" fill="#2B2E3A"/></g></g>
    <g id="${pre}Rd">${riders(pre)}${bike(pre)}</g>
    ${good?bubble(pre+'say',700,190,'M-200,95 L-250,150 L-140,95Z',`<text y="-14" text-anchor="middle" font-family="Hand" font-weight="700" font-size="50" fill="${INK}">Hujan, Kak. Saya anter</text><text y="44" text-anchor="middle" font-family="Hand" font-weight="700" font-size="50" fill="${INK}">sampai depan pintu, ya.</text>`):''}
    ${good?'':`<g id="${pre}arw" opacity="0"><path d="M300,1120 C300,1040 420,1010 520,1000" stroke="#FFF3D6" stroke-width="9" fill="none" stroke-dasharray="20 18" stroke-linecap="round"/>
     <path d="M492,980 L526,1000 L496,1024" stroke="#FFF3D6" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(330 1000)">${tapeLabel(pre+'200','200 m',44)}</g>`}
    ${rain(pre)}
    <rect id="${pre}dark" width="1080" height="1920" fill="#0E1626" opacity="0"/>
    <g transform="translate(540 1000)"><g id="${pre}PhG" opacity="0">${phoneUI(pre+'x')}</g></g>
    </svg>
    ${good?'':`<div class="abs" id="${pre}Foot" style="left:0;top:0;width:1080px;height:1920px;display:none">${fpan(pre+'fp',150,470,780,560,-1.5)}</div><div class="abs" id="${pre}Flash" style="inset:0;background:#E8F0F8;opacity:0"></div>`}
    ${good?'':capBlock(pre+'cItu',[words('Yang kamu ingat…'),mark('cuma itu.')],'left:70px;top:330px;font-size:84px;color:#FFF7E6')}`);
  gangScene('gang','g1',false);
  gangScene('gang2','g2',true);

  // ===== Kahneman: the ride as a graph =====
  scene('graph',`<svg class="full" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#EFE6D3"/>
    <g transform="translate(540 470)">${card('kCard','Daniel Kahneman','Psikolog · Nobel Ekonomi 2002',720)}</g>
    <g transform="rotate(-1.2 540 960)"><g filter="url(#sticker)"><rect x="80" y="640" width="840" height="640" rx="10" fill="#FBF6EA"/></g>
      <text x="120" y="704" font-family="Type" font-weight="700" font-size="30" fill="#8A8070" letter-spacing="2">PERJALANANMU · 40 MENIT</text>
      <path d="M140,750 L140,1200 L880,1200" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="156" y="772" font-family="Int" font-weight="700" font-size="26" fill="#8A8070">senang</text>
      <path id="gArea" d="M140,1080 C200,1000 240,960 300,950 C360,940 400,900 460,860 C500,836 540,830 560,850 C620,900 700,930 780,940 L780,1200 L140,1200Z" fill="#9AA3B5" opacity="0"/>
      <text id="gTot" x="460" y="1120" text-anchor="middle" font-family="ArchBlack" font-size="54" fill="#5E6680" opacity="0">TOTAL</text>
      <path id="gTotX" d="M370,1070 L550,1140 M550,1070 L370,1140" stroke="#E0442B" stroke-width="12" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <path id="gLine" d="M140,1080 C200,1000 240,960 300,950 C360,940 400,900 460,860 C500,836 540,830 560,850 C620,900 700,930 780,940" stroke="#2F7F86" stroke-width="10" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <path id="gBad" d="M780,940 C810,945 830,1090 860,1160" stroke="#E0442B" stroke-width="10" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <path id="gGood" d="M780,940 C810,930 830,850 860,790" stroke="#2E9E6B" stroke-width="10" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <g id="gStar" opacity="0"><path d="${STAR(30)}" fill="${LIME}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
      <g transform="translate(640 790)">${tapeLabel('gPk','PUNCAK',30)}</g>
      <g id="gIc1" opacity="0"><g transform="scale(.7)">${BALL}</g></g>
      <circle id="gEnd" cx="830" cy="975" r="95" fill="none" stroke="${INK}" stroke-width="6" stroke-dasharray="14 10" opacity="0"/>
      <g transform="translate(830 860)">${tapeLabel('gEn','AKHIR',30)}</g>
      <g id="gLb" opacity="0"><text x="870" y="1166" text-anchor="end" font-family="Hand" font-weight="700" font-size="40" fill="#C43A26">hujan</text><text x="870" y="782" text-anchor="end" font-family="Hand" font-weight="700" font-size="40" fill="#2E7D4F">dianter</text></g>
      <text x="140" y="1244" text-anchor="middle" font-family="Int" font-weight="700" font-size="26" fill="#8A8070">0</text><text x="880" y="1244" text-anchor="end" font-family="Int" font-weight="700" font-size="26" fill="#8A8070">40 mnt</text></g>
    </svg>`);

  // ===== The ice-water study =====
  const ppl=Array.from({length:10},(_,i)=>`<g id="vp${i}" transform="translate(${-270+i*60} 0)"><circle cy="-14" r="13"/><path d="M-20,22 C-20,2 20,2 20,22Z"/></g>`).join('');
  scene('ice',`<svg class="full" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#D3E2E6"/>
    <g id="bars" opacity="0">
      <g transform="translate(110 720)"><text font-family="ArchBlack" font-size="44" fill="${INK}">A</text><text x="60" font-family="Int" font-weight="700" font-size="30" fill="#5E554A">60 detik air es</text>
        <rect id="bA" y="30" width="0" height="80" rx="12" fill="#E0442B" stroke="${INK}" stroke-width="4"/></g>
      <g transform="translate(110 940)"><text font-family="ArchBlack" font-size="44" fill="${INK}">B</text><text x="60" font-family="Int" font-weight="700" font-size="30" fill="#5E554A">60 detik air es + 30 detik sedikit lebih hangat</text>
        <rect id="bB1" y="30" width="0" height="80" rx="12" fill="#E0442B" stroke="${INK}" stroke-width="4"/><rect id="bB2" x="520" y="30" width="0" height="80" rx="12" fill="#F2A12D" stroke="${INK}" stroke-width="4"/>
        <rect id="bBglow" x="512" y="22" width="276" height="96" rx="16" fill="none" stroke="${LIME}" stroke-width="10" opacity="0"/></g>
      <text id="ptxt" x="540" y="1240" text-anchor="middle" font-family="ArchBlack" font-size="52" fill="${INK}" opacity="0">Mau ngulang yang mana?</text>
      <g id="vote" opacity="0" transform="translate(540 1340) scale(1.3)">${ppl}</g>
      <g transform="translate(800 1140) rotate(-6)">${stamp('stB','DIPILIH','#2E7D4F',300,54)}</g></g>
    </svg>
    <div class="abs" id="iFoot" style="left:0;top:0;width:1080px;height:1920px">${fpan('ifp',118,520,844,860,-1.4)}<div class="abs" id="iFlash" style="inset:0;background:#F2FBFF;opacity:0"></div></div>
    <div class="abs tape" id="iTape" style="left:70px;top:430px;opacity:0">EKSPERIMEN 1993</div>`);

  // ===== The story at the warung =====
  const lineIds=[0,1,2,3,4];
  scene('story',`<svg class="full" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#E9D9BD"/><rect y="1230" width="1080" height="700" fill="#C9B391"/>
    <path d="M-20,250 C300,330 780,330 1100,250" stroke="#5E554A" stroke-width="4" fill="none"/>${[90,250,410,570,730,890,1010].map((x,i)=>`<circle cx="${x}" cy="${282+Math.sin(x/1100*Math.PI)*42}" r="16" fill="${['#FFD98A','#F2A12D','#FFD98A','#E86A4A','#FFD98A','#F2A12D','#FFD98A'][i]}"/>`).join('')}
    <g transform="translate(-260 820) scale(.62)">${makeChar('sr',RAKA)}</g>
    <g transform="translate(130 900) scale(.62)">${makeChar('ss',SARI)}</g>
    <g transform="translate(400 880) scale(.62)">${makeChar('sd',DIMAS)}</g>
    <g filter="url(#sticker)"><rect x="-40" y="1400" width="1160" height="560" fill="#8B5A3C"/><rect x="-40" y="1380" width="1160" height="36" rx="8" fill="#A06A47"/></g>
    ${[[160,1340],[620,1340],[860,1340]].map(([x,y])=>`<g filter="url(#sticker)"><path d="M${x-28},${y-70} L${x+28},${y-70} L${x+22},${y} L${x-22},${y}Z" fill="#E9D8B4"/></g>`).join('')}
    <g id="sB" opacity="0"><g filter="url(#sticker)"><rect x="300" y="380" width="700" height="440" rx="30" fill="#FFFDF7"/><path d="M380,810 L330,880 L460,810Z" fill="#FFFDF7"/></g>
      ${lineIds.map(i=>`<rect id="sl${i}" x="350" y="${430+i*76}" width="${[560,600,520,580,440][i]}" height="34" rx="17" fill="#DCD3C2"/>`).join('')}
      <g id="slStar" opacity="0">${`<path d="${STAR(26)}" fill="${LIME}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`}</g>
      <g id="slFlag" opacity="0"><path d="M0,0 L0,-50" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M0,-50 L36,-40 L0,-30Z" fill="${LIME}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g></g>
    ${sticker('haha','HAHAHA!',LIME,INK,300,56)}
    <g id="strip" opacity="0">${['AWAL','TENGAH','AKHIR'].map((s,i)=>`<g transform="translate(${230+i*310} 790)"><g filter="url(#sticker)"><rect x="-130" y="-120" width="260" height="240" rx="10" fill="#FBF6EA"/></g>
       <text y="-70" text-anchor="middle" font-family="Type" font-weight="700" font-size="34" fill="#8A8070" letter-spacing="2">${s}</text><rect id="slot${i}" x="-112" y="-102" width="224" height="204" rx="10" fill="none" stroke="${LIME}" stroke-width="10" opacity="0"/></g>`).join('')}
      <g id="best"><g filter="url(#sticker)"><circle r="64" fill="${LIME}" stroke="${INK}" stroke-width="4"/></g><path d="${STAR(38)}" fill="#FFFDF7" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
      <path id="bestX" d="M470,750 L610,890 M610,750 L470,890" stroke="#E0442B" stroke-width="14" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></g>
    </svg>
    ${capBlock('cSimpan',[words('Simpan buat'),mark('akhir.')],'left:70px;top:300px;font-size:96px')}`);

  const ov=document.createElement('div');ov.id='paperOv';ov.style.backgroundImage=`url(${PAPER})`;stage.appendChild(ov);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  const v=document.createElement('div');v.id='vig';stage.appendChild(v);
  const f=document.createElement('div');f.id='fade';stage.appendChild(f);
  const bg=document.createElement('div');bg.innerHTML=logoBadge('bugLogo',884,236,74);stage.appendChild(bg.firstElementChild);I('bugLogo').style.zIndex=800;
}

// ---------------------------------------------------------------- renderers
function slam(id,a,t,x,y,rot,dur=.2){const st=P(t,a,dur);I(id).setAttribute('opacity',st>0?1:0);const k=st>0?Math.sin(t*80)*7*(1-P(t,a+.05,.3)):0;
  tr(id,`translate(${(x+k).toFixed(1)} ${y}) rotate(${rot}) scale(${lerp(2.1,1,E.outCubic(st))})`)}
function scrollRoad(pre,t,speed){const x=t*speed;tr(pre+'bf',`translate(${(-(x*.12)%460).toFixed(1)} 0)`);tr(pre+'bn',`translate(${(-(x*.3)%460).toFixed(1)} 0)`);tr(pre+'dash',`translate(${(-(x)%180).toFixed(1)} 0)`)}
function spin(pre,t,speed){const a=(t*speed*.8)%360;tr(pre+'w1',`rotate(${a.toFixed(1)})`);tr(pre+'w2',`rotate(${a.toFixed(1)})`)}
function poseRiders(pre,tp,o={}){const happy=o.happy??.5,talk=o.talk||0,laugh=o.laugh||0,sad=o.sad||0;
  poseChar(pre+'d',{open:.95-blinkAt(tp,[1.3,4.6,7.9])*.9,look:[-.4,0],headR:-3+Math.sin(tp*2)*1.5-talk*4,smile:lerp(.4,.7,talk),mouthO:talk*Math.max(0,Math.sin(tp*16))*.7,
    hL:[1000,930],hR:[1040,900],hRr:-60,hLr:-40,tt:tp});
  poseChar(pre+'p',{open:lerp(.95,.55,laugh)-blinkAt(tp,[2.2,5.5,9.1])*.8,look:[.5,0],headR:2+Math.sin(tp*1.6)*1.5+laugh*Math.sin(tp*22)*2,smile:happy+laugh*.5-sad*1.1,mouthO:laugh*.8,
    brow:-sad*.6,browUp:sad*.4,hL:[760,1000],hR:[990,760],hRr:-50,sweat:o.sweat||0,tt:tp})}
function phoneRender(pre,t,n,mood,tipA){setStars(pre,n);avatar(pre,mood);if(tipA!==undefined){popIn(pre+'tip',P(t,tipA,.3),0,300,-4)}}
function renderThumb(t){hlp(I('thCap'),1);reveal(I('thCap'),9,0);setStars('th',2,'#E0442B');avatar('th',-.6)}
function renderHook(t){
  const tail=t>=TAIL;['cH1','cH2'].forEach(id=>I(id).style.display=tail?'none':'');
  if(!tail){reveal(I('cH1'),t,-.25,.15,.5);exitWords(I('cH1'),t,3.2);reveal(I('cH2'),t,3.3,.13,.5);hlp(I('cH2'),E.outCubic(P(t,4.3,.35)))}
  const T=tail?-9:t,tap=T>=4.22;setStars('h',tap?2:0,'#E0442B');avatar('h',lerp(.6,-.65,P(T,4.35,.3)));
  const rp=P(T,4.22,.45);at('hrip','opacity',rp>0&&rp<1?1-rp:0);at('hrip','r',(40+rp*60).toFixed(1));
  const k=tap?Math.sin(t*70)*6*(1-P(T,4.22,.3)):0;tr('hPh',`translate(${k.toFixed(1)} 0)`);
}
function renderRide(t){
  const tp=step(t),s=L[1].a;scrollRoad('r1',t,520);spin('r1',t,520);
  const bob=Math.round(Math.sin(t*13))*2;tr('r1Rd',`translate(0 ${bob})`);
  const talk=P(tp,s+2.85,.2)*(1-P(tp,s+4.1,.2)),laugh=P(tp,s+3.9,.2)*(1-P(tp,s+5.6,.3));
  poseRiders('r1',tp-s,{happy:.55,talk,laugh});
  popIn('r1map',P(t,s+1.35,.3)*(1-P(t,s+2.75,.2)),0,0,-3);drawp('r1mapP',E.inOutCubic(P(t,s+1.55,1.0)));
  popIn('r1bola',P(t,s+2.8,.3)*(1-P(t,s+4.2,.2)),690,640,2);
  popIn('r1seru',P(t,s+3.9,.25)*(1-P(t,s+5.0,.2)),300,760,-8);
  popIn('r1sw',P(t,s+4.25,.3),540,620,-4);tr('r1swH',`rotate(${(-(t-s)*400)%360})`);
}
function renderRide2(t){
  const tp=step(t),s=L[4].a;scrollRoad('r2',t,1500);spin('r2',t,1500);tr('r2Rd',`translate(0 ${Math.round(Math.sin(t*16))*3})`);
  poseRiders('r2',tp-s,{happy:.6,laugh:P(tp,s+1.3,.1)*(1-P(tp,s+1.6,.1))});
  const rw=P(t,s-.3,.12)*(1-P(t,s+.55,.15));I('r2rew').setAttribute('opacity',rw);
  popIn('r2map',P(t,s+.6,.2)*(1-P(t,s+1.2,.15)),0,0,-3);drawp('r2mapP',P(t,s+.6,.4));
  popIn('r2bola',P(t,s+1.0,.2)*(1-P(t,s+1.6,.15)),690,640,2);
  popIn('r2sw',P(t,s+1.4,.2)*(1-P(t,s+2.0,.15)),540,620,-4);tr('r2swH',`rotate(${(-(t-s)*900)%360})`);
  popIn('r2one',P(t,s+2.05,.25),540,700,-4);
}
function renderGang(t){
  const tp=step(t),s2=L[2].a,s3=L[3].a;
  const arrive=E.outCubic(P(t,s2-.3,1.0)),leave=E.inCubic(P(t,s2+4.6,.9));
  const bx=lerp(-700,0,arrive)+leave*1400;tr('g1Rd',`translate(${bx.toFixed(1)} 0)`);spin('g1',t,(1-P(t,s2+.5,.2))*900+P(t,s2+4.6,.2)*900);
  const off=t>=s2+1.05;I('g1Pg').setAttribute('opacity',off?0:1);I('g1Std').setAttribute('opacity',off?1:0);
  const wet=P(tp,s2+2.6,1.2),sad=P(tp,s2+2.7,.5);
  poseRiders('g1',tp-s2,{happy:.5,sad:0});
  const walk=P(t,s3,.2)*(1-P(t,s3+1.9,.2));
  poseChar('g1s',{open:lerp(.95,.55,sad)-blinkAt(tp,[s2+3.2,s3+1.4])*.5,look:[lerp(.4,.1,sad),lerp(0,.6,sad)],headR:3*Math.sin(tp*3)*walk-sad*4,headDy:sad*10,smile:lerp(.4,-.7,sad),brow:-.6*sad,browUp:.4*sad,
    hL:[690,1000],hR:[910,1000],sweat:wet,tt:tp});
  tr('g1Std',`translate(${(walk*Math.sin(t*9)*6).toFixed(1)} ${(walk*Math.abs(Math.sin(t*9))*-8).toFixed(1)})`);
  rainFrame('g1',t,P(t,s2+2.45,.4));at('g1dark','opacity',.32*P(t,s2+2.45,.6)+.35*P(t,s3+1.75,.3));
  // footage cutaway: real rain
  const FC0=s2+2.5,FC1=s2+3.85,on=t>=FC0&&t<FC1+.05;I('g1Foot').style.display=on?'block':'none';
  if(on){foot('g1fpi','rain',FC0,t);const pin=E.outBack(P(t,FC0,.3));I('g1fp').style.transform=`rotate(-1.5deg) translateY(${(1-pin)*90}px) scale(${lerp(1.1,1,pin)})`}
  I('g1Flash').style.opacity=Math.max(0,1-Math.abs(t-FC1)/.12)*(t>FC0?1:0);
  const ar=P(t,s2+3.95,.4);I('g1arw').setAttribute('opacity',ar*(1-P(t,s3+1.7,.2)));popIn('g1200',P(t,s2+4.25,.3)*(1-P(t,s3+1.7,.2)),0,0,-4);
  // "yang kamu ingat... cuma itu"
  const ph=E.outBack(P(t,s3+1.75,.4));I('g1PhG').setAttribute('opacity',ph>0?1:0);tr('g1PhG',`translate(0 ${((1-ph)*1100).toFixed(1)}) scale(.82)`);
  setStars('g1x',t>=s3+2.9?2:0,'#E0442B');avatar('g1x',t>=s3+2.9?-.6:.6);
  reveal(I('g1cItu'),t,s3+1.75,.13,.5);hlp(I('g1cItu'),E.outCubic(P(t,s3+3.25,.35)));I('g1cItu').style.display=t<s3+1.5?'none':'';
}
function renderGang2(t){
  const tp=step(t),s=RIDE2,s5=L[5].a;
  const arrive=E.outCubic(P(t,s-.3,.9)),inn=E.inOutCubic(P(t,s+2.15,1.1));
  tr('g2Rd',`translate(${lerp(-700,0,arrive)+inn*130} ${inn*-330}) translate(545 1330) scale(${lerp(1,.38,inn)}) translate(-545 -1330)`);spin('g2',t,(1-P(t,s+.4,.2)+P(t,s+2.1,.2))*900);
  poseRiders('g2',tp-s,{happy:.65,talk:P(tp,s+.6,.2)*(1-P(tp,s+3.6,.2))});
  popIn('g2say',P(t,s+.6,.3)*(1-P(t,s+2.3,.2)),560,560,0);
  rainFrame('g2',t,1);at('g2dark','opacity',.3+.3*P(t,s5-.15,.3));
  at('g2win','fill',t>s+3.0?'#FFE9A8':'#FFD98A');
  const ph=E.outBack(P(t,s5-.15,.4));I('g2PhG').setAttribute('opacity',ph>0?1:0);tr('g2PhG',`translate(0 ${((1-ph)*1100).toFixed(1)}) scale(.82)`);
  const n=Math.min(5,Math.floor(P(t,s5+.05,.7)*5.99));setStars('g2x',n);avatar('g2x',.75);popIn('g2xtip',P(t,s5+.95,.3),0,300,-4);
}
function renderGraph(t){
  const s6=L[6].a;
  const kc=P(t,s6+.05,.35);I('kCard').setAttribute('opacity',kc>0?1:0);tr('kCard',`rotate(${lerp(-8,-2,E.outBack(kc))}) scale(${E.outBack(kc)||.001})`);
  drawp('gLine',E.inOutSine(P(t,s6+.3,1.4)));
  at('gArea','opacity',.35*P(t,s6+1.75,.3)*(1-P(t,s6+3.9,.3)));at('gTot','opacity',P(t,s6+1.85,.3)*(1-P(t,s6+3.9,.3)));drawp('gTotX',E.outCubic(P(t,s6+3.0,.3)));I('gTotX').style.opacity=1-P(t,s6+3.9,.3);
  popIn('gStar',P(t,s6+5.6,.3),550,836,0);popIn('gPk',P(t,s6+5.7,.3),0,0,-3);popIn('gIc1',P(t,s6+5.75,.3),440,800,-8);
  drawp('gBad',E.outCubic(P(t,s6+6.4,.5)));drawp('gGood',E.outCubic(P(t,s6+6.75,.5)));
  at('gEnd','opacity',P(t,s6+6.45,.25));popIn('gEn',P(t,s6+6.5,.3),0,0,3);at('gLb','opacity',P(t,s6+6.9,.3));
}
function renderIce(t){
  const s7=L[7].a,FC0=s7-.3,FC1=s7+2.7,onC=t<FC1+.1;I('iFoot').style.display=onC||Math.abs(t-FC1)<.2?'block':'none';I('ifp').style.display=onC?'block':'none';
  if(onC){foot('ifpi','ice',FC0,t);const pin=E.outBack(P(t,FC0+.15,.4));I('ifp').style.transform=`rotate(-1.4deg) translateY(${(1-pin)*80}px) scale(${lerp(1.08,1,pin)+P(t,FC0,FC1-FC0)*.04})`}
  I('iFlash').style.opacity=Math.max(0,1-Math.abs(t-FC1)/.14);
  const tg=P(t,s7+.1,.3);I('iTape').style.opacity=(tg>0?1:0)*(1-P(t,FC1-.1,.2));I('iTape').style.transform=`rotate(-2deg) scale(${lerp(1.25,1,E.outBack(tg))})`;
  at('bars','opacity',t>FC1-.05?1:0);
  at('bA','width',(520*E.outCubic(P(t,FC1+.05,.5))).toFixed(1));at('bB1','width',(520*E.outCubic(P(t,FC1+.25,.5))).toFixed(1));at('bB2','width',(260*E.outCubic(P(t,FC1+.75,.4))).toFixed(1));
  at('ptxt','opacity',P(t,FC1+.6,.3));at('vote','opacity',P(t,FC1+1.1,.2));
  for(let i=0;i<10;i++){const on=i<7&&t>=FC1+1.2+i*.09;at('vp'+i,'fill',on?LIME:'#9AA3B5');at('vp'+i,'stroke',on?INK:'none');at('vp'+i,'stroke-width',on?3:0)}
  slam('stB',s7+5.6,t,0,0,0);at('bBglow','opacity',P(t,s7+6.35,.2)*(.7+.3*Math.sin(t*8)));
}
function renderStory(t){
  const tp=step(t),s8=L[8].a,s9=L[9].a;
  const tell=t<s9+1.2?1:0;
  poseChar('sr',{open:.95-blinkAt(tp,[s8+1.6,s8+4.8,s9+2.4])*.9,look:[.6,0],headR:-2+Math.sin(tp*2.2)*2,smile:.55,mouthO:tell*Math.max(0,Math.sin(tp*15))*.6,
    hL:[lerp(690,640,Math.abs(Math.sin(tp*1.7))),lerp(1000,820,Math.abs(Math.sin(tp*1.7)))],hR:[910,1000],tt:tp});
  const lg=P(tp,s8+3.4,.2)*(1-P(tp,s8+4.6,.3))+P(tp,s8+5.3,.2)*(1-P(tp,s8+6.4,.3));
  for(const [pre,ph] of [['ss',0],['sd',1]])poseChar(pre,{open:lerp(.95,.5,lg)-blinkAt(tp,[s8+2+ph,s9+1+ph])*.8,look:[-.6,0],headR:Math.sin(tp*1.5+ph)*1.5+lg*Math.sin(tp*20+ph)*2.5,smile:.35+lg*.6,mouthO:lg*.8,hL:[690,1000],hR:[910,1000],tt:tp});
  // speech bubble: most lines fade, the best one and the last one light up
  const sb=P(t,s8+.1,.3)*(1-P(t,s9-.2,.25));I('sB').setAttribute('opacity',sb);
  const fade=P(t,s8+1.6,1.2);
  for(let i=0;i<5;i++){const keep=i===1||i===4,lit=(i===1&&t>=s8+3.4)||(i===4&&t>=s8+5.3);at('sl'+i,'fill',lit?LIME:'#DCD3C2');at('sl'+i,'opacity',keep?1:1-.8*fade)}
  popIn('slStar',P(t,s8+3.4,.3),980,523,0);popIn('slFlag',P(t,s8+5.3,.3),830,768,0);
  popIn('haha',P(t,s8+5.4,.25)*(1-P(t,s9-.2,.2)),800,1100,-6);
  // the story strip: best part in the middle, then moved to the end
  const st=P(t,s9-.05,.3);I('strip').setAttribute('opacity',st);
  drawp('bestX',E.outCubic(P(t,s9+2.4,.3)));I('bestX').style.opacity=1-P(t,s9+3.4,.2);
  const mv=E.inOutCubic(P(t,s9+3.45,.6)),hop=Math.sin(Math.PI*mv)*-120;tr('best',`translate(${lerp(540,850,mv)} ${790+hop}) scale(${1+.15*Math.sin(Math.PI*mv)})`);
  at('slot2','opacity',P(t,s9+4.0,.2));
  reveal(I('cSimpan'),t,s9+3.45,.15,.5);hlp(I('cSimpan'),E.outCubic(P(t,s9+4.1,.35)));I('cSimpan').style.display=t<s9+3.2?'none':'';
}

// ---------------------------------------------------------------- timeline
const SC=[
 {id:'hook',a:0,b:L[1].a,r:renderHook},
 {id:'ride',a:L[1].a,b:L[2].a,r:renderRide},
 {id:'gang',a:L[2].a-.35,b:L[4].a,tin:'slide',r:renderGang},
 {id:'ride2',a:L[4].a-.3,b:RIDE2,r:renderRide2},
 {id:'gang2',a:RIDE2,b:L[6].a,r:renderGang2},
 {id:'graph',a:L[6].a-.35,b:L[7].a,tin:'slide',r:renderGraph},
 {id:'ice',a:L[7].a-.35,b:L[8].a,tin:'slide',r:renderIce},
 {id:'story',a:L[8].a-.35,b:TAIL,tin:'slide',r:renderStory},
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
  let li=0;for(let i=0;i<L.length;i++)if(t>=L[i].a-.02)li=i;const tail=t>=TAIL;
  const z=tail?1:(li%2?1.05:1)*(1+.012*P(t,L[li].a,3));
  vis.forEach(sc=>{const sv=$('svg.full',I(sc.id));if(sv){sv.style.transformOrigin='540px 960px';sv.style.transform=`scale(${z.toFixed(4)})`}});
  renderSubs(t);await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();initSubs();await precomputeSubs(renderFrame);await renderFrame(0);return true})();
if(location.hash.startsWith('#play'))window.ready.then(()=>{const t0=performance.now();const loop=()=>{renderFrame(((performance.now()-t0)/1000)%DURATION);requestAnimationFrame(loop)};loop()});
