// ===================== Episode 8: Satu Kata ("karena" + tapi/makanya) =====================
const W=1080,H=1920;
const SKIN='#C98B62',SKIN2='#B5754C',INK='#17181A';
const L=window.TL.L.map(([a,b])=>({a,b}));
const DUR=L[13].b-.04;
const TAILA=L[13].a-.3;            // "Jadi... kamu pilih yang mana?" -> back to the queue (loop)
window.SUB_CFG={hideLines:[],y:()=>1560};
const stage=document.getElementById('stage');
function scene(id,svg,html=''){const d=document.createElement('div');d.className='scene';d.id=id;
  d.innerHTML=`<div class="zw" style="position:absolute;inset:0;transform-origin:540px 960px"><svg class="full" viewBox="0 0 1080 1920">${svg}</svg>${html}</div><div class="shade"></div>`;stage.appendChild(d);return d}
function over(id,html){I(id).insertAdjacentHTML('beforeend',html)}

INCLUDE_RIG

// ---------------------------------------------------------------- pieces
function card(id,l1,l2,w=640){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="-95" width="${w}" height="190" rx="6" fill="#FBF6EA"/></g>
  <rect x="-80" y="-112" width="160" height="34" fill="rgba(232,222,196,.92)" transform="rotate(-3)"/>
  <text y="-10" text-anchor="middle" font-family="Type" font-weight="700" font-size="44" fill="${INK}">${l1}</text>
  <text y="46" text-anchor="middle" font-family="Type" font-weight="700" font-size="28" fill="#5E554A">${l2}</text></g>`}
function stamp(id,txt,col,w=520,fs=86){return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.75}" width="${w}" height="${fs*1.5}" rx="14" fill="rgba(255,253,247,.8)" stroke="${col}" stroke-width="11"/>
  <text y="${fs*.34}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${col}" letter-spacing="3">${txt}</text></g>`}
const CHECK=(id,s=1)=>`<g id="${id}" opacity="0"><g transform="scale(${s})"><g filter="url(#sticker)"><circle r="46" fill="${LIME}" stroke="${INK}" stroke-width="5"/></g><path d="M-22,2 L-6,18 L24,-16" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
function cloud(id,w,h,tail,inner=''){const R=mulberry(id.length*53+w);let bumps='';const n=Math.round((w+h)/62);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;bumps+=`<circle cx="${(Math.cos(a)*w*.46).toFixed(1)}" cy="${(Math.sin(a)*h*.42).toFixed(1)}" r="${(h*.2+R()*h*.07).toFixed(1)}"/>`}
  const tl=tail?`<circle cx="${tail[0]*.55}" cy="${tail[1]*.55}" r="16"/><circle cx="${tail[0]}" cy="${tail[1]}" r="10"/>`:'';
  return `<g id="${id}" opacity="0"><g filter="url(#sticker)" fill="#FFFDF7"><ellipse rx="${w*.5}" ry="${h*.45}"/>${bumps}${tl}</g>${inner}</g>`}
const SNEAKER=(s=1,col=LIME)=>`<g transform="scale(${s})"><g filter="url(#sticker)"><path d="M-60,10 C-60,-20 -40,-34 -20,-34 L6,-34 C14,-18 34,-10 60,-4 C70,0 70,22 60,24 L-60,24Z" fill="${col}"/></g><path d="M-62,18 L64,18" stroke="#FFFDF7" stroke-width="8"/><path d="M-14,-26 L4,-14 M-6,-30 L12,-18" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>`;

function tapeLabel(id,txt,fs=40,bg='rgba(232,222,196,.95)',fg=INK){const w=txt.length*fs*.62+56;return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.8}" width="${w}" height="${fs*1.6}" fill="${bg}" transform="rotate(-2)"/>
  <text y="${fs*.32}" text-anchor="middle" font-family="Type" font-weight="700" font-size="${fs}" fill="${fg}" letter-spacing="2">${txt}</text></g>`}
function sticker(id,txt,bg,fg,w,fs=50){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="${-fs*.95}" width="${w}" height="${fs*1.9}" rx="18" fill="${bg}"/></g>
  <text y="${fs*.36}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${fg}">${txt}</text></g>`}
function popIn(id,p,x,y,rot=0){const s=p<=0?0:E.outBack(clamp(p));I(id).setAttribute('opacity',p>0?1:0);tr(id,`translate(${x} ${y}) rotate(${rot}) scale(${Math.max(.001,s)})`)}
const PAPERS=(id)=>`<g id="${id}">${[0,1,2,3].map(k=>`<g filter="url(#sticker)"><rect x="${-70+k*3}" y="${-92-k*7}" width="140" height="184" rx="3" fill="${k===3?'#FFFDF7':'#F1ECE0'}" transform="rotate(${[-6,4,-2,1][k]})"/></g>`).join('')}
  ${[0,1,2,3,4].map(k=>`<rect x="-46" y="${-96+k*24}" width="${k===4?52:96}" height="7" rx="3" fill="#B9B2A4" transform="rotate(1)"/>`).join('')}</g>`;

// a whole person: the rig plus legs (feet at local y 1255)
function person(pre,o){
  const pants=o.pants||'#3A3D48',shoe=o.shoe||'#22242A';
  return `<g id="${pre}W"><g filter="url(#sticker)">${['L','R'].map((s,k)=>`<g id="${pre}leg${s}"><rect x="${k?804:746}" y="950" width="50" height="280" rx="18" fill="${pants}"/><ellipse cx="${k?842:758}" cy="1240" rx="38" ry="20" fill="${shoe}"/></g>`).join('')}</g>${makeChar(pre,o)}</g>`}

// ---------------------------------------------------------------- the photocopy queue
const QS=.5, QY=900;                    // scale and feet line of the queue
const Q=[ // id, outfit, x
 ['q0',{shirt:'#D9653B',shirtDark:'#B44E2A',skin:'#B97A52',skin2:'#A0663F'},300],
 ['q1',{shirt:'#5E8C6A',shirtDark:'#47705252',hijab:'#E0B04A',hijab2:'#C0922F',lashes:true,skin:'#C68E66',skin2:'#B07650'},450],
 ['q2',{shirt:'#8E5BB5',shirtDark:'#714497',glasses:1,skin:'#D19A70',skin2:'#BC845A'},600],
 ['q3',{shirt:'#3F6FB5',shirtDark:'#2F5791'},750],
];
const YOU=['you',{shirt:LIME,shirtDark:'#A9CC03'},900];
const CARDS=[ // id, letter, colour, small line, big line
 ['cA','A','#7FA7D9','','Boleh saya duluan?'],
 ['cB','B','#F08A4B','Boleh saya duluan?','Karena saya buru-buru.'],
 ['cC','C','#B98BE0','Boleh saya duluan?','Karena saya mau fotokopi.'],
];
const CY=[1100,1260,1420];
function choiceCard([id,letter,col,small,big]){
  const tx=small?`<text x="-300" y="-18" font-family="Int" font-weight="600" font-size="30" fill="#7A7163">${small}</text>
    <text x="-300" y="34" font-family="Arch" font-weight="800" font-size="${big.length>22?44:48}" fill="${INK}">${big}</text>`
   :`<text x="-300" y="16" font-family="Arch" font-weight="800" font-size="50" fill="${INK}">${big}</text>`;
  return `<g id="${id}" opacity="0"><g id="${id}Sel" opacity="0"><rect x="-436" y="-86" width="872" height="172" rx="22" fill="none" stroke="${LIME}" stroke-width="12"/></g>
    <g filter="url(#sticker)"><rect x="-420" y="-72" width="840" height="144" rx="14" fill="#FBF6EA"/></g>
    <g filter="url(#sticker)"><circle cx="-350" cy="0" r="44" fill="${col}"/></g>
    <text x="-350" y="20" text-anchor="middle" font-family="ArchBlack" font-size="56" fill="${INK}">${letter}</text>${tx}</g>`}

function build(){
  const PAPER=makePaper(W,H,'#EDE4D2',73);makeGrain();
  scene('queue',`<rect width="1080" height="1920" fill="#EADFC8"/><rect y="${QY-70}" width="1080" height="1300" fill="#C9B391"/><rect y="${QY-80}" width="1080" height="14" fill="#B49C78"/>
    <rect x="0" y="540" width="1080" height="16" fill="#DCCFB4"/>
    <g transform="translate(60 250)"><g filter="url(#sticker)"><rect width="430" height="84" rx="8" fill="#F6D23C"/></g>
      <text x="215" y="60" text-anchor="middle" font-family="ArchBlack" font-size="50" fill="#C8321F" letter-spacing="2">FOTOKOPI</text></g>
    <g id="copier"><g filter="url(#sticker)"><rect x="50" y="590" width="170" height="300" rx="10" fill="#C9CDD3"/><rect x="40" y="566" width="190" height="44" rx="8" fill="#AEB3BA"/></g>
      <rect x="74" y="680" width="122" height="12" rx="4" fill="#8E949C"/><rect x="74" y="724" width="122" height="12" rx="4" fill="#8E949C"/><circle id="copLed" cx="196" cy="630" r="9" fill="#5FD06A"/>
      <g id="copSheet"><rect x="78" y="552" width="114" height="30" fill="#FFFDF7"/></g></g>
    <g id="qPeople">${[...Q,YOU].map(([id,o])=>`<g id="${id}T">${person(id,o)}<g id="${id}P" transform="translate(800 900)">${PAPERS(id+'pp')}</g></g>`).join('')}</g>
    <path id="cutArrow" d="M820,940 C700,990 470,990 330,935" stroke="${LIME}" stroke-width="12" fill="none" stroke-dasharray="26 18" stroke-linecap="round" pathLength="1"/>
    <g id="cutHead" opacity="0"><path d="M0,0 L40,-22 L34,22Z" fill="${LIME}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
    <g transform="translate(900 990)">${sticker('youTag','KAMU',LIME,INK,160,36)}</g>
    ${CARDS.map((c,k)=>`<g transform="translate(490 ${CY[k]})"><g id="${c[0]}M">${choiceCard(c)}</g></g>`).join('')}
    <g transform="translate(770 1346) rotate(5)">${tapeLabel('cCtape','ALASAN APAAN?',28,'#FFE3D6','#B5352B')}</g>`);

  // ===== The study: 5 pages, then 20 =====
  const bar=(id,y,letter,col,label)=>`<g transform="translate(0 ${y})"><g id="${id}Row"><rect id="${id}Hl" x="62" y="-50" width="860" height="100" rx="22" fill="${LIME}" opacity="0"/><g filter="url(#sticker)"><circle cx="110" cy="0" r="34" fill="${col}"/></g>
    <text x="110" y="15" text-anchor="middle" font-family="ArchBlack" font-size="40" fill="${INK}">${letter}</text>
    <text x="158" y="13" font-family="Int" font-weight="700" font-size="38" fill="${INK}">${label}</text>
    <rect x="460" y="-34" width="440" height="68" rx="10" fill="rgba(23,24,26,.08)"/>
    <g filter="url(#sticker)"><rect id="${id}" x="460" y="-34" width="1" height="68" rx="10" fill="${col}"/></g>
    <text id="${id}N" x="470" y="16" font-family="ArchBlack" font-size="44" fill="${INK}">0%</text></g></g>`;
  const stack=(id,n,s=1)=>`<g id="${id}" transform="scale(${s})">${Array.from({length:n},(_,k)=>`<g filter="url(#sticker)"><rect x="-60" y="${-k*9-40}" width="120" height="80" rx="3" fill="${k%2?'#F1ECE0':'#FFFDF7'}" transform="rotate(${((k*37)%7)-3})"/></g>`).join('')}</g>`;
  scene('study',`<rect width="1080" height="1920" fill="#E4E9E1"/>
    <g transform="translate(490 340)">${card('stCard','Ellen Langer, 1978','Eksperimen antrean fotokopi',700)}</g>
    <g id="stPages" opacity="0"><g transform="translate(150 560)"><g id="stStack5">${stack('st5',5)}</g><g id="stStack20" opacity="0">${stack('st20',20)}</g></g>
      <text id="stPagesT" x="250" y="575" font-family="Arch" font-weight="800" font-size="46" fill="${INK}">5 lembar</text></g>
    ${bar('barA',700,'A','#7FA7D9','Tanpa alasan')}${bar('barB',820,'B','#F08A4B','Alasan beneran')}${bar('barC',940,'C','#B98BE0','Alasan kosong')}
    <g transform="translate(490 820) rotate(-3)">${sticker('stCB','C ≈ B',LIME,INK,330,90)}</g>
    <g transform="translate(700 820)">${CHECK('stOkB',.8)}</g>
    <g id="stEq" opacity="0"><g transform="translate(490 1060) rotate(-3)">${sticker('stEqS','A = C',"#E0442B",'#FFF3D6',260,54)}</g></g>
    <g id="stGuyT"><g id="sgT">${person('sg',{shirt:'#D9653B',shirtDark:'#B44E2A',skin:'#B97A52',skin2:'#A0663F'})}</g></g>
    <g transform="translate(470 1250)">${cloud('stThink',420,240,[150,90],`<text id="stThinkA" y="16" text-anchor="middle" font-family="Hand" font-weight="700" font-size="58" fill="${INK}">"karena..."</text><g id="stThinkB" opacity="0"><text y="18" text-anchor="middle" font-family="Hand" font-weight="700" font-size="54" fill="${INK}">oh, ada alasannya</text></g>`)}</g>
    <g id="stKLinks" opacity="0"><path d="M100,1030 C40,1000 40,860 70,820 M100,1030 C60,1000 60,960 70,940" stroke="${INK}" stroke-width="6" fill="none" stroke-dasharray="12 9"/></g>
    <g transform="translate(300 1090) rotate(-4)">${sticker('stKarena','KARENA',LIME,INK,360,80)}</g>
    <g transform="translate(490 1130) rotate(3)">${sticker('stTwist','TWIST!',"#E0442B",'#FFF3D6',380,100)}</g>
    <g transform="translate(270 1270)"><g id="stSmall" opacity="0"><g filter="url(#sticker)"><rect x="-200" y="-150" width="400" height="300" rx="16" fill="#FBF6EA"/></g>
      <g transform="translate(0 -40)">${stack('stS5',5,.8)}</g><text y="70" text-anchor="middle" font-family="ArchBlack" font-size="40" fill="${INK}">HAL KECIL</text>
      <text y="118" text-anchor="middle" font-family="Int" font-weight="700" font-size="28" fill="#5E554A">asal ada "karena"</text></g></g>
    <g transform="translate(710 1270)"><g id="stBig" opacity="0"><g filter="url(#sticker)"><rect x="-200" y="-150" width="400" height="300" rx="16" fill="#FBF6EA"/></g>
      <g transform="translate(0 10)">${stack('stS20',18,.8)}</g><text y="70" text-anchor="middle" font-family="ArchBlack" font-size="40" fill="${INK}">HAL BESAR</text>
      <text y="118" text-anchor="middle" font-family="Int" font-weight="700" font-size="28" fill="#5E554A">alasannya harus beneran</text></g></g>`,
    `<div class="abs" id="stCm" style="left:110px;top:1300px;width:720px;padding:22px 30px;background:#FFFDF7;border-radius:20px;box-shadow:0 10px 26px rgba(0,0,0,.25);font:700 40px/1.2 Int;color:${INK};opacity:0">Tadi kamu pilih yang mana? <span style="background:${LIME};padding:0 8px">Tulis di komen!</span></div>`);

  // ===== The story: terus vs tapi/makanya =====
  const node=(id,y,icon,label,col='#FBF6EA',cx=400)=>`<g transform="translate(${cx} ${y})"><g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="-300" y="-70" width="600" height="140" rx="16" fill="${col}"/></g>
    <g transform="translate(-220 0)">${icon}</g><text x="-150" y="16" font-family="Arch" font-weight="800" font-size="44" fill="${INK}">${label}</text></g></g>`;
  const link=(id,y,txt,col,fg=INK)=>`<g transform="translate(400 ${y})"><g id="${id}" opacity="0"><path d="M0,-50 L0,50" stroke="#8C8475" stroke-width="6" stroke-dasharray="10 8"/>
    <g filter="url(#sticker)"><rect x="${-(txt.length*17+40)}" y="-30" width="${txt.length*34+80}" height="60" rx="30" fill="${col}"/></g>
    <text y="13" text-anchor="middle" font-family="ArchBlack" font-size="36" fill="${fg}">${txt}</text></g></g>`;
  const IC={
    bag:`<g filter="url(#sticker)"><path d="M-34,-20 L34,-20 L40,40 L-40,40Z" fill="#E86A5A"/></g><path d="M-16,-20 C-16,-46 16,-46 16,-20" stroke="${INK}" stroke-width="6" fill="none"/>`,
    bowl:`<g filter="url(#sticker)"><path d="M-44,-6 L44,-6 C40,30 20,40 0,40 C-20,40 -40,30 -44,-6Z" fill="#F4F1EA"/></g><path d="M-30,-6 C-20,-26 -6,-14 0,-24 C8,-14 20,-26 30,-6" stroke="#C98B3A" stroke-width="6" fill="none"/>`,
    house:`<g filter="url(#sticker)"><path d="M-40,0 L0,-38 L40,0 L40,40 L-40,40Z" fill="#9FC3CF"/></g><rect x="-10" y="12" width="20" height="28" fill="${INK}"/>`,
    shoe:SNEAKER(.62),
    wallet:`<g filter="url(#sticker)"><rect x="-42" y="-28" width="84" height="60" rx="8" fill="#8A5A3A"/></g><rect x="10" y="-6" width="34" height="20" rx="6" fill="#6E4428"/><circle cx="24" cy="4" r="4" fill="#E0B04A"/>`,
    phone:`<g filter="url(#sticker)"><rect x="-26" y="-44" width="52" height="88" rx="10" fill="#2A2C33"/></g><rect x="-20" y="-34" width="40" height="64" rx="4" fill="#9FC3CF"/><path d="M0,10 C-14,-2 -12,-18 0,-10 C12,-18 14,-2 0,10Z" fill="#E0442B"/><path d="M0,-10 L-4,-2 L3,2 L-1,10" stroke="#2A2C33" stroke-width="3" fill="none"/>`,
    scene:n=>`<g filter="url(#sticker)"><rect x="-44" y="-32" width="88" height="64" rx="6" fill="#DDE3EA"/></g><text y="16" text-anchor="middle" font-family="ArchBlack" font-size="40" fill="${INK}">${n}</text>`};
  scene('story',`<rect width="1080" height="1920" fill="#E8DFF0"/>
    <g transform="translate(250 360) rotate(-5)">${sticker('wKarena','KARENA',LIME,INK,330,62)}</g>
    <g transform="translate(560 470) rotate(4)">${sticker('wTapi','TAPI',"#F08A4B",INK,230,62)}</g>
    <g transform="translate(330 600) rotate(-2)">${sticker('wMakanya','MAKANYA',"#B98BE0",INK,380,62)}</g>
    <g id="chG">${node('g1',340,IC.bag,'Ke mall')}${link('gl1',455,'terus','#D8D2C6','#6E675C')}${node('g2',570,IC.bowl,'Makan')}${link('gl2',685,'terus','#D8D2C6','#6E675C')}${node('g3',800,IC.house,'Pulang')}</g>
    <g id="chC">${node('c1',340,IC.shoe,'Mau beli sepatu')}${link('cl1',455,'TAPI','#F08A4B')}${node('c2',570,IC.wallet,'Dompet ketinggalan')}${link('cl2',685,'MAKANYA','#B98BE0')}${node('c3',800,IC.phone,'Nelpon mantan')}</g>
    <g id="stP">${[['sy',{shirt:LIME,shirtDark:'#A9CC03'}],['sf',{shirt:'#8E5BB5',shirtDark:'#714497',glasses:1,skin:'#D19A70',skin2:'#BC845A'}]].map(([id,o])=>`<g id="${id}T">${person(id,o)}</g>`).join('')}</g>
    <g transform="translate(840 930)">${cloud('zzz',210,120,[-40,70],`<text y="14" text-anchor="middle" font-family="Hand" font-weight="700" font-size="54" fill="#6E675C">zzz...</text>`)}</g>
    <g transform="translate(780 960) rotate(4)">${sticker('tGim','TERUS GIMANA?!',LIME,INK,420,40)}</g>`);

  // ===== The South Park rule =====
  scene('rule',`<rect width="1080" height="1920" fill="#E9E1D2"/>
    <g transform="translate(490 330)">${card('ruCard','Trey Parker & Matt Stone','penulis South Park',720)}</g>
    ${node('r1',560,IC.scene(1),'Adegan 1')}${link('rl1',685,'terus','#D8D2C6','#6E675C')}${node('r2',810,IC.scene(2),'Adegan 2')}${link('rl2',935,'terus','#D8D2C6','#6E675C')}${node('r3',1060,IC.scene(3),'Adegan 3')}
    <g id="ruX" opacity="0"><path d="M285,670 L515,700 M285,920 L515,950" stroke="#C43A26" stroke-width="10" stroke-linecap="round"/></g>
    <g transform="translate(760 685) rotate(-4)">${sticker('ruTapi','TAPI',"#F08A4B",INK,220,52)}</g>
    <g transform="translate(790 935) rotate(3)">${sticker('ruMak','MAKANYA',"#B98BE0",INK,330,52)}</g>
    <g transform="translate(720 1230) rotate(-6)">${stamp('ruBosen','BOSEN',"#C43A26",360,80)}</g>
    <g transform="translate(720 1230)">${CHECK('ruOk',1.2)}</g>`);

  // ===== The lesson =====
  const lc=(id,y,title,icon)=>`<g transform="translate(490 ${y})"><g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="-370" y="-90" width="740" height="180" rx="14" fill="#FBF6EA"/></g>
     <g transform="translate(-270 0)">${icon}</g><text x="-170" y="18" font-family="ArchBlack" font-size="50" fill="${INK}">${title}</text></g>
     <g transform="translate(270 -70) rotate(6)">${sticker(id+'K','+ KARENA',LIME,INK,250,34)}</g></g>`;
  scene('lesson',`<rect width="1080" height="1920" fill="#DDE3EA"/>
    ${lc('ls1',520,'MINTA TOLONG',`<g filter="url(#sticker)"><path d="M-46,10 C-46,-30 -10,-40 0,-14 C10,-40 46,-30 46,10 C46,30 20,40 0,46 C-20,40 -46,30 -46,10Z" fill="#F2A7A0"/></g>`)}
    ${lc('ls2',740,'NGAJAK',`<g filter="url(#sticker)"><rect x="-46" y="-40" width="92" height="84" rx="10" fill="#FFD98A"/></g><rect x="-46" y="-40" width="92" height="22" fill="#E0442B"/><text y="30" text-anchor="middle" font-family="ArchBlack" font-size="34" fill="${INK}">17</text>`)}
    ${lc('ls3',960,'CERITA',`<g filter="url(#sticker)"><path d="M-50,-36 L50,-36 L50,26 L-6,26 L-34,50 L-30,26 L-50,26Z" fill="#B9D9C2"/></g>`)}`);
  over('lesson',capBlock('lsCap',[words('Kasih'),mark('"karena"-nya.')],'left:70px;top:1130px;font-size:84px'));

  over('queue',capBlock('thCap',[words('Mana yang paling'),mark('ampuh?')],'left:70px;width:940px;top:1490px;font-size:92px;display:none'));
  const ov=document.createElement('div');ov.id='paperOv';ov.style.backgroundImage=`url(${PAPER})`;stage.appendChild(ov);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  const v=document.createElement('div');v.id='vig';stage.appendChild(v);
  const f=document.createElement('div');f.id='fade';stage.appendChild(f);
  const fl=document.createElement('div');fl.id='flashT';fl.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;z-index:700;pointer-events:none';stage.appendChild(fl);
  const bg=document.createElement('div');bg.innerHTML=logoBadge('bugLogo',884,236,74);stage.appendChild(bg.firstElementChild);I('bugLogo').style.zIndex=800;
}

// ---------------------------------------------------------------- renderers
function placeQ(pre,x,t,o){
  const s=QS,y=QY;tr(pre+'T',`translate(${(x-800*s).toFixed(1)} ${(y-1255*s).toFixed(1)}) scale(${s})`);
  const lift=o.lift||0;                          // 0 = papers at the belly, 1 = held up high
  const el=E.inOutCubic(lift),py=lerp(900,640,el),px=(o.px||0)+lerp(0,-150,el);
  tr(pre+'P',`translate(${800+px} ${py.toFixed(1)}) rotate(${(o.prot||0)*lift})`);
  poseChar(pre,{open:o.open??(.95-blinkAt(t,o.blinks||[])*.85),look:o.look||[0,0],headR:(o.headR||0)+Math.sin(t*1.6+(o.ph||0))*1.4,
    brow:o.brow||0,browUp:o.browUp||0,smile:o.smile??.15,mouthO:o.mouthO||0,
    hL:[730+px,py+40],hR:[870+px,py+40],hLr:-30,hRr:30,tt:t+(o.ph||0)});
}
function renderQueue(t){
  if(t>=TAILA)t=t-DUR;
  const a0=L[0].a,a1=L[1].a;
  const turn=E.inOutCubic(P(t,a1+1.95,.35));                 // "Semua orang di situ juga mau fotokopi"
  Q.forEach(([id],i)=>{const x=Q[i][2];const lu=P(t,a1+2.05+i*.12,.35);
    placeQ(id,x,t,{ph:i*1.3,blinks:[1.4+i*.6,4.6+i*.4,8.2+i*.3],
      look:[lerp(-1,1,turn),lerp(0,.1,turn)],headR:lerp(-4,6,turn),brow:turn*.8,smile:lerp(.15,-.35,turn),lift:lu,prot:[-8,6,-5,7][i]})});
  // you: sneak a step on "nyelak", then wait, guilty, when the queue turns
  const sneak=Math.sin(Math.PI*P(t,a0+.55,.9))*28;
  placeQ('you',YOU[2]-sneak,t,{ph:5,blinks:[2.9,6.8],look:[lerp(-1,-.3,turn),-.1],headR:-3,smile:lerp(.45,-.2,turn),sweat:0,browUp:turn*.6,
    mouthO:turn>.5?.25:0});
  I('you_sweat').setAttribute('opacity',turn);
  // copier blinks and a sheet slides out
  at('copLed','fill',Math.floor(t*3)%2?'#5FD06A':'#2E7A36');tr('copSheet',`translate(0 ${(-(t*40)%30).toFixed(1)})`);
  // the cut-in arrow on "nyelak"
  const ca=E.outCubic(P(t,a0+.6,.6));at('cutArrow','stroke-dashoffset',(1-ca).toFixed(3));I('cutArrow').setAttribute('opacity',ca>0?1-P(t,a1+2.2,.3):0);
  I('cutHead').setAttribute('opacity',ca>.95?1-P(t,a1+2.2,.3):0);tr('cutHead','translate(326 933) rotate(200)');
  popIn('youTag',P(t,.15,.3),0,0,-4);
  // the three cards
  CARDS.forEach(([id],k)=>{const p=P(t,a0+1.75+k*.33,.3);I(id).setAttribute('opacity',1);tr(id,`scale(${(1+.08*Math.sin(Math.PI*p)).toFixed(3)})`)});
  // the pick beat: a highlight hops A -> B -> C, then rests
  const pick=L[0].b+.1;let sel=-1;for(let k=0;k<3;k++)if(t>=pick+k*.42&&t<pick+(k+1)*.42)sel=k;
  if(t>=a1-.05&&t<a1+2.2)sel=2;
  CARDS.forEach(([id],k)=>{I(id+'Sel').setAttribute('opacity',sel===k?1:0);
    const wob=k===2&&t>=a1?Math.sin((t-a1)*30)*3*(1-P(t,a1+.1,.5)):0;
    tr(id+'M',`translate(${wob.toFixed(1)} 0) scale(${sel===k?1.03:1})`)});
  popIn('cCtape',P(t,a1+.55,.25),0,0,0);
}

function slam(id,a,t,x,y,rot,dur=.2){const st=P(t,a,dur);I(id).setAttribute('opacity',st>0?1:0);const k=st>0?Math.sin(t*80)*7*(1-P(t,a+.05,.3)):0;
  tr(id,`translate(${(x+k).toFixed(1)} ${y}) rotate(${rot}) scale(${lerp(2.1,1,E.outCubic(st))})`)}
function placeP(pre,x,y,s,t,o){tr(pre+'T',`translate(${(x-800*s).toFixed(1)} ${(y-1255*s).toFixed(1)}) scale(${s})`);
  poseChar(pre,{open:o.open??(.95-blinkAt(t,o.blinks||[])*.85),look:o.look||[0,0],headR:(o.headR||0)+Math.sin(t*1.6+(o.ph||0))*1.4,headDy:o.headDy||0,bodyDy:o.bodyDy||0,
    brow:o.brow||0,browUp:o.browUp||0,smile:o.smile??.2,mouthO:o.mouthO||0,hL:o.hL||[700,930],hR:o.hR||[900,930],tt:t+(o.ph||0)})}
const BARV=[[60,94,93],[24,42,24]];
function setBar(id,v){at(id,'width',Math.max(1,440*v/100).toFixed(1));I(id+'N').textContent=v<1?'':Math.round(v)+'%';at(id+'N','x',(470+Math.max(0,440*v/100-130)).toFixed(0));
  at(id+'N','fill',v>30?INK:'#5E554A')}
function renderStudy(t){
  const s2=L[2].a,s3=L[3].a,s4=L[4].a,s5=L[5].a,s6=L[6].a,s7=L[7].a;
  const kc=P(t,s2+.3,.35);I('stCard').setAttribute('opacity',kc>0?1:0);tr('stCard',`rotate(${lerp(-8,-2,E.outBack(kc))}) scale(${E.outBack(kc)||.001})`);
  I('stPages').setAttribute('opacity',P(t,s2+.9,.3));
  const big=P(t,s6+1.55,.35);I('stStack5').setAttribute('opacity',1-big);I('stStack20').setAttribute('opacity',big);tr('stStack20',`scale(${lerp(.6,1,E.outBack(big))})`);
  I('stPagesT').textContent=big>.5?'20 lembar':'5 lembar';
  popIn('stCB',P(t,s2+2.4,.3)*(1-P(t,s3-.1,.25)),0,0,0);
  const tw=t>=s5;                                            // second round: 20 pages
  const g=(a)=>E.outCubic(P(t,a,.7));
  if(!tw){setBar('barA',BARV[0][0]*g(s3+.95));setBar('barB',BARV[0][1]*g(s3+3.46));setBar('barC',BARV[0][2]*g(s3+5.35))}
  else{const r=1-P(t,s5,.25);if(t<s6+2.6){setBar('barA',BARV[0][0]*r);setBar('barB',BARV[0][1]*r);setBar('barC',BARV[0][2]*r)}
    else{setBar('barA',24*g(s6+2.68));setBar('barC',24*g(s6+2.68));setBar('barB',42*g(s6+4.71))}}
  I('stEq').setAttribute('opacity',P(t,s6+3.3,.25));popIn('stEqS',P(t,s6+3.3,.3)*(1-P(t,s7-.1,.2)),0,0,-4);
  popIn('stOkB',P(t,s6+5.0,.25),0,0,0);
  // the person being asked, and what his brain hears
  const gv=P(t,s4-.2,.35)*(1-P(t,s5,.25));
  tr('stGuyT',`translate(0 ${((1-E.outCubic(gv))*500).toFixed(0)})`);I('stGuyT').setAttribute('opacity',gv>0?1:0);
  placeP('sg',810,1500,.5,t,{ph:2,blinks:[22.5,24.8],look:[-.8,-.3],smile:t>s4+3.76?.6:.1,browUp:t>s4+3.76?.7:0});
  popIn('stThink',P(t,s4+1.8,.3)*(1-P(t,s5,.25)),0,0,0);
  const ob=P(t,s4+3.76,.2);I('stThinkA').setAttribute('opacity',1-ob);I('stThinkB').setAttribute('opacity',ob);
  slam('stKarena',s4+1.2,t,0,0,-4);if(t<s4+1.2)I('stKarena').setAttribute('opacity',0);else if(t>s5-.25)I('stKarena').setAttribute('opacity',1-P(t,s5-.25,.25));
  const kh=P(t,s4+1.25,.25)*(1-P(t,s5-.25,.25));I('barARow').setAttribute('opacity',(1-.6*kh).toFixed(3));at('barBHl','opacity',(kh*.6).toFixed(3));at('barCHl','opacity',(kh*.6).toFixed(3));
  I('stKLinks').setAttribute('opacity',kh);
  slam('stTwist',s5+.15,t,0,0,3);if(t<s5+.15||t>s6+1.2)I('stTwist').setAttribute('opacity',0);
  popIn('stSmall',P(t,s7+.1,.3),0,0,-2);popIn('stBig',P(t,s7+3.28,.3),0,0,2);
  const cm=P(t,s2+.6,.3)*(1-P(t,s3+.4,.25));I('stCm').style.opacity=cm;I('stCm').style.transform=`scale(${lerp(.85,1,E.outBack(cm))})`;
}
function renderStory(t){
  const s8=L[8].a,s9=L[9].a,s10=L[10].a;
  [['wKarena',.25],['wTapi',.55],['wMakanya',.85]].forEach(([id,d],k)=>popIn(id,P(t,s8+d,.3)*(1-P(t,s9-.2,.2)),0,0,0));
  const ga=[s9+.83,s9+1.7,s9+1.76,s9+2.5,s9+2.79];['g1','gl1','g2','gl2','g3'].forEach((id,k)=>popIn(id,P(t,ga[k],.25),0,0,0));
  const out=E.inOutCubic(P(t,s10-.25,.35));tr('chG',`translate(${(-out*900).toFixed(0)} 0)`);
  const ca=[s10+.83,s10+2.45,s10+2.6,s10+3.95,s10+4.1];['c1','cl1','c2','cl2','c3'].forEach((id,k)=>popIn(id,P(t,ca[k],.25),0,0,0));
  const bored=P(t,s9+1.8,.5)*(1-P(t,s10+2.5,.3)),hook=P(t,s10+2.5,.35);
  placeP('sy',270,1460,.5,t,{ph:1,blinks:[47.2,52.6],look:[.8,0],smile:.5,mouthO:Math.max(0,Math.sin(t*14))*.35*(t>s9+.8&&t<s10+5.9?1:0),hL:[640,760],hR:[960,880]});
  placeP('sf',790,1460,.5,t,{ph:3,blinks:[44.6,51.4],open:lerp(.95,.35,bored)*(1-blinkAt(t,[51.4])*.8)+hook*.15,look:[lerp(0,-.8,hook),0],headR:lerp(0,-7,bored)+lerp(0,-4,hook),
    headDy:lerp(0,10,bored),mouthO:bored>.5?.5:(hook>.5?.35:0),smile:lerp(.1,-.2,bored),browUp:hook,bodyDy:-hook*18});
  popIn('zzz',bored,0,0,0);popIn('tGim',P(t,s10+4.6,.3),0,0,4);
}
function renderRule(t){
  const s11=L[11].a;
  const kc=P(t,s11+.1,.35);I('ruCard').setAttribute('opacity',kc>0?1:0);tr('ruCard',`rotate(${lerp(-8,-2,E.outBack(kc))}) scale(${E.outBack(kc)||.001})`);
  [['r1',1.7],['rl1',2.2],['r2',2.5],['rl2',3.0],['r3',3.3]].forEach(([id,d])=>popIn(id,P(t,s11+d,.25),0,0,0));
  slam('ruBosen',s11+4.55,t,0,0,-6);if(t<s11+4.55||t>s11+5.3)I('ruBosen').setAttribute('opacity',0);
  I('ruX').setAttribute('opacity',P(t,s11+5.3,.2));popIn('ruTapi',P(t,s11+5.9,.25),0,0,-4);popIn('ruMak',P(t,s11+6.4,.25),0,0,3);
  popIn('ruOk',P(t,s11+6.9,.25),0,0,0);
}
function renderLesson(t){
  const s12=L[12].a;
  [s12+.05,s12+1.21,s12+1.79].forEach((a,k)=>{const p=P(t,a,.3);I('ls'+(k+1)).setAttribute('opacity',p>0?1:0);tr('ls'+(k+1),`scale(${(E.outBack(p)||.001).toFixed(3)})`)});
  [0,1,2].forEach(k=>popIn('ls'+(k+1)+'K',P(t,s12+2.65+k*.12,.25),0,0,0));
  const c=I('lsCap');reveal(c,t,s12+2.6,.08,.5);hlp(c,E.outCubic(P(t,s12+3.2,.4)));
}

// ---------------------------------------------------------------- timeline
const SC=[
 {id:'queue',a:0,b:L[2].a,r:renderQueue},
 {id:'study',a:L[2].a-.35,b:L[8].a,tin:'slide',r:renderStudy},
 {id:'story',a:L[8].a-.35,b:L[11].a,tin:'slide',r:renderStory},
 {id:'rule',a:L[11].a-.35,b:L[12].a,tin:'slide',r:renderRule},
 {id:'lesson',a:L[12].a-.35,b:TAILA,tin:'slide',r:renderLesson},
 {id:'queue',a:TAILA,b:DUR+1,tin:'flash',r:renderQueue},
];
const TR=.35;
async function renderFrame(t){
  PEND=[];
  $$('.scene').forEach(e=>e.style.display='none');
  const cover=t<0;if(cover)t=L[0].b+.05;
  I('thCap').style.display=cover?'block':'none';
  I('bugLogo').style.display=cover?'none':'';
  const vis=SC.filter(s=>t>=s.a&&t<s.b);let fl=0;
  SC.forEach((s,i)=>{if(!vis.includes(s))return;const el=I(s.id);el.style.display='block';let x=0,shade=0;
    if(s.tin==='slide'&&t<s.a+TR){const p=E.inOutCubic(P(t,s.a,TR));x=(1-p)*W}
    const nx=SC[i+1];if(nx&&nx.tin==='slide'&&t>=nx.a){const p=E.inOutCubic(P(t,nx.a,TR));x=-p*W*.29;shade=p*.5}
    if(nx&&nx.tin==='flash'&&t>=nx.a&&nx.id!==s.id)el.style.display='none';
    el.style.transform=`translate(${x}px,0px)`;el.style.zIndex=i+1;$('.shade',el).style.opacity=shade;if(el.style.display==='block')s.r(t)});
  const qv=vis.filter(s=>s.id==='queue');if(qv.length){I('queue').style.display='block';qv[qv.length-1].r(t)}
  SC.forEach(s=>{if(s.tin==='flash')fl=Math.max(fl,Math.max(0,1-Math.abs(t-s.a-.02)/.14)*(t>s.a-.12?1:0))});
  I('flashT').style.opacity=fl.toFixed(3);
  $('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);
  $('#fade').style.opacity=0;
  let li=0;for(let i=0;i<L.length;i++)if(t>=L[i].a-.02)li=i;
  const z=cover||t<L[1].a||t>=TAILA?1:(li%2?1.05:1)*(1+.012*P(t,L[li].a,3));
  vis.forEach(sc=>{const zw=$('.zw',I(sc.id));if(zw)zw.style.transform=`scale(${z.toFixed(4)})`});
  renderSubs(cover?-1:t,cover);await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','600 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();initSubs();await precomputeSubs(renderFrame);await renderFrame(0);return true})();
if(location.hash.startsWith('#play'))window.ready.then(()=>{const t0=performance.now();const loop=()=>{renderFrame(((performance.now()-t0)/1000)%DURATION);requestAnimationFrame(loop)};loop()});
