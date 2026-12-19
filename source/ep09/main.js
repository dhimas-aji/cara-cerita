// ===================== Episode 9: Kedengarannya Bener (rhyme as reason) =====================
const W=1080,H=1920;
const SKIN='#C98B62',SKIN2='#B5754C',INK='#17181A';
const L=window.TL.L.map(([a,b])=>({a,b}));
const DUR=L[12].b-.04;
const TAILA=L[11].a-.3;            // back on the road: "ini bener, atau cuma berima?" then the loop
window.SUB_CFG={hideLines:[0,11],y:()=>1560};
const stage=document.getElementById('stage');
function scene(id,svg,html=''){const d=document.createElement('div');d.className='scene';d.id=id;
  d.innerHTML=`<div class="zw" style="position:absolute;inset:0;transform-origin:540px 960px"><svg class="full" viewBox="0 0 1080 1920">${svg}</svg>${html}</div><div class="shade"></div>`;stage.appendChild(d);return d}
function over(id,html){I(id).insertAdjacentHTML('beforeend',html)}

INCLUDE_RIG
INCLUDE_HELPERS

function popIn(id,p,x,y,rot=0){const s=p<=0?0:E.outBack(clamp(p));I(id).setAttribute('opacity',p>0?1:0);tr(id,`translate(${x} ${y}) rotate(${rot}) scale(${Math.max(.001,s)})`)}
function slam(id,a,t,x,y,rot,dur=.2){const st=P(t,a,dur);I(id).setAttribute('opacity',st>0?1:0);const k=st>0?Math.sin(t*80)*7*(1-P(t,a+.05,.3)):0;
  tr(id,`translate(${(x+k).toFixed(1)} ${y}) rotate(${rot}) scale(${lerp(2.1,1,E.outCubic(st))})`)}
const showFor=(id,p)=>I(id).setAttribute('opacity',clamp(p).toFixed(3));
const cardIn=(id,t,a)=>{const kc=P(t,a,.35);I(id).setAttribute('opacity',kc>0?1:0);tr(id,`rotate(${lerp(-8,-2,E.outBack(kc))}) scale(${E.outBack(kc)||.001})`)};
const md=(t)=>((t%1)+1)%1;

// ---------------------------------------------------------------- text measuring
let MC;const mw=(s,font)=>{MC=MC||document.createElement('canvas').getContext('2d');MC.font=font;return MC.measureText(s).width};
// a line of text with one highlighted word: returns svg; ids: id+'H' (lime box) and id+'U' (red underline on the ending)
function hlLine(id,x,y,pre,kw,post,fs,anchor='middle',col=INK,end=.42){
  const font=`800 ${fs}px Arch`,tw=mw(pre+kw+post,font),x0=anchor==='middle'?x-tw/2:x,x1=x0+mw(pre,font),w=mw(kw,font);
  return `<rect id="${id}H" x="${(x1-6).toFixed(1)}" y="${y-fs*.8}" width="${(w+12).toFixed(1)}" height="${fs*1.06}" rx="8" fill="${LIME}" opacity="0"/>
    <g id="${id}U" opacity="0"><path d="M${(x1+w*end).toFixed(1)},${y+fs*.26} L${(x1+w).toFixed(1)},${y+fs*.26}" stroke="#C43A26" stroke-width="${Math.max(5,fs*.15).toFixed(1)}" stroke-linecap="round"/></g>
    <text x="${x0.toFixed(1)}" y="${y}" font-family="Arch" font-weight="800" font-size="${fs}" fill="${col}">${pre}${kw}${post}</text>`}

// ---------------------------------------------------------------- road geometry + trucks
const VX=490,VY=700;
const depthY=u=>VY+(H-VY)*Math.pow(u,2.2);
const halfW=y=>120+(y-VY)/(H-VY)*780;
const FS=44;
const TRUCKS=[
 {id:'tA',letter:'A',x:258,bak:'#2F8F5B',band:'#E0442B',band2:'#F6D23C',plate:'AB 1209 KC',lines:[['Mau ','untung',','],['jangan ','murung','']]},
 {id:'tB',letter:'B',x:730,bak:'#2F6FB5',band:'#F6D23C',band2:'#E0442B',plate:'L 8817 UJ',lines:[['Mau ','untung',','],['jangan ','sedih','']]},
];
function truck(o,id=o.id){
  let slogan='';
  o.lines.forEach(([pre,kw,post],li)=>{const y=li?-196:-262;slogan+=hlLine(id+'L'+li,0,y,pre,kw,post,FS)});
  const zig=Array.from({length:14},(_,k)=>`${-210+k*30},${k%2?-436:-452}`).join(' ');
  return `<g id="${id}"><ellipse cx="0" cy="6" rx="240" ry="26" fill="rgba(0,0,0,.25)"/><g id="${id}Body">
    <g id="${id}Sel" opacity="0"><rect x="-236" y="-560" width="472" height="580" rx="30" fill="none" stroke="${LIME}" stroke-width="12"/></g>
    <g filter="url(#sticker)">
      <rect x="-200" y="-76" width="80" height="76" rx="16" fill="#1E1F24"/><rect x="120" y="-76" width="80" height="76" rx="16" fill="#1E1F24"/>
      <rect x="-210" y="-478" width="420" height="360" rx="8" fill="${o.bak}"/>
      <rect x="-206" y="-130" width="412" height="36" fill="#2A2C33"/>
      <rect x="-214" y="-100" width="428" height="30" rx="6" fill="#8E949C"/></g>
    <rect x="-210" y="-478" width="420" height="44" fill="${o.band}"/><polyline points="${zig}" fill="none" stroke="${o.band2}" stroke-width="7"/>
    ${[-150,-50,50,150].map(x=>`<rect x="${x-4}" y="-434" width="8" height="300" fill="rgba(0,0,0,.14)"/>`).join('')}
    <g filter="url(#sticker)"><rect x="-188" y="-322" width="376" height="176" rx="10" fill="#FFF3D6"/></g>
    <rect x="-180" y="-314" width="360" height="160" rx="8" fill="none" stroke="${o.band}" stroke-width="5"/>
    ${slogan}
    <rect x="-200" y="-96" width="44" height="22" rx="4" fill="#E0442B"/><rect x="156" y="-96" width="44" height="22" rx="4" fill="#E0442B"/>
    <rect x="-76" y="-98" width="152" height="26" rx="4" fill="#1E1F24"/><text y="-79" text-anchor="middle" font-family="Type" font-weight="700" font-size="20" fill="#F4F1EA" letter-spacing="1">${o.plate}</text>
    <g filter="url(#sticker)"><path d="M-196,-70 L-120,-70 L-124,10 L-192,10Z" fill="#B5352B"/><path d="M196,-70 L120,-70 L124,10 L192,10Z" fill="#B5352B"/></g>
    <text x="-158" y="-14" text-anchor="middle" font-family="ArchBlack" font-size="44" fill="#FFF3D6">${o.letter}</text><text x="158" y="-14" text-anchor="middle" font-family="ArchBlack" font-size="44" fill="#FFF3D6">${o.letter}</text>
    <g transform="translate(0 -536)"><g filter="url(#sticker)"><circle r="46" fill="${LIME}" stroke="${INK}" stroke-width="5"/></g><text y="21" text-anchor="middle" font-family="ArchBlack" font-size="58" fill="${INK}">${o.letter}</text></g>
    <rect x="-176" y="-66" width="34" height="14" rx="7" fill="#3A3C42"/>
    ${[0,1,2,3].map(k=>`<circle id="${id}p${k}" cx="-160" cy="-56" r="16" fill="#CFC9BE" opacity="0"/>`).join('')}
  </g></g>`}
const tree=(id,k)=>`<g id="${id}"><g filter="url(#sticker)"><rect x="-10" y="-120" width="20" height="120" fill="#7A5A3A"/><circle cy="-150" r="70" fill="${['#4F8A4A','#5E9C55','#3F7A42'][k%3]}"/></g></g>`;
const SKYDEFS=`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FC6D9"/><stop offset="1" stop-color="#F6DDB0"/></linearGradient></defs>`;

// ---------------------------------------------------------------- build
function build(){
  const PAPER=makePaper(W,H,'#EDE4D2',73);makeGrain();
  // ===== the road (hook + ending) =====
  scene('road',`${SKYDEFS}<rect width="1080" height="${VY+4}" fill="url(#sky)"/>
    <circle cx="820" cy="560" r="70" fill="#FFE7A3" opacity=".9"/>
    ${[[160,470,1],[600,420,.8],[930,500,.7]].map(([x,y,s],k)=>`<g id="cl${k}" transform="translate(${x} ${y}) scale(${s})"><g filter="url(#sticker)" fill="#FFFDF7"><ellipse rx="90" ry="30"/><ellipse cx="-40" cy="-16" rx="44" ry="30"/><ellipse cx="30" cy="-24" rx="52" ry="36"/></g></g>`).join('')}
    <path d="M0,${VY} C120,640 220,660 330,${VY-30} C430,620 560,650 640,${VY-20} C760,630 900,650 1080,${VY-10} L1080,${VY+4} L0,${VY+4}Z" fill="#7FA36E"/>
    <rect y="${VY}" width="1080" height="${H-VY}" fill="#9DBB7A"/>
    <path d="M${VX-120},${VY} L${VX+120},${VY} L${VX+900},${H} L${VX-900},${H}Z" fill="#5E6168"/>
    <path d="M${VX-120},${VY} L${VX-900},${H}" stroke="#F4F1EA" stroke-width="10"/><path d="M${VX+120},${VY} L${VX+900},${H}" stroke="#F4F1EA" stroke-width="10"/>
    ${Array.from({length:12},(_,k)=>`<path id="ds${k}" d="M0,0" fill="#F4F1EA"/>`).join('')}
    <g id="trees">${Array.from({length:10},(_,k)=>tree('tr'+k,k)).join('')}</g>
    <g id="trucksG">${TRUCKS.map(o=>`<g id="${o.id}T">${truck(o)}</g>`).join('')}</g>
    <g id="votes">${Array.from({length:14},(_,k)=>{const Q=mulberry(k*17+3);return `<g transform="translate(${(110+Q()*340).toFixed(0)} ${(700+Q()*70).toFixed(0)}) rotate(${(Q()*30-15).toFixed(0)})"><g id="vt${k}" opacity="0"><g filter="url(#sticker)"><circle r="30" fill="${LIME}"/></g><path d="M-13,1 L-4,10 L13,-9" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`}).join('')}</g>
    <g transform="translate(492 1040)"><g id="eqG" opacity="0"><g filter="url(#sticker)"><circle r="40" fill="#FFFDF7"/></g><text y="20" text-anchor="middle" font-family="ArchBlack" font-size="60" fill="${INK}">=</text></g></g>
    ${[1,2,3].map(n=>`<g transform="translate(492 620)"><g id="cd${n}" opacity="0"><g filter="url(#sticker)"><circle r="70" fill="${n===3?'#E0442B':LIME}"/></g><text y="33" text-anchor="middle" font-family="ArchBlack" font-size="92" fill="${n===3?'#FFF3D6':INK}">${n}</text></g></g>`).join('')}
    <g transform="translate(490 1430) rotate(-5)">${stamp('samaSt','SAMA PERSIS',"#C43A26",640,84)}</g>
    <g transform="translate(300 640) rotate(-5)">${sticker('rhTag','BERIMA',LIME,INK,280,52)}</g>`);
  over('road',capBlock('qCap',[words('Truk mana yang'),mark('lebih bener?')],'left:70px;top:250px;font-size:92px'));
  over('road',capBlock('endCap',[words('Ini bener,'),mark('atau cuma berima?')],'left:70px;top:250px;font-size:92px;display:none'));

  // ===== the study (and the good news) =====
  scene('study',`<rect width="1080" height="1920" fill="#E4E9E1"/>
    <g transform="translate(490 330)">${card('stCard','McGlone &amp; Tofighbakhsh','Psychological Science, 2000',700)}</g>
    ${[['q1',560,'Woes unite ','foes','.','berima'],['q2',800,'Woes unite ','enemies','.','biasa']].map(([id,y,pre,kw,post,tag])=>`<g transform="translate(490 ${y})"><g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="-400" y="-90" width="800" height="180" rx="16" fill="#FBF6EA"/></g>
      ${hlLine(id+'t',0,-2,pre,kw,post,64)}<text y="54" text-anchor="middle" font-family="Int" font-weight="600" font-size="28" fill="#7A7163">"Kesusahan menyatukan musuh."</text></g>
      <g transform="translate(330 -92) rotate(5)">${sticker(id+'Tag',tag.toUpperCase(),tag==='berima'?LIME:'#D8D2C6',INK,200,30)}</g></g>`).join('')}
    <text id="stAkT" x="90" y="1010" font-family="Arch" font-weight="800" font-size="44" fill="${INK}" opacity="0">Seberapa akurat?</text>
    ${[['b1',1090,'Berima',LIME],['b2',1200,'Biasa','#D8D2C6']].map(([id,y,lab,col])=>`<g id="${id}G" opacity="0" transform="translate(0 ${y})"><text x="90" y="14" font-family="Int" font-weight="700" font-size="38" fill="${INK}">${lab}</text>
      <rect x="300" y="-34" width="580" height="68" rx="10" fill="rgba(23,24,26,.08)"/><g filter="url(#sticker)"><rect id="${id}" x="300" y="-34" width="1" height="68" rx="10" fill="${col}"/></g></g>`).join('')}
    <g transform="translate(905 1090)">${CHECK('stOk',.8)}</g>
    <g transform="translate(700 1370) rotate(4)"><g id="note" opacity="0"><g filter="url(#sticker)"><rect x="-190" y="-90" width="380" height="180" fill="#FFE07A"/></g>
      <text y="-22" text-anchor="middle" font-family="Hand" font-weight="700" font-size="40" fill="${INK}">Pisahin:</text><text y="30" text-anchor="middle" font-family="Hand" font-weight="700" font-size="36" fill="${INK}">enak didengar ≠ bener</text></g></g>
    <g transform="translate(330 1360) rotate(-6)">${stamp('hilang','HILANG',"#C43A26",360,78)}</g>`,
    `<div class="abs" id="stCm" style="left:110px;top:1290px;width:720px;padding:22px 30px;background:#FFFDF7;border-radius:20px;box-shadow:0 10px 26px rgba(0,0,0,.25);font:700 40px/1.2 Int;color:${INK};opacity:0">Tadi kamu pilih truk A? <span style="background:${LIME};padding:0 8px">Jujur di komen!</span></div>`);

  // ===== the brain: smooth road vs bumpy road =====
  const rocks=Array.from({length:22},(_,k)=>{const Q=mulberry(k*29+5);const u=Q(),y=600+u*u*900,x=lerp(520,560+680*u*u,Q());return `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(4+u*16).toFixed(0)}" ry="${(3+u*9).toFixed(0)}" fill="#8A6A44"/>`}).join('');
  scene('brain',`${SKYDEFS}<rect width="1080" height="1920" fill="#9DBB7A"/><rect width="1080" height="600" fill="url(#sky)"/>
    <path d="M462,590 L480,590 L440,1920 L-260,1920Z" fill="#5E6168"/>
    <path d="M500,590 L518,590 L1260,1920 L560,1920Z" fill="#B48A5A"/>${rocks}
    ${Array.from({length:9},(_,k)=>`<path id="bd${k}" d="M0,0" fill="#F4F1EA"/>`).join('')}
    <g transform="translate(490 440)"><g id="brainG"><g filter="url(#sticker)"><path d="M-150,30 C-180,-40 -130,-120 -60,-120 C-30,-160 40,-160 70,-120 C140,-120 185,-50 160,20 C190,70 140,130 80,120 C40,160 -40,160 -70,120 C-140,130 -190,80 -150,30Z" fill="#F2A7B5"/></g>
      <path d="M-100,-40 C-70,-70 -30,-50 -40,-10 M20,-90 C10,-50 50,-30 80,-50 M-60,60 C-20,40 10,80 50,60 M90,10 C110,40 100,70 70,80 M-130,20 C-110,0 -90,20 -100,40" stroke="#C9788A" stroke-width="7" fill="none" stroke-linecap="round"/></g></g>
    <g id="mA">${truck(TRUCKS[0],'mtA')}</g><g id="mB">${truck(TRUCKS[1],'mtB')}</g>
    <g transform="translate(250 760) rotate(-4)">${sticker('lbA','ENAK DIUCAPIN',LIME,INK,380,38)}</g>
    <g transform="translate(760 760) rotate(4)">${sticker('lbB','RIBET',"#E8C9A0",INK,200,38)}</g>
    <g transform="translate(490 660) rotate(-3)">${sticker('brOk','KERASA BENER ✓',LIME,INK,400,40)}</g>`);

  // ===== the courtroom =====
  const juror=(k)=>{const x=150+(k%6)*76,y=1190+Math.floor(k/6)*110;return `<g transform="translate(${x} ${y})"><g filter="url(#sticker)"><circle cy="-34" r="26" fill="${['#C98B62','#B97A52','#D19A70','#C68E66'][k%4]}"/><path d="M-36,30 C-36,-4 36,-4 36,30Z" fill="${['#2F7F86','#D9653B','#8E5BB5','#5E8C6A','#E0B04A','#3F6FB5'][k%6]}"/></g><g id="jc${k}" opacity="0"><circle cx="22" cy="-62" r="15" fill="${LIME}" stroke="${INK}" stroke-width="3"/><path d="M14,-62 L20,-56 L30,-68" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`};
  scene('court',`<rect width="1080" height="1920" fill="#E9DCC6"/><rect y="1080" width="1080" height="840" fill="#B98A5E"/>
    ${[0,1,2,3,4,5].map(k=>`<rect x="${80+k*170}" y="430" width="14" height="650" fill="#D7C6A8"/>`).join('')}
    <g transform="translate(490 330)">${card('ctCard','Sidang O.J. Simpson','Los Angeles, 1995',640)}</g>
    <g transform="translate(490 700)"><g id="quote" opacity="0"><g filter="url(#sticker)"><rect x="-410" y="-130" width="820" height="260" rx="22" fill="#FFFDF7"/></g><path d="M-120,128 L-160,190 L-60,128Z" fill="#FFFDF7"/>
      ${hlLine('qa',0,-22,'"If it doesn\'t ','fit',',',62,'middle',INK,0)}${hlLine('qb',0,62,'you must ac','quit','."',62,'middle',INK,0)}</g></g>
    <g filter="url(#sticker)"><rect x="100" y="1110" width="470" height="300" rx="12" fill="#8A5E3A"/></g>
    <text x="335" y="1150" text-anchor="middle" font-family="Type" font-weight="700" font-size="26" fill="#F1E2C6" letter-spacing="3">JURI</text>
    ${Array.from({length:12},(_,k)=>juror(k)).join('')}
    <g transform="translate(790 1180)"><g id="glove" opacity="0">
      <g filter="url(#sticker)"><path d="M-40,140 L-40,10 C-40,-10 -30,-20 -20,-20 L-20,-120 C-20,-140 0,-140 0,-120 L0,-30 L10,-130 C10,-150 30,-150 30,-130 L28,-30 L40,-110 C40,-128 60,-128 60,-110 L54,-10 L70,-70 C74,-86 92,-84 90,-66 L70,40 C66,90 50,140 50,140Z" fill="#C98B62"/></g>
      <g id="gloveG"><g filter="url(#sticker)"><path d="M-52,150 L-52,60 C-52,40 -40,30 -26,30 L-26,-30 C-26,-46 -6,-46 -6,-30 L-4,20 L4,-40 C4,-56 24,-56 24,-40 L22,20 L34,-24 C36,-40 56,-38 54,-22 L48,40 L62,10 C66,-4 84,-2 82,14 L64,90 C60,120 56,150 56,150Z" fill="#3A2A22"/></g>
        <path d="M-52,128 L56,128" stroke="#5A4232" stroke-width="8"/></g></g></g>
    <g transform="translate(790 1000) rotate(-8)">${sticker('ngMuat','NGGAK MUAT',"#E0442B",'#FFF3D6',300,36)}</g>
    <g transform="translate(490 1450) rotate(-5)">${stamp('bebas','BEBAS',"#2F8F5B",380,96)}</g>`);

  // ===== everyday rhymes, then the online shop =====
  scene('daily',`<rect width="1080" height="1920" fill="#F1E2D8"/>
    <g id="dItems">
    <g transform="translate(490 520)"><g id="dSlogan" opacity="0"><g filter="url(#sticker)"><rect x="-400" y="-80" width="800" height="160" rx="10" fill="#E0442B"/></g>
      <text x="-370" y="-42" font-family="Type" font-weight="700" font-size="24" fill="#FFE3D6" letter-spacing="3">SLOGAN</text>${hlLine('ds1',0,36,'Lebih cepat, lebih ','hemat','!',58,'middle','#FFF3D6')}</g></g>
    <g transform="translate(490 800)"><g id="dPantun" opacity="0"><g filter="url(#sticker)"><rect x="-400" y="-100" width="800" height="200" rx="16" fill="#FFF3D6"/></g>
      <text x="-370" y="-62" font-family="Type" font-weight="700" font-size="24" fill="#8C7A5A" letter-spacing="3">PANTUN</text>${hlLine('dp1',0,-4,'Jalan-jalan ke kota ','Paris',',',46,'middle',INK,.4)}${hlLine('dp2',0,62,'lihat rumah ber','baris-baris','.',46,'middle',INK,.8)}</g></g>
    <g transform="translate(490 1110)"><g id="dTruk" opacity="0"><g filter="url(#sticker)"><rect x="-400" y="-110" width="800" height="220" rx="10" fill="#2F8F5B"/></g><rect x="-400" y="-110" width="800" height="40" fill="#F6D23C"/>
      <g filter="url(#sticker)"><rect x="-300" y="-54" width="600" height="140" rx="10" fill="#FFF3D6"/></g>
      <text x="-370" y="-82" font-family="Type" font-weight="700" font-size="24" fill="#2A2C33" letter-spacing="3">BELAKANG TRUK</text>${hlLine('dt1',0,2,'Pulang ','malu',',',52,'middle',INK,.6)}${hlLine('dt2',0,66,'tak pulang ','rindu','.',52,'middle',INK,.6)}</g></g>
    </g>
    <g transform="translate(490 900)"><g id="phone" opacity="0"><g filter="url(#sticker)"><rect x="-300" y="-460" width="600" height="920" rx="56" fill="#1E1F24"/></g><rect x="-276" y="-436" width="552" height="872" rx="40" fill="#FBF8F2"/>
      <rect x="-276" y="-436" width="552" height="96" rx="40" fill="#E86A5A"/><rect x="-276" y="-380" width="552" height="40" fill="#E86A5A"/>
      <text x="-240" y="-372" font-family="Arch" font-weight="800" font-size="34" fill="#FFF3D6">Toko Sepatu Kece</text>
      <rect x="-240" y="-310" width="480" height="300" rx="18" fill="#EDE6D8"/><g transform="translate(0 -160)">${SNEAKER(2.2)}</g>
      <text x="-240" y="40" font-family="Int" font-weight="700" font-size="30" fill="#7A7163">Rp249.000 · Gratis ongkir</text>
      <g id="capA" opacity="0">${hlLine('pa',-240,130,'Pesan sekarang, besok ','datang','!',38,'start',INK,.45)}</g>
      <g id="capB" opacity="0">${hlLine('pb',-240,230,'Pesan sekarang, besok ','sampai','.',38,'start','#9A9286',.0)}<path d="M-246,218 L200,218" stroke="#9A9286" stroke-width="5"/></g></g></g>
    <g transform="translate(640 1240) rotate(-4)">${sticker('nempel','NEMPEL ✓',LIME,INK,250,38)}</g>`);

  const ov=document.createElement('div');ov.id='paperOv';ov.style.backgroundImage=`url(${PAPER})`;stage.appendChild(ov);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  const v=document.createElement('div');v.id='vig';stage.appendChild(v);
  const f=document.createElement('div');f.id='fade';stage.appendChild(f);
  const fl=document.createElement('div');fl.id='flashT';fl.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;z-index:700;pointer-events:none';stage.appendChild(fl);
  const bg=document.createElement('div');bg.innerHTML=logoBadge('bugLogo',884,236,74);stage.appendChild(bg.firstElementChild);I('bugLogo').style.zIndex=800;
  over('road',capBlock('thCap',[words('Truk mana yang'),mark('lebih bener?')],'left:70px;top:250px;font-size:92px;display:none'));
}

// ---------------------------------------------------------------- renderers
function puffs(id,t,k){for(let p=0;p<4;p++){const ph=md(t*1.6+p/4+k*.13);at(id+'p'+p,'cx',(-160-ph*40).toFixed(1));at(id+'p'+p,'cy',(-56+ph*30).toFixed(1));at(id+'p'+p,'r',(14+ph*34).toFixed(1));I(id+'p'+p).setAttribute('opacity',((1-ph)*.55).toFixed(3))}}
function renderRoad(t){
  // in the ending the hook "resets" to its frame-0 state, so the loop is seamless
  const tail=t>=TAILA,ts=tail?t-DUR:t;
  const a1=L[1].a,a2=L[2].a,a3=L[3].a,SPEED=.55;
  for(let k=0;k<12;k++){const u0=md((k/12)+ts*SPEED*.5),u1=Math.min(1,u0+.035);const y0=depthY(u0),y1=depthY(u1);const w0=halfW(y0)*.018,w1=halfW(y1)*.018;
    at('ds'+k,'d',`M${(VX-w0).toFixed(1)},${y0.toFixed(1)} L${(VX+w0).toFixed(1)},${y0.toFixed(1)} L${(VX+w1).toFixed(1)},${y1.toFixed(1)} L${(VX-w1).toFixed(1)},${y1.toFixed(1)}Z`)}
  const tO=[];for(let k=0;k<10;k++){const side=k%2?1:-1;const u=md((k/10)+ts*SPEED*.5+.03);const y=depthY(u),s=.12+u*1.6;
    tr('tr'+k,`translate(${(VX+side*(halfW(y)+60*s+20)).toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})`);I('tr'+k).setAttribute('opacity',u<.02?u/.02:1);tO.push([u,'tr'+k])}
  tO.sort((a,b)=>a[0]-b[0]).forEach(([,id])=>I('trees').appendChild(I(id)));
  [0,1,2].forEach(k=>tr('cl'+k,`translate(${([160,600,930][k]+md((ts*6+k*40)/60)*60-30).toFixed(1)} ${[470,420,500][k]}) scale(${[1,.8,.7][k]})`));
  const aheadA=P(ts,a1+.85,.4)*(1-P(ts,a1+1.63,.4))+P(ts,a2+.1,.5)*(1-P(ts,a2+2.0,.5));
  const aheadB=P(ts,a1+1.63,.4)*(1-P(ts,L[1].b+.35,.4));
  TRUCKS.forEach((o,k)=>{const ah=k?aheadB:aheadA,s=1-.14*ah,y=1350-90*ah,x=o.x+(VX-o.x)*.12*ah;const bob=Math.sin(ts*11+k*2)*3+Math.sin(ts*23+k)*1.2;
    tr(o.id+'T',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})`);tr(o.id+'Body',`translate(0 ${bob.toFixed(1)})`);puffs(o.id,ts,k)});
  (aheadA>aheadB?['tA','tB']:['tB','tA']).forEach(id=>I('trucksG').appendChild(I(id+'T')));
  const c=I('qCap');c.style.display=tail?'none':'block';reveal(c,ts,0,.06,.45);hlp(c,E.outCubic(P(ts,.9,.4)));
  const ec=I('endCap');ec.style.display=tail?'block':'none';if(tail){reveal(ec,t,L[11].a+.1,.07,.5);hlp(ec,E.outCubic(P(t,L[11].a+4.2,.4)));ec.style.opacity=1-P(t,DUR-.45,.3)}
  [[1,a1+.85],[2,a1+1.63],[3,L[1].b+.35]].forEach(([n,a])=>popIn('cd'+n,P(ts,a,.22)*(1-P(ts,a+.72,.12)),0,0,0));
  let sel=-1;if(ts>=a1+.85&&ts<a1+1.63)sel=0;else if(ts>=a1+1.63&&ts<L[1].b+.35)sel=1;if(ts>=a2&&ts<a2+1.8)sel=0;
  TRUCKS.forEach((o,k)=>I(o.id+'Sel').setAttribute('opacity',sel===k?1:0));
  for(let k=0;k<14;k++)popIn('vt'+k,P(ts,a2+.15+k*.07,.22)*(1-P(ts,a2+1.8,.2)),0,0,0);
  const hw=P(ts,a2+2.0,.3),rh=P(ts,a3+1.3,.3);
  at('tAL1H','opacity',Math.max(hw,rh).toFixed(3));at('tBL1H','opacity',(hw*(1-rh)).toFixed(3));at('tAL0H','opacity',rh.toFixed(3));
  ['tAL0U','tAL1U'].forEach(id=>I(id).setAttribute('opacity',rh));
  popIn('eqG',hw*(1-P(ts,a3-.1,.2)),0,0,0);
  slam('samaSt',a2+2.98,ts,0,0,-5);if(ts<a2+2.98)I('samaSt').setAttribute('opacity',0);else if(ts>a3-.1)I('samaSt').setAttribute('opacity',1-P(ts,a3-.1,.2));
  I('tBT').setAttribute('opacity',(1-.5*rh).toFixed(3));
  popIn('rhTag',P(ts,a3+1.9,.3),0,0,0);
}
function bar(id,v){at(id,'width',Math.max(1,580*v).toFixed(1))}
function renderStudy(t){
  const s4=L[4].a,s10=L[10].a;
  cardIn('stCard',t,s4+.15);
  popIn('q1',P(t,s4+1.44,.3),0,0,0);popIn('q2',P(t,s4+1.7,.3),0,0,0);
  popIn('q1Tag',P(t,s4+2.65,.25),0,0,0);popIn('q2Tag',P(t,s4+3.7,.25),0,0,0);
  at('q1tH','opacity',P(t,s4+2.65,.25).toFixed(3));I('q1tU').setAttribute('opacity',P(t,s4+2.65,.25));
  const bs=P(t,s4+4.4,.3);showFor('stAkT',bs);showFor('b1G',bs);showFor('b2G',bs);
  const g=a=>E.outCubic(P(t,a,.7));
  let v1=.8*g(s4+4.55),v2=.58*g(s4+4.55);
  const eq=E.inOutCubic(P(t,s10+4.57,.6));v1=lerp(v1,.62,eq);bar('b1',v1);bar('b2',v2+(.62-.58)*eq);
  popIn('stOk',P(t,s4+5.3,.25)*(1-P(t,s10+4.4,.2)),0,0,0);
  popIn('note',P(t,s10+.97,.3),0,0,4);
  slam('hilang',s10+4.6,t,0,0,-6);if(t<s10+4.6)I('hilang').setAttribute('opacity',0);
  const cm=P(t,s4+.4,.3)*(1-P(t,s4+4.2,.25))*(t<s10?1:0);I('stCm').style.opacity=cm;I('stCm').style.transform=`scale(${lerp(.85,1,E.outBack(cm))})`;
}
function renderBrain(t){
  const s5=L[5].a,lt=t-s5;
  for(let k=0;k<9;k++){const u0=md(k/9+lt*.45),u1=Math.min(1,u0+.05);const y0=590+1330*u0*u0,y1=590+1330*u1*u1;const x0=lerp(471,100,u0*u0),x1=lerp(471,100,u1*u1);const w0=2+u0*u0*14,w1=2+u1*u1*14;
    at('bd'+k,'d',`M${(x0-w0).toFixed(1)},${y0.toFixed(1)} L${(x0+w0).toFixed(1)},${y0.toFixed(1)} L${(x1+w1).toFixed(1)},${y1.toFixed(1)} L${(x1-w1).toFixed(1)},${y1.toFixed(1)}Z`)}
  // A: smooth and quick up the asphalt; B: slow and bouncing on the dirt
  const runA=lt<3.4?E.inOutCubic(clamp((lt-.45)/1.9)):E.inOutCubic(clamp((lt-3.6)/1.9)),uA=1-runA,uB=1-clamp((lt-.45)/40);
  const pA=[lerp(470,190,uA*uA),590+1330*uA*uA*.62],sA=.1+uA*uA*.72;
  const jit=Math.sin(lt*26)*6*uB+Math.sin(lt*17)*4*uB;
  const pB=[lerp(510,790,uB*uB)+jit*.6,590+1330*uB*uB*.62+Math.abs(jit)],sB=.1+uB*uB*.72;
  tr('mA',`translate(${pA[0].toFixed(1)} ${pA[1].toFixed(1)}) scale(${sA.toFixed(3)})`);tr('mB',`translate(${pB[0].toFixed(1)} ${pB[1].toFixed(1)}) scale(${sB.toFixed(3)}) rotate(${(jit*.8).toFixed(1)})`);
  I('mA').setAttribute('opacity',Math.min(1,uA*6).toFixed(3));puffs('mtA',lt,0);puffs('mtB',lt,1);['mtA','mtB'].forEach(id=>I(id+'Sel').setAttribute('opacity',0));
  popIn('lbA',P(t,s5+.6,.3),0,0,0);popIn('lbB',P(t,s5+1.75,.3),0,0,0);
  const ok=P(t,s5+5.0,.3);popIn('brOk',ok,0,0,0);tr('brainG',`scale(${(1+.06*Math.sin(Math.PI*P(t,s5+5.0,.4))).toFixed(3)})`);
}
function renderCourt(t){
  const s6=L[6].a,s7=L[7].a;
  cardIn('ctCard',t,s6+.1);
  popIn('quote',P(t,s6+3.3,.3),0,0,0);
  const r1=P(t,s6+3.6,.2),r2=P(t,s6+4.75,.2);at('qaH','opacity',r1.toFixed(3));at('qbH','opacity',r2.toFixed(3));
  I('qaU').setAttribute('opacity',0);I('qbU').setAttribute('opacity',0);
  const gl=P(t,s7,.3);popIn('glove',gl,0,0,0);
  const push=Math.sin(Math.max(0,t-s7-.3)*9)*10*(t<s7+2.1?1:0);tr('gloveG',`translate(0 ${(-40+push).toFixed(1)})`);
  popIn('ngMuat',P(t,s7+.9,.25)*(1-P(t,s7+3.2,.2)),0,0,-8);
  for(let k=0;k<12;k++)popIn('jc'+k,P(t,s7+2.39+k*.05,.2),0,0,0);
  slam('bebas',s7+3.38,t,0,0,-5);if(t<s7+3.38)I('bebas').setAttribute('opacity',0);
}
function renderDaily(t){
  const s8=L[8].a,s9=L[9].a;
  popIn('dSlogan',P(t,s8+.5,.3),0,0,-1);popIn('dPantun',P(t,s8+1.5,.3),0,0,1);popIn('dTruk',P(t,s8+2.6,.3),0,0,-1);
  const rh=P(t,s8+3.98,.3);['ds1','dp1','dp2','dt1','dt2'].forEach(id=>{at(id+'H','opacity',rh.toFixed(3));I(id+'U').setAttribute('opacity',rh)});
  const out=E.inOutCubic(P(t,s9-.15,.4));tr('dItems',`translate(${(-out*1000).toFixed(0)} 0)`);
  popIn('phone',P(t,s9+.1,.35),0,0,0);
  const ca=P(t,s9+1.33,.25);showFor('capA',ca);at('paH','opacity',P(t,s9+2.3,.25).toFixed(3));I('paU').setAttribute('opacity',P(t,s9+2.3,.25));
  showFor('capB',P(t,s9+4.0,.25));at('pbH','opacity',0);I('pbU').setAttribute('opacity',0);
  popIn('nempel',P(t,s9+3.3,.25),0,0,6);
}

// ---------------------------------------------------------------- timeline
const SC=[
 {id:'road',a:0,b:L[4].a,r:renderRoad},
 {id:'study',a:L[4].a-.35,b:L[5].a,tin:'slide',r:renderStudy},
 {id:'brain',a:L[5].a-.35,b:L[6].a,tin:'slide',r:renderBrain},
 {id:'court',a:L[6].a-.35,b:L[8].a,tin:'slide',r:renderCourt},
 {id:'daily',a:L[8].a-.35,b:L[10].a,tin:'slide',r:renderDaily},
 {id:'study',a:L[10].a-.1,b:TAILA,tin:'flash',r:renderStudy},
 {id:'road',a:TAILA,b:DUR+1,tin:'flash',r:renderRoad},
];
const TR=.35;
async function renderFrame(t){
  PEND=[];
  $$('.scene').forEach(e=>e.style.display='none');
  const cover=t<0;if(cover)t=L[1].a;
  I('bugLogo').style.display=cover?'none':'';
  const vis=SC.filter(s=>t>=s.a&&t<s.b);let fl=0;
  SC.forEach((s,i)=>{if(!vis.includes(s))return;const el=I(s.id);el.style.display='block';let x=0,shade=0;
    if(s.tin==='slide'&&t<s.a+TR){const p=E.inOutCubic(P(t,s.a,TR));x=(1-p)*W}
    const nx=SC[i+1];if(nx&&nx.tin==='slide'&&t>=nx.a){const p=E.inOutCubic(P(t,nx.a,TR));x=-p*W*.29;shade=p*.5}
    if(nx&&nx.tin==='flash'&&t>=nx.a&&nx.id!==s.id)el.style.display='none';
    el.style.transform=`translate(${x}px,0px)`;el.style.zIndex=i+1;$('.shade',el).style.opacity=shade;if(el.style.display==='block')s.r(t)});
  ['road','study'].forEach(id=>{const sv=vis.filter(s=>s.id===id);if(sv.length){I(id).style.display='block';sv[sv.length-1].r(t)}});
  SC.forEach(s=>{if(s.tin==='flash')fl=Math.max(fl,Math.max(0,1-Math.abs(t-s.a-.02)/.14)*(t>s.a-.12?1:0))});
  I('flashT').style.opacity=cover?0:fl.toFixed(3);
  $('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);
  $('#fade').style.opacity=0;
  let li=0;for(let i=0;i<L.length;i++)if(t>=L[i].a-.02)li=i;
  const z=cover||t<L[2].a||t>=TAILA?1:(li%2?1.05:1)*(1+.012*P(t,L[li].a,3));
  vis.forEach(sc=>{const zw=$('.zw',I(sc.id));if(zw)zw.style.transform=`scale(${z.toFixed(4)})`});
  renderSubs(cover?-1:t,cover);await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','600 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();initSubs();await precomputeSubs(renderFrame);await renderFrame(0);return true})();
