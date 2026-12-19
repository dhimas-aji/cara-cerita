// ===================== Episode 7: Hitung Operan (inattentional blindness) =====================
const W=1080,H=1920;
const SKIN='#C98B62',SKIN2='#B5754C',INK='#17181A';
const L=window.TL.L.map(([a,b])=>({a,b}));
const DUR=L[14].b-.04;
const TAILA=L[14].a-.3;            // "Nah. Sekarang, coba hitung lagi." -> back to the hallway (loop)
window.SUB_CFG={hideLines:[0],y:()=>1350};
const stage=document.getElementById('stage');
function scene(id,svg,html=''){const d=document.createElement('div');d.className='scene';d.id=id;
  d.innerHTML=`<div class="zw" style="position:absolute;inset:0;transform-origin:540px 960px"><svg class="full" viewBox="0 0 1080 1920">${svg}</svg>${html}</div><div class="shade"></div>`;stage.appendChild(d);return d}
function over(id,html){I(id).insertAdjacentHTML('beforeend',html)}

INCLUDE_RIG

// ---------------------------------------------------------------- pieces
const charAt=(pre,o,x,y,s)=>`<g transform="translate(${(x-800*s).toFixed(1)} ${(y-430*s).toFixed(1)}) scale(${s})">${makeChar(pre,o)}</g>`;
function card(id,l1,l2,w=640){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="-95" width="${w}" height="190" rx="6" fill="#FBF6EA"/></g>
  <rect x="-80" y="-112" width="160" height="34" fill="rgba(232,222,196,.92)" transform="rotate(-3)"/>
  <text y="-10" text-anchor="middle" font-family="Type" font-weight="700" font-size="44" fill="${INK}">${l1}</text>
  <text y="46" text-anchor="middle" font-family="Type" font-weight="700" font-size="28" fill="#5E554A">${l2}</text></g>`}
function tapeLabel(id,txt,fs=40,bg='rgba(232,222,196,.95)',fg=INK){const w=txt.length*fs*.62+56;return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.8}" width="${w}" height="${fs*1.6}" fill="${bg}" transform="rotate(-2)"/>
  <text y="${fs*.32}" text-anchor="middle" font-family="Type" font-weight="700" font-size="${fs}" fill="${fg}" letter-spacing="2">${txt}</text></g>`}
function stamp(id,txt,col,w=520,fs=86){return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.75}" width="${w}" height="${fs*1.5}" rx="14" fill="rgba(255,253,247,.8)" stroke="${col}" stroke-width="11"/>
  <text y="${fs*.34}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${col}" letter-spacing="3">${txt}</text></g>`}
function sticker(id,txt,bg,fg,w,fs=50){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="${-fs*.95}" width="${w}" height="${fs*1.9}" rx="18" fill="${bg}"/></g>
  <text y="${fs*.36}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${fg}">${txt}</text></g>`}
const CHECK=(id,s=1)=>`<g id="${id}" opacity="0"><g transform="scale(${s})"><g filter="url(#sticker)"><circle r="46" fill="${LIME}" stroke="${INK}" stroke-width="5"/></g><path d="M-22,2 L-6,18 L24,-16" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
function cloud(id,w,h,tail,inner=''){const R=mulberry(id.length*53+w);let bumps='';const n=Math.round((w+h)/62);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;bumps+=`<circle cx="${(Math.cos(a)*w*.46).toFixed(1)}" cy="${(Math.sin(a)*h*.42).toFixed(1)}" r="${(h*.2+R()*h*.07).toFixed(1)}"/>`}
  const tl=tail?`<circle cx="${tail[0]*.55}" cy="${tail[1]*.55}" r="16"/><circle cx="${tail[0]}" cy="${tail[1]}" r="10"/>`:'';
  return `<g id="${id}" opacity="0"><g filter="url(#sticker)" fill="#FFFDF7"><ellipse rx="${w*.5}" ry="${h*.45}"/>${bumps}${tl}</g>${inner}</g>`}
const BALL=(id)=>`<g id="${id}"><g filter="url(#sticker)"><circle r="24" fill="#E8742C"/></g><path d="M-24,0 L24,0 M0,-24 L0,24 M-17,-17 C-6,-6 -6,6 -17,17 M17,-17 C6,-6 6,6 17,17" stroke="#7A3410" stroke-width="2.6" fill="none"/></g>`;
const SNEAKER=(s=1,col=LIME)=>`<g transform="scale(${s})"><g filter="url(#sticker)"><path d="M-60,10 C-60,-20 -40,-34 -20,-34 L6,-34 C14,-18 34,-10 60,-4 C70,0 70,22 60,24 L-60,24Z" fill="${col}"/></g><path d="M-62,18 L64,18" stroke="#FFFDF7" stroke-width="8"/><path d="M-14,-26 L4,-14 M-6,-30 L12,-18" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>`;

// a whole person: the rig plus legs (feet at local y 1255)
function person(pre,o){
  const pants=o.pants||'#3A3D48',shoe=o.shoe||'#22242A';
  return `<g id="${pre}W"><g filter="url(#sticker)">${['L','R'].map((s,k)=>`<g id="${pre}leg${s}"><rect x="${k?804:746}" y="950" width="50" height="280" rx="18" fill="${pants}"/><ellipse cx="${k?842:758}" cy="1240" rx="${o.big?44:38}" ry="20" fill="${shoe}"/></g>`).join('')}</g>${makeChar(pre,o)}</g>`}
const WHITE=[{shirt:'#F4F1EA',shirtDark:'#D6D0C2'},{shirt:'#F4F1EA',shirtDark:'#D6D0C2',hijab:'#C9727A',hijab2:'#A85A62',lashes:true,skin:'#C68E66',skin2:'#B07650'},{shirt:'#F4F1EA',shirtDark:'#D6D0C2',skin:'#B97A52',skin2:'#A0663F'}];
const BLACK=[{shirt:'#24262E',shirtDark:'#15161B',skin:'#D19A70',skin2:'#BC845A'},{shirt:'#24262E',shirtDark:'#15161B',hijab:'#6A8FC9',hijab2:'#5274A8',lashes:true},{shirt:'#24262E',shirtDark:'#15161B',skin:'#B97A52',skin2:'#A0663F'}];
const COW={shirt:'#1E1F24',shirtDark:'#111215',pants:'#1E1F24',shoe:'#3A3A3A',big:1};

// ---------------------------------------------------------------- choreography of the hallway
const PL=[ // id, outfit, base x, base feet y, swing, speed, phase
 ['w0',WHITE[0],150,1455,110,.85,0],['b0',BLACK[0],320,1392,120,.7,1.7],['w1',WHITE[1],480,1465,130,.75,3.1],
 ['b1',BLACK[1],650,1398,110,.9,4.4],['w2',WHITE[2],810,1460,110,.8,2.2],['b2',BLACK[2],950,1394,90,.65,5.3]];
const S0=.6;
function plPos(i,T){const [,, bx,by,sw,sp,ph]=PL[i];const t=Math.max(T,0);return [bx+sw*Math.sin(sp*t+ph)-sw*Math.sin(ph),by+22*Math.sin(.7*t+ph*1.3)-22*Math.sin(ph*1.3)]}
// white: 15 passes; black: 18
const WREC=[1,2,0,2,1,0,1,2,0,1,0,2,1,2,0],BREC=[1,2,0,1,2,1,0,2,0,1,2,0,2,1,0,1,2,0];
const WP=WREC.map((r,k)=>({t:.9+k*.88,to:r,bounce:k%4===2})),BP=BREC.map((r,k)=>({t:.55+k*.74,to:r,bounce:k%5===3}));
const FLY=.42;
function scale(y){return S0*(.9+(y-1380)/100*.12)}
function chestPt(i,T){const [x,y]=plPos(i,T),s=scale(y);return [x,y-(1255-745)*s]}
function ballState(team,T){ // returns {x,y,holder,flying,from,to,p}
  const P_=team==='w'?WP:BP,base=team==='w'?0:3;let h=0,prev=null;
  for(const ps of P_){if(T<ps.t)break;if(T<ps.t+FLY){const a=chestPt(base+h,ps.t),b=chestPt(base+ps.to,ps.t+FLY),p=(T-ps.t)/FLY;
      const x=lerp(a[0],b[0],p);let y;
      if(ps.bounce){const floor=Math.max(plPos(base+h,T)[1],plPos(base+ps.to,T)[1])-30;y=p<.5?lerp(a[1],floor,E.inQuad(p*2)):lerp(floor,b[1],E.outQuad(p*2-1))}
      else y=lerp(a[1],b[1],p)-Math.sin(p*Math.PI)*70;
      return {x,y,holder:-1,from:base+h,to:base+ps.to,p}}
    h=ps.to}
  const c=chestPt(base+h,T);return {x:c[0],y:c[1]+4,holder:base+h}}
// the cow: walks in from the right, stops, waves, walks off left
function cowState(T){
  if(T<6.0)return {x:1250,y:1435,walk:0,wave:0};
  if(T<7.6){const p=E.outQuad((T-6)/1.6);return {x:lerp(1250,560,p),y:1435,walk:1,wave:0}}
  if(T<8.2)return {x:560,y:1435,walk:0,wave:0};
  if(T<9.2)return {x:560,y:1435,walk:0,wave:1};
  const p=E.inQuad(Math.min(1,(T-9.2)/1.8));return {x:lerp(560,-200,p),y:1435,walk:T<11?1:0,wave:0}}
const COUNT_END=14.3;   // the hallway freezes here ("Oke, stop!")

// ---------------------------------------------------------------- crowd + gorilla + chat pieces
function gorilla(){return `<g><g filter="url(#sticker)"><path d="M-110,40 C-130,-80 -70,-150 0,-150 C70,-150 130,-80 110,40 L130,170 L-130,170Z" fill="#2A2A2E"/>
  <path d="M-110,-40 C-170,0 -180,90 -160,170 L-120,170 C-130,100 -110,40 -90,10Z" fill="#2A2A2E"/><path d="M110,-40 C170,0 180,90 160,170 L120,170 C130,100 110,40 90,10Z" fill="#2A2A2E"/>
  <circle cy="-190" r="78" fill="#2A2A2E"/></g><ellipse cy="-176" rx="54" ry="50" fill="#6B6560"/><circle cx="-20" cy="-196" r="8" fill="${INK}"/><circle cx="20" cy="-196" r="8" fill="${INK}"/>
  <path d="M-44,-216 L44,-216" stroke="#1A1A1C" stroke-width="12" stroke-linecap="round"/><ellipse cy="-160" rx="22" ry="12" fill="#4A4542"/><path d="M-20,-140 Q0,-128 20,-140" stroke="${INK}" stroke-width="5" fill="none"/></g>`}
function photo(p,w,h){ // a group photo of four friends; "you" in lime sneakers, Raka with his eyes closed
  const F=[['f0',{shirt:'#D9653B',shirtDark:'#B04E2B',skin:'#B97A52',skin2:'#A0663F'}],['f1',{shirt:'#2F7F86',shirtDark:'#1F5F66'}],['f2',{shirt:'#8E5BB5',shirtDark:'#6E4595',hijab:'#E0B04A',hijab2:'#B88E34',lashes:true,skin:'#C68E66',skin2:'#B07650'}],['f3',{shirt:'#5E8C6A',shirtDark:'#4A7056',skin:'#D19A70',skin2:'#BC845A'}]];
  const s=h/1100;
  return `<clipPath id="${p}c"><rect x="0" y="0" width="${w}" height="${h}" rx="10"/></clipPath><g clip-path="url(#${p}c)"><rect width="${w}" height="${h}" fill="#BFD8E2"/><rect y="${h*.72}" width="${w}" height="${h*.28}" fill="#9CB38A"/>
   ${F.map(([id,o],k)=>`<g transform="translate(${(w*(.17+k*.22)-800*s).toFixed(1)} ${(h*.98-1255*s).toFixed(1)}) scale(${s})">${person(p+id,{...o,shoe:k===1?LIME:'#22242A',big:k===1})}</g>`).join('')}
   <g id="${p}shoeRing" opacity="0"><ellipse cx="${w*.39}" cy="${h*.955}" rx="${w*.13}" ry="${h*.07}" fill="none" stroke="#E0442B" stroke-width="7"/></g>
   <g id="${p}rakaRing" opacity="0"><ellipse cx="${w*.83}" cy="${h*.33}" rx="${w*.1}" ry="${h*.1}" fill="none" stroke="#E0442B" stroke-width="7"/></g></g>`}

// ---------------------------------------------------------------- build
function build(){
  const PAPER=makePaper(W,H,'#EDE4D2',73);makeGrain();
  // ===== The hallway =====
  scene('hall',`<defs><mask id="spm" maskUnits="userSpaceOnUse" x="-600" y="-400" width="2280" height="2720"><rect x="-600" y="-400" width="2280" height="2720" fill="#fff"/><circle id="spc" cx="540" cy="1200" r="150" fill="#000"/></mask></defs>
    <g id="hallCam"><rect x="-600" y="-400" width="2280" height="2720" fill="#E6DECD"/><rect x="-600" y="1150" width="2280" height="1170" fill="#C9B391"/><rect y="1150" width="1080" height="770" fill="#C9B391"/><rect y="1140" width="1080" height="18" fill="#B49C78"/>
    ${[200,540,880].map(x=>`<g filter="url(#sticker)"><rect x="${x-120}" y="700" width="240" height="440" rx="6" fill="#B9BCC2"/></g><path d="M${x},700 L${x},1140" stroke="#9A9DA3" stroke-width="6"/><circle cx="${x+150}" cy="900" r="12" fill="#E0B04A"/>`).join('')}
    <rect x="0" y="640" width="1080" height="30" fill="#D4CAB6"/>
    <g id="hallPeople">${PL.map(([id,o])=>`<g id="${id}T">${person(id,o)}</g>`).join('')}<g id="cwT">${person('cw',COW)}</g></g>
    <g id="balls">${BALL('ballW')}${BALL('ballB')}</g>
    <rect id="spot" x="-600" y="-400" width="2280" height="2720" fill="#0B0B0D" mask="url(#spm)" opacity="0"/>
    <g id="cowRingG" opacity="0"><ellipse id="cowRing" rx="170" ry="330" fill="none" stroke="#E0442B" stroke-width="12" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></g></g>
    <g transform="translate(540 760) rotate(-4)">${sticker('hStop','STOP!','#E0442B','#FFF3D6',380,96)}</g>
    <g transform="translate(540 960) rotate(3)">${sticker('h15','15?',LIME,INK,260,110)}</g>
    <g transform="translate(700 940)">${CHECK('h15ok',1.2)}</g>
    <g transform="translate(540 760) rotate(-3)">${sticker('hSapi','SAPI?!',LIME,INK,360,90)}</g>`,
    `<div class="abs" id="rew" style="inset:0;opacity:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.08) 0 3px,transparent 3px 9px)"><div style="position:absolute;left:90px;top:520px;font:900 120px/1 Arch;color:#fff;text-shadow:0 6px 18px rgba(0,0,0,.5)">◀◀</div></div>`);
  over('hall',capBlock('cQ',[words('Hitung operan'),mark('tim baju putih')],'left:70px;top:280px;font-size:74px'));
  // the cow costume: a hood with horns and ears, white patches on the suit
  I('cw_head').insertAdjacentHTML('beforeend',`<path d="M690,470 C660,330 720,280 800,280 C880,280 940,330 910,470 C905,420 890,350 800,340 C710,350 695,420 690,470Z" fill="#1E1F24"/>
    <path d="M760,300 C780,290 800,296 806,318 C790,330 770,324 760,300Z" fill="#F4F1EA"/>
    <path d="M712,318 C690,280 694,250 712,236 C716,262 726,288 736,304Z" fill="#E9D8B4"/><path d="M888,318 C910,280 906,250 888,236 C884,262 874,288 864,304Z" fill="#E9D8B4"/>
    <ellipse cx="660" cy="360" rx="44" ry="22" fill="#1E1F24" transform="rotate(-24 660 360)"/><ellipse cx="660" cy="360" rx="26" ry="11" fill="#F2A7A0" transform="rotate(-24 660 360)"/>
    <ellipse cx="940" cy="360" rx="44" ry="22" fill="#1E1F24" transform="rotate(24 940 360)"/><ellipse cx="940" cy="360" rx="26" ry="11" fill="#F2A7A0" transform="rotate(24 940 360)"/>`);
  I('cw_in').querySelector('path[fill="#1E1F24"]').insertAdjacentHTML('afterend',`<path d="M680,640 C700,610 750,620 740,670 C730,710 680,700 680,640Z" fill="#F4F1EA"/><path d="M860,700 C900,680 940,720 910,770 C880,800 840,760 860,700Z" fill="#F4F1EA"/><path d="M760,840 C800,820 840,850 820,900 C790,930 750,890 760,840Z" fill="#F4F1EA"/><ellipse cx="800" cy="980" rx="40" ry="22" fill="#F2A7A0"/>`);

  // ===== You're not alone: the crowd and the 1999 study =====
  const heads=[];for(let r=0;r<4;r++)for(let c=0;c<8;c++)heads.push([170+c*100+(r%2)*0,820+r*105,r*8+c]);
  scene('crowd',`<rect width="1080" height="1920" fill="#DCE6E3"/>
    ${heads.map(([x,y,k])=>`<g transform="translate(${x} ${y})"><g id="cr${k}" opacity="0"><g filter="url(#sticker)"><circle cy="-10" r="30" fill="${['#C98B62','#B97A52','#D19A70','#C68E66'][k%4]}"/><path d="M-44,46 C-44,10 44,10 44,46Z" fill="${['#2F7F86','#D9653B','#8E5BB5','#5E8C6A','#E0B04A'][k%5]}"/></g>
      <circle cx="-10" cy="-12" r="3.6" fill="${INK}"/><circle cx="10" cy="-12" r="3.6" fill="${INK}"/><g id="crq${k}" opacity="0"><text y="-50" text-anchor="middle" font-family="ArchBlack" font-size="40" fill="#8A9096">?</text></g><g id="cre${k}" opacity="0"><text y="-50" text-anchor="middle" font-family="ArchBlack" font-size="40" fill="#C43A26">!</text></g>
      <rect id="crd${k}" x="-46" y="-42" width="92" height="90" fill="#DCE6E3" opacity="0"/></g></g>`).join('')}
    <g transform="translate(540 390)">${card('crCard','Simons &amp; Chabris, 1999','Eksperimen “gorila” · Harvard',760)}</g>
    <g transform="translate(830 650) scale(.62)"><g id="crGor" opacity="0">${gorilla()}</g></g>
    <g transform="translate(540 1000) rotate(-6)">${stamp('crStamp','±50% NGGAK LIHAT','#C43A26',800,70)}</g>`,
    `<div class="abs" id="crCm" style="left:0;width:1080px;top:330px;text-align:center;opacity:0"><span style="display:inline-block;background:#17181A;color:#FFF3D6;font:800 50px/1.25 Arch;padding:22px 34px 20px;border-radius:14px;transform:rotate(-1.5deg)">Kamu lihat sapinya?<br><span style="color:${LIME}">Jujur di komen!</span></span></div>`);

  // ===== The group photo =====
  const PW=560,PH=390;
  const bub=(id,x,y,w,txt,fill='#FFFDF7',name='')=>`<g id="${id}" opacity="0" transform="translate(${x} ${y})"><g filter="url(#sticker)"><rect x="0" y="0" width="${w}" height="${name?100:76}" rx="22" fill="${fill}"/></g>
    ${name?`<text x="22" y="34" font-family="Int" font-weight="800" font-size="24" fill="${name[1]}">${name[0]}</text>`:''}<text x="22" y="${name?78:50}" font-family="Int" font-weight="700" font-size="33" fill="${INK}">${txt}</text></g>`;
  scene('chat',`<rect width="1080" height="1920" fill="#E9E1D0"/>
    <g transform="translate(490 900)"><g filter="url(#sticker)"><rect x="-380" y="-560" width="760" height="1120" rx="56" fill="#1E2030"/></g>
     <rect x="-356" y="-536" width="712" height="1072" rx="40" fill="#EFE7DA"/>
     <path d="M-356,-496 A40,40 0 0 1 -316,-536 L316,-536 A40,40 0 0 1 356,-496 L356,-430 L-356,-430Z" fill="#2E7D6B"/>
     <text x="-310" y="-472" font-family="Int" font-weight="800" font-size="36" fill="#fff">Geng Kos</text><text x="-310" y="-440" font-family="Int" font-weight="600" font-size="24" fill="#CFEDE3">Raka, Sari, Bayu, Tono</text>
     <g id="cv1">
      <g id="m1" opacity="0" transform="translate(-230 -405)"><g filter="url(#sticker)"><rect x="-10" y="-10" width="${PW+20}" height="${PH+80}" rx="22" fill="#DDF6C8"/></g><g>${photo('pa',PW,PH)}</g>
        <text id="m1t" x="10" y="${PH+48}" font-family="Int" font-weight="800" font-size="36" fill="${INK}">Gimana?</text></g>
      ${bub('r1',-330,85,380,'WKWKWK Raka merem','#FFFDF7',['Bayu','#D9653B'])}
      ${bub('r2',-330,205,360,'Raka ngantuk ya?','#FFFDF7',['Sari','#8E5BB5'])}
      ${bub('r3',-330,325,300,'HAHAHA Raka','#FFFDF7',['Tono','#5E8C6A'])}</g>
     <g id="cv2" opacity="0">
      <g id="m2" opacity="0" transform="translate(-230 -405)"><g filter="url(#sticker)"><rect x="-10" y="-10" width="${PW+20}" height="${PH+80}" rx="22" fill="#DDF6C8"/></g><g>${photo('pb',PW,PH)}</g>
        <text x="10" y="${PH+48}" font-family="Int" font-weight="800" font-size="34" fill="${INK}">Lihat deh, sepatu baruku!</text></g>
      ${bub('s1',-330,85,300,'Wih, keren!','#FFFDF7',['Bayu','#D9653B'])}
      ${bub('s2',-330,205,330,'Beli di mana?','#FFFDF7',['Sari','#8E5BB5'])}
      ${bub('s3',-330,325,420,'Sepatunya bagus banget','#FFFDF7',['Tono','#5E8C6A'])}</g></g>
    <g transform="translate(800 1150)">${cloud('think',380,240,[-150,-120],`<g transform="translate(0 6)">${SNEAKER(1.5)}</g><g id="thinkX" opacity="0"><path d="M-90,-60 L90,70 M90,-60 L-90,70" stroke="#E0442B" stroke-width="12" stroke-linecap="round"/></g>`)}</g>
    <g transform="translate(700 470) rotate(6)">${tapeLabel('lihatApa','LIHAT APA?',54,LIME)}</g>
    <g transform="translate(850 560)">${CHECK('chOk',1.1)}</g>`);

  // ===== The lesson =====
  const lc=(id,y,title,icon)=>`<g transform="translate(490 ${y})"><g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="-370" y="-90" width="740" height="180" rx="14" fill="#FBF6EA"/></g>
     <g transform="translate(-270 0)">${icon}</g><text x="-170" y="18" font-family="ArchBlack" font-size="52" fill="${INK}">${title}</text>
     <g transform="translate(290 0)"><path d="M-40,0 L30,0 M8,-22 L32,0 L8,22" stroke="#C43A26" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g></g>`;
  scene('lesson',`<rect width="1080" height="1920" fill="#DDE3EA"/>
    ${lc('ls1',560,'CERITA',`<g filter="url(#sticker)"><path d="M-60,-40 L60,-40 L60,30 L-10,30 L-40,56 L-36,30 L-60,30Z" fill="#FFD98A"/></g>`)}
    ${lc('ls2',780,'PRESENTASI',`<g filter="url(#sticker)"><rect x="-62" y="-44" width="124" height="80" rx="6" fill="#9FC3CF"/></g><path d="M-40,20 L-14,-6 L8,10 L40,-22" stroke="${INK}" stroke-width="6" fill="none"/>`)}
    ${lc('ls3',1000,'KIRIM FOTO',`<g filter="url(#sticker)"><rect x="-60" y="-44" width="120" height="88" rx="8" fill="#BFD8E2"/></g><circle cx="20" cy="-14" r="12" fill="#FFE07A"/><path d="M-60,30 L-20,-6 L10,22 L30,6 L60,30Z" fill="#7FA36E"/>`)}`);
  over('lesson',capBlock('lsCap',[words('Kasih tahu dulu:'),mark('lihat ke mana.')],'left:70px;top:1150px;font-size:76px'));

  const ov=document.createElement('div');ov.id='paperOv';ov.style.backgroundImage=`url(${PAPER})`;stage.appendChild(ov);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  const v=document.createElement('div');v.id='vig';stage.appendChild(v);
  const f=document.createElement('div');f.id='fade';stage.appendChild(f);
  const fl=document.createElement('div');fl.id='flashT';fl.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;z-index:700;pointer-events:none';stage.appendChild(fl);
  const bg=document.createElement('div');bg.innerHTML=logoBadge('bugLogo',884,236,74);stage.appendChild(bg.firstElementChild);I('bugLogo').style.zIndex=800;
  over('hall',capBlock('thCap',[words('Berapa operannya?'),mark('Kamu lihat sapinya?')],'left:70px;width:940px;top:280px;font-size:74px;display:none'));
}

// ---------------------------------------------------------------- renderers
function slam(id,a,t,x,y,rot,dur=.2){const st=P(t,a,dur);I(id).setAttribute('opacity',st>0?1:0);const k=st>0?Math.sin(t*80)*7*(1-P(t,a+.05,.3)):0;
  tr(id,`translate(${(x+k).toFixed(1)} ${y}) rotate(${rot}) scale(${lerp(2.1,1,E.outCubic(st))})`)}
// place one person: feet at (x,y); hands to local points; legs swing while walking
function placePerson(pre,x,y,T,o){
  const s=scale(y);tr(pre+'T',`translate(${(x-800*s).toFixed(1)} ${(y-1255*s).toFixed(1)}) scale(${s.toFixed(4)})`);
  const sw=o.walk?Math.sin(T*9+(o.ph||0))*22:0;tr(pre+'legL',`rotate(${sw.toFixed(1)} 771 960)`);tr(pre+'legR',`rotate(${(-sw).toFixed(1)} 829 960)`);
  const toL=(gx,gy)=>[(gx-(x-800*s))/s,(gy-(y-1255*s))/s];
  let hL=[700,930],hR=[900,930];
  if(o.hold){hL=toL(o.hold[0]-30,o.hold[1]);hR=toL(o.hold[0]+30,o.hold[1])}
  else if(o.reach){const r=toL(o.reach[0],o.reach[1]);hL=[lerp(700,r[0]-60,.6),lerp(930,r[1],.6)];hR=[lerp(900,r[0]+60,.6),lerp(930,r[1],.6)]}
  if(o.wave){hR=[980+Math.sin(T*16)*40,330];}
  poseChar(pre,{open:o.open??(.95-blinkAt(T,o.blinks||[])*.85),look:o.look||[0,0],headR:(o.headR||0)+Math.sin(T*1.7+(o.ph||0))*1.5+(o.walk?Math.sin(T*9)*1.5:0),bodyDy:o.walk?-Math.abs(Math.sin(T*9))*10:0,
    smile:o.smile??.2,mouthO:o.mouthO||0,hL,hR,tt:T});
  return s}
function renderHallAt(T,t){ // draw the hallway at choreography time T
  const bw=ballState('w',T),bb=ballState('b',T),cs=cowState(T);
  const order=[];
  PL.forEach(([id],i)=>{const [x,y]=plPos(i,T);const team=i<3?bw:bb;
    const hold=team.holder===i?[team.x,team.y]:null;const reach=team.holder===-1&&team.to===i&&team.p>.4?[team.x,team.y]:null;
    const mv=Math.abs(plPos(i,T+.05)[0]-x)>1.2;
    placePerson(id,x,y,T,{hold,reach,walk:mv&&T>0,ph:i,look:[clamp((team.x-x)/260,-1,1),.2],blinks:[1.2+i*.7,5+i*.9,9.4+i*.5,13+i*.3]});order.push([y,id+'T'])});
  placePerson('cw',cs.x,cs.y,T,{walk:cs.walk,wave:cs.wave,smile:.6,look:[0,0],blinks:[7.8]});order.push([9999,'cwT']);
  order.sort((a,b)=>a[0]-b[0]).forEach(([,id])=>I('hallPeople').appendChild(I(id)));
  tr('ballW',`translate(${bw.x.toFixed(1)} ${bw.y.toFixed(1)}) rotate(${(T*400%360).toFixed(0)})`);tr('ballB',`translate(${bb.x.toFixed(1)} ${bb.y.toFixed(1)}) rotate(${(T*-380%360).toFixed(0)})`);
  return {bw,cs}}
// time u inside line 4 -> hallway time during the replay
function replayT(u){const U=[0,1.0,2.0,2.83,4.34],T=[6.3,7.6,8.2,9.2,11.0];if(u<=0)return 6.3;for(let i=1;i<U.length;i++)if(u<=U[i])return lerp(T[i-1],T[i],(u-U[i-1])/(U[i]-U[i-1]));return 11+(u-4.34)}
function renderHall(t,thumb=false){
  const s2=L[2].a,s3=L[3].a,s4=L[4].a,s7=L[7].a;
  let T,spot=0,spotAt=null,ring=0,rew=0;
  if(thumb)T=8.6;
  else if(t>=TAILA)T=Math.min(0,t-DUR);
  else if(t<s2)T=Math.min(t,COUNT_END);
  else if(t<s4-.9)T=COUNT_END;
  else if(t<s4){const p=E.inOutCubic(P(t,s4-.9,.85));T=lerp(COUNT_END,6.3,p);rew=1}
  else if(t<s7-.5){T=replayT(t-s4)}
  else{T=6.3+(t-s7)*1.1}
  const {bw,cs}=renderHallAt(T,t);
  // spotlight: on the cow during the replay, on the ball during "otak cuma lihat..."
  if(!thumb&&t>=s4&&t<s7-.5){spot=.55*P(t,s4,.3);spotAt=[cs.x,cs.y-260];ring=1}
  if(!thumb&&t>=s7-.5&&t<TAILA){spot=.82*P(t,s7-.4,.4);spotAt=[bw.x,bw.y]}
  I('spot').setAttribute('opacity',spot);if(spotAt){at('spc','cx',spotAt[0].toFixed(1));at('spc','cy',spotAt[1].toFixed(1));at('spc','r',ring?300:130)}
  I('cowRingG').setAttribute('opacity',(ring||thumb)?1:0);tr('cowRingG',`translate(${cs.x.toFixed(1)} ${(cs.y-290).toFixed(1)}) rotate(-6)`);
  // camera: push in on the cow during the replay
  let k=1,cx=540,cy=960;
  if(!thumb&&t>=s4-.1&&t<s7-.5){const z=E.inOutCubic(P(t,s4-.1,.5))*(1-E.inOutCubic(P(t,s4+4.0,.5)));k=1+.6*z;cx=lerp(540,clamp(cs.x,260,820),z);cy=lerp(960,cs.y-330,z)}
  tr('hallCam',`translate(${(540-k*cx).toFixed(1)} ${(960-k*cy).toFixed(1)}) scale(${k.toFixed(4)})`);
  drawp('cowRing',thumb?1:E.outCubic(P(t,s4+.25,.4)));
  I('rew').style.opacity=rew*(.8+.2*Math.sin(t*30));
  // stop / 15 / sapi
  const fr=!thumb&&t>=s2&&t<s4-.9;
  popIn('hStop',fr?P(t,s2+.05,.2)*(1-P(t,s2+1.1,.2)):0,0,0,0);
  popIn('h15',fr?P(t,s2+1.62,.22)*(1-P(t,s3+1.35,.15)):0,0,0,0);popIn('h15ok',fr?P(t,s3+.05,.22)*(1-P(t,s3+1.35,.15)):0,0,0,-8);
  popIn('hSapi',fr?P(t,s3+1.45,.22):0,0,0,0);
  const c=I('cQ');const capOn=!thumb&&(t<s2||t>=TAILA);c.style.display=capOn?'':'none';
  if(capOn){const t0=t>=TAILA?TAILA+.2:-.6;reveal(c,t,t0,.1,.5);hlp(c,E.outCubic(P(t,t0+.9,.4)))}
  I('thCap').style.display=thumb?'':'none';if(thumb){reveal(I('thCap'),9,0);hlp(I('thCap'),1)}
}
function renderCrowd(t){
  const s5=L[5].a,s6=L[6].a,s7=L[7].a;
  for(let k=0;k<32;k++){const R=hash(k*7.3);popIn('cr'+k,P(t,s5+.2+R*.8,.25),0,0,0);
    const miss=hash(k*3.1)<.5;const split=P(t,s6+5.3+R*.5,.25);
    I('crq'+k).setAttribute('opacity',miss?split:0);I('cre'+k).setAttribute('opacity',miss?0:split);at('crd'+k,'opacity',miss?split*.45:0)}
  const kc=P(t,s6+.2,.35);I('crCard').setAttribute('opacity',kc>0?1:0);tr('crCard',`rotate(${lerp(-8,-2,E.outBack(kc))}) scale(${E.outBack(kc)||.001})`);
  popIn('crGor',P(t,s6+3.75,.3),0,0,0);
  slam('crStamp',s6+6.85,t,0,0,0);if(t<s6+6.85)I('crStamp').setAttribute('opacity',0);
  const cm=P(t,s5+.3,.3)*(1-P(t,s6-.1,.25));I('crCm').style.opacity=cm;I('crCm').style.transform=`scale(${lerp(.85,1,E.outBack(cm))})`;
}
function posePhoto(p,t){const F=['f0','f1','f2','f3'];F.forEach((id,k)=>{placeSimple(p+id,k===3?0:1,t,k)})}
function placeSimple(pre,open,t,k){poseChar(pre,{open:open?.95-blinkAt(t,[2+k])*.85:0,look:[0,0],smile:.55,hL:[700,940],hR:[900,940],tt:0});tr(pre+'legL','');tr(pre+'legR','')}
function renderChat(t){
  const s8=L[8].a,s9=L[9].a,s10=L[10].a,s11=L[11].a,s12=L[12].a;
  posePhoto('pa',t);posePhoto('pb',t);
  const mIn=(id,a)=>{const p=E.outBack(P(t,a,.3));I(id).setAttribute('opacity',p>0?1:0);return p};
  const p1=mIn('m1',s9+.3);
  const v2=P(t,s12-.1,.3);I('cv1').setAttribute('opacity',1-v2);I('cv2').setAttribute('opacity',v2);
  popIn('think',P(t,s9+2.4,.3)*(1-P(t,s12-.1,.25)),0,0,0);
  [s10+.15,s10+.8,s10+1.4].forEach((a,k)=>{const p=E.outBack(P(t,a,.3));I('r'+(k+1)).setAttribute('opacity',p>0?1:0)});
  I('parakaRing').setAttribute('opacity',P(t,s10+1.5,.25));
  I('thinkX').setAttribute('opacity',P(t,s10+2.2,.2));
  popIn('lihatApa',P(t,s11+1.6,.25)*(1-P(t,s12-.1,.2)),0,0,0);
  at('m1t','fill',t>=s11+1.6&&t<s12?'#C43A26':INK);
  mIn('m2',s12+.35);I('pbshoeRing').setAttribute('opacity',P(t,s12+1.3,.25));
  [s12+2.1,s12+2.55,s12+3.0].forEach((a,k)=>{const p=E.outBack(P(t,a,.3));I('s'+(k+1)).setAttribute('opacity',p>0?1:0)});
  popIn('chOk',P(t,s12+3.2,.25),0,0,-8);
}
function renderLesson(t){
  const s13=L[13].a;
  [s13+.05,s13+.75,s13+2.0].forEach((a,k)=>{const p=P(t,a,.3);I('ls'+(k+1)).setAttribute('opacity',p>0?1:0);tr('ls'+(k+1),`scale(${(E.outBack(p)||.001).toFixed(3)})`)});
  const c=I('lsCap');reveal(c,t,s13+3.3,.08,.5);hlp(c,E.outCubic(P(t,s13+4.4,.4)));
}

// ---------------------------------------------------------------- timeline
const SC=[
 {id:'hall',a:0,b:L[5].a-.05,r:renderHall},
 {id:'crowd',a:L[5].a-.35,b:L[7].a-.5,tin:'slide',r:renderCrowd},
 {id:'hall',a:L[7].a-.5,b:L[8].a,tin:'flash',r:renderHall},
 {id:'chat',a:L[8].a-.35,b:L[13].a,tin:'slide',r:renderChat},
 {id:'lesson',a:L[13].a-.35,b:TAILA,tin:'slide',r:renderLesson},
 {id:'hall',a:TAILA,b:DUR+1,tin:'flash',r:renderHall},
];
const TR=.35;
async function renderFrame(t){
  PEND=[];
  $$('.scene').forEach(e=>e.style.display='none');
  if(t<0){I('bugLogo').style.display='none';const el=I('hall');el.style.display='block';el.style.transform='';renderHall(0,true);I('flashT').style.opacity=0;
    $$('.zw').forEach(z=>z.style.transform='');$('#grain').getContext('2d').drawImage(GRAIN[0],0,0);$('#fade').style.opacity=0;renderSubs(t,true);await Promise.all(PEND);return}
  I('bugLogo').style.display='';
  const vis=SC.filter(s=>t>=s.a&&t<s.b);let fl=0;
  SC.forEach((s,i)=>{if(!vis.includes(s))return;const el=I(s.id);el.style.display='block';let x=0,y=0,shade=0;
    if(s.tin==='slide'&&t<s.a+TR){const p=E.inOutCubic(P(t,s.a,TR));x=(1-p)*W}
    const nx=SC[i+1];if(nx&&nx.tin==='slide'&&t>=nx.a){const p=E.inOutCubic(P(t,nx.a,TR));x=-p*W*.29;shade=p*.5}
    if(nx&&nx.tin==='flash'&&t>=nx.a&&nx.id!==s.id)el.style.display='none';
    el.style.transform=`translate(${x}px,${y}px)`;el.style.zIndex=i+1;$('.shade',el).style.opacity=shade;if(el.style.display==='block')s.r(t)});
  // the hallway scene object is shared by three timeline entries: render the active one last
  const hv=vis.filter(s=>s.id==='hall');if(hv.length){const s=hv[hv.length-1];I('hall').style.display='block';s.r(t)}
  SC.forEach(s=>{if(s.tin==='flash')fl=Math.max(fl,Math.max(0,1-Math.abs(t-s.a-.02)/.14)*(t>s.a-.12?1:0))});
  I('flashT').style.opacity=fl.toFixed(3);
  $('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);
  $('#fade').style.opacity=0;
  let li=0;for(let i=0;i<L.length;i++)if(t>=L[i].a-.02)li=i;
  const steady=t<L[2].a||t>=TAILA||(t>=L[4].a-.9&&t<L[5].a);
  const z=steady?1:(li%2?1.05:1)*(1+.012*P(t,L[li].a,3));
  vis.forEach(sc=>{const zw=$('.zw',I(sc.id));if(zw)zw.style.transform=`scale(${z.toFixed(4)})`});
  renderSubs(t);await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','600 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();initSubs();await precomputeSubs(renderFrame);await renderFrame(0);return true})();
if(location.hash.startsWith('#play'))window.ready.then(()=>{const t0=performance.now();const loop=()=>{renderFrame(((performance.now()-t0)/1000)%DURATION);requestAnimationFrame(loop)};loop()});
