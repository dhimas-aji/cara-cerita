// ===================== Episode 5B: Akhir yang Pahit (peak-end rule, told with a breakup) =====================
const W=1080,H=1920;
const SKIN='#C98B62',SKIN2='#B5754C',INK='#17181A';
const L=window.TL.L.map(([a,b])=>({a,b}));
const TAIL=L[8].a+5.05;          // "...mereka cuma ingat" -> back to the breakup chat (loop)
const DUR=L[8].b-.04;
window.FOOT={monitor:108,window:108};
window.SUB_CFG={hideLines:[0],y:t=>t>=TAIL?285:(t<L[3].a-.3?285:(t<L[5].a-.3?1400:(t<L[6].a-.3?285:1400)))};
const stage=document.getElementById('stage');
function scene(id,html){const d=document.createElement('div');d.className='scene';d.id=id;d.innerHTML=html+'<div class="shade"></div>';stage.appendChild(d);return d}
const RAKA={shirt:'#2F7F86',shirtDark:'#1F5F66'};
const NADIA={shirt:'#E8E0D0',shirtDark:'#C9BFAE',hijab:'#C9727A',hijab2:'#A85A62',lashes:true,skin:'#C68E66',skin2:'#B07650'};
const TEMAN1={shirt:'#8E5BB5',shirtDark:'#6E4595',skin:'#D19A70',skin2:'#BC845A'};
const TEMAN2={shirt:'#D9A441',shirtDark:'#B5852E',hijab:'#4F7A5A',hijab2:'#3C6046',lashes:true,skin:'#B97A52',skin2:'#A0663F'};

INCLUDE_RIG

// ---------------------------------------------------------------- pieces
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
const HRT=s=>`M0,${6*s} C${-14*s},${-4*s} ${-12*s},${-16*s} 0,${-8*s} C${12*s},${-16*s} ${14*s},${-4*s} 0,${6*s}Z`;
const head=(pre,o,x,y,s)=>`<g transform="translate(${x-800*s} ${y-430*s}) scale(${s})">${makeChar(pre,o)}</g>`;

// a polaroid of a happy memory; kind: 0 beach, 1 birthday, 2 laughing
function polaroid(pre,kind){
  const bg=['#8FD3E8','#F2C38B','#F7E3A1'][kind],lab=['liburan pertama','ulang tahun','ketawa terus'][kind];
  let scn='';
  if(kind===0)scn=`<rect x="-180" y="-215" width="360" height="340" fill="${bg}"/><circle cx="110" cy="-150" r="36" fill="#FFE07A"/><rect x="-180" y="20" width="360" height="60" fill="#2F8FB0"/><rect x="-180" y="72" width="360" height="60" fill="#EBCF94"/>
     <path d="M-180,26 C-120,14 -60,36 0,24 C60,12 120,34 180,22" stroke="#FFFDF7" stroke-width="5" fill="none"/>`;
  if(kind===1)scn=`<rect x="-180" y="-215" width="360" height="340" fill="${bg}"/><path d="M-180,-180 L-120,-150 L-60,-176 L0,-148 L60,-176 L120,-150 L180,-180" stroke="#7A5233" stroke-width="3" fill="none"/>
     ${[-150,-90,-30,30,90,150].map((x,i)=>`<path d="M${x-14},${-166+(i%2?14:0)} L${x+14},${-166+(i%2?14:0)} L${x},${-136+(i%2?14:0)}Z" fill="${['#E0442B','#2E9E6B','#2F7F86'][i%3]}"/>`).join('')}`;
  if(kind===2)scn=`<rect x="-180" y="-215" width="360" height="340" fill="${bg}"/>${[[-140,-170],[130,-150],[150,40]].map(([x,y],i)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Hand" font-weight="700" font-size="40" fill="#C43A26" transform="rotate(${i%2?12:-12} ${x} ${y})">haha</text>`).join('')}`;
  const ppl=head(pre+'r',RAKA,-75,-30,.42)+head(pre+'n',NADIA,80,-24,.42);
  const cake=kind===1?`<g transform="translate(70 78)"><rect x="-70" y="-30" width="140" height="60" rx="8" fill="#FFFDF7" stroke="${INK}" stroke-width="3"/><rect x="-70" y="-8" width="140" height="14" fill="#E86A4A"/>
     ${[-40,0,40].map(x=>`<rect x="${x-4}" y="-64" width="8" height="34" fill="#2F7F86"/><path d="M${x},-82 C${x+9},-70 ${x+6},-64 ${x},-62 C${x-6},-64 ${x-9},-70 ${x},-82Z" fill="#FFB52E"/>`).join('')}</g>`:'';
  return `<g id="${pre}"><g filter="url(#sticker)"><rect x="-200" y="-235" width="400" height="470" rx="4" fill="#FFFDF7"/></g>
    <clipPath id="${pre}C"><rect x="-180" y="-215" width="360" height="340"/></clipPath>
    <g filter="url(#${pre}G)"><g clip-path="url(#${pre}C)">${scn}${ppl}${cake}</g></g>
    <filter id="${pre}G"><feColorMatrix id="${pre}M" type="saturate" values="1"/></filter>
    <rect id="${pre}D" x="-180" y="-215" width="360" height="340" fill="#1B2438" opacity="0"/>
    <text y="186" text-anchor="middle" font-family="Hand" font-weight="700" font-size="42" fill="${INK}">${lab}</text>
    <rect x="-60" y="-250" width="120" height="34" fill="rgba(232,222,196,.9)" transform="rotate(${kind%2?4:-4})"/></g>`}
function polaroidPose(pre,kind,t){
  const laugh=kind===2?1:0,surp=kind===1?1:0;
  poseChar(pre+'r',{open:laugh?.45:.95,look:[.4,0],headR:laugh?Math.sin(t*20)*3:-3,smile:surp?.3:.9,mouthO:laugh*.8+surp*.7,browUp:surp*.6,hL:[690,1000],hR:[910,1000],tt:t});
  poseChar(pre+'n',{open:laugh?.45:.95,look:[-.4,0],headR:laugh?Math.sin(t*20+1)*3:3,smile:1,mouthO:laugh*.7,hL:[690,1000],hR:[910,1000],tt:t});
}
function polaroidGray(pre,g){at(pre+'M','values',(1-g).toFixed(3));at(pre+'D','opacity',(g*.35).toFixed(3))}

// chat screen (Nadia)
function chatUI(pre,w,h,msgs){
  const bub=m=>{const fs=32,bw=Math.min(w-80,m.text.length*fs*.56+64),x=m.side>0?w/2-30-bw:-w/2+30;
    return `<g id="${pre}${m.id}" opacity="0"><rect x="${x}" y="${m.y}" width="${bw}" height="76" rx="26" fill="${m.side>0?'#CFEFD9':'#FFFFFF'}" stroke="#D8D2C6" stroke-width="2"/>
     <text x="${x+30}" y="${m.y+49}" font-family="Int" font-weight="700" font-size="${fs}" fill="${INK}">${m.text}</text>${m.ticks?`<text id="${pre}${m.id}tk" x="${x+bw-14}" y="${m.y+70}" text-anchor="end" font-family="Int" font-weight="800" font-size="20" fill="#8A8070">✓✓</text>`:''}</g>`};
  return `<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="#EDE6DA"/>
   <rect x="${-w/2}" y="${-h/2}" width="${w}" height="130" fill="#2F3A4F"/>
   <circle cx="${-w/2+80}" cy="${-h/2+66}" r="40" fill="#C9727A"/><g transform="translate(${-w/2+80} ${-h/2+64})"><path d="${HRT(2.2)}" fill="#FFFDF7"/></g>
   <text x="${-w/2+140}" y="${-h/2+60}" font-family="Int" font-weight="800" font-size="36" fill="#fff">Nadia</text>
   <text id="${pre}st" x="${-w/2+140}" y="${-h/2+100}" font-family="Int" font-weight="700" font-size="26" fill="#BFE8C9">online</text>
   ${msgs.map(bub).join('')}
   <g id="${pre}typ" opacity="0"><rect x="${-w/2+30}" y="${msgs.find(m=>m.id==='bk').y}" width="130" height="76" rx="26" fill="#fff"/>${[0,1,2].map(i=>`<circle id="${pre}td${i}" cx="${-w/2+70+i*26}" cy="${msgs.find(m=>m.id==='bk').y+38}" r="9" fill="#8A8070"/>`).join('')}</g>`}
function setTyping(pre,t,a,b){const on=t>=a&&t<b;at(pre+'typ','opacity',on?1:0);for(let i=0;i<3;i++)at(pre+'td'+i,'cy',+I(pre+'td'+i).getAttribute('cy')||0)}

// ---------------------------------------------------------------- build
function build(){
  const PAPER=makePaper(W,H,'#EDE4D2',43);makeGrain();
  const hookMsgs=[{id:'m1',side:1,text:'Udah sampe rumah?',y:-120},{id:'m2',side:-1,text:'Udah.',y:-25},{id:'bk',side:-1,text:'Kayaknya kita udahan aja, ya.',y:70}];

  // ===== Cover =====
  scene('thumb',`<svg class="full" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#2A3346"/>
    <g transform="translate(250 830) rotate(-10) scale(.85)">${polaroid('tp0',0)}</g><g transform="translate(840 880) rotate(9) scale(.85)">${polaroid('tp1',1)}</g>
    <g transform="translate(540 1180) rotate(-2)"><g filter="url(#sticker)"><rect x="-300" y="-330" width="600" height="660" rx="50" fill="#14161C"/></g>
      <clipPath id="tpcC"><rect x="-276" y="-306" width="552" height="612" rx="34"/></clipPath><g clip-path="url(#tpcC)">${chatUI('tpc',552,612,hookMsgs)}</g></g></svg>
    ${capBlock('thCap',[words('3 tahun pacaran,'),mark('kalah sama 1 chat.')],'left:0;width:1080px;text-align:center;top:280px;font-size:92px;color:#FFF7E6')}
    ${logoBadge('thLogo',800,1600,170)}`);

  // ===== Hook: the breakup message, memories behind =====
  scene('hook',`<svg class="full" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#2A3346"/>
    <rect id="hDim" width="1080" height="1920" fill="#0E1220" opacity="0"/>
    <g transform="translate(230 760) rotate(-11) scale(.8)">${polaroid('hp0',0)}</g><g transform="translate(860 800) rotate(9) scale(.8)">${polaroid('hp1',1)}</g>
    <g transform="translate(830 1440) rotate(-6) scale(.7)">${polaroid('hp2',2)}</g>
    <g id="hPh" transform="translate(500 1110)"><g filter="url(#sticker)"><rect x="-290" y="-340" width="580" height="680" rx="50" fill="#14161C"/></g>
      <clipPath id="hcC"><rect x="-266" y="-316" width="532" height="632" rx="34"/></clipPath><g clip-path="url(#hcC)">${chatUI('hc',532,632,hookMsgs)}</g></g></svg>
    ${capBlock('cH1',[words('Pacaran 3 tahun.')],'left:70px;top:282px;font-size:84px;color:#FFF7E6')}
    ${capBlock('cH2',[words('Yang paling kamu ingat…'),mark('cara dia mutusin kamu.')],'left:70px;top:282px;font-size:68px;color:#FFF7E6')}`);

  // ===== Memories =====
  scene('mem',`<svg class="full" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#EFE6D3"/>
    <rect id="mDim" width="1080" height="1920" fill="#1B2438" opacity="0"/>
    <g transform="translate(540 520)"><g id="m3y" opacity="0"><g filter="url(#sticker)"><rect x="-250" y="-80" width="500" height="160" rx="12" fill="${LIME}" stroke="${INK}" stroke-width="5"/></g>
      <text y="34" text-anchor="middle" font-family="ArchBlack" font-size="96" fill="${INK}">3 TAHUN</text>
      ${[[-300,-40],[300,-60],[-240,90],[280,80]].map(([x,y],i)=>`<g id="mh${i}" transform="translate(${x} ${y})"><path d="${HRT(3)}" fill="#E0442B" stroke="${INK}" stroke-width="2"/></g>`).join('')}</g></g>
    <g transform="translate(300 860) rotate(-6)"><g id="mpw0" opacity="0">${polaroid('mp0',0)}</g></g>
    <g transform="translate(780 960) rotate(5)"><g id="mpw1" opacity="0">${polaroid('mp1',1)}</g></g>
    <g transform="translate(470 1330) rotate(-3)"><g id="mpw2" opacity="0">${polaroid('mp2',2)}</g></g></svg>
    <div class="abs" id="wFoot" style="left:0;top:0;width:1080px;height:1920px;display:none">${fpan('wfp',150,560,780,560,-1.5)}</div><div class="abs" id="wFlash" style="inset:0;background:#E8F0F8;opacity:0"></div>
    ${capBlock('cPahit',[words('Semua kenangan manis…'),mark('ikut kerasa pahit.')],'left:70px;top:300px;font-size:66px')}`);

  // ===== 2 a.m. =====
  const bedMsgs=[{id:'m1',side:1,text:'Udah sampe rumah?',y:-112},{id:'m2',side:-1,text:'Udah.',y:-24},{id:'bk',side:-1,text:'Kayaknya kita udahan aja, ya.',y:64},{id:'rp',side:1,text:'Hah? Maksudnya?',y:152,ticks:1}];
  scene('bed',`<svg class="full" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#1B2438"/>
    <g filter="url(#sticker)"><rect x="680" y="980" width="300" height="300" rx="6" fill="#26324A"/></g><circle cx="880" cy="1060" r="40" fill="#F3EBC8"/><circle cx="866" cy="1050" r="40" fill="#26324A"/>
    <path d="M680,1130 L980,1130 M830,980 L830,1280" stroke="#1B2438" stroke-width="12"/>
    <g transform="translate(190 1090)"><g id="bClk" opacity="0"><g filter="url(#sticker)"><rect x="-130" y="-60" width="260" height="120" rx="14" fill="#0D0F14"/></g>
      <text y="30" text-anchor="middle" font-family="ArchBlack" font-size="78" fill="#FF5A4E" letter-spacing="4">02:13</text></g></g>
    <g filter="url(#sticker)"><rect x="180" y="1150" width="720" height="240" rx="30" fill="#3D4A66"/></g>
    <ellipse id="bGlow" cx="560" cy="1300" rx="260" ry="220" fill="#9FD3FF" opacity=".22"/>
    <g transform="translate(-260 790) scale(.95)">${makeChar('br',RAKA)}</g>
    <g transform="rotate(-12 555 1450)"><rect x="520" y="1390" width="70" height="120" rx="12" fill="#14161C" stroke="#9FD3FF" stroke-width="4"/></g>
    <g filter="url(#sticker)"><path d="M60,1560 C200,1480 420,1500 540,1520 C700,1500 900,1470 1040,1540 L1080,1920 L0,1920Z" fill="#6B7FA8"/></g>
    <path d="M140,1640 C300,1600 520,1620 660,1610" stroke="#5A6C93" stroke-width="10" fill="none"/>
    <g transform="translate(540 735)"><g id="bCard" opacity="0"><g filter="url(#sticker)"><rect x="-430" y="-290" width="860" height="560" rx="34" fill="#14161C"/></g>
      <clipPath id="bcC"><rect x="-410" y="-270" width="820" height="520" rx="24"/></clipPath><g clip-path="url(#bcC)"><g transform="translate(0 -10)">${chatUI('bc',820,520,bedMsgs)}</g></g></g></g>
    </svg>`);

  // ===== Kahneman: three years as a graph =====
  const icon=(id,k)=>`<g id="${id}" opacity="0"><g filter="url(#sticker)"><circle r="38" fill="#FFFDF7"/></g>${k===0?'<circle r="18" fill="#FFB52E"/>'+[0,45,90,135,180,225,270,315].map(a=>`<path d="M0,-24 L0,-31" stroke="#FFB52E" stroke-width="5" stroke-linecap="round" transform="rotate(${a})"/>`).join(''):k===1?'<rect x="-22" y="-6" width="44" height="24" rx="4" fill="#E86A4A"/><rect x="-3" y="-22" width="6" height="16" fill="#2F7F86"/><circle cy="-26" r="5" fill="#FFB52E"/>':'<circle r="22" fill="#FFD23F" stroke="'+INK+'" stroke-width="3"/><path d="M-12,2 Q0,18 12,2Z" fill="'+INK+'"/><path d="M-12,-8 L-5,-6 M12,-8 L5,-6" stroke="'+INK+'" stroke-width="3" stroke-linecap="round"/>'}</g>`;
  const GL='M140,1100 C190,1040 220,980 270,930 C300,900 330,960 360,990 C400,1020 440,920 480,880 C510,850 540,930 580,950 C620,970 660,900 700,860 C730,830 760,900 790,930 C810,950 830,940 850,930';
  const GR='M850,930 C830,940 810,950 790,930 C760,900 730,830 700,860 C660,900 620,970 580,950 C540,930 510,850 480,880 C440,920 400,1020 360,990 C330,960 300,900 270,930 C220,980 190,1040 140,1100';
  scene('graph',`<svg class="full" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#EFE6D3"/>
    <g transform="translate(540 960)"><g id="gBaper" opacity="0">${sticker('gBp','BAPER?','#FFFDF7',INK,420,80).replace('opacity="0"','')}<path id="gBpX" d="M-230,-80 L230,80" stroke="#E0442B" stroke-width="16" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></g></g>
    <g transform="translate(540 470)">${card('kCard','Daniel Kahneman','Psikolog · Nobel Ekonomi 2002',720)}</g>
    <g id="gBox" opacity="0" transform="rotate(-1.2 540 960)"><g filter="url(#sticker)"><rect x="80" y="640" width="860" height="640" rx="10" fill="#FBF6EA"/></g>
      <text x="120" y="704" font-family="Type" font-weight="700" font-size="30" fill="#8A8070" letter-spacing="2">3 TAHUN BERSAMA</text>
      <path d="M140,750 L140,1200 L900,1200" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="156" y="772" font-family="Int" font-weight="700" font-size="26" fill="#8A8070">bahagia</text>
      <path id="gArea" d="${GL} L850,1200 L140,1200Z" fill="#9AA3B5" opacity="0"/>
      <text id="gTot" x="500" y="1130" text-anchor="middle" font-family="ArchBlack" font-size="54" fill="#5E6680" opacity="0">TOTAL</text>
      <path id="gTotX" d="M400,1075 L600,1150 M600,1075 L400,1150" stroke="#E0442B" stroke-width="12" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <path id="gLine" d="${GL}" stroke="#2F7F86" stroke-width="10" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <path id="gGrey" d="${GR}" stroke="#6E6A66" stroke-width="12" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <path id="gBad" d="M850,930 C870,925 876,1080 890,1180" stroke="#E0442B" stroke-width="10" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      ${icon('gi0',0)}${icon('gi1',1)}${icon('gi2',2)}
      <g id="gStar" opacity="0"><path d="${STAR(30)}" fill="${LIME}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
      <g transform="translate(590 730)">${tapeLabel('gPk','PUNCAK',30)}</g>
      <circle id="gEnd" cx="880" cy="1150" r="70" fill="none" stroke="${INK}" stroke-width="6" stroke-dasharray="14 10" opacity="0"/>
      <g transform="translate(800 1050)">${tapeLabel('gEn','AKHIR',30)}</g>
      <text id="gChat" x="880" y="1250" text-anchor="end" font-family="Hand" font-weight="700" font-size="36" fill="#C43A26" opacity="0">chat jam 2 pagi</text></g>
    </svg>
    ${capBlock('cKuasa',[words('Akhir itu punya'),mark('kuasa besar.')],'left:70px;top:300px;font-size:84px')}`);

  // ===== Hospital study =====
  const chart=(id,y,lab,ext)=>`<g id="${id}" opacity="0" transform="translate(0 ${y})"><g filter="url(#sticker)"><rect x="80" y="-40" width="860" height="330" rx="10" fill="#FBF6EA"/></g>
    <text x="120" y="10" font-family="ArchBlack" font-size="40" fill="${INK}">${lab}</text><text x="190" y="10" font-family="Int" font-weight="700" font-size="26" fill="#8A8070">${ext?'lebih lama':'lebih singkat'}</text>
    <path d="M140,40 L140,250 L900,250" stroke="${INK}" stroke-width="4" fill="none"/><text x="150" y="64" font-family="Int" font-weight="700" font-size="22" fill="#8A8070">sakit</text>
    <clipPath id="${id}C"><rect id="${id}R" x="140" y="30" width="0" height="222"/></clipPath>
    <g clip-path="url(#${id}C)"><path d="M140,250 L140,220 C200,190 230,150 280,160 C330,170 360,110 410,100 C460,90 500,140 540,120 C580,100 610,70 640,64 L640,250Z" fill="#E0442B" stroke="${INK}" stroke-width="3"/>
     ${ext?`<path d="M640,250 L640,64 C700,80 740,140 790,170 C830,190 860,200 880,205 L880,250Z" fill="#F2A12D" stroke="${INK}" stroke-width="3"/>`:''}</g>
    ${ext?`<g id="${id}Br" opacity="0"><path d="M644,272 L644,284 L876,284 L876,272" stroke="${INK}" stroke-width="4" fill="none"/></g>`:''}</g>`;
  scene('hosp',`<svg class="full" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#D3E2E6"/>
    ${chart('cA',640,'A',0)}${chart('cB',1060,'B',1)}
    <text id="hQ" x="540" y="1450" text-anchor="middle" font-family="ArchBlack" font-size="60" fill="${INK}" opacity="0">Mana yang diingat lebih sakit?</text>
    <g transform="translate(760 1210) rotate(-6)">${stamp('stB','LEBIH RINGAN','#2E7D4F',520,58)}</g>
    <g transform="translate(760 790) rotate(5)">${stamp('stA','LEBIH SAKIT','#C43A26',480,58)}</g>
    </svg>
    <div class="abs" id="hFoot" style="left:0;top:0;width:1080px;height:1920px">${fpan('hfp',150,560,780,560,-1.4)}<div class="abs" id="hFlash" style="inset:0;background:#F2FBFF;opacity:0"></div></div>
    <div class="abs tape" id="hTape" style="left:70px;top:430px;opacity:0">PENELITIAN RUMAH SAKIT</div>`);

  // ===== Telling a story at the warung, then the lesson =====
  scene('story',`<svg class="full" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#E9D9BD"/><rect y="1230" width="1080" height="700" fill="#C9B391"/>
    <path d="M-20,250 C300,330 780,330 1100,250" stroke="#5E554A" stroke-width="4" fill="none"/>${[90,250,410,570,730,890,1010].map((x,i)=>`<circle cx="${x}" cy="${282+Math.sin(x/1100*Math.PI)*42}" r="16" fill="${['#FFD98A','#F2A12D','#FFD98A','#E86A4A','#FFD98A','#F2A12D','#FFD98A'][i]}"/>`).join('')}
    <g transform="translate(-260 820) scale(.62)">${makeChar('sr',RAKA)}</g>
    <g transform="translate(130 900) scale(.62)">${makeChar('ss',TEMAN2)}</g>
    <g transform="translate(400 880) scale(.62)">${makeChar('sd',TEMAN1)}</g>
    <g filter="url(#sticker)"><rect x="-40" y="1400" width="1160" height="560" fill="#8B5A3C"/><rect x="-40" y="1380" width="1160" height="36" rx="8" fill="#A06A47"/></g>
    ${[[160,1340],[620,1340],[860,1340]].map(([x,y])=>`<g filter="url(#sticker)"><path d="M${x-28},${y-70} L${x+28},${y-70} L${x+22},${y} L${x-22},${y}Z" fill="#E9D8B4"/></g>`).join('')}
    <g id="sB" opacity="0"><g filter="url(#sticker)"><rect x="300" y="380" width="700" height="440" rx="30" fill="#FFFDF7"/><path d="M380,810 L330,880 L460,810Z" fill="#FFFDF7"/></g>
      ${[0,1,2,3].map(i=>`<rect id="sl${i}" x="350" y="${430+i*76}" width="${[560,600,520,580][i]}" height="34" rx="17" fill="#DCD3C2"/>`).join('')}
      <text id="sEnd" x="350" y="768" font-family="Hand" font-weight="700" font-size="50" fill="#8A8070" opacity="0">…ya udah, gitu deh.</text></g>
    ${sticker('haha','HAHAHA!',LIME,INK,300,56)}
    <g id="krik" opacity="0"><text x="760" y="1040" font-family="Hand" font-weight="700" font-size="54" fill="#5E554A" transform="rotate(-8 760 1040)">krik… krik…</text></g>
    <g transform="translate(540 980) rotate(-7)">${stamp('stG','GARING','#C43A26',480,100)}</g>
    <g id="strip" opacity="0">${['AWAL','TENGAH','AKHIR'].map((s,i)=>`<g id="sc${i}" transform="translate(${230+i*310} 790)"><g filter="url(#sticker)"><rect x="-130" y="-120" width="260" height="240" rx="10" fill="#FBF6EA"/></g>
       <text y="-70" text-anchor="middle" font-family="Type" font-weight="700" font-size="34" fill="#8A8070" letter-spacing="2">${s}</text><rect id="slot${i}" x="-112" y="-102" width="224" height="204" rx="10" fill="none" stroke="${LIME}" stroke-width="10" opacity="0"/></g>`).join('')}
      <g id="best" opacity="0"><g filter="url(#sticker)"><circle r="64" fill="${LIME}" stroke="${INK}" stroke-width="4"/></g><path d="${STAR(38)}" fill="#FFFDF7" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g></g>
    </svg>
    ${capBlock('cJaga',[words('Jaga'),mark('akhirnya.')],'left:70px;top:300px;font-size:110px')}`);

  const ov=document.createElement('div');ov.id='paperOv';ov.style.backgroundImage=`url(${PAPER})`;stage.appendChild(ov);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  const v=document.createElement('div');v.id='vig';stage.appendChild(v);
  const f=document.createElement('div');f.id='fade';stage.appendChild(f);
  const bg=document.createElement('div');bg.innerHTML=logoBadge('bugLogo',884,236,74);stage.appendChild(bg.firstElementChild);I('bugLogo').style.zIndex=800;
}

// ---------------------------------------------------------------- renderers
function slam(id,a,t,x,y,rot,dur=.2){const st=P(t,a,dur);I(id).setAttribute('opacity',st>0?1:0);const k=st>0?Math.sin(t*80)*7*(1-P(t,a+.05,.3)):0;
  tr(id,`translate(${(x+k).toFixed(1)} ${y}) rotate(${rot}) scale(${lerp(2.1,1,E.outCubic(st))})`)}
function chatShow(pre,t,o){for(const [id,a] of Object.entries(o)){const p=P(t,a,.25);at(pre+id,'opacity',p>0?1:0);if(p>0)tr(pre+id,`translate(0 ${((1-E.outBack(p))*24).toFixed(1)})`)}}
function typing(pre,t,a,b){const on=t>=a&&t<b;at(pre+'typ','opacity',on?1:0);if(on)for(let i=0;i<3;i++)tr(pre+'td'+i,`translate(0 ${(-Math.max(0,Math.sin(t*9-i*.9))*8).toFixed(1)})`)}
function renderThumb(t){hlp(I('thCap'),1);reveal(I('thCap'),9,0);for(const k of [0,1])polaroidPose('tp'+k,k,0);polaroidGray('tp0',.85);polaroidGray('tp1',.85);
  chatShow('tpc',9,{m1:0,m2:0,bk:0});at('tpcst','fill','#BFE8C9')}
function renderHook(t){
  const tail=t>=TAIL;['cH1','cH2'].forEach(id=>I(id).style.display=tail?'none':'');
  const T=tail?-9:t;
  if(!tail){reveal(I('cH1'),t,-.25,.15,.5);exitWords(I('cH1'),t,.98);reveal(I('cH2'),t,1.0,.12,.5);hlp(I('cH2'),E.outCubic(P(t,3.15,.4)))}
  chatShow('hc',9,{m1:0,m2:0,bk:0});
  const tp=step(t);for(const k of [0,1,2]){polaroidPose('hp'+k,k,tp);polaroidGray('hp'+k,E.inOutSine(P(T,3.3+k*.25,.6)))}
  at('hDim','opacity',.45*P(T,3.3,.8));
  const bz=T>=3.0&&T<3.5?Math.sin(t*90)*5:0;tr('hPh',`translate(${(500+bz).toFixed(1)} 1110)`);
}
function renderMem(t){
  const tp=step(t),s1=L[1].a,s3=L[3].a;
  const late=t>=s3-.4;
  // three years label + memories
  popIn('m3y',P(t,s1+.05,.35)*(late?0:1),0,0,-3);for(let i=0;i<4;i++)tr('mh'+i,`translate(${[[-300,-40],[300,-60],[-240,90],[280,80]][i].join(' ')}) scale(${(E.outBack(P(t,s1+.3+i*.12,.3))*(1+.08*Math.sin(t*6+i))).toFixed(3)})`);
  const pin=[L[1].a+2.2,L[1].a+3.35,L[1].a+5.6];
  for(let k=0;k<3;k++){const p=late?1:P(t,pin[k],.35);popIn('mpw'+k,p,0,0,0);polaroidPose('mp'+k,k,tp);
    polaroidGray('mp'+k,E.inOutSine(P(t,s3+2.55+k*.3,.6)))}
  at('mDim','opacity',.55*P(t,s3+2.5,1.0));
  // rain on the window (footage)
  const FC0=s3-.3,FC1=s3+2.4,on=t>=FC0&&t<FC1+.05;I('wFoot').style.display=on?'block':'none';
  if(on){foot('wfpi','window',FC0,t);const pn=E.outBack(P(t,FC0,.3));I('wfp').style.transform=`rotate(-1.5deg) translateY(${(1-pn)*90}px) scale(${lerp(1.1,1,pn)+P(t,FC0,2.7)*.04})`}
  I('wFlash').style.opacity=Math.max(0,1-Math.abs(t-FC1)/.12)*(t>FC0?1:0);
  I('cPahit').style.display=t<FC1?'none':'';reveal(I('cPahit'),t,FC1,.12,.5);hlp(I('cPahit'),E.outCubic(P(t,s3+2.55,.4)));
  I('cPahit').style.color=t>=FC1?'#FFF7E6':'';
}
function renderBed(t){
  const tp=step(t),s=L[2].a;
  popIn('bClk',P(t,s+.75,.3),0,0,-3);
  const cd=P(t,s+1.35,.35);I('bCard').setAttribute('opacity',cd>0?1:0);tr('bCard',`translate(0 ${((1-E.outBack(cd))*500).toFixed(1)})`);
  chatShow('bc',t,{m1:s+1.35,m2:s+1.35,bk:s+2.3,rp:s+3.5});typing('bc',t,s+1.6,s+2.3);
  if(t>=s+3.5)at('bcrptk','fill',t>=s+4.3?'#4FA3E0':'#8A8070');
  I('bcst').textContent=t>=s+4.4?'terakhir dilihat 02.14':'online';at('bcst','fill',t>=s+4.4?'#9AA3B5':'#BFE8C9');
  const shock=P(tp,s+2.4,.2),sad=P(tp,s+4.6,.5),buzz=t>=s+1.35&&t<s+1.7;
  poseChar('br',{open:lerp(lerp(.8,1.05,shock),.5,sad)-blinkAt(tp,[s+.6,s+3.3])*.7,look:[.3,lerp(.6,.9,sad)],headR:-3+sad*-5,headDy:sad*12,smile:lerp(.1,-.4,shock)-sad*.4,mouthO:shock*(1-sad)*.6,
    brow:-sad*.7,browUp:shock*.6*(1-sad)+sad*.4,hL:[690,1000],hR:[buzz?862+Math.sin(t*80)*4:860,720],hRr:-110,tt:tp});
  at('bGlow','opacity',(.18+.06*Math.sin(t*3)).toFixed(3));
}
function renderGraph(t){
  const s4=L[4].a,s6=L[6].a;
  const bp=P(t,s4-.05,.3)*(1-P(t,s4+1.25,.25));I('gBaper').setAttribute('opacity',bp);tr('gBaper',`rotate(-4) scale(${E.outBack(Math.min(1,bp*1.01))||.001})`);drawp('gBpX',E.outCubic(P(t,s4+.75,.25)));
  const kc=P(t,s4+1.25,.35);I('kCard').setAttribute('opacity',kc>0&&t<s6-.4?1:0);tr('kCard',`rotate(${lerp(-8,-2,E.outBack(kc))}) scale(${E.outBack(kc)||.001})`);
  at('gBox','opacity',P(t,s4+1.7,.3));drawp('gLine',E.inOutSine(P(t,s4+1.9,1.6)));
  popIn('gi0',P(t,s4+2.4,.25),270,858,-6);popIn('gi1',P(t,s4+2.85,.25),480,808,5);popIn('gi2',P(t,s4+3.3,.25),700,788,-4);
  at('gArea','opacity',.35*P(t,s4+3.95,.3)*(1-P(t,s4+5.5,.3)));at('gTot','opacity',P(t,s4+4.0,.3)*(1-P(t,s4+5.5,.3)));drawp('gTotX',E.outCubic(P(t,s4+4.6,.3)));I('gTotX').style.opacity=1-P(t,s4+5.5,.3);
  popIn('gStar',P(t,s4+6.95,.3),700,860,0);popIn('gPk',P(t,s4+7.0,.3),0,0,-3);
  drawp('gBad',E.outCubic(P(t,s4+7.75,.4)));at('gEnd','opacity',P(t,s4+7.8,.25));popIn('gEn',P(t,s4+7.85,.3),0,0,3);at('gChat','opacity',P(t,s4+8.1,.3));
  // the bad ending repaints everything before it
  const rp=E.inOutSine(P(t,s6+1.7,2.4));I('gGrey').style.strokeDasharray='1 1';I('gGrey').style.strokeDashoffset=(rp-1).toFixed(4);I('gGrey').style.opacity=rp>0?1:0;
  for(const [k,a] of [[2,.25],[1,.5],[0,.75]]){const g=P(rp,a,.25);I('gi'+k).style.filter=`grayscale(${g})`;}
  I('gStar').style.filter=`grayscale(${P(rp,.4,.3)})`;
  I('cKuasa').style.display=t<s6-.1?'none':'';reveal(I('cKuasa'),t,s6,.13,.5);hlp(I('cKuasa'),E.outCubic(P(t,s6+1.0,.4)));
}
function renderHosp(t){
  const s5=L[5].a,FC0=s5-.3,FC1=s5+2.6,onC=t<FC1+.1;I('hFoot').style.display=onC||Math.abs(t-FC1)<.2?'block':'none';I('hfp').style.display=onC?'block':'none';
  if(onC){foot('hfpi','monitor',FC0,t);const pin=E.outBack(P(t,FC0+.15,.4));I('hfp').style.transform=`rotate(-1.4deg) translateY(${(1-pin)*80}px) scale(${lerp(1.08,1,pin)+P(t,FC0,FC1-FC0)*.04})`}
  I('hFlash').style.opacity=Math.max(0,1-Math.abs(t-FC1)/.14);
  const tg=P(t,s5+.1,.3);I('hTape').style.opacity=(tg>0?1:0)*(1-P(t,FC1-.1,.2));I('hTape').style.transform=`rotate(-2deg) scale(${lerp(1.25,1,E.outBack(tg))})`;
  at('cA','opacity',t>FC1-.05?1:0);at('cB','opacity',t>FC1-.05?1:0);
  at('cAR','width',(500*E.inOutSine(P(t,FC1+.05,1.0))).toFixed(1));
  at('cBR','width',(500*E.inOutSine(P(t,FC1+.25,1.0))+240*E.inOutSine(P(t,s5+4.05,1.3))).toFixed(1));
  at('hQ','opacity',P(t,s5+6.0,.25)*(1-P(t,s5+6.6,.2)));
  slam('stB',s5+6.75,t,0,0,0);slam('stA',s5+7.3,t,0,0,0);
  at('cBBr','opacity',P(t,s5+8.3,.25));
}
function renderStory(t){
  const tp=step(t),s7=L[7].a,s8=L[8].a;
  const tell=t<s7+5.3?1:0,bored=P(t,s7+4.0,.4);
  poseChar('sr',{open:.95-blinkAt(tp,[s7+1.6,s8+1.4,s8+3.4])*.9,look:[.6,0],headR:-2+Math.sin(tp*2.2)*2*tell,smile:lerp(.55,.25,bored),mouthO:tell*Math.max(0,Math.sin(tp*15))*.6,
    hL:[lerp(690,640,Math.abs(Math.sin(tp*1.7))*tell),lerp(1000,820,Math.abs(Math.sin(tp*1.7))*tell)],hR:[910,1000],sweat:P(t,s7+4.6,.4)*(1-P(t,s8,.3)),tt:tp});
  const lg=P(tp,s7+2.4,.2)*(1-P(tp,s7+3.7,.3));
  for(const [pre,ph] of [['ss',0],['sd',1]])poseChar(pre,{open:lerp(lerp(.95,.5,lg),.55,bored)-blinkAt(tp,[s7+2+ph,s8+1+ph])*.8,look:[lerp(-.6,-.1,bored),bored*.3],headR:Math.sin(tp*1.5+ph)*1.5+lg*Math.sin(tp*20+ph)*2.5,
    smile:lerp(.35+lg*.6,-.1,bored),mouthO:lg*.8,brow:-bored*.2,hL:[690,1000],hR:[910,1000],tt:tp});
  const sb=P(t,s7+.1,.3)*(1-P(t,s8-.2,.25));I('sB').setAttribute('opacity',sb);
  for(let i=0;i<4;i++){const lit=i<3&&t>=s7+2.35+i*.15;at('sl'+i,'fill',lit?LIME:'#DCD3C2');at('sl'+i,'opacity',i===3?1-P(t,s7+3.95,.2):1)}
  at('sEnd','opacity',P(t,s7+4.0,.3));
  popIn('haha',P(t,s7+2.45,.25)*(1-P(t,s7+3.8,.2)),800,1100,-6);
  at('krik','opacity',P(t,s7+4.5,.3)*(1-P(t,s8-.2,.2)));
  slam('stG',s7+5.3,t,0,0,0);if(t>=s8-.2)I('stG').setAttribute('opacity',1-P(t,s8-.2,.2));
  // the lesson
  const st=P(t,s8-.05,.3);I('strip').setAttribute('opacity',st);
  popIn('best',P(t,s8+1.85,.35),850,790,0);at('slot2','opacity',P(t,s8+1.9,.2));
  for(const k of [0,1])I('sc'+k).style.opacity=1-.7*P(t,s8+2.9,.4);
  I('cJaga').style.display=t<s8+1.7?'none':'';reveal(I('cJaga'),t,s8+1.85,.15,.5);hlp(I('cJaga'),E.outCubic(P(t,s8+2.1,.35)));
}

// ---------------------------------------------------------------- timeline
const SC=[
 {id:'hook',a:0,b:L[1].a,r:renderHook},
 {id:'mem',a:L[1].a-.3,b:L[2].a,tin:'slide',r:renderMem},
 {id:'bed',a:L[2].a-.3,b:L[3].a-.3,tin:'slide',r:renderBed},
 {id:'mem',a:L[3].a-.3,b:L[4].a,r:renderMem},
 {id:'graph',a:L[4].a-.35,b:L[5].a,tin:'slide',r:renderGraph},
 {id:'hosp',a:L[5].a-.35,b:L[6].a,tin:'slide',r:renderHosp},
 {id:'graph',a:L[6].a-.35,b:L[7].a,tin:'slide',r:renderGraph},
 {id:'story',a:L[7].a-.35,b:TAIL,tin:'slide',r:renderStory},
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
