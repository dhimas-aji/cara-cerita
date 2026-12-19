// ===================== Episode 6: Alasan Telat (specific details make a story believable) =====================
const W=1080,H=1920;
const SKIN='#C98B62',SKIN2='#B5754C',INK='#17181A';
const L=window.TL.L.map(([a,b])=>({a,b}));
const TAIL=L[12].a+3.7;          // "...pertanyaannya bakal sama" -> back to the boss and the clock (loop)
const DUR=L[12].b-.04;
window.FOOT={jam:150};
window.SUB_CFG={hideLines:[0,1,2],y:t=>(t<L[5].a-.4||t>=L[12].a+3.7)?285:1350};
const stage=document.getElementById('stage');
function scene(id,svg,html=''){const d=document.createElement('div');d.className='scene';d.id=id;
  d.innerHTML=`<div class="zw" style="position:absolute;inset:0;transform-origin:540px 960px"><svg class="full" viewBox="0 0 1080 1920">${svg}</svg>${html}</div><div class="shade"></div>`;stage.appendChild(d);return d}
function over(id,html){I(id).insertAdjacentHTML('beforeend',html)}   // captions that should not zoom
const BOSS={shirt:'#3D4A6B',shirtDark:'#2C3752',hair:'boss',collar:'tie',glasses:true,skin:'#C89A72',skin2:'#B3845C'};
const RAKA={shirt:'#2F7F86',shirtDark:'#1F5F66'};
const BAYU={shirt:'#D9653B',shirtDark:'#B04E2B',skin:'#B97A52',skin2:'#A0663F'};
const SARI={shirt:'#D9A441',shirtDark:'#B5852E',hijab:'#C9727A',hijab2:'#A85A62',lashes:true,skin:'#C68E66',skin2:'#B07650'};
const TONO={shirt:'#8E5BB5',shirtDark:'#6E4595',skin:'#D19A70',skin2:'#BC845A'};
const JUDGE={shirt:'#1E1F24',shirtDark:'#111215',hair:'boss',glasses:true};
const SAKSI={shirt:'#5E8C6A',shirtDark:'#4A7056',hijab:'#E0B04A',hijab2:'#B88E34',lashes:true,skin:'#C68E66',skin2:'#B07650'};
const TERDAKWA={shirt:'#8A8F99',shirtDark:'#6B707A',skin:'#B97A52',skin2:'#A0663F'};

INCLUDE_RIG

// ---------------------------------------------------------------- pieces
const charAt=(pre,o,x,y,s)=>`<g transform="translate(${(x-800*s).toFixed(1)} ${(y-430*s).toFixed(1)}) scale(${s})">${makeChar(pre,o)}</g>`;
function cloud(id,w,h,tail,inner=''){const R=mulberry(id.length*53+w);let bumps='';const n=Math.round((w+h)/62);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;bumps+=`<circle cx="${(Math.cos(a)*w*.46).toFixed(1)}" cy="${(Math.sin(a)*h*.42).toFixed(1)}" r="${(h*.2+R()*h*.07).toFixed(1)}"/>`}
  const tl=tail?`<circle cx="${tail[0]*.55}" cy="${tail[1]*.55}" r="16"/><circle cx="${tail[0]}" cy="${tail[1]}" r="10"/>`:'';
  return `<g id="${id}" opacity="0"><g filter="url(#sticker)" fill="#FFFDF7"><ellipse rx="${w*.5}" ry="${h*.45}"/>${bumps}${tl}</g>${inner}</g>`}
function bubble(id,w,h,tail,inner,fill='#FFFDF7'){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="30" fill="${fill}"/><path d="${tail}" fill="${fill}"/></g>${inner}</g>`}
function card(id,l1,l2,w=640){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="-95" width="${w}" height="190" rx="6" fill="#FBF6EA"/></g>
  <rect x="-80" y="-112" width="160" height="34" fill="rgba(232,222,196,.92)" transform="rotate(-3)"/>
  <text y="-10" text-anchor="middle" font-family="Type" font-weight="700" font-size="44" fill="${INK}">${l1}</text>
  <text y="46" text-anchor="middle" font-family="Type" font-weight="700" font-size="28" fill="#5E554A">${l2}</text></g>`}
function tapeLabel(id,txt,fs=40){const w=txt.length*fs*.62+56;return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.8}" width="${w}" height="${fs*1.6}" fill="rgba(232,222,196,.95)" transform="rotate(-2)"/>
  <text y="${fs*.32}" text-anchor="middle" font-family="Type" font-weight="700" font-size="${fs}" fill="${INK}" letter-spacing="2">${txt}</text></g>`}
function stamp(id,txt,col,w=520,fs=86){return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.75}" width="${w}" height="${fs*1.5}" rx="14" fill="rgba(255,253,247,.7)" stroke="${col}" stroke-width="11"/>
  <text y="${fs*.34}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${col}" letter-spacing="3">${txt}</text></g>`}
function sticker(id,txt,bg,fg,w,fs=50){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="${-fs*.95}" width="${w}" height="${fs*1.9}" rx="18" fill="${bg}"/></g>
  <text y="${fs*.36}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${fg}">${txt}</text></g>`}
const BANG=(id,s=1)=>`<g id="${id}" opacity="0"><g transform="scale(${s})"><path d="M-22,-110 L22,-110 L12,10 L-12,10Z" fill="#E0442B" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cy="42" r="17" fill="#E0442B" stroke="${INK}" stroke-width="6"/></g></g>`;
const CHECK=(id,s=1)=>`<g id="${id}" opacity="0"><g transform="scale(${s})"><g filter="url(#sticker)"><circle r="46" fill="${LIME}" stroke="${INK}" stroke-width="5"/></g><path d="M-22,2 L-6,18 L24,-16" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
const CROSS=(id,s=1)=>`<g id="${id}" opacity="0"><g transform="scale(${s})"><g filter="url(#sticker)"><circle r="46" fill="#E0442B" stroke="${INK}" stroke-width="5"/></g><path d="M-18,-18 L18,18 M18,-18 L-18,18" stroke="#FFFDF7" stroke-width="10" stroke-linecap="round"/></g></g>`;

// a cow, standing, facing left (origin at its feet)
function cow(id){return `<g id="${id}"><g filter="url(#sticker)">
  ${[-34,-14,18,36].map(x=>`<rect x="${x-6}" y="-34" width="13" height="34" rx="5" fill="#FBF7EE" stroke="${INK}" stroke-width="4"/>`).join('')}
  <ellipse cy="-56" rx="56" ry="32" fill="#FBF7EE" stroke="${INK}" stroke-width="5"/>
  <path d="M-10,-84 C0,-70 22,-74 26,-60 C28,-48 12,-40 0,-48 C-12,-56 -22,-70 -10,-84Z" fill="${INK}"/><ellipse cx="34" cy="-48" rx="12" ry="9" fill="${INK}"/>
  <path d="M56,-62 C70,-66 74,-50 66,-40" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <g id="${id}H"><path d="M-62,-104 L-74,-120 M-38,-104 L-28,-120" stroke="#E9D8B4" stroke-width="8" stroke-linecap="round"/>
   <ellipse cx="-50" cy="-82" rx="30" ry="34" fill="#FBF7EE" stroke="${INK}" stroke-width="5"/>
   <ellipse cx="-82" cy="-96" rx="14" ry="8" fill="#FBF7EE" stroke="${INK}" stroke-width="4" transform="rotate(-20 -82 -96)"/>
   <ellipse cx="-54" cy="-60" rx="24" ry="15" fill="#F2A7A0" stroke="${INK}" stroke-width="4"/><circle cx="-62" cy="-60" r="3.5" fill="${INK}"/><circle cx="-46" cy="-60" r="3.5" fill="${INK}"/>
   <circle cx="-60" cy="-90" r="5" fill="${INK}"/><circle cx="-40" cy="-90" r="5" fill="${INK}"/></g></g></g>`}
// a cattle truck facing left (origin at the road under its middle)
function truck(id){return `<g id="${id}"><g filter="url(#sticker)">
  <rect x="-40" y="-150" width="190" height="118" rx="6" fill="#B98A52" stroke="${INK}" stroke-width="5"/>
  ${[-118,-92,-66].map(y=>`<path d="M-40,${y} L150,${y}" stroke="${INK}" stroke-width="4"/>`).join('')}
  <path d="M-150,-32 L-150,-104 C-150,-118 -140,-124 -126,-124 L-62,-124 L-46,-32Z" fill="#2F6FB0" stroke="${INK}" stroke-width="5"/>
  <path d="M-136,-112 L-80,-112 L-72,-80 L-136,-80Z" fill="#CFE3EA" stroke="${INK}" stroke-width="4"/>
  <rect x="-160" y="-40" width="320" height="16" rx="4" fill="#3A3D44"/></g>
  ${[-104,98].map(x=>`<g transform="translate(${x} -16)"><circle r="24" fill="#22242A"/><circle r="10" fill="#B9BCC2"/></g>`).join('')}
  <g id="${id}C" transform="translate(70 -150)"><ellipse cx="-12" cy="-6" rx="22" ry="24" fill="#FBF7EE" stroke="${INK}" stroke-width="4"/><path d="M-24,-26 L-30,-40 M-2,-26 L4,-40" stroke="#E9D8B4" stroke-width="6" stroke-linecap="round"/><circle cx="-20" cy="-8" r="4" fill="${INK}"/><circle cx="-4" cy="-8" r="4" fill="${INK}"/><ellipse cx="-12" cy="8" rx="15" ry="9" fill="#F2A7A0" stroke="${INK}" stroke-width="3"/></g>
  <g id="${id}S" opacity="0"><path d="M-180,-60 C-196,-80 -186,-100 -166,-96 C-160,-116 -134,-116 -130,-98" fill="#E9E4D8" stroke="${INK}" stroke-width="3" opacity=".9"/></g></g>`}
// the flyover with the truck stuck on it and a cow wandering down (local 250x180 box)
function flyover(pre,w=250,h=180){return `<clipPath id="${pre}clip"><rect width="${w}" height="${h}" rx="8"/></clipPath><g clip-path="url(#${pre}clip)">
  <rect width="${w}" height="${h}" fill="#CFE3EA"/><circle cx="${w*.82}" cy="${h*.2}" r="${h*.1}" fill="#FFE07A"/>
  <rect y="${h*.86}" width="${w}" height="${h*.14}" fill="#6B6E73"/>
  <path d="M0,${h*.5} L${w},${h*.38} L${w},${h*.46} L0,${h*.58}Z" fill="#9A9CA0" stroke="${INK}" stroke-width="3"/>
  ${[.2,.55,.9].map(f=>`<rect x="${w*f-6}" y="${h*(.56-f*.12)}" width="12" height="${h}" fill="#B5B7BB" stroke="${INK}" stroke-width="2"/>`).join('')}
  <g transform="translate(${w*.45} ${h*.48}) rotate(-2.7) scale(${h/380})">${truck(pre+'tk')}</g>
  <g id="${pre}cowG"><g transform="translate(${w*.28} ${h*.95}) scale(${h/300})">${cow(pre+'cw')}</g></g></g>`}

// ---------------------------------------------------------------- quiz (hook + tail)
function quizSVG(pre){
  const hand=a=>`<path d="M0,0 L0,${a}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  return `<rect width="1080" height="1920" fill="#EFE6D3"/><rect y="1070" width="1080" height="850" fill="#E4D8C0"/>
   <g transform="translate(230 710) scale(1.15)"><g filter="url(#sticker)"><circle r="100" fill="#FFFDF7" stroke="${INK}" stroke-width="8"/></g>
     ${Array.from({length:12},(_,i)=>`<path d="M0,-82 L0,${i%3?-74:-68}" stroke="${INK}" stroke-width="${i%3?4:7}" transform="rotate(${i*30})"/>`).join('')}
     <g transform="rotate(263.5)">${hand(-46)}</g><g id="${pre}mh" transform="rotate(282)">${hand(-70)}</g><g id="${pre}sh"><path d="M0,10 L0,-78" stroke="#E0442B" stroke-width="4" stroke-linecap="round"/></g><circle r="8" fill="${INK}"/></g>
   <g transform="translate(230 880)">${tapeLabel(pre+'tm','08.47',42)}</g>
   ${charAt(pre+'b',BOSS,770,700,.6)}
   <g transform="translate(925 610) rotate(10)">${BANG(pre+'bang',.8)}</g>
   <g id="${pre}cA" opacity="0"><g id="${pre}cAi"><g filter="url(#sticker)"><rect x="-430" y="-115" width="860" height="230" rx="16" fill="#FBF6EA"/></g>
     <rect id="${pre}cAg" x="-436" y="-121" width="872" height="242" rx="20" fill="none" stroke="${LIME}" stroke-width="12" opacity="0"/>
     <circle cx="-378" r="40" fill="${INK}"/><text x="-378" y="18" text-anchor="middle" font-family="ArchBlack" font-size="50" fill="${LIME}">A</text>
     <rect x="-334" y="-104" width="308" height="208" rx="10" fill="#22242A"/>
     <text x="2" y="-16" font-family="Int" font-weight="800" font-size="54" fill="${INK}">Maaf, Pak,</text>
     <text x="2" y="68" font-family="ArchBlack" font-size="84" fill="${INK}">macet.</text><rect id="${pre}cAd" x="-430" y="-115" width="860" height="230" rx="16" fill="#EFE6D3" opacity="0"/></g>
     <g transform="translate(370 -92)">${CROSS(pre+'xA',.9)}</g></g>
   <g id="${pre}cB" opacity="0"><g id="${pre}cBi"><g filter="url(#sticker)"><rect x="-430" y="-125" width="860" height="250" rx="16" fill="#FBF6EA"/></g>
     <rect id="${pre}cBg" x="-436" y="-131" width="872" height="262" rx="20" fill="none" stroke="${LIME}" stroke-width="12" opacity="0"/>
     <circle cx="-378" r="40" fill="${INK}"/><text x="-378" y="18" text-anchor="middle" font-family="ArchBlack" font-size="50" fill="${LIME}">B</text>
     <g transform="translate(-330 -105)">${flyover(pre+'f',300,210)}</g>
     <text x="2" y="-52" font-family="Int" font-weight="800" font-size="35" fill="${INK}">Maaf, Pak, ada truk</text>
     <text x="2" y="0" font-family="Int" font-weight="800" font-size="35" fill="${INK}">sapi mogok di flyover.</text>
     <text x="2" y="58" font-family="Int" font-weight="800" font-size="35" fill="${INK}"><tspan fill="#C43A26">Sapinya turun</tspan> ke jalan.</text><rect id="${pre}cBd" x="-430" y="-125" width="860" height="250" rx="16" fill="#EFE6D3" opacity="0"/></g>
     <g transform="translate(370 -102)">${CHECK(pre+'vB',.9)}</g></g>
   <g transform="translate(490 1240) rotate(-7)">${stamp(pre+'st','NGGAK ADA BUKTI','#C43A26',780,64)}</g>`}
const QA=[490,1110],QB=[490,1372];

// ---------------------------------------------------------------- build
function build(){
  const PAPER=makePaper(W,H,'#EDE4D2',61);makeGrain();

  // ===== Cover =====
  scene('thumb',quizSVG('th'),`<div class="abs" style="left:156px;top:1006px;width:308px;height:208px;overflow:hidden;border-radius:10px"><img id="thJam" src="foot/jam/0040.jpg" width="308" height="208" style="object-fit:cover"></div>`);
  over('thumb',capBlock('thCap',[words('Alasan telat:'),mark('mana yang dipercaya?')],'left:70px;width:900px;top:290px;font-size:78px'));

  // ===== Hook / tail: the quiz =====
  scene('hook',quizSVG('q'),`<div class="abs" id="qFoot" style="left:156px;top:1006px;width:308px;height:208px;overflow:hidden;border-radius:10px;opacity:0"><img id="qJam" width="308" height="208" style="object-fit:cover;display:block"></div>`);
  over('hook',capBlock('cQ',[words('Kamu telat ke kantor.'),words('Alasan mana yang bikin'),mark('bos percaya?')],'left:70px;top:282px;font-size:58px'));

  // ===== The hangout =====
  scene('cafe',`<rect width="1080" height="1920" fill="#E9D9BD"/>
    <g filter="url(#sticker)"><rect x="560" y="420" width="360" height="300" rx="8" fill="#9FC3CF"/></g><path d="M740,420 L740,720 M560,570 L920,570" stroke="#F4EEDF" stroke-width="12"/>
    <path d="M-20,250 C300,330 780,330 1100,250" stroke="#5E554A" stroke-width="4" fill="none"/>${[90,250,410,570,730,890,1010].map((x,i)=>`<circle cx="${x}" cy="${282+Math.sin(x/1100*Math.PI)*42}" r="16" fill="${['#FFD98A','#F2A12D','#FFD98A','#E86A4A','#FFD98A','#F2A12D','#FFD98A'][i]}"/>`).join('')}
    <rect y="1180" width="1080" height="740" fill="#C9B391"/>
    ${charAt('cs',SARI,420,850,.66)}${charAt('ct',TONO,665,850,.66)}
    <g filter="url(#sticker)"><rect x="250" y="1080" width="860" height="500" fill="#8B5A3C"/><rect x="240" y="1060" width="880" height="34" rx="8" fill="#A06A47"/></g>
    ${[[420,1058],[665,1058]].map(([x,y])=>`<g filter="url(#sticker)"><path d="M${x-26},${y-66} L${x+26},${y-66} L${x+20},${y} L${x-20},${y}Z" fill="#E9D8B4"/></g><path d="M${x-22},${y-52} L${x+22},${y-52}" stroke="#7A4E2E" stroke-width="10"/>`).join('')}
    <g id="crG">${charAt('cr',RAKA,165,760,.7)}</g>
    <g id="cbG">${charAt('cb',BAYU,880,760,.7)}</g>
    <g transform="translate(340 540)">${bubble('crSay',420,140,'M-120,66 L-160,130 L-60,66Z',`<text y="18" text-anchor="middle" font-family="Hand" font-weight="700" font-size="60" fill="${INK}">Sori, macet.</text>`)}</g>
    <g transform="translate(540 655) rotate(-5)">${sticker('cHalah','HALAAAH',LIME,INK,360,62)}</g>
    <g transform="translate(520 470)">${bubble('cbSay',780,400,'M230,196 L300,270 L320,196Z',`
      <clipPath id="cbClip"><rect x="-360" y="-150" width="720" height="300" rx="16"/></clipPath>
      <text y="-160" text-anchor="middle" font-family="Hand" font-weight="700" font-size="44" fill="${INK}" transform="translate(0 -10)">Sori, ojolku nyasar ke gang buntu…</text>
      <g clip-path="url(#cbClip)"><rect x="-360" y="-150" width="720" height="300" fill="#5B6573"/>
        <g filter="url(#sticker)"><rect x="-370" y="-150" width="200" height="260" fill="#6E6A60"/><rect x="170" y="-150" width="200" height="260" fill="#6E6A60"/></g>
        <rect x="-170" y="-150" width="340" height="130" fill="#8C857A"/>${Array.from({length:5},(_,r)=>Array.from({length:6},(_,c)=>`<rect x="${-170+c*58+(r%2)*29}" y="${-150+r*26}" width="54" height="22" fill="#9C9488" stroke="#6E6A60" stroke-width="2"/>`).join('')).join('')}
        <g transform="translate(0 -120)">${sticker('cbBuntu','BUNTU','#C43A26','#FFF3D6',200,36).replace('opacity="0"','')}</g>
        <rect x="-360" y="110" width="720" height="40" fill="#4A4D53"/>
        <g id="cbBike"><g transform="translate(0 112) scale(.34)"><circle cx="-90" cy="-40" r="40" fill="#22242A"/><circle cx="90" cy="-40" r="40" fill="#22242A"/>
          <g filter="url(#sticker)"><path d="M-120,-60 C-100,-120 0,-130 60,-110 L120,-100 L110,-60Z" fill="#2E9E6B"/></g><circle cx="-10" cy="-170" r="40" fill="#2E9E6B"/><circle cx="50" cy="-150" r="32" fill="#E9E1D0"/></g></g>
        <g id="cbArw" opacity="0"><path d="M-40,40 L-250,40" stroke="#FFF3D6" stroke-width="9" stroke-dasharray="18 14" stroke-linecap="round"/><path d="M-226,18 L-256,40 L-226,62" stroke="#FFF3D6" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <g transform="translate(-150 0)">${tapeLabel('cb50','50 m',38).replace('opacity="0"','')}</g></g>
        <g id="cbIbu" opacity="0">${[[-300,60],[260,60]].map(([x,y],k)=>`<g transform="translate(${x} ${y})"><circle cy="-40" r="34" fill="${['#C9727A','#6A8FC9'][k]}"/><circle cy="-34" r="22" fill="#C68E66"/><path d="M-50,30 C-50,-6 50,-6 50,30Z" fill="${['#C9727A','#6A8FC9'][k]}"/></g>`).join('')}
          <g transform="translate(-200 -40) rotate(-10)">${sticker('cbTin1','TIN!',LIME,INK,150,40).replace('opacity="0"','')}</g><g transform="translate(190 -50) rotate(8)">${sticker('cbTin2','TIN!',LIME,INK,150,40).replace('opacity="0"','')}</g></g>
      </g>`)}</g>
    <g transform="translate(520 690) rotate(-4)">${sticker('cHaha','HAHAHA!',LIME,INK,330,60)}</g>
    <g transform="translate(735 650)">${CHECK('cOk',1.2)}</g>`,
    `<div class="abs" id="cCm" style="left:0;width:1080px;top:330px;text-align:center;opacity:0"><span style="display:inline-block;background:#17181A;color:#FFF3D6;font:800 50px/1.25 Arch;padding:22px 34px 20px;border-radius:14px;transform:rotate(-1.5deg)">Alasan telat paling absurd<br>yang pernah kamu denger?<br><span style="color:${LIME}">Tulis di komen!</span></span></div>`);

  // ===== The courtroom =====
  scene('court',`<rect width="1080" height="1920" fill="#B88A5E"/>${Array.from({length:7},(_,i)=>`<rect x="${20+i*150}" y="560" width="120" height="560" rx="6" fill="#A57A50"/>`).join('')}
    <rect y="1120" width="1080" height="800" fill="#7A5638"/>
    <g transform="translate(540 600)"><circle r="70" fill="#E2C27A" stroke="#8C6A2E" stroke-width="8"/><path d="M-30,10 L0,-30 L30,10 M-36,20 L36,20" stroke="#8C6A2E" stroke-width="7" fill="none" stroke-linecap="round"/></g>
    ${charAt('cj',JUDGE,540,740,.45)}
    <g id="cGav"><g filter="url(#sticker)"><rect x="-12" y="-6" width="110" height="16" rx="6" fill="#6E4A2C" transform="rotate(0)"/><rect x="88" y="-30" width="46" height="64" rx="8" fill="#8B5A3C"/></g></g>
    <g filter="url(#sticker)"><rect x="200" y="860" width="680" height="200" rx="8" fill="#6E4A2C"/></g><rect x="220" y="880" width="640" height="18" fill="#8B5A3C"/>
    ${charAt('cw',SAKSI,230,1010,.5)}
    <g filter="url(#sticker)"><rect x="70" y="1130" width="330" height="210" rx="8" fill="#8B5A3C"/></g><text x="235" y="1250" text-anchor="middle" font-family="Type" font-weight="700" font-size="34" fill="#E9D8B4" letter-spacing="3">SAKSI</text>
    ${charAt('cd',TERDAKWA,780,1040,.5)}
    <g filter="url(#sticker)"><rect x="590" y="1180" width="370" height="160" rx="8" fill="#8B5A3C"/></g><text x="775" y="1272" text-anchor="middle" font-family="Type" font-weight="700" font-size="30" fill="#E9D8B4" letter-spacing="3">TERDAKWA</text>
    <g transform="translate(540 370)">${card('kCard','Bell &amp; Loftus, 1989','Psikologi · kesaksian di sidang',760)}</g>
    <g transform="translate(560 400)">${bubble('cwSay',800,230,'M-280,112 L-320,190 L-200,112Z',`
      <text y="-28" text-anchor="middle" font-family="Hand" font-weight="700" font-size="50" fill="${INK}">"Pelakunya beli sekaleng soda</text>
      <text y="34" text-anchor="middle" font-family="Hand" font-weight="700" font-size="50" fill="${INK}">sama permen karet."</text>
      <g id="cwCan" opacity="0" transform="translate(330 -60) rotate(12)"><g filter="url(#sticker)"><rect x="-26" y="-46" width="52" height="92" rx="10" fill="#E0442B"/></g><rect x="-26" y="-12" width="52" height="24" fill="#FFF3D6"/></g>`)}</g>
    <g transform="translate(330 560) rotate(-3)">${tapeLabel('cwTp','DETAIL SEPELE',38)}</g>
    <g transform="translate(540 390)" id="cMeter" opacity="0"><g filter="url(#sticker)"><rect x="-380" y="-110" width="760" height="220" rx="12" fill="#FBF6EA"/></g>
      <text x="-340" y="-46" font-family="Type" font-weight="700" font-size="32" fill="#8A8070" letter-spacing="2">SAKSI DIPERCAYA</text>
      <rect x="-340" y="-10" width="680" height="70" rx="35" fill="#E4DACA" stroke="${INK}" stroke-width="4"/>
      <rect id="cMbar" x="-336" y="-6" width="0" height="62" rx="31" fill="${LIME}"/>
      </g><g transform="translate(700 560) rotate(-6)">${sticker('cMup','NAIK!',LIME,INK,240,58)}</g>
    <g transform="translate(760 1130) rotate(-8)">${stamp('cGuilty','BERSALAH','#C43A26',470,80)}</g>`);

  // ===== Two thought clouds =====
  scene('brain',`<rect width="1080" height="1920" fill="#DCE6E3"/>
    <g transform="translate(540 590)">${cloud('bc1',760,380,null,`
      <g id="bc1In">${Array.from({length:7},(_,i)=>`<path d="M${-230+i*12},${-60+i*22} C${-120},${-90+i*22} ${60},${-30+i*22} ${230-i*14},${-70+i*22}" stroke="#B5B9BC" stroke-width="16" fill="none" stroke-linecap="round" opacity=".8"/>`).join('')}</g>
      <g transform="translate(0 -150)">${tapeLabel('bt1','"MACET"',40).replace('opacity="0"','')}</g>
      <text id="bq" y="40" text-anchor="middle" font-family="ArchBlack" font-size="110" fill="#8A9096" opacity="0">???</text>`)}</g>
    <g transform="translate(540 1110)">${cloud('bc2',800,440,null,`
      <g transform="translate(-300 -150)" id="bc2In">${flyover('bf',600,300)}</g>
      <g transform="translate(0 -205)">${tapeLabel('bt2','"TRUK SAPI MOGOK"',38).replace('opacity="0"','')}</g>`)}</g>
    <g transform="translate(760 1310) rotate(-8)">${stamp('bNyata','NYATA','#2E7D4F',340,84)}</g>`,
    `<div class="abs" id="bFlash" style="inset:0;background:#fff;opacity:0"></div>`);

  // ===== The chat with the boss =====
  const msg=(id,y,lines,w,extra='',xh=0)=>`<g id="${id}" opacity="0" transform="translate(0 ${y})"><g filter="url(#sticker)"><rect x="${270-w}" y="0" width="${w}" height="${lines.length*52+40+xh}" rx="22" fill="#DDF6C8"/></g>
    ${lines.map((l,i)=>`<text x="${294-w}" y="${56+i*52}" font-family="Int" font-weight="700" font-size="37" fill="${INK}">${l}</text>`).join('')}${extra}</g>`;
  const TIRE=`<g transform="translate(-226 186)"><rect width="250" height="150" rx="12" fill="#9FB4BD"/><rect y="104" width="250" height="46" fill="#6B6E73"/>
    <rect x="130" y="14" width="110" height="40" rx="4" fill="#E0442B"/><text x="185" y="42" text-anchor="middle" font-family="ArchBlack" font-size="15" fill="#fff">MINIMARKET</text>
    <g transform="translate(70 100)"><ellipse rx="56" ry="54" fill="#22242A"/><ellipse rx="30" ry="29" fill="#B9BCC2"/><path d="M-50,40 C-30,58 30,58 50,40 L56,54 L-56,54Z" fill="#22242A"/></g>
    <text x="184" y="132" text-anchor="middle" font-family="Hand" font-weight="700" font-size="30" fill="#fff">kempes!</text></g>`;
  scene('chat',`<rect width="1080" height="1920" fill="#E9E1D0"/>
    <g transform="translate(540 800)"><g filter="url(#sticker)"><rect x="-330" y="-490" width="660" height="980" rx="56" fill="#1E2030"/></g>
     <rect x="-306" y="-466" width="612" height="932" rx="40" fill="#EFE7DA"/>
     <path d="M-306,-426 A40,40 0 0 1 -266,-466 L266,-466 A40,40 0 0 1 306,-426 L306,-350 L-306,-350Z" fill="#2E7D6B"/>
     <clipPath id="chAv"><circle cx="-230" cy="-408" r="40"/></clipPath><circle cx="-230" cy="-408" r="42" fill="#FFFDF7"/>
     <g clip-path="url(#chAv)"><rect x="-272" y="-450" width="84" height="84" fill="#CFE3EA"/>${charAt('chb',BOSS,-230,-404,.17)}</g>
     <text x="-170" y="-414" font-family="Int" font-weight="800" font-size="36" fill="#fff">Pak Hendra</text><text x="-170" y="-378" font-family="Int" font-weight="600" font-size="26" fill="#CFEDE3">online</text>
     <g transform="translate(-200 -500) rotate(-8)">${BANG('chBang',.7)}</g>
     <g transform="translate(0 0)">
      ${msg('m1',-330,['Maaf Pak, macet.'],400)}
      <path id="m1x" d="M-110,-276 L255,-290" stroke="#E0442B" stroke-width="12" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      ${msg('m2',-200,['Maaf Pak, ban motor saya','bocor depan minimarket.','Ini lagi ditambal.'],540,TIRE,172)}
      <g transform="translate(272 -196)">${CHECK('m2ok',.8)}</g>
      ${msg('m3',192,['Maaf Pak, ada UFO','mendarat di Monas.'],440)}
      <g transform="translate(-150 196) rotate(-8)">${tapeLabel('m3tp','NGARANG',40)}</g>
      <g id="m4" opacity="0" transform="translate(0 352)"><g filter="url(#sticker)"><rect x="-270" y="0" width="330" height="90" rx="22" fill="#FFFDF7"/></g>
        <text x="-246" y="58" font-family="Int" font-weight="800" font-size="40" fill="${INK}">Fotonya mana?</text></g>
     </g>
     <g id="chTyping" opacity="0" transform="translate(0 380)"><rect x="-280" y="-34" width="560" height="68" rx="34" fill="#FFFDF7"/><text id="chTypeT" x="-250" y="12" font-family="Int" font-weight="600" font-size="32" fill="#6A6258">Ketik pesan…</text></g>
    </g>`);

  const ov=document.createElement('div');ov.id='paperOv';ov.style.backgroundImage=`url(${PAPER})`;stage.appendChild(ov);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  const v=document.createElement('div');v.id='vig';stage.appendChild(v);
  const f=document.createElement('div');f.id='fade';stage.appendChild(f);
  const fl=document.createElement('div');fl.id='flashT';fl.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;z-index:700;pointer-events:none';stage.appendChild(fl);
  const bg=document.createElement('div');bg.innerHTML=logoBadge('bugLogo',884,236,74);stage.appendChild(bg.firstElementChild);I('bugLogo').style.zIndex=800;
}

// ---------------------------------------------------------------- renderers
function slam(id,a,t,x,y,rot,dur=.2){const st=P(t,a,dur);I(id).setAttribute('opacity',st>0?1:0);const k=st>0?Math.sin(t*80)*7*(1-P(t,a+.05,.3)):0;
  tr(id,`translate(${(x+k).toFixed(1)} ${y}) rotate(${rot}) scale(${lerp(2.1,1,E.outCubic(st))})`)}
function footLoop(id,name,t0,t){const n=window.FOOT[name];const i=Math.floor(Math.max(0,t-t0)*30)%n+1;const src=`foot/${name}/${String(i).padStart(4,'0')}.jpg`;
  const im=I(id);if(im.dataset.s!==src){im.dataset.s=src;im.src=src;PEND.push(im.decode().catch(()=>{}))}}
function cardIn(id,p,x,y,sc=1,dim=1){I(id).setAttribute('opacity',p>0?1:0);at(id+'d','opacity',(1-dim).toFixed(3));const s=E.outBack(p)*sc;tr(id,`translate(${x} ${y+(1-p)*60}) scale(${Math.max(s,.001).toFixed(3)})`)}
function bossPose(pre,tp,o={}){const angry=o.angry??.6;
  poseChar(pre,{open:.9-blinkAt(tp,[1.8,4.4,7.1,10.3,14.2])*.85,look:o.look||[-.3,.2],headR:Math.sin(tp*1.3)*1.5+(o.shake||0)*Math.sin(tp*30)*3,smile:-.45*angry,brow:.7*angry,browUp:o.up||0,
    hL:[880,700],hR:[720,705],tt:tp})}
function flyFrame(pre,t,cowAt,stuck=1){ // cow climbs down at cowAt; truck steams
  const c=E.outBack(P(t,cowAt,.35));I(pre+'cowG').setAttribute('opacity',c>0?1:0);tr(pre+'cowG',`translate(0 ${((1-c)*40).toFixed(1)})`);
  tr(pre+'cwH',`rotate(${(Math.sin(t*3)*6).toFixed(1)} -50 -82)`);I(pre+'tkS').setAttribute('opacity',stuck*(.5+.5*Math.sin(t*5)));
  tr(pre+'tkC',`translate(70 -150) rotate(${(Math.sin(t*2.2)*8).toFixed(1)})`)}
function renderQuiz(pre,t,T,capOn){
  const tp=step(t);bossPose(pre+'b',tp,{angry:.7,look:T>=1.0&&T<17?[-.2,.6]:[-.3,.15],up:0});
  tr(pre+'sh',`rotate(${(Math.floor(t)*6)%360})`);
  popIn(pre+'tm',P(T<0?9:t,0.12,.3),0,0,-3);
  const bang=T<0?0:P(T,0.05,.18)*(1-P(T,1.0,.25));popIn(pre+'bang',bang,0,0,0);
  // cards
  const sA=L[1].a,sB=L[2].a,s3=L[3].a,s4=L[4].a;
  const aOn=T<0?0:P(T,.4,.35),bOn=T<0?0:P(T,.6,.35);
  const focA=P(T,sA-.1,.2)*(1-P(T,sB-.1,.2)),focB=P(T,sB-.1,.2)*(1-P(T,s3-.1,.2));
  const voteA=P(T,s3+1.5,.2)*(1-P(T,s4,.2));
  const dimA=1-.5*P(T,sB-.1,.2)*(1-P(T,s3-.1,.2))-.45*voteA,dimB=1-.5*P(T,sA-.1,.2)*(1-P(T,sB-.1,.2));
  cardIn(pre+'cA',aOn,QA[0],QA[1],1+.035*focA,dimA);cardIn(pre+'cB',bOn,QB[0],QB[1],1+.035*focB,dimB);
  if(pre==='q'){const fs=Math.max(E.outBack(aOn)*(1+.035*focA),.001);I('qFoot').style.opacity=aOn>0?dimA:0;I('qFoot').style.transformOrigin='334px 104px';I('qFoot').style.transform=`translateY(${(1-aOn)*60}px) scale(${fs.toFixed(3)})`;footLoop('qJam','jam',.4,t)}
  flyFrame(pre+'f',t,T<0?-9:sB+2.66);
  const right=P(T,s3+2.28,.2)*(1-P(T,s4+.05,.2));at(pre+'cBg','opacity',right*(.75+.25*Math.sin(t*9)));popIn(pre+'vB',right,0,0,-6);
  popIn(pre+'xA',voteA,0,0,6);
  slam(pre+'st',s4+2.45,T,0,0,0);if(T<s4+2.45)I(pre+'st').setAttribute('opacity',0);
  if(T>=L[5].a-.4)I(pre+'st').setAttribute('opacity',0);
  if(capOn!==undefined){const c=I('cQ');c.style.display=capOn?'':'none';if(capOn){reveal(c,t,-.25,.12,.5);hlp(c,E.outCubic(P(t,1.9,.4)));exitWords(c,t,sA-.25)}}
}
function renderThumb(t){renderQuiz('th',9.4,9.4);popIn('thvB',1,0,0,-6);at('thcBg','opacity',.9);I('thst').setAttribute('opacity',0);popIn('thxA',0,0,0,0);
  cardIn('thcA',1,QA[0],QA[1],1,1);cardIn('thcB',1,QB[0],QB[1],1.03,1);popIn('thbang',1,0,0,0);hlp(I('thCap'),1);reveal(I('thCap'),9,0)}
function renderHook(t){const tail=t>=TAIL;renderQuiz('q',t,tail?-9:t,!tail)}
function renderCafe(t){
  const tp=step(t),s5=L[5].a,s6=L[6].a;
  // Raka walks in, says "macet", gets roasted
  const rin=E.outCubic(P(t,s5-.2,.7));tr('crG',`translate(${lerp(-420,0,rin).toFixed(1)} ${(Math.abs(Math.sin(t*9))*-10*(1-P(t,s5+.5,.1))).toFixed(1)})`);
  const roast=P(tp,s5+3.6,.2),talkR=P(tp,s5+1.95,.1)*(1-P(tp,s5+3.6,.1));
  poseChar('cr',{open:.95-blinkAt(tp,[s5+1.2,s5+5.2,s6+3])*.85-roast*.25,look:[.6,0],headR:Math.sin(tp*2)*1.5-roast*5,headDy:roast*8,smile:lerp(.45,-.5,roast),mouthO:talkR*Math.max(0,Math.sin(tp*16))*.6,
    brow:-roast*.5,browUp:roast*.4,sweat:roast,hL:[690,1000],hR:[lerp(910,980,talkR),lerp(1000,760,talkR)],tt:tp});
  popIn('crSay',P(t,s5+1.95,.25)*(1-P(t,s6-.2,.2)),0,0,0);
  const roll=P(tp,s5+3.6,.15)*(1-P(tp,s6+.4,.3)),laugh=P(tp,s6+5.95,.15)*(1-P(tp,s6+8.3,.3));
  const look=t<s6?[-.6,0]:[.6,0];
  for(const [pre,ph] of [['cs',0],['ct',1]])poseChar(pre,{open:lerp(lerp(.95,.55,roll),.5,laugh)-blinkAt(tp,[s5+1+ph,s6+2+ph,s6+4.5+ph])*.8,look:roll>.3?[look[0]*.3,-1]:look,headR:Math.sin(tp*1.5+ph)*1.5+laugh*Math.sin(tp*20+ph)*3-roll*4,
    smile:lerp(lerp(.3,-.35,roll),.95,laugh),mouthO:laugh*.8,brow:roll*.4,hL:[690,1000],hR:[910,1000],tt:tp});
  popIn('cHalah',P(t,s5+3.62,.22)*(1-P(t,s6-.1,.2)),0,0,0);
  // Bayu: the detailed story
  const bin=E.outCubic(P(t,s6-.1,.6));tr('cbG',`translate(${lerp(420,0,bin).toFixed(1)} 0)`);
  const talkB=P(tp,s6+.05,.1)*(1-P(tp,s6+5.8,.1)),proud=P(tp,s6+6.9,.3);
  poseChar('cb',{open:.95-blinkAt(tp,[s6+2.2,s6+7.4])*.85,look:[-.6,0],headR:Math.sin(tp*2.4)*2+proud*4,smile:.55+.35*proud,mouthO:talkB*Math.max(0,Math.sin(tp*15))*.6,
    hL:[lerp(690,620,talkB*Math.abs(Math.sin(tp*1.8))),lerp(1000,800,talkB*Math.abs(Math.sin(tp*1.8)))],hR:[910,1000],tt:tp});
  popIn('cbSay',P(t,s6+.1,.3)*(1-P(t,s6+5.85,.25)),0,0,0);
  const back=E.inOutCubic(P(t,s6+3.27,.9));tr('cbBike',`translate(${(-back*170).toFixed(1)} ${(Math.abs(Math.sin(t*20))*-3*P(t,s6+3.27,.05)*(1-P(t,s6+4.2,.05))).toFixed(1)})`);
  I('cbArw').setAttribute('opacity',P(t,s6+3.6,.25));
  const ibu=P(t,s6+4.38,.2);I('cbIbu').setAttribute('opacity',ibu);
  tr('cbTin1',`scale(${(1+.15*Math.max(0,Math.sin((t-s6-4.38)*18))*(1-P(t,s6+5,.2))).toFixed(3)})`);tr('cbTin2',`scale(${(1+.15*Math.max(0,Math.sin((t-s6-4.6)*18))*(1-P(t,s6+5.2,.2))).toFixed(3)})`);
  popIn('cHaha',P(t,s6+5.95,.22)*(1-P(t,s6+6.95,.2)),0,0,0);
  popIn('cOk',P(t,s6+7.0,.25),0,0,-8);
  const cm=P(t,s6+6.25,.3)*(1-P(t,L[7].a-.45,.25));I('cCm').style.opacity=cm;I('cCm').style.transform=`scale(${lerp(.85,1,E.outBack(cm))})`;
}
function renderCourt(t){
  const tp=step(t),s7=L[7].a,s8=L[8].a,s9=L[9].a;
  poseChar('cj',{open:.85-blinkAt(tp,[s7+2,s8+1,s9+2.5])*.8,look:[0,.3],headR:Math.sin(tp*1.1)*1,smile:-.1,brow:.3,hL:[700,860],hR:[900,860],tt:tp});
  const talkW=P(tp,s8+.05,.1)*(1-P(tp,s8+4.5,.1));
  poseChar('cw',{open:.95-blinkAt(tp,[s7+3,s8+2.5,s9+1])*.85,look:[.4,0],headR:Math.sin(tp*1.8)*1.5,smile:.25,mouthO:talkW*Math.max(0,Math.sin(tp*15))*.6,hL:[690,1000],hR:[lerp(910,960,talkW),lerp(1000,800,talkW)],tt:tp});
  const guilty=P(tp,s9+4.1,.3);
  poseChar('cd',{open:.95-blinkAt(tp,[s7+1.5,s8+3,s9+.8])*.85-guilty*.3,look:[-.3,guilty*.6],headR:-guilty*6,headDy:guilty*12,smile:lerp(0,-.8,guilty),brow:-guilty*.6,browUp:guilty*.4,sweat:P(tp,s9+.6,.4),hL:[690,1000],hR:[910,1000],tt:tp});
  const kc=P(t,s7+.1,.35)*(1-P(t,s8-.15,.2));I('kCard').setAttribute('opacity',kc>0?1:0);tr('kCard',`rotate(${lerp(-8,-2,E.outBack(kc))}) scale(${E.outBack(kc)||.001})`);
  popIn('cwSay',P(t,s8+.05,.3)*(1-P(t,s9-.25,.2)),0,0,0);popIn('cwCan',P(t,s8+2.4,.3),330,-60,12);
  popIn('cwTp',P(t,s8+1.25,.25)*(1-P(t,s9-.25,.2)),0,0,0);
  const m=P(t,s9-.1,.3);I('cMeter').setAttribute('opacity',m);
  at('cMbar','width',(lerp(250,640,E.outCubic(P(t,s9+.55,.8)))*E.outCubic(P(t,s9,.3))).toFixed(1));popIn('cMup',P(t,s9+1.2,.25),0,0,0);
  // the gavel: lifts, then slams on "bersalah"
  const hit=s9+4.05,lift=P(t,hit-.5,.35),slm=P(t,hit-.08,.08);const ang=lerp(0,-45,E.outCubic(lift))*(1-slm)+Math.sin(t*60)*4*P(t,hit,.05)*(1-P(t,hit+.25,.1));
  tr('cGav',`translate(640 830) rotate(${ang.toFixed(1)})`);
  slam('cGuilty',hit,t,0,0,0);if(t<hit)I('cGuilty').setAttribute('opacity',0);
}
function renderBrain(t){
  const s10=L[10].a;
  popIn('bc1',P(t,s10+.05,.3),0,0,0);at('bc1','opacity',P(t,s10+.05,.3)>0?1-.6*P(t,s10+3.0,.4):0);at('bq','opacity',P(t,s10+1.0,.3));
  popIn('bc2',P(t,s10+.6,.3),0,0,0);
  flyFrame('bf',t,s10+1.5);tr('bftk',`translate(${(Math.sin(t*1.3)*2).toFixed(1)} 0)`);
  const ny=s10+4.55;slam('bNyata',ny,t,0,0,0);if(t<ny)I('bNyata').setAttribute('opacity',0);
  I('bFlash').style.opacity=Math.max(0,1-Math.abs(t-ny+.02)/.13)*(t>ny-.15?1:0);
  const pz=E.outCubic(P(t,ny,.4));tr('bc2In',`translate(${-300-pz*15} ${-150-pz*8}) scale(${1+pz*.05})`);
}
function renderChat(t){
  const tp=step(t),s11=L[11].a,s12=L[12].a;
  poseChar('chb',{open:.9-blinkAt(tp,[s11+2,s12+1])*.85,look:[0,0],smile:-.3,brow:.6,hL:[880,700],hR:[720,705],tt:tp});
  // typing "macet"
  const ty=P(t,s11+1.3,.5);I('chTyping').setAttribute('opacity',P(t,s11+.2,.2)*(1-P(t,s12-.1,.2)));
  const tx='Maaf Pak, macet.';I('chTypeT').textContent=t<s11+1.8&&t>=s11+1.3?tx.slice(0,Math.round(tx.length*ty)):'Ketik pesan…';
  const mIn=(id,a)=>{const p=E.outBack(P(t,a,.3));I(id).setAttribute('opacity',p>0?1-.55*P(t,s12+2.6,.3):0);I(id).style.transformOrigin='270px 0';I(id).style.transformBox='fill-box'};
  mIn('m1',s11+1.85);drawp('m1x',E.outCubic(P(t,s11+3.27,.2)));I('m1x').style.opacity=1-.55*P(t,s12+2.6,.3);
  mIn('m2',s11+3.75);popIn('m2ok',P(t,s11+4.5,.25),0,0,-6);
  mIn('m3',s12+.2);popIn('m3tp',P(t,s12+1.6,.22),0,0,0);
  const al=P(t,s12+1.55,.15)*(1-P(t,s12+3.2,.2));popIn('chBang',al,0,0,0);
  I('m4').setAttribute('opacity',P(t,s12+2.0,.2)*(1-.55*P(t,s12+2.6,.3)));
}

// ---------------------------------------------------------------- timeline
const SC=[
 {id:'hook',a:0,b:L[5].a-.05,r:renderHook},
 {id:'cafe',a:L[5].a-.4,b:L[7].a,tin:'slide',r:renderCafe},
 {id:'court',a:L[7].a-.3,b:L[10].a,tin:'flash',r:renderCourt},
 {id:'brain',a:L[10].a-.3,b:L[11].a,tin:'slide',r:renderBrain},
 {id:'chat',a:L[11].a-.3,b:TAIL,tin:'flash',r:renderChat},
 {id:'hook',a:TAIL,b:DUR+1,tin:'flash',r:renderHook},
];
const TR=.35;
async function renderFrame(t){
  PEND=[];
  $$('.scene').forEach(e=>e.style.display='none');
  if(t<0){I('bugLogo').style.display='none';const el=I('thumb');el.style.display='block';el.style.transform='';renderThumb(t);I('flashT').style.opacity=0;
    $('#grain').getContext('2d').drawImage(GRAIN[0],0,0);$('#fade').style.opacity=0;renderSubs(t,true);await Promise.all(PEND);return}
  I('bugLogo').style.display='';
  const vis=SC.filter(s=>t>=s.a&&t<s.b);let fl=0;
  SC.forEach((s,i)=>{if(!vis.includes(s))return;const el=I(s.id);el.style.display='block';let x=0,y=0,shade=0;
    if(s.tin==='slide'&&t<s.a+TR){const p=E.inOutCubic(P(t,s.a,TR));x=(1-p)*W}
    const nx=SC[i+1];if(nx&&nx.tin==='slide'&&t>=nx.a){const p=E.inOutCubic(P(t,nx.a,TR));x=-p*W*.29;shade=p*.5}
    if(nx&&nx.tin==='flash'&&t>=nx.a)el.style.display='none';
    el.style.transform=`translate(${x}px,${y}px)`;el.style.zIndex=i+1;$('.shade',el).style.opacity=shade;if(el.style.display==='block')s.r(t)});
  SC.forEach(s=>{if(s.tin==='flash')fl=Math.max(fl,Math.max(0,1-Math.abs(t-s.a-.02)/.14)*(t>s.a-.12?1:0))});
  I('flashT').style.opacity=fl.toFixed(3);
  $('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);
  $('#fade').style.opacity=0;
  let li=0;for(let i=0;i<L.length;i++)if(t>=L[i].a-.02)li=i;const tail=t>=TAIL;
  const z=tail?1:(li%2?1.05:1)*(1+.012*P(t,L[li].a,3));
  vis.forEach(sc=>{const zw=$('.zw',I(sc.id));if(zw)zw.style.transform=`scale(${z.toFixed(4)})`});
  renderSubs(t);await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','600 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();initSubs();await precomputeSubs(renderFrame);await renderFrame(0);return true})();
if(location.hash.startsWith('#play'))window.ready.then(()=>{const t0=performance.now();const loop=()=>{renderFrame(((performance.now()-t0)/1000)%DURATION);requestAnimationFrame(loop)};loop()});
