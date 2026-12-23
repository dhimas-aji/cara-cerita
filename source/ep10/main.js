// ===================== Episode 10: Jangan (ironic process) =====================
const W=1080,H=1920;
const SKIN='#C98B62',SKIN2='#B5754C',INK='#17181A';
const L=window.TL.L.map(([a,b])=>({a,b}));
const CLIP=window.CLIP_END||0;                 // >0: render only the hook test
const DUR=CLIP||L[14].b-.04;
window.SUB_CFG={hideLines:[],y:()=>1560};
const stage=document.getElementById('stage');
function scene(id,svg,html=''){const d=document.createElement('div');d.className='scene';d.id=id;
  d.innerHTML=`<div class="zw" style="position:absolute;inset:0;transform-origin:540px 960px"><svg class="full" viewBox="0 0 1080 1920">${svg}</svg>${html}</div><div class="shade"></div>`;stage.appendChild(d);return d}
function over(id,html){I(id).insertAdjacentHTML('beforeend',html)}

INCLUDE_RIG
INCLUDE_HELPERS
function person(pre,o){
  const pants=o.pants||'#3A3D48',shoe=o.shoe||'#22242A';
  return `<g id="${pre}W"><g filter="url(#sticker)">${['L','R'].map((s,k)=>`<g id="${pre}leg${s}"><rect x="${k?804:746}" y="950" width="50" height="280" rx="18" fill="${pants}"/><ellipse cx="${k?842:758}" cy="1240" rx="38" ry="20" fill="${shoe}"/></g>`).join('')}</g>${makeChar(pre,o)}</g>`}

function popIn(id,p,x,y,rot=0){const s=p<=0?0:E.outBack(clamp(p));I(id).setAttribute('opacity',p>0?1:0);tr(id,`translate(${x} ${y}) rotate(${rot}) scale(${Math.max(.001,s)})`)}
function slam(id,a,t,x,y,rot,dur=.2){const st=P(t,a,dur);I(id).setAttribute('opacity',st>0?1:0);const k=st>0?Math.sin(t*80)*7*(1-P(t,a+.05,.3)):0;
  tr(id,`translate(${(x+k).toFixed(1)} ${y}) rotate(${rot}) scale(${lerp(2.1,1,E.outCubic(st))})`)}
const showFor=(id,p)=>I(id).setAttribute('opacity',clamp(p).toFixed(3));
const md=(t)=>((t%1)+1)%1;

let MC;const mw=(s,font)=>{MC=MC||document.createElement('canvas').getContext('2d');MC.font=font;return MC.measureText(s).width};
// a line of text with one highlighted word: returns svg; ids: id+'H' (lime box) and id+'U' (red underline on the ending)
function hlLine(id,x,y,pre,kw,post,fs,anchor='middle',col=INK,end=.42){
  const font=`800 ${fs}px Arch`,tw=mw(pre+kw+post,font),x0=anchor==='middle'?x-tw/2:x,x1=x0+mw(pre,font),w=mw(kw,font);
  return `<rect id="${id}H" x="${(x1-6).toFixed(1)}" y="${y-fs*.8}" width="${(w+12).toFixed(1)}" height="${fs*1.06}" rx="8" fill="${LIME}" opacity="0"/>
    <g id="${id}U" opacity="0"><path d="M${(x1+w*end).toFixed(1)},${y+fs*.26} L${(x1+w).toFixed(1)},${y+fs*.26}" stroke="#C43A26" stroke-width="${Math.max(5,fs*.15).toFixed(1)}" stroke-linecap="round"/></g>
    <text x="${x0.toFixed(1)}" y="${y}" font-family="Arch" font-weight="800" font-size="${fs}" fill="${col}">${pre}${kw}${post}</text>`}
const SBALL=(id)=>`<g id="${id}"><g filter="url(#sticker)"><circle r="24" fill="#FBFAF6"/></g>
  <path d="M0,-8 L7.6,-2.5 L4.7,6.5 L-4.7,6.5 L-7.6,-2.5Z" fill="${INK}"/>
  <path d="M0,-8 L0,-17 M7.6,-2.5 L16,-5.5 M4.7,6.5 L10,14 M-4.7,6.5 L-10,14 M-7.6,-2.5 L-16,-5.5" stroke="${INK}" stroke-width="1.6"/>
  <path d="M-6,-23 L6,-23 L4,-17 L-4,-17Z M23,-4 L19,7 L15,-1 L16,-6Z M-23,-4 L-19,7 L-15,-1 L-16,-6Z M8,21 L14,16 L9,13Z M-8,21 L-14,16 L-9,13Z" fill="${INK}"/></g>`;
function pitchSVG(pre){
  const stripes=Array.from({length:8},(_,k)=>`<rect y="${620+k*170}" width="1080" height="85" fill="rgba(255,255,255,.06)"/>`).join('');
  const crowd=Array.from({length:90},(_,k)=>{const Q=mulberry(k*13+7);return `<circle cx="${(Q()*1100-10).toFixed(0)}" cy="${(540+Q()*70).toFixed(0)}" r="${(14+Q()*8).toFixed(0)}" fill="${['#3B4A6B','#52406B','#6B4A3B','#2F5B5B','#E0442B','#F6D23C'][k%6]}" opacity=".85"/>`}).join('');
  const net=[...Array.from({length:13},(_,k)=>`<path d="M${GX0+20+k*58},${GY0+20} L${GX0+20+k*58},${GY1-10}" />`),...Array.from({length:6},(_,k)=>`<path d="M${GX0+20},${GY0+20+k*58} L${GX1-20},${GY0+20+k*58}"/>`)].join('');
  return `<rect width="1080" height="1920" fill="#4F8F4A"/><rect width="1080" height="625" fill="#232A44"/><rect y="515" width="1080" height="110" fill="#2E3757"/>${crowd}<rect y="600" width="1080" height="24" fill="#E8E2D2"/>${stripes}
    <path d="M60,${GY1+6} L1020,${GY1+6}" stroke="#F4F1EA" stroke-width="8"/><path d="M40,${GY1+6} L40,1280 L1040,1280 L1040,${GY1+6}" stroke="#F4F1EA" stroke-width="8" fill="none"/>
    <g stroke="rgba(244,241,234,.45)" stroke-width="3" fill="none">${net}</g>
    <g filter="url(#sticker)"><rect x="${GX0-14}" y="${GY0-14}" width="${GX1-GX0+28}" height="22" fill="#FBFAF6"/><rect x="${GX0-14}" y="${GY0-14}" width="22" height="${GY1-GY0+18}" fill="#FBFAF6"/><rect x="${GX1-8}" y="${GY0-14}" width="22" height="${GY1-GY0+18}" fill="#FBFAF6"/></g>
    <g id="${pre}GK" transform="translate(${490-800*.3} ${GY1-5-1255*.3}) scale(.3)">${person(pre+'gk',{shirt:'#F6D23C',shirtDark:'#D6B21C',pants:'#22242A',skin:'#B97A52',skin2:'#A0663F'})}</g>
    <ellipse cx="490" cy="1418" rx="46" ry="12" fill="rgba(0,0,0,.25)"/><circle cx="490" cy="1418" r="7" fill="#F4F1EA"/>
    <g id="${pre}Ball" transform="translate(490 1392) scale(1.6)">${SBALL(pre+'bl')}</g>`}

// ---------------------------------------------------------------- timing
const [s0,s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11,s12,s13,s14]=L.map(l=>l.a);
const GOLA=s13+5.0;                  // "Bukan jangan ke kiper…": back to the pitch for the goal
const TAILA=s14-.25;                 // the loop: the pitch resets to the hook
const KEEP={shirt:'#F6D23C',shirtDark:'#D6B21C',pants:'#22242A',skin:'#B97A52',skin2:'#A0663F'};

// ---------------------------------------------------------------- art
const GX0=120,GX1=860,GY0=640,GY1=990;           // goal mouth
const SPOT=[490,1392];
const shout=(id,letter,txt,bg,w=540,fs=40,fg='#FFF3D6')=>`<g id="${id}" opacity="0"><g id="${id}Sel" opacity="0"><rect x="${-w/2-16}" y="-86" width="${w+32}" height="172" rx="30" fill="none" stroke="${LIME}" stroke-width="12"/></g>
  <g filter="url(#sticker)"><rect x="${-w/2}" y="-70" width="${w}" height="140" rx="22" fill="${bg}"/><path d="M${-w/2+60},66 L${-w/2+40},120 L${-w/2+120},66Z" fill="${bg}"/></g>
  <g transform="translate(${-w/2+8} -70)"><g filter="url(#sticker)"><circle r="40" fill="${fg==='#FFF3D6'?LIME:'#FFFDF7'}" stroke="${INK}" stroke-width="5"/></g><text y="18" text-anchor="middle" font-family="ArchBlack" font-size="50" fill="${INK}">${letter}</text></g>
  <text y="${fs*.36}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${fg}">${txt}</text></g>`;
// speech bubble with a tail; inner is svg drawn on top, centred on 0,0
const speech=(id,w,h,inner,tail='l',bg='#FFFDF7')=>{const tx=tail==='l'?-w/2+70:w/2-70,dx=tail==='l'?-30:30;
  return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="26" fill="${bg}"/><path d="M${tx-26},${h/2-4} L${tx+dx},${h/2+46} L${tx+26},${h/2-4}Z" fill="${bg}"/></g>${inner}</g>`};
const NOSIGN=(id,r=150)=>`<g id="${id}" opacity="0"><circle r="${r}" fill="none" stroke="#E0442B" stroke-width="${r*.18}"/><path d="M${-r*.7},${-r*.7} L${r*.7},${r*.7}" stroke="#E0442B" stroke-width="${r*.18}"/></g>`;
const tag=(id,n)=>`<g id="${id}" opacity="0"><g filter="url(#sticker)"><circle r="34" fill="${LIME}" stroke="${INK}" stroke-width="5"/></g><text y="16" text-anchor="middle" font-family="ArchBlack" font-size="44" fill="${INK}">${n}</text></g>`;
const keeperAt=(id,x,feet,s)=>`<g id="${id}T" transform="translate(${x-800*s} ${feet-1255*s}) scale(${s})">${person(id,KEEP)}</g>`;

// ---------------------------------------------------------------- build
function build(){
  const PAPER=makePaper(W,H,'#EDE4D2',91);makeGrain();
  // ===== the penalty: hook, the test, the eyes, the goal, the loop =====
  const shotsT=Array.from({length:8},(_,k)=>{const Q=mulberry(k*41+9);return [490+(Q()*2-1)*120,830+(Q()*2-1)*85]});
  window.SHOTS=shotsT;
  scene('pitch',`${pitchSVG('p')}
    <rect id="zL" x="${GX0+12}" y="${GY0+12}" width="170" height="150" fill="${LIME}" opacity="0"/><rect id="zR" x="${GX1-182}" y="${GY0+12}" width="170" height="150" fill="${LIME}" opacity="0"/>
    <text id="zLq" x="${GX0+97}" y="${GY0+112}" text-anchor="middle" font-family="ArchBlack" font-size="80" fill="${INK}" opacity="0">?</text><text id="zRq" x="${GX1-97}" y="${GY0+112}" text-anchor="middle" font-family="ArchBlack" font-size="80" fill="${INK}" opacity="0">?</text>
    <circle id="kGlow" r="130" fill="none" stroke="#FFD84A" stroke-width="12" opacity="0"/>
    ${shotsT.map(([x,y],k)=>`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><g id="mk${k}" opacity="0"><g filter="url(#sticker)"><circle r="26" fill="${k%2?'#2F7F52':'#D2402B'}" stroke="#FFFDF7" stroke-width="5"/></g><text y="11" text-anchor="middle" font-family="ArchBlack" font-size="30" fill="#FFF3D6">${k%2?'B':'A'}</text></g></g>`).join('')}
    <g transform="translate(310 1110) rotate(-4)">${shout('shA','A','JANGAN KE KIPER!','#D2402B')}<path id="shAX" d="M-250,2 L250,2" stroke="#FFF3D6" stroke-width="12" stroke-linecap="round" opacity="0"/><path id="shAJ" d="M-232,0 L-58,0" stroke="${LIME}" stroke-width="12" stroke-linecap="round" opacity="0"/></g>
    <g transform="translate(640 1275) rotate(3)">${shout('shB','B','LEWATIN KIPERNYA!','#2F7F52')}</g>
    <g transform="translate(640 1275) rotate(3)">${shout('shC','✓','POJOK KANAN ATAS!',LIME,580,40,INK)}</g>
    ${Array.from({length:10},(_,k)=>{const Q=mulberry(k*31+11);return `<g transform="translate(${(640+Q()*280).toFixed(0)} ${(1380+Q()*70).toFixed(0)}) rotate(${(Q()*30-15).toFixed(0)})"><g id="vt${k}" opacity="0"><g filter="url(#sticker)"><circle r="30" fill="#FFFDF7"/></g><text y="14" text-anchor="middle" font-size="38">👍</text></g></g>`}).join('')}
    ${Array.from({length:32},(_,k)=>`<g transform="translate(${130+(k%16)*48} ${1452+Math.floor(k/16)*50})"><g id="pl${k}" opacity="0"><g filter="url(#sticker)"><circle cy="-12" r="11" fill="${['#C98B62','#B97A52','#D19A70'][k%3]}"/><path d="M-16,14 C-16,-2 16,-2 16,14Z" fill="${['#E0442B','#3F7FC4','#F6D23C','#2F7F52'][k%4]}"/></g></g></g>`).join('')}
    <g transform="translate(800 1160) rotate(6)">${sticker('posT','POSITIF ✓',LIME,INK,280,40)}</g>
    <g transform="translate(235 1480) rotate(-3)">${sticker('coachT','📣 KAMU = PELATIH','#FFFDF7',INK,430,34)}</g>
    <g transform="translate(490 1190) rotate(-6)">${stamp('nadaSt','NGGAK ADA',"#C43A26",480,88)}</g>
    <g transform="translate(490 1190) rotate(-4)">${stamp('duaSt','DUA-DUANYA',"#C43A26",560,88)}</g>
    ${shotsT.map((_,k)=>`<g id="sb${k}" opacity="0">${SBALL('sbb'+k)}</g>`).join('')}
    <g id="eyes" opacity="0">${[-150,150].map((dx,k)=>`<g transform="translate(${dx} 0)"><g filter="url(#sticker)"><ellipse rx="120" ry="92" fill="#FFFDF7" stroke="${INK}" stroke-width="7"/></g>
        <g id="pup${k}"><circle r="44" fill="#4A3020"/><circle r="22" fill="${INK}"/><circle cx="-12" cy="-14" r="9" fill="#FFFDF7"/></g>
        <path d="M-120,-118 C-60,${k?-150:-140} 60,${k?-140:-150} 120,-118" stroke="${INK}" stroke-width="20" fill="none" stroke-linecap="round"/></g>`).join('')}</g>
    <path id="gz0" d="M0,0" stroke="#FFD84A" stroke-width="8" stroke-dasharray="22 16" fill="none" opacity="0"/><path id="gz1" d="M0,0" stroke="#FFD84A" stroke-width="8" stroke-dasharray="22 16" fill="none" opacity="0"/>
    <g transform="translate(790 1040) rotate(5)">${sticker('swT','⏱ LEBIH LAMA','#FFFDF7',INK,330,38)}</g>
    <g transform="translate(490 600) rotate(-5)">${stamp('tkSt','DITANGKEP!',"#C43A26",500,84)}</g>
    <g transform="translate(860 990)"><g id="qMk" opacity="0"><g filter="url(#sticker)"><circle r="74" fill="${LIME}" stroke="${INK}" stroke-width="6"/></g><text y="36" text-anchor="middle" font-family="ArchBlack" font-size="104" fill="${INK}">?</text></g></g>
    <g transform="translate(470 820) rotate(-6)">${stamp('golSt','GOL!',"#2F8F5B",380,120)}</g>`,
    `<div id="fol" style="position:absolute;inset:0;background:rgba(15,17,28,.62);opacity:0;z-index:5">
      <div id="folCard" style="position:absolute;left:120px;top:600px;width:760px;padding:46px 40px 50px;background:#FFFDF7;border-radius:44px;box-shadow:0 24px 60px rgba(0,0,0,.45);text-align:center;box-sizing:border-box">
        <div style="display:inline-block;background:${LIME};padding:26px 30px 20px;border-radius:22px;transform:rotate(-2deg);box-shadow:0 8px 20px rgba(0,0,0,.2)">${logoSVG(150)}</div>
        <div style="font:800 54px/1.1 Arch;color:${INK};margin-top:26px">Cara Cerita</div>
        <div style="font:600 32px/1.3 Int;color:#7A7163;margin:10px 0 34px">Belajar bercerita, 1 menit sehari.</div>
        <div id="folBtn" style="display:inline-block;padding:24px 90px;border-radius:26px;background:#E0442B;color:#FFF;font:800 50px/1 Arch">+ Ikuti</div>
      </div>
      <div id="folHand" style="position:absolute;left:520px;top:1150px;font-size:150px;line-height:1;opacity:0">👆</div>
      <div id="folWait" style="position:absolute;left:200px;top:1330px;width:600px;text-align:center;font:800 46px/1 Arch;color:${INK};background:${LIME};padding:22px 0;border-radius:18px;transform:rotate(-2deg);opacity:0">⏳ Jawabannya habis ini</div>
    </div>`);
  const PC='left:70px;top:250px;font-size:92px';
  over('pitch',capBlock('qCap',[words('Kamu teriak'),mark('yang mana?')],PC,'cap light'));
  over('pitch',capBlock('c3',[words('Mana yang bikin bola'),mark('jauh dari kiper?')],PC+';font-size:80px;display:none','cap light'));
  over('pitch',capBlock('c5',[words('Petunjuknya:'),mark('lihat matanya.')],PC+';display:none','cap light'));
  over('pitch',capBlock('c7',[words('Bukan di kata'),mark('"jangan".')],PC+';display:none','cap light'));
  over('pitch',capBlock('cG',[words('Sebut'),mark('tujuannya.')],PC+';display:none','cap light'));
  over('pitch',capBlock('endCap',[words('Jadi, kamu mau'),mark('teriak apa?')],PC+';display:none','cap light'));

  // ===== the head: mention it, and the brain draws it =====
  scene('head',`<rect width="1080" height="1920" fill="#DCEADF"/>
    ${Array.from({length:7},(_,k)=>`<circle cx="${k*170}" cy="${1820+(k%2)*50}" r="200" fill="#CFE0D3"/>`).join('')}
    <g id="hdT" transform="translate(${490-800} ${1250-430})">${person('hd',{shirt:'#3F7FC4',shirtDark:'#2F659F'})}</g>
    <defs><clipPath id="hkClip"><rect id="hkClipR" x="270" y="420" width="0" height="420"/></clipPath></defs>
    <g transform="translate(490 640)"><g id="hCw">${cloud('hC',840,480,[-10,420],'')}</g></g>
    <g clip-path="url(#hkClip)"><g id="hk1W">${keeperAt('hk1',380,800,.26)}</g></g>
    <g id="hk2W" opacity="0">${keeperAt('hk2',610,800,.26)}</g>
    <g id="pen" opacity="0"><g transform="rotate(35)"><g filter="url(#sticker)"><rect x="-14" y="-120" width="28" height="110" rx="6" fill="#F6D23C"/></g><path d="M-14,-10 L14,-10 L0,22Z" fill="#E8C9A0"/><path d="M-5,10 L5,10 L0,22Z" fill="${INK}"/></g></g>
    <g transform="translate(380 650)">${NOSIGN('hNo',125)}</g>
    <g transform="translate(250 480)">${tag('tg1','1')}</g><g transform="translate(250 760)">${tag('tg2','2')}</g>
    <g transform="translate(275 1010) rotate(-3)">${speech('hb1',420,104,hlLine('hb1t',0,15,'Jangan ke ','KIPER','!',44),'r')}</g>
    <g transform="translate(715 1040) rotate(3)">${speech('hb2',420,104,hlLine('hb2t',0,15,'Lewatin ','KIPER','-nya!',44),'l')}</g>
    <g transform="translate(490 1420) rotate(-3)">${sticker('tegT','😰 LAGI TEGANG','#FFFDF7',INK,400,40)}</g>`);

  // ===== everyday: "jangan grogi", "jangan tumpah" =====
  scene('daily',`<rect width="1080" height="1920" fill="#F1E2D8"/>
    <g id="pn1" opacity="0"><g filter="url(#sticker)"><rect x="70" y="290" width="840" height="560" rx="26" fill="#2E3757"/></g>
      <path d="M330,290 L230,850 L650,850 L550,290Z" fill="rgba(255,236,170,.16)"/><rect x="70" y="760" width="840" height="90" fill="#8A5E3A"/>
      <g id="prS"><g id="prT" transform="translate(${420-800*.42} ${790-1255*.42}) scale(.42)">${person('pr',{shirt:'#8E5BB5',shirtDark:'#714497',glasses:1,skin:'#D19A70',skin2:'#BC845A'})}</g></g>
      <g id="mic"><path d="M560,790 L560,610" stroke="#2A2C33" stroke-width="8"/><g filter="url(#sticker)"><rect x="540" y="570" width="26" height="46" rx="12" fill="#3A3C42"/></g></g>
      ${[0,1,2,3,4].map(k=>`<circle id="pd${k}" r="9" fill="#9CD3F0" opacity="0"/>`).join('')}</g>
    <g transform="translate(680 390) rotate(3)">${speech('gb',400,96,`<text y="14" text-anchor="middle" font-family="Arch" font-weight="800" font-size="42" fill="${INK}">Jangan grogi ya!</text>`,'l')}</g>
    <g transform="translate(700 720) rotate(-4)">${sticker('grS','MAKIN GROGI',"#E0442B",'#FFF3D6',330,38)}</g>
    <g id="pn2" opacity="0"><g filter="url(#sticker)"><rect x="70" y="900" width="840" height="560" rx="26" fill="#F6E7C8"/></g>
      ${Array.from({length:7},(_,k)=>`<rect x="${70+k*120}" y="900" width="1" height="380" fill="rgba(0,0,0,.06)"/>`).join('')}<rect x="70" y="1280" width="840" height="180" rx="0" fill="#E2CBA4"/>
      <ellipse id="spl" cx="480" cy="1398" rx="120" ry="26" fill="#7FC4E8" opacity="0"/>
      <g id="kdT" transform="translate(${340-800*.34} ${1410-1255*.34}) scale(.34)">${person('kd',{shirt:'#F6D23C',shirtDark:'#D6B21C',skin:'#C68E66',skin2:'#B07650'})}</g>
      <g id="glW"><g id="gl"><path d="M-24,-70 L24,-70 L18,0 L-18,0Z" fill="rgba(220,240,250,.85)" stroke="${INK}" stroke-width="4"/><path id="glWater" d="M-22,-50 L22,-50 L18,-2 L-18,-2Z" fill="#7FC4E8"/></g></g>
      ${[0,1,2,3,4,5].map(k=>`<circle id="dr${k}" r="${8+k%3*3}" fill="#7FC4E8" opacity="0"/>`).join('')}</g>
    <g transform="translate(690 1000) rotate(-3)">${speech('tb',420,96,`<text y="14" text-anchor="middle" font-family="Arch" font-weight="800" font-size="42" fill="${INK}">Jangan tumpah ya!</text>`,'l')}</g>
    <g transform="translate(700 1250) rotate(-6)">${stamp('tmS','TUMPAH',"#C43A26",340,76)}</g>`);

  // ===== mom's greatest hits (comment prompt) =====
  const MOMS=['Jangan main HP terus!','Jangan tidur malem-malem!','Jangan lupa makan!','Jangan pulang kesorean!'];
  scene('mom',`<rect width="1080" height="1920" fill="#F6D9C9"/>
    ${Array.from({length:7},(_,k)=>`<circle cx="${k*170}" cy="${1820+(k%2)*50}" r="200" fill="#EFC9B5"/>`).join('')}
    <g id="mmT" transform="translate(${230-800*.7} ${1910-1255*.7}) scale(.7)">${person('mm',{shirt:'#8E5BB5',shirtDark:'#714497',hijab:'#E0B04A',hijab2:'#C0922F',lashes:true,skin:'#C68E66',skin2:'#B07650'})}</g>
    ${MOMS.map((m,k)=>`<g transform="translate(${[560,520,575,530][k]} ${420+k*190}) rotate(${[-3,2,-2,3][k]})">${speech('mb'+k,mw(m,'800 42px Arch')+90,100,`<text y="14" text-anchor="middle" font-family="Arch" font-weight="800" font-size="42" fill="${INK}">${m}</text>`,'l')}</g>`).join('')}
    <g transform="translate(590 1250) rotate(-4)">${sticker('komT','💬 TULIS DI KOMEN',LIME,INK,600,50)}</g>`);

  // ===== the fix =====
  scene('fix',`<rect width="1080" height="1920" fill="#EFE6D6"/>
    <g transform="translate(490 720) rotate(-2)">${speech('fx1',560,120,`<text y="16" text-anchor="middle" font-family="Arch" font-weight="800" font-size="48" fill="${INK}">Jangan tumpah ya!</text><path id="fx1X" d="M-240,0 L240,0" stroke="#E0442B" stroke-width="12" stroke-linecap="round" opacity="0"/>`,'l','#E9DCC6')}</g>
    <g transform="translate(490 880)"><g id="fxAr" opacity="0"><path d="M0,-40 L0,40 M-34,10 L0,46 L34,10" stroke="${INK}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
    <g transform="translate(490 1050) rotate(2)">${speech('fx2',720,130,`<text y="17" text-anchor="middle" font-family="Arch" font-weight="800" font-size="50" fill="${INK}">Pegang pakai dua tangan.</text>`,'r',LIME)}</g>
    <g transform="translate(830 970)">${CHECK('fxOk',1)}</g>
    <g transform="translate(490 1330)"><g id="fxGl" opacity="0"><g filter="url(#sticker)"><circle cx="-62" cy="-30" r="30" fill="${SKIN}"/><circle cx="62" cy="-30" r="30" fill="${SKIN}"/></g>
      <path d="M-40,-110 L40,-110 L30,0 L-30,0Z" fill="rgba(220,240,250,.9)" stroke="${INK}" stroke-width="5"/><path d="M-37,-80 L37,-80 L30,-3 L-30,-3Z" fill="#7FC4E8"/></g></g>`);
  over('fix',capBlock('fixCap',[words('Sebut'),mark('yang kamu mau.')],'left:70px;top:250px;font-size:96px'));

  const ov=document.createElement('div');ov.id='paperOv';ov.style.backgroundImage=`url(${PAPER})`;stage.appendChild(ov);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  const v=document.createElement('div');v.id='vig';stage.appendChild(v);
  const f=document.createElement('div');f.id='fade';stage.appendChild(f);
  const fl=document.createElement('div');fl.id='flashT';fl.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;z-index:700;pointer-events:none';stage.appendChild(fl);
  const bg=document.createElement('div');bg.innerHTML=logoBadge('bugLogo',884,236,74);stage.appendChild(bg.firstElementChild);I('bugLogo').style.zIndex=800;
}
// ---------------------------------------------------------------- helpers
// visible in any of the windows [a,b]: pops in at a, fades at b
function win(t,ws,inD=.3,outD=.25){let v=0;for(const [a,b] of ws)if(t>=a&&t<b+outD)v=Math.max(v,P(t,a,inD)*(1-P(t,b,outD)));return v}
function capOn(t,id,a,b,hl){const el=I(id),on=t>=a&&t<b;el.style.display=on?'block':'none';if(on){reveal(el,t,a,.05,.4);hlp(el,E.outCubic(P(t,hl,.35)))}return el}
const arcPos=(p,a,b,h)=>[lerp(a[0],b[0],p),lerp(a[1],b[1],p)-h*Math.sin(Math.PI*p)];
// keeper bouncing on his toes, arms wide; returns his centre
function keeper(pre,t,o={}){
  const dive=o.dive||0,ct=o.ct||0,still=Math.max(dive,ct);
  const sw=Math.sin(t*2.6)*22*(1-still),hop=Math.abs(Math.sin(t*5.2))*-14*(1-still);
  const x=490-800*.3+sw-200*dive,y=GY1-5-1255*.3+hop+30*dive;
  tr(pre+'GK',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(.3) rotate(${(-72*dive).toFixed(1)} 800 800)`);
  const arm=Math.sin(t*5.2)*14*(1-still);
  poseChar(pre+'gk',{open:lerp(.95,1.1,ct),look:[o.lookX||0,lerp(0,.6,ct)],smile:lerp(.15,.5,ct),mouthO:.4*dive,
    hL:[lerp(560,760,ct),lerp(640+arm,700,ct)],hR:[lerp(1040,840,ct),lerp(640-arm,700,ct)],hLr:lerp(-60,-20,ct),hRr:lerp(60,20,ct),headR:Math.sin(t*2.6)*3*(1-still)});
  return [490+sw-200*dive,y+700*.3];
}
// ---------------------------------------------------------------- renderers
function renderPitch(t){
  const tail=t>=TAILA,G=t>=GOLA&&!tail;
  // keeper: in the tail the clock runs from -DUR so the loop into frame 0 is seamless
  const kt=tail?t-DUR:t;
  const ct=P(t,s6+2.55,.2)*(1-P(t,s7-.25,.3)),dive=G?E.outCubic(P(t,s13+6.95,.35)):0;
  const kc=keeper('p',kt,{ct,dive});
  // captions
  capOn(t,'qCap',-9,s3+3.25,2.2);capOn(t,'c3',s3+3.25,s5,s3+4.3);capOn(t,'c5',s5,s7,s5+1.0);capOn(t,'c7',s7,s8,s7+1.0);
  capOn(t,'cG',GOLA,TAILA,s13+6.3);
  const ec=capOn(t,'endCap',TAILA,DUR+1,s14+.75);if(tail){reveal(ec,t,s14+.05,.05,.4);ec.style.opacity=1-P(t,DUR-.45,.3)}
  popIn('coachT',win(t,[[.1,s1-.2]]),0,0,0);
  // the shouts
  const endF=1-P(t,DUR-.4,.3);
  const vA=win(t,[[s1+.21,s5-.15],[s7+.05,s9],[GOLA+.1,TAILA],[TAILA+.1,DUR+1]]);popIn('shA',vA,0,0,0);
  const vB=win(t,[[s1+1.76,s5-.15],[s7+.2,s9],[TAILA+.25,DUR+1]]);popIn('shB',vB,0,0,0);
  popIn('shC',win(t,[[s13+6.27,TAILA]]),0,0,0);
  if(tail){I('shA').setAttribute('opacity',vA*endF);I('shB').setAttribute('opacity',vB*endF)}
  const pick=win(t,[[s2,s4]],.2,.25);at('shBSel','opacity',pick.toFixed(3));if(pick>0)I('shA').setAttribute('opacity',(+I('shA').getAttribute('opacity'))*(1-.45*pick));
  for(let k=0;k<10;k++)popIn('vt'+k,win(t,[[s2+.25+k*.08,s4]],.22),0,0,0);
  popIn('posT',win(t,[[s2+1.55,s3+1.0]]),0,0,0);
  // "32 pemain bola" + where is "away from the keeper"
  for(let k=0;k<32;k++)popIn('pl'+k,win(t,[[s3+2.0+k*.022,s4+1.0]],.2),0,0,0);
  const zs=win(t,[[s3+3.35,s4+.6]]),zg=win(t,[[s13+6.27,TAILA]]);
  at('zL','opacity',(zs*.55).toFixed(3));at('zR','opacity',(Math.max(zs,zg)*.55).toFixed(3));at('zLq','opacity',zs.toFixed(3));at('zRq','opacity',zs.toFixed(3));
  slam('nadaSt',s4+.6,t,0,0,-6);if(t<s4+.6||t>s4+1.25)I('nadaSt').setAttribute('opacity',t<s4+.6?0:1-P(t,s4+1.25,.15));
  slam('duaSt',s4+1.3,t,0,0,-4);if(t<s4+1.3)I('duaSt').setAttribute('opacity',0);else I('duaSt').setAttribute('opacity',1-P(t,s5-.25,.25));
  // the test: 8 shots, all landing round the keeper
  SHOTS.forEach(([x,y],k)=>{const st=s4+1.35+k*.3,p=P(t,st,.32);const fly=t>=st&&t<st+.32;
    I('sb'+k).setAttribute('opacity',fly?1:0);if(fly){const [bx,by]=arcPos(E.outCubic(p),SPOT,[x,y],80);tr('sb'+k,`translate(${bx.toFixed(1)} ${by.toFixed(1)}) scale(${lerp(1.6,.8,p).toFixed(3)}) rotate(${(p*400).toFixed(0)})`)}
    popIn('mk'+k,win(t,[[st+.3,s5-.15]],.2),0,0,0)});
  // the eyes
  const ey=win(t,[[s5+.85,s7-.15]],.45);const eY=lerp(1760,1250,E.outCubic(ey));
  I('eyes').setAttribute('opacity',ey>0?1:0);tr('eyes',`translate(490 ${eY.toFixed(1)})`);
  const lock=E.outCubic(P(t,s6+.05,.25)),blink=Math.abs(md(t*.4)-.5)<.012?1:0;
  [-150,150].forEach((dx,k)=>{const ex=490+dx,ey2=eY;let vx=kc[0]-ex,vy=kc[1]-ey2;const d=Math.hypot(vx,vy)||1;
    tr('pup'+k,`translate(${(vx/d*44*lock).toFixed(1)} ${(vy/d*36*lock).toFixed(1)}) scale(1 ${blink?0.15:1})`);
    const gp=win(t,[[s6+.05,s7-.15]]);at('gz'+k,'d',`M${ex},${(ey2-60).toFixed(0)} L${kc[0].toFixed(0)},${(kc[1]-40).toFixed(0)}`);at('gz'+k,'opacity',(gp*.9).toFixed(3));
    at('gz'+k,'stroke-dashoffset',(-t*60).toFixed(0));at('gz'+k,'stroke-width',(8+6*P(t,s6+1.3,.3)).toFixed(1))});
  const gl=win(t,[[s6+.05,s7-.15]]);at('kGlow','opacity',(gl*(.6+.4*Math.sin(t*9))).toFixed(3));at('kGlow','cx',kc[0].toFixed(1));at('kGlow','cy',(kc[1]-60).toFixed(1));at('kGlow','r',(120+12*Math.sin(t*9)+30*P(t,s6+1.3,.3)).toFixed(1));
  popIn('swT',win(t,[[s6+1.3,s7-.15]]),0,0,0);
  slam('tkSt',s6+2.8,t,0,0,-5);if(t<s6+2.8)I('tkSt').setAttribute('opacity',0);else I('tkSt').setAttribute('opacity',1-P(t,s7-.2,.2));
  // L7: not the word "jangan"
  at('shAJ','opacity',win(t,[[s7+1.2,s9]],.15).toFixed(3));popIn('qMk',win(t,[[s7+1.95,s8+.1]]),0,0,0);
  // the main ball: kicked at the keeper (eyes), kicked into the corner (goal), back on the spot (tail)
  let bp=SPOT,bs=1.6,br=0;
  const k1=P(t,s6+2.35,.4);if(t>=s6+2.35&&t<s7-.1){bp=k1<1?arcPos(E.outCubic(k1),SPOT,[kc[0],kc[1]-20],60):[kc[0],kc[1]-20];bs=lerp(1.6,.9,k1);br=k1*500}
  const k2=P(t,s13+6.85,.42);if(G&&t>=s13+6.85){bp=arcPos(E.outCubic(k2),SPOT,[GX1-95,GY0+85],120);bs=lerp(1.6,.85,k2);br=k2*600}
  const hopB=t<1?40*Math.sin(Math.PI*P(t,.15,.4)):0;
  tr('pBall',`translate(${bp[0].toFixed(1)} ${(bp[1]-hopB).toFixed(1)}) scale(${bs.toFixed(3)}) rotate(${br.toFixed(0)})`);
  // goal phase
  const sx=P(t,GOLA+.75,.2)*(G?1:0);at('shAX','opacity',sx.toFixed(3));
  slam('golSt',s13+7.3,t,0,0,-6);if(!G||t<s13+7.3)I('golSt').setAttribute('opacity',0);
  // the follow ask
  const fo=win(t,[[s8-.05,s9+1]],.25,.2);I('fol').style.opacity=fo.toFixed(3);
  const fc=E.outBack(P(t,s8+.05,.35));I('folCard').style.transform=`scale(${Math.max(.001,fc).toFixed(3)})`;
  const hp_=P(t,s8+.55,.3),tap=Math.sin(Math.PI*P(t,s8+1.05,.22));
  I('folHand').style.opacity=(hp_*(1-P(t,s8+1.9,.25))).toFixed(3);
  I('folHand').style.transform=`translate(${lerp(140,0,E.outCubic(hp_)).toFixed(0)}px,${(lerp(160,0,E.outCubic(hp_))+18*tap).toFixed(0)}px) scale(${(1-.12*tap).toFixed(3)})`;
  const done=t>=s8+1.17;const b=I('folBtn');b.textContent=done?'✓ Mengikuti':'+ Ikuti';b.style.background=done?'#E6E1D6':'#E0442B';b.style.color=done?INK:'#FFF';
  b.style.transform=`scale(${(1-.08*tap+.06*Math.sin(Math.PI*P(t,s8+1.17,.25))).toFixed(3)})`;
  const fw=P(t,s8+2.1,.3);I('folWait').style.opacity=fw.toFixed(3);I('folWait').style.transform=`rotate(-2deg) scale(${Math.max(.001,E.outBack(fw)).toFixed(3)})`;
}
function renderHead(t){
  popIn('hC',P(t,s9-.35,.35),0,0,0);
  popIn('hb1',P(t,s9+.75,.3),0,0,0);at('hb1tH','opacity',P(t,s9+1.75,.2).toFixed(3));I('hb1tU').setAttribute('opacity',0);
  const dp=E.inOutCubic(P(t,s9+2.75,1.15));at('hkClipR','width',(230*dp).toFixed(1));
  I('pen').setAttribute('opacity',dp>0&&dp<1?1:0);tr('pen',`translate(${(275+230*dp).toFixed(1)} ${(560+Math.sin(t*34)*40).toFixed(1)})`);
  popIn('tg1',P(t,s9+2.75,.25),0,0,0);
  const no=P(t,s9+4.85,.25);popIn('hNo',no,0,0,0);if(no>0)I('hNo').setAttribute('opacity',.85);popIn('tg2',P(t,s9+4.95,.25),0,0,0);
  popIn('hb2',P(t,s10+.15,.3),0,0,0);at('hb2tH','opacity',P(t,s10+.6,.2).toFixed(3));I('hb2tU').setAttribute('opacity',0);
  const k2=P(t,s10+1.55,.35);I('hk2W').setAttribute('opacity',k2>0?1:0);
  const tense=E.outCubic(P(t,s10+3.15,.4));
  [['hk1',380,k2>=0?1:1],['hk2',610,E.outBack(k2)]].forEach(([id,x,sc],k)=>{const s=.26*(1+.32*tense)*Math.max(.001,sc),bob=Math.abs(Math.sin(t*5+k))*-8;
    tr(id+'T',`translate(${(x-800*s).toFixed(1)} ${(800+40*tense-1255*s+bob).toFixed(1)}) scale(${s.toFixed(4)})`);
    const arm=Math.sin(t*5+k)*16;poseChar(id,{open:.95,look:[0,0],smile:.2,hL:[560,640+arm],hR:[1040,640-arm],hLr:-60,hRr:60})});
  const shake=tense*Math.sin(t*40)*4;tr('hCw',`translate(${shake.toFixed(1)} 0)`);
  popIn('tegT',P(t,s10+3.3,.3),0,0,0);
  const talk=(t>s9&&t<s11)?Math.abs(Math.sin(t*14))*.3:0;
  poseChar('hd',{open:lerp(.95,1.15,tense),look:[0,-1],smile:lerp(.2,-.3,tense),mouthO:.5*tense,brow:tense*.8,sweat:tense,headR:-3+shake*.4,
    hL:[lerp(650,700,tense),lerp(950,560,tense)],hR:[lerp(950,900,tense),lerp(950,560,tense)],hLr:lerp(18,-30,tense),hRr:lerp(-18,30,tense)});
}
function renderDaily(t){
  const p1=P(t,s11-.3,.35);popIn('pn1',p1,0,0,0);
  popIn('gb',P(t,s11+.65,.3),0,0,0);
  const gr=E.outCubic(P(t,s11+1.5,.3));const jit=gr*Math.sin(t*46)*5;
  tr('prS',`translate(${jit.toFixed(1)} 0)`);tr('mic',`rotate(${(gr*Math.sin(t*38)*2).toFixed(2)} 560 790)`);
  poseChar('pr',{open:lerp(.95,1.2,gr),look:[.3,0],smile:lerp(.2,-.4,gr),mouthO:.3*gr,brow:gr,sweat:.3+.7*gr,hL:[700,780],hR:[880,760],hLr:20,hRr:-20});
  for(let k=0;k<5;k++){const ph=md(t*1.4+k/5);const on=gr>0?1:0;at('pd'+k,'cx',(420+[-60,60,-40,50,0][k]+ph*[-40,40,-30,30,0][k]).toFixed(1));at('pd'+k,'cy',(450+ph*140).toFixed(1));I('pd'+k).setAttribute('opacity',(on*(1-ph)).toFixed(3))}
  popIn('grS',P(t,s11+1.6,.3),0,0,0);
  popIn('pn2',P(t,s11+2.4,.35),0,0,0);popIn('tb',P(t,s11+2.7,.3),0,0,0);
  const sp=E.inCubic(P(t,s11+5.5,.25)),hit=P(t,s11+5.7,.3);
  const hx=340-272+930*.34,hy=1410-426.7+700*.34;   // kid's right hand in world space
  tr('glW',`translate(${hx.toFixed(1)} ${(hy+lerp(0,8,sp)).toFixed(1)})`);tr('gl',`rotate(${(85*sp).toFixed(1)} 18 0)`);
  at('spl','opacity',hit.toFixed(3));at('spl','rx',(40+90*E.outCubic(hit)).toFixed(1));
  for(let k=0;k<6;k++){const q=P(t,s11+5.6+k*.03,.45);const on=q>0&&q<1?1:0;at('dr'+k,'cx',(hx+30+k*18+q*(k-2)*26).toFixed(1));at('dr'+k,'cy',(hy-30+q*170-Math.sin(Math.PI*q)*60).toFixed(1));I('dr'+k).setAttribute('opacity',on)}
  const sh=P(t,s11+5.6,.2);
  poseChar('kd',{open:lerp(.95,1.25,sh),look:sh>0?[.6,.6]:[.5,.4],smile:lerp(.4,-.4,sh),mouthO:.7*sh,browUp:sh,hL:[720,760],hR:[930,700],hLr:10,hRr:-40});
  slam('tmS',s11+5.65,t,0,0,-6);if(t<s11+5.65)I('tmS').setAttribute('opacity',0);
}
function renderMom(t){
  for(let k=0;k<4;k++)popIn('mb'+k,P(t,s12+.25+k*.4,.25),0,0,0);
  const talk=t<s12+2.6?Math.abs(Math.sin(t*16)):0;
  poseChar('mm',{open:.95,look:[.5,-.3],smile:-.1,mouthO:.6*talk,brow:.6,hL:[700,800],hR:[1000,560],hLr:10,hRr:40+Math.sin(t*12)*12});
  const kp=P(t,s12+2.82,.3);popIn('komT',kp,0,0,kp>=1?Math.sin(t*10)*2:0);
}
function renderFix(t){
  const c=I('fixCap');reveal(c,t,s13+.45,.05,.4);hlp(c,E.outCubic(P(t,s13+1.0,.35)));
  popIn('fx1',P(t,s13+1.66,.3),0,0,0);const x=E.outCubic(P(t,s13+2.45,.2));at('fx1X','opacity',x>0?1:0);tr('fx1X',`scale(${Math.max(.001,x).toFixed(3)} 1)`);
  popIn('fxAr',P(t,s13+2.7,.25),0,0,0);popIn('fx2',P(t,s13+2.85,.3),0,0,0);popIn('fxOk',P(t,s13+3.9,.25),0,0,0);
  popIn('fxGl',P(t,s13+3.3,.3),0,0,0);
}
// ---------------------------------------------------------------- timeline
const SC=[
 {id:'pitch',a:0,b:s9,r:renderPitch},
 {id:'head',a:s9-.35,b:s11,tin:'slide',r:renderHead},
 {id:'daily',a:s11-.35,b:s12,tin:'slide',r:renderDaily},
 {id:'mom',a:s12-.35,b:s13,tin:'slide',r:renderMom},
 {id:'fix',a:s13-.35,b:GOLA,tin:'slide',r:renderFix},
 {id:'pitch',a:GOLA,b:DUR+1,tin:'flash',r:renderPitch},
];
const FLASH=[GOLA,TAILA];
const TR=.35;
async function renderFrame(t){
  PEND=[];
  $$('.scene').forEach(e=>e.style.display='none');
  const cover=t<0;if(cover)t=6.9;
  I('bugLogo').style.display=cover?'none':'';
  const vis=SC.filter(s=>t>=s.a&&t<s.b);
  SC.forEach((s,i)=>{if(!vis.includes(s))return;const el=I(s.id);el.style.display='block';let x=0,shade=0;
    if(s.tin==='slide'&&t<s.a+TR){const p=E.inOutCubic(P(t,s.a,TR));x=(1-p)*W}
    const nx=SC[i+1];if(nx&&nx.tin==='slide'&&t>=nx.a){const p=E.inOutCubic(P(t,nx.a,TR));x=-p*W*.29;shade=p*.5}
    el.style.transform=`translate(${x}px,0px)`;el.style.zIndex=i+1;$('.shade',el).style.opacity=shade;s.r(t)});
  let fl=0;FLASH.forEach(a=>{fl=Math.max(fl,Math.max(0,1-Math.abs(t-a-.02)/.14)*(t>a-.12?1:0))});
  I('flashT').style.opacity=cover||CLIP?0:fl.toFixed(3);
  $('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);
  $('#fade').style.opacity=0;
  let li=0;for(let i=0;i<L.length;i++)if(t>=L[i].a-.02)li=i;
  const z=cover||t>=TAILA?1:t<L[2].a?1+.03*P(t,0,8):(li%2?1.05:1)*(1+.012*P(t,L[li].a,3));
  vis.forEach(sc=>{const zw=$('.zw',I(sc.id));if(zw)zw.style.transform=`scale(${z.toFixed(4)})`});
  renderSubs(cover?-1:t,cover);await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','600 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();initSubs();await precomputeSubs(renderFrame);await renderFrame(0);return true})();
