// ===================== Episode 7: Wajah yang Sama (the Kuleshov effect) =====================
const W=1080,H=1920;
const SKIN='#C98B62',SKIN2='#B5754C',INK='#17181A';
const L=window.TL.L.map(([a,b])=>({a,b}));
const TAIL=L[15].a+1.12;           // "...Coba lagi." -> cut back to the bakso (loop)
const DUR=L[15].b-.04;
window.SUB_CFG={hideLines:[0,1,2,3,15],y:()=>1350};
const stage=document.getElementById('stage');
function scene(id,svg,html=''){const d=document.createElement('div');d.className='scene';d.id=id;
  d.innerHTML=`<div class="zw" style="position:absolute;inset:0;transform-origin:540px 960px"><svg class="full" viewBox="0 0 1080 1920">${svg}</svg>${html}</div><div class="shade"></div>`;stage.appendChild(d);return d}
function over(id,html){I(id).insertAdjacentHTML('beforeend',html)}
const MAN={shirt:'#3F5E73',shirtDark:'#2E4757'};
const DINDA={shirt:'#E8A0A8',shirtDark:'#C98088',hijab:'#D97A8A',hijab2:'#B85E6E',lashes:true,skin:'#C68E66',skin2:'#B07650'};
const IBU={shirt:'#C98F5A',shirtDark:'#A87444',hijab:'#5E8C78',hijab2:'#4A7060',lashes:true,skin:'#C68E66',skin2:'#B07650'};
const RAKA={shirt:'#2F7F86',shirtDark:'#1F5F66'};

INCLUDE_RIG

// ---------------------------------------------------------------- pieces
const charAt=(pre,o,x,y,s)=>`<g transform="translate(${(x-800*s).toFixed(1)} ${(y-430*s).toFixed(1)}) scale(${s})">${makeChar(pre,o)}</g>`;
function card(id,l1,l2,w=640){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="-95" width="${w}" height="190" rx="6" fill="#FBF6EA"/></g>
  <rect x="-80" y="-112" width="160" height="34" fill="rgba(232,222,196,.92)" transform="rotate(-3)"/>
  <text y="-10" text-anchor="middle" font-family="Type" font-weight="700" font-size="44" fill="${INK}">${l1}</text>
  <text y="46" text-anchor="middle" font-family="Type" font-weight="700" font-size="28" fill="#5E554A">${l2}</text></g>`}
function tapeLabel(id,txt,fs=40,bg='rgba(232,222,196,.95)',fg=INK){const w=txt.length*fs*.62+56;return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.8}" width="${w}" height="${fs*1.6}" fill="${bg}" transform="rotate(-2)"/>
  <text y="${fs*.32}" text-anchor="middle" font-family="Type" font-weight="700" font-size="${fs}" fill="${fg}" letter-spacing="2">${txt}</text></g>`}
function stamp(id,txt,col,w=520,fs=86){return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.75}" width="${w}" height="${fs*1.5}" rx="14" fill="rgba(255,253,247,.75)" stroke="${col}" stroke-width="11"/>
  <text y="${fs*.34}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${col}" letter-spacing="3">${txt}</text></g>`}
function sticker(id,txt,bg,fg,w,fs=50){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="${-fs*.95}" width="${w}" height="${fs*1.9}" rx="18" fill="${bg}"/></g>
  <text y="${fs*.36}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${fg}">${txt}</text></g>`}
function bubble(id,w,h,tail,inner,fill='#FFFDF7'){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="30" fill="${fill}"/><path d="${tail}" fill="${fill}"/></g>${inner}</g>`}
const BANG=(id,s=1)=>`<g id="${id}" opacity="0"><g transform="scale(${s})"><path d="M-22,-110 L22,-110 L12,10 L-12,10Z" fill="#E0442B" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cy="42" r="17" fill="#E0442B" stroke="${INK}" stroke-width="6"/></g></g>`;
const CHECK=(id,s=1)=>`<g id="${id}" opacity="0"><g transform="scale(${s})"><g filter="url(#sticker)"><circle r="46" fill="${LIME}" stroke="${INK}" stroke-width="5"/></g><path d="M-22,2 L-6,18 L24,-16" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
const SEPIA=`<filter id="sep" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".393 .769 .189 0 0  .349 .686 .168 0 0  .272 .534 .131 0 0  0 0 0 1 0"/></filter>`;

// ---- the three pictures shown before the face (each drawn in a local box of about +-400) ----
const BG={bakso:'#E9A04A',duka:'#8E98A4',kucing:'#F4C3CC'};
function baksoArt(p){
  const balls=[[-150,-70,62],[-30,-96,58],[100,-74,64],[200,-40,50],[20,-30,56]];
  return `<g id="${p}"><g filter="url(#sticker)">
   <ellipse cx="0" cy="250" rx="300" ry="40" fill="rgba(80,40,10,.25)"/>
   <path d="M-340,-40 C-330,160 -180,262 0,262 C180,262 330,160 340,-40 Z" fill="#FBF7EE" stroke="${INK}" stroke-width="6"/>
   <path d="M-326,20 C-300,40 300,40 326,20" stroke="#D2402E" stroke-width="16" fill="none"/>
   <g transform="translate(-120 150) scale(1.1)"><ellipse cx="0" cy="0" rx="42" ry="30" fill="#D2402E"/><circle cx="34" cy="-30" r="16" fill="#D2402E"/><path d="M28,-48 L32,-60 L38,-48 L44,-58 L46,-44Z" fill="#E0442B"/><path d="M-40,-6 C-70,-40 -60,-70 -30,-60 C-50,-40 -40,-20 -30,-14" fill="#2E7D4F"/><path d="M48,-30 L62,-26 L48,-22Z" fill="#F2C94C"/><path d="M-10,28 L-14,50 M10,28 L14,50" stroke="#D2402E" stroke-width="6"/></g>
   <path d="M60,170 C90,120 150,110 190,130 C150,140 120,160 100,200Z" fill="#2E7D4F"/><circle cx="210" cy="150" r="20" fill="#F08AA0"/>
   <ellipse cx="0" cy="-40" rx="340" ry="112" fill="#FBF7EE" stroke="${INK}" stroke-width="6"/>
   <ellipse cx="0" cy="-36" rx="304" ry="90" fill="#C9843A"/></g>
   ${Array.from({length:9},(_,i)=>`<path d="M${-260+i*58},${-20+(i%3)*10} C${-230+i*58},${-60} ${-200+i*58},${10} ${-170+i*58},${-34}" stroke="${i%2?'#F4E7C4':'#F2C94C'}" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}
   <ellipse cx="0" cy="-40" rx="290" ry="80" fill="#D69446" opacity=".35"/>
   ${balls.map(([x,y,r],i)=>`<g filter="url(#sticker)"><circle cx="${x}" cy="${y}" r="${r}" fill="#8A5A3A"/></g><circle cx="${x-r*.3}" cy="${y-r*.35}" r="${r*.32}" fill="#A87350"/>${[0,1,2,3].map(k=>`<circle cx="${x+Math.cos(k*1.9+i)*r*.5}" cy="${y+Math.sin(k*1.9+i)*r*.5}" r="4" fill="#6A4028"/>`).join('')}`).join('')}
   ${Array.from({length:14},(_,i)=>{const R=mulberry(40+i);const x=-240+R()*480,y=-90+R()*90;return i%2?`<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#4CAF50" stroke-width="5"/>`:`<path d="M${x},${y} l10,-6 l6,10 l-12,4z" fill="#9A5A28"/>`}).join('')}
   <path d="M-300,-40 C-300,40 300,40 300,-40" stroke="#FBF7EE" stroke-width="22" fill="none"/>
   <path d="M-340,-40 C-330,30 330,30 340,-40" stroke="${INK}" stroke-width="5" fill="none" opacity=".5"/>
   <g transform="translate(210 -110) rotate(32)"><g filter="url(#sticker)"><path d="M-46,0 C-46,-40 46,-40 46,0 C46,30 -46,30 -46,0Z" fill="#FBF7EE"/><rect x="-14" y="-190" width="28" height="170" rx="12" fill="#FBF7EE"/></g></g>
   <g id="${p}st" fill="none" stroke="#FFFDF7" stroke-width="16" stroke-linecap="round" opacity=".75">
    <path id="${p}s0" d="M-110,-170 C-150,-220 -70,-260 -110,-320 C-140,-360 -90,-390 -100,-430"/>
    <path id="${p}s1" d="M10,-180 C-30,-240 50,-280 10,-340 C-20,-380 30,-420 20,-460"/>
    <path id="${p}s2" d="M130,-170 C90,-220 170,-260 130,-320 C100,-360 150,-390 140,-430"/></g></g>`}
function dukaArt(p){
  const fl=(x,y,s,c='#FFFDF7')=>`<g transform="translate(${x} ${y}) scale(${s})">${Array.from({length:8},(_,k)=>`<ellipse cx="0" cy="-24" rx="11" ry="24" fill="${c}" stroke="#C9C4B8" stroke-width="2" transform="rotate(${k*45})"/>`).join('')}<circle r="12" fill="#E8C64A"/></g>`;
  return `<g id="${p}">
   <path d="M-120,40 L-200,380 M120,40 L200,380 M0,40 L0,380" stroke="#5A3E2A" stroke-width="16" stroke-linecap="round"/>
   <g filter="url(#sticker)"><rect x="-170" y="-360" width="340" height="420" rx="8" fill="#4A3424"/></g>
   <rect x="-140" y="-330" width="280" height="360" fill="#B8C2CC"/>
   <circle cx="0" cy="-200" r="66" fill="#7E8994"/><path d="M-120,30 C-120,-80 120,-80 120,30Z" fill="#7E8994"/>
   <path d="M60,-360 L170,-360 L170,-250Z" fill="${INK}"/><path d="M90,-360 L170,-280" stroke="#3A3A3A" stroke-width="6"/>
   ${[[-190,40,1.3],[-120,90,1.5],[-40,70,1.2],[40,95,1.5],[120,80,1.3],[190,40,1.2],[-215,-60,1],[215,-60,1.05],[-80,130,1.1],[80,130,1.1],[0,120,1.3]].map(([x,y,s],i)=>`<g filter="url(#sticker)">${fl(x,y,s*1.15,i%4===3?'#F3EEDD':'#FFFDF7')}</g>`).join('')}
   ${[[-250,0],[250,0],[-160,150],[160,150]].map(([x,y])=>`<path d="M${x},${y} c-30,-40 -10,-70 20,-60 c-10,20 -10,40 -20,60z" fill="#4C7A4E"/>`).join('')}
   <g transform="translate(0 205) rotate(-3)"><g filter="url(#sticker)"><path d="M-300,-42 L300,-42 L280,0 L300,42 L-300,42 L-280,0Z" fill="#F4F1EA"/></g>
    <text y="16" text-anchor="middle" font-family="Hand" font-weight="700" font-size="58" fill="#4A3A5A">Turut Berduka Cita</text></g>
   ${[-300,300].map((x,k)=>`<g transform="translate(${x} 120)"><g filter="url(#sticker)"><rect x="-22" y="-10" width="44" height="170" rx="6" fill="#F4F1EA"/></g><path id="${p}fl${k}" d="M0,-60 C18,-36 14,-14 0,-10 C-14,-14 -18,-36 0,-60Z" fill="#FFC44D"/></g>`).join('')}
  </g>`}
function kucingArt(p){
  return `<g id="${p}">
   ${[[-260,-300,1],[250,-260,.8],[-200,-120,.6],[300,-60,.7]].map(([x,y,s],i)=>`<g id="${p}h${i}" transform="translate(${x} ${y})"><path d="${HEART}" fill="#E8577A" transform="scale(${s*5})"/></g>`).join('')}
   <g id="${p}hd"><g filter="url(#sticker)">
    <path d="M-170,-120 L-150,-300 L-40,-190Z" fill="#F2A65A"/><path d="M170,-120 L150,-300 L40,-190Z" fill="#F2A65A"/>
    <ellipse cx="0" cy="-60" rx="200" ry="170" fill="#F2A65A"/></g>
    <path d="M-150,-140 L-142,-250 L-80,-180Z" fill="#F4B2BE"/><path d="M150,-140 L142,-250 L80,-180Z" fill="#F4B2BE"/>
    <path d="M-30,-225 L-20,-170 M0,-230 L0,-170 M30,-225 L20,-170" stroke="#D9803A" stroke-width="10" stroke-linecap="round"/>
    <path d="M-195,-40 L-150,-30 M-190,0 L-150,-8 M195,-40 L150,-30 M190,0 L150,-8" stroke="#D9803A" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="0" cy="10" rx="110" ry="80" fill="#FBE3C8"/>
    <g id="${p}eyes"><ellipse cx="-78" cy="-60" rx="46" ry="52" fill="${INK}"/><ellipse cx="78" cy="-60" rx="46" ry="52" fill="${INK}"/>
     <circle cx="-62" cy="-80" r="17" fill="#fff"/><circle cx="94" cy="-80" r="17" fill="#fff"/><circle cx="-92" cy="-40" r="8" fill="#fff"/><circle cx="64" cy="-40" r="8" fill="#fff"/></g>
    <path id="${p}lid" d="M-130,-118 L130,-118 L130,-118 L-130,-118Z" fill="#F2A65A"/>
    <path d="M-16,-8 L16,-8 L0,10Z" fill="#E8708A"/><path d="M0,10 C-4,30 -30,34 -38,20 M0,10 C4,30 30,34 38,20" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M-60,10 L-180,-4 M-60,24 L-180,30 M60,10 L180,-4 M60,24 L180,30" stroke="#FFFDF7" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="-118" cy="0" rx="22" ry="12" fill="#F08AA0" opacity=".6"/><ellipse cx="118" cy="0" rx="22" ry="12" fill="#F08AA0" opacity=".6"/></g>
   <g filter="url(#sticker)"><path d="M-300,100 L-360,40 L-250,60Z" fill="#B8864E"/><path d="M300,100 L360,40 L250,60Z" fill="#B8864E"/><rect x="-300" y="90" width="600" height="300" rx="10" fill="#C99A5E"/></g>
   <path d="M-300,130 L300,130" stroke="#A97E48" stroke-width="6"/><rect x="-60" y="90" width="120" height="70" fill="#E6D2A8" opacity=".7"/>
   ${[-120,120].map(x=>`<g filter="url(#sticker)"><ellipse cx="${x}" cy="100" rx="56" ry="34" fill="#F2A65A"/></g>${[-24,0,24].map(d=>`<path d="M${x+d},84 L${x+d},104" stroke="#D9803A" stroke-width="5" stroke-linecap="round"/>`).join('')}`).join('')}
  </g>`}
const ART={bakso:baksoArt,duka:dukaArt,kucing:kucingArt};
// the same picture, small, clipped into a w x h frame centred on 0,0
const FIT={bakso:[31,462],duka:[10,740],kucing:[45,690]};
function miniArt(p,kind,w,h,filt=''){const [c,hh]=FIT[kind],s=h*.95/hh,dy=-c*s;return `<clipPath id="${p}c"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="8"/></clipPath>
  <g clip-path="url(#${p}c)" ${filt}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="${BG[kind]}"/><g transform="translate(0 ${dy}) scale(${s})">${ART[kind](p)}</g></g>`}
// a neutral face, small, clipped into a w x h frame centred on 0,0
function miniFace(p,w,h,s,dy=0,filt='',bg='#D9D1C1'){return `<clipPath id="${p}c"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="8"/></clipPath>
  <g clip-path="url(#${p}c)" ${filt}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="${bg}"/>${charAt(p,MAN,0,dy,s)}</g>`}
const NEUTRAL={open:1,look:[-.1,.15],smile:-.3,brow:0,hL:[690,1060],hR:[910,1060]};
function facePose(pre,lt,still=false){poseChar(pre,{...NEUTRAL,open:still?1:1-blinkAt(lt,[.62,3.3])*.9,headR:still?0:Math.sin(lt*1.1)*.7,tt:lt})}
// small kids' things for the old film strip
const COFFIN=`<g><g filter="url(#sticker)"><path d="M-120,-30 L-80,-60 L110,-60 L130,-30 L110,40 L-80,40Z" fill="#6E4A2C"/></g><path d="M-80,-60 L-60,-30 L130,-30" stroke="#4A3020" stroke-width="5" fill="none"/>
  ${[-90,-50].map(x=>`<g transform="translate(${x} -66)">${Array.from({length:6},(_,k)=>`<ellipse cx="0" cy="-10" rx="5" ry="10" fill="#FFFDF7" transform="rotate(${k*60})"/>`).join('')}<circle r="5" fill="#E8C64A"/></g>`).join('')}</g>`;
const GIRL=`<g><g filter="url(#sticker)"><circle cx="-40" cy="-56" r="30" fill="#C98B62"/><path d="M-72,-62 C-76,-100 -4,-100 -8,-62 C-20,-80 -60,-80 -72,-62Z" fill="#2A1E1A"/><path d="M-80,40 L-62,-24 L-18,-24 L0,40Z" fill="#E86A8A"/>
  <circle cx="50" cy="-10" r="26" fill="#A8743E"/><circle cx="32" cy="-32" r="11" fill="#A8743E"/><circle cx="68" cy="-32" r="11" fill="#A8743E"/><ellipse cx="50" cy="30" rx="30" ry="26" fill="#A8743E"/></g>
  <circle cx="42" cy="-14" r="3.5" fill="${INK}"/><circle cx="58" cy="-14" r="3.5" fill="${INK}"/><circle cx="-48" cy="-58" r="3.5" fill="${INK}"/><circle cx="-32" cy="-58" r="3.5" fill="${INK}"/><path d="M-48,-44 Q-40,-38 -32,-44" stroke="${INK}" stroke-width="3" fill="none"/></g>`;
const SOUP=`<g><g filter="url(#sticker)"><ellipse cx="0" cy="10" rx="110" ry="34" fill="#F4F1EA"/></g><ellipse cx="0" cy="4" rx="84" ry="22" fill="#C9843A"/><path d="M-30,-20 C-40,-40 -20,-50 -30,-70 M10,-24 C0,-44 20,-54 10,-74" stroke="#FFFDF7" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>
  <path d="M90,-10 L150,-60" stroke="#C9C4B8" stroke-width="10" stroke-linecap="round"/></g>`;

// ---------------------------------------------------------------- build
const CX=[210,490,770],CY=930,GUESS=['LAPAR','SEDIH','GEMES'],KINDS=['bakso','duka','kucing'];
function build(){
  const PAPER=makePaper(W,H,'#EDE4D2',71);makeGrain();

  // ===== Hook (and the loop back): picture -> the same face =====
  scene('hook',`
    <g id="hB"><rect width="1080" height="1920" fill="${BG.bakso}"/><path d="M0,1180 L1080,1180 L1080,1920 L0,1920Z" fill="#C7402E"/>${Array.from({length:9},(_,i)=>`<rect x="${i*120}" y="1180" width="60" height="740" fill="#E8E0CC" opacity=".55"/>`).join('')}${Array.from({length:6},(_,i)=>`<rect x="0" y="${1210+i*120}" width="1080" height="60" fill="#E8E0CC" opacity=".4"/>`).join('')}
      <g id="hBa" transform="translate(540 1010) scale(1.55)">${baksoArt('hb')}</g></g>
    <g id="hD" opacity="0"><rect width="1080" height="1920" fill="${BG.duka}"/><rect y="1260" width="1080" height="660" fill="#6E7884"/><g transform="translate(540 960) scale(1.3)">${dukaArt('hd')}</g></g>
    <g id="hK" opacity="0"><rect width="1080" height="1920" fill="${BG.kucing}"/><rect y="1320" width="1080" height="600" fill="#E9A9B6"/><g transform="translate(540 980) scale(1.3)">${kucingArt('hk')}</g></g>
    <g id="hF" opacity="0"><rect width="1080" height="1920" fill="#D9D1C1"/><circle cx="540" cy="820" r="520" fill="#E6DFD1"/><circle cx="540" cy="820" r="360" fill="#ECE6DA"/>
      <g id="hFz">${charAt('hf',MAN,540,860,2.45)}</g>
      <g transform="translate(540 1330) rotate(-4)">${sticker('hG0','LAPAR?',LIME,INK,400,84)}${sticker('hG1','SEDIH?','#6E8FC9','#FFFDF7',400,84)}${sticker('hG2','GEMES?','#F08AA0',INK,420,84)}${sticker('hG3','NGGAK PERCAYA?',LIME,INK,640,64)}</g></g>`);
  over('hook',capBlock('cQ',[words('Coba tebak:'),mark('dia ngerasain apa?')],'left:70px;top:280px;font-size:70px'));

  // ===== Same face, three times =====
  scene('same',`<rect width="1080" height="1920" fill="#E4DCCB"/>
    <g id="sAll">${[0,1,2].map(k=>`<g id="sc${k}"><g id="sc${k}t">${`<g transform="translate(0 -300)"><g filter="url(#sticker)"><rect x="-108" y="-82" width="216" height="164" rx="10" fill="#FBF6EA"/></g>${miniArt('sm'+k,KINDS[k],200,148)}</g>`}
       <path d="M0,-200 L0,-180" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M-16,-196 L0,-176 L16,-196" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
       <g filter="url(#sticker)"><rect x="-128" y="-168" width="256" height="336" rx="10" fill="#FBF6EA"/></g>${miniFace('sf'+k,236,316,.78,-12)}
       <g id="sc${k}l" transform="translate(0 215)">${tapeLabel('sc'+k+'lb',GUESS[k],40).replace('opacity="0"','')}</g></g>`).join('')}</g>
    <g id="sGlowT" opacity="0">${[0,1,2].map(k=>`<rect x="${CX[k]-114}" y="${CY-388}" width="228" height="176" rx="14" fill="none" stroke="${LIME}" stroke-width="12"/>`).join('')}</g>
    <g transform="translate(490 430) rotate(-2)">${tapeLabel('sBeda','YANG BEDA CUMA INI',40,LIME)}</g>
    <g transform="translate(490 1160) rotate(-2)">${tapeLabel('sSama','WAJAHNYA SAMA',40)}</g>
    <g transform="translate(490 1215) rotate(-6)">${stamp('sStamp','SAMA PERSIS','#C43A26',720,74)}</g>`);

  // ===== 100 years ago: the cinema, then the film strip =====
  const fr=(id,x,y,inner)=>`<g transform="translate(${x} ${y})"><g id="${id}" opacity="0"><rect x="-150" y="-100" width="300" height="200" fill="#D9CDB5"/>${inner}</g></g>`;
  scene('hist',`<defs>${SEPIA}</defs><rect width="1080" height="1920" fill="#2B2420"/>
    <g id="hsCin"><path id="hsBeam" d="M540,1920 L160,560 L920,560 Z" fill="#FFF3D0" opacity=".08"/>
      <g filter="url(#sticker)"><rect x="150" y="550" width="780" height="590" rx="8" fill="#E8DCC2"/></g>
      <clipPath id="hsScr"><rect x="170" y="570" width="740" height="550"/></clipPath>
      <g clip-path="url(#hsScr)" filter="url(#sep)"><rect x="170" y="570" width="740" height="550" fill="#CFC6B4"/>${charAt('hsf',MAN,540,860,1.25)}</g>
      <rect id="hsFlk" x="170" y="570" width="740" height="550" fill="#000" opacity="0"/>
      ${Array.from({length:9},(_,i)=>`<g transform="translate(${70+i*118} ${1580+(i%2)*40})"><circle cy="-70" r="56" fill="#15110F"/><path d="M-90,60 C-90,-20 90,-20 90,60Z" fill="#15110F"/></g>`).join('')}
      <g transform="translate(540 470) rotate(-2)">${tapeLabel('hsYr','SEKITAR TAHUN 1920',38)}</g></g>
    <g id="hsStrip" opacity="0" filter="url(#sep)"><g filter="url(#sticker)"><rect x="180" y="540" width="720" height="700" rx="6" fill="#1C1814"/></g>
      ${Array.from({length:14},(_,i)=>`<rect x="196" y="${556+i*49}" width="22" height="30" rx="5" fill="#D9CDB5"/><rect x="862" y="${556+i*49}" width="22" height="30" rx="5" fill="#D9CDB5"/>`).join('')}
      ${fr('hsO0',380,660,SOUP)}${fr('hsO1',380,890,COFFIN)}${fr('hsO2',380,1120,GIRL)}
      ${[0,1,2].map(k=>`<g transform="translate(700 ${660+k*230})"><g id="hsF${k}" opacity="0">${miniFace('hsm'+k,300,200,.5,10,'','#CFC6B4')}</g></g>`).join('')}
      <g id="hsBurn" opacity="0"><rect x="180" y="540" width="720" height="700" fill="#0E0B09"/></g></g>
    ${[0,1,2].map(k=>`<g transform="translate(760 ${716+k*230}) rotate(-4)">${tapeLabel('hsL'+k,['LAPAR','DUKA','SAYANG'][k],34,LIME)}</g>`).join('')}
    <g transform="translate(540 390)">${card('hsCard','Lev Kuleshov','Sutradara · Rusia, sekitar 1920',720)}</g>
    <g transform="translate(540 395)">${bubble('hsBub',740,170,'M-200,82 L-250,150 L-120,82Z',`<text y="20" text-anchor="middle" font-family="Hand" font-weight="700" font-size="60" fill="${INK}">"Aktingnya keren banget!"</text>`)}</g>
    <g transform="translate(860 560) rotate(8)">${sticker('hsPlok','PLOK PLOK!',LIME,INK,330,46)}</g>
    <g transform="translate(540 890) rotate(-8)">${stamp('hsLost','HILANG','#E0442B',460,96)}</g>`);

  // ===== 2016: the replication =====
  scene('lab',`<rect width="1080" height="1920" fill="#DCE6E3"/>
    <g transform="translate(540 880)"><g filter="url(#sticker)"><rect x="-370" y="-260" width="740" height="470" rx="26" fill="#2A2D36"/><path d="M-440,210 L440,210 L400,262 L-400,262Z" fill="#9AA0AA"/></g>
     <rect x="-346" y="-236" width="692" height="422" rx="10" fill="#F4F1EA"/>
     <g transform="translate(-200 -60)"><g id="lbCtx">${[0,1,2].map(k=>`<g id="lbC${k}" opacity="${k?0:1}">${miniArt('lbm'+k,KINDS[k],240,200)}</g>`).join('')}</g></g>
     <text x="-70" y="-50" font-family="ArchBlack" font-size="60" fill="${INK}">→</text>
     <g transform="translate(160 -60)">${miniFace('lbf',240,200,.52,10)}</g>
     ${['LAPAR','SEDIH','GEMES'].map((w,k)=>`<g transform="translate(${-220+k*220} 120)"><rect id="lbO${k}" x="-96" y="-34" width="192" height="68" rx="34" fill="#E4DACA" stroke="${INK}" stroke-width="4"/><text x="0" y="13" text-anchor="middle" font-family="Int" font-weight="800" font-size="34" fill="${INK}">${w}</text></g>`).join('')}</g>
    <g transform="translate(540 400)">${card('lbCard','Barratt dkk., 2016','36 orang · 24 klip wajah datar',720)}</g>
    <g transform="translate(540 1240) rotate(-6)">${stamp('lbOk','EFEKNYA ADA','#2E7D4F',720,74)}</g>`,
    `<div class="abs" id="lbFlash" style="inset:0;background:#fff;opacity:0"></div>`);

  // ===== The same "Oke." =====
  const phone=(p,x,lines,tone)=>`<g transform="translate(${x} 830)"><g filter="url(#sticker)"><rect x="-200" y="-380" width="400" height="760" rx="44" fill="#1E2030"/></g>
     <rect x="-182" y="-362" width="364" height="724" rx="32" fill="#EFE7DA"/><rect id="${p}red" x="-182" y="-362" width="364" height="724" rx="32" fill="#E0442B" opacity="0"/>
     <path d="M-182,-330 A32,32 0 0 1 -150,-362 L150,-362 A32,32 0 0 1 182,-330 L182,-262 L-182,-262Z" fill="#2E7D6B"/>
     <clipPath id="${p}av"><circle cx="-128" cy="-312" r="32"/></clipPath><circle cx="-128" cy="-312" r="34" fill="#FFFDF7"/>
     <g clip-path="url(#${p}av)"><rect x="-162" y="-346" width="68" height="68" fill="#F4D7DB"/>${charAt(p+'d',DINDA,-128,-306,.15)}</g>
     <text x="-80" y="-302" font-family="Int" font-weight="800" font-size="34" fill="#fff">Dinda</text>
     <g id="${p}m1" opacity="0"><g filter="url(#sticker)"><rect x="-166" y="-220" width="340" height="${lines.length*46+36}" rx="20" fill="#DDF6C8"/></g>
      ${lines.map((l,i)=>`<text x="-146" y="${-170+i*46}" font-family="Int" font-weight="700" font-size="31" fill="${INK}">${l}</text>`).join('')}</g>
     <g id="${p}ok" opacity="0"><g transform="translate(-60 30)"><g id="${p}okS"><g filter="url(#sticker)"><rect x="-100" y="-56" width="200" height="112" rx="24" fill="#FFFDF7"/></g>
      <text y="22" text-anchor="middle" font-family="Int" font-weight="800" font-size="64" fill="${INK}">Oke.</text></g></g></g></g>`;
  scene('chat',`<rect width="1080" height="1920" fill="#E9E1D0"/>
    ${phone('pa',290,['Aku udah di depan','rumahmu ya'],0)}${phone('pb',720,['Maaf… aku lupa','ulang tahunmu'],1)}
    <g transform="translate(505 860)"><g id="chEq" opacity="0"><g filter="url(#sticker)"><circle r="46" fill="${LIME}"/></g><path d="M-22,-10 L22,-10 M-22,10 L22,10" stroke="${INK}" stroke-width="9" stroke-linecap="round"/></g></g>
    <g transform="translate(290 1270) rotate(-4)">${sticker('chAman','AMAN',LIME,INK,280,60)}</g>
    <g transform="translate(720 1270) rotate(4)">${sticker('chBahaya','BAHAYA','#E0442B','#FFF3D6',330,60)}</g>
    <g transform="translate(505 1270)"><g id="chNe" opacity="0"><g filter="url(#sticker)"><circle r="44" fill="#FFFDF7"/></g><path d="M-20,-10 L20,-10 M-20,10 L20,10 M10,-26 L-10,26" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></g></g>
    ${[0,1,2].map(k=>`<g transform="translate(${330+k*50} ${1000-k*30})"><g id="chHt${k}" opacity="0"><path d="${HEART}" fill="#E8577A" transform="scale(3)"/></g></g>`).join('')}
    <g transform="translate(900 470) rotate(10)">${BANG('chBang',.6)}</g>`,
    `<div class="abs" id="chCm" style="left:0;width:1080px;top:290px;text-align:center;opacity:0"><span style="display:inline-block;background:#17181A;color:#FFF3D6;font:800 42px/1.25 Arch;padding:20px 32px 18px;border-radius:14px;transform:rotate(-1.5deg)">Pernah salah baca "oke"<br>dari seseorang? <span style="color:${LIME}">Cerita di komen!</span></span></div>`);

  // ===== The formula =====
  const fcard=(id,y,title,inner,w=780)=>`<g transform="translate(540 ${y})"><g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="-100" width="${w}" height="200" rx="14" fill="#FBF6EA"/></g>
     <rect id="${id}g" x="${-w/2-6}" y="-106" width="${w+12}" height="212" rx="18" fill="none" stroke="${LIME}" stroke-width="12" opacity="0"/>
     ${title.map((l,i)=>`<text x="${-w/2+250}" y="${16+(i-(title.length-1)/2)*54}" font-family="ArchBlack" font-size="46" fill="${INK}">${l}</text>`).join('')}
     <g transform="translate(${-w/2+120} 0)">${inner}</g></g></g>`;
  scene('form',`<rect width="1080" height="1920" fill="#DDE3EA"/>
    ${fcard('fo1',480,['SEBELUMNYA'],miniArt('fom','bakso',190,150))}
    <text id="foPlus" x="540" y="640" text-anchor="middle" font-family="ArchBlack" font-size="90" fill="${INK}" opacity="0">+</text>
    ${fcard('fo2',780,['YANG KAMU','TUNJUKIN'],miniFace('fof',190,150,.42,5))}
    <text id="foEq" x="540" y="945" text-anchor="middle" font-family="ArchBlack" font-size="90" fill="${INK}" opacity="0">=</text>
    ${fcard('fo3',1090,['YANG ORANG','RASAIN'],`<g transform="translate(0 0)">${sticker('foLap','LAPAR',LIME,INK,200,44).replace('opacity="0"','')}</g>`)}
    <g transform="translate(870 300) rotate(10)"><g id="foArw" opacity="0"><path d="M0,0 C60,120 60,520 -40,760" stroke="#C43A26" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="20 14"/><path d="M-62,730 L-40,768 L-6,738" stroke="#C43A26" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`);

  // ===== Telling Mom =====
  scene('mom',`<rect width="1080" height="1920" fill="#EADBC4"/><rect y="1250" width="1080" height="670" fill="#D2BC98"/>
    <g filter="url(#sticker)"><rect x="620" y="560" width="300" height="360" rx="8" fill="#B9D3DC"/></g><path d="M770,560 L770,920 M620,740 L920,740" stroke="#F4EEDF" stroke-width="12"/>
    <g id="moG">${charAt('mo',IBU,540,930,.95)}</g>
    <g transform="translate(540 470)"><g id="moN1" opacity="0"><g filter="url(#sticker)"><rect x="-400" y="-90" width="800" height="180" rx="26" fill="#FFFDF7"/></g>
      <text x="-370" y="-30" font-family="Int" font-weight="700" font-size="28" fill="#7A7064">Raka</text>
      <text x="-370" y="40" font-family="Int" font-weight="800" font-size="50" fill="${INK}">Ma, motorku nabrak.</text></g>
     <g id="moN2" opacity="0"><g filter="url(#sticker)"><rect x="-400" y="-90" width="800" height="250" rx="26" fill="#FFFDF7"/></g>
      <text x="-370" y="-30" font-family="Int" font-weight="700" font-size="28" fill="#7A7064">Raka</text>
      <text x="-370" y="40" font-family="Int" font-weight="800" font-size="50" fill="${INK}">Ma, aku nggak apa-apa.</text>
      <text id="moN2b" x="-370" y="110" font-family="Int" font-weight="800" font-size="50" fill="${INK}" opacity="0">Tapi motorku nabrak.</text></g></g>
    <g transform="translate(720 790) rotate(10)">${BANG('moBang',.8)}</g>
    <g transform="translate(290 760) rotate(-6)">${sticker('moPanik','PANIK!','#E0442B','#FFF3D6',300,56)}</g>
    <g transform="translate(330 720)">${bubble('moSay',520,190,'M120,92 L170,150 L200,92Z',`<text y="-12" text-anchor="middle" font-family="Hand" font-weight="700" font-size="48" fill="${INK}">"Ya ampun… yang penting</text><text y="44" text-anchor="middle" font-family="Hand" font-weight="700" font-size="48" fill="${INK}">kamu selamat."</text>`)}</g>
    <g transform="translate(830 820)">${CHECK('moOk',1.1)}</g>`);

  const ov=document.createElement('div');ov.id='paperOv';ov.style.backgroundImage=`url(${PAPER})`;stage.appendChild(ov);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  const v=document.createElement('div');v.id='vig';stage.appendChild(v);
  const f=document.createElement('div');f.id='fade';stage.appendChild(f);
  const fl=document.createElement('div');fl.id='flashT';fl.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;z-index:700;pointer-events:none';stage.appendChild(fl);
  const bg=document.createElement('div');bg.innerHTML=logoBadge('bugLogo',884,236,74);stage.appendChild(bg.firstElementChild);I('bugLogo').style.zIndex=800;
  // cover caption
  over('same',capBlock('thCap',[words('Wajahnya sama persis.'),mark('Kok rasanya beda?')],'left:70px;width:940px;top:300px;font-size:76px;display:none'));
}

// ---------------------------------------------------------------- renderers
function slam(id,a,t,x,y,rot,dur=.2){const st=P(t,a,dur);I(id).setAttribute('opacity',st>0?1:0);const k=st>0?Math.sin(t*80)*7*(1-P(t,a+.05,.3)):0;
  tr(id,`translate(${(x+k).toFixed(1)} ${y}) rotate(${rot}) scale(${lerp(2.1,1,E.outCubic(st))})`)}
const show=(id,on)=>I(id).setAttribute('opacity',on?1:0);
function artAnim(p,kind,lt){
  if(kind==='bakso'){for(let k=0;k<3;k++){const ph=(lt*.55+k*.33)%1;tr(p+'s'+k,`translate(${(Math.sin(lt*2+k)*8).toFixed(1)} ${(-ph*60).toFixed(1)})`);I(p+'s'+k).setAttribute('opacity',(Math.sin(ph*Math.PI)*.9).toFixed(3))}}
  if(kind==='duka'){for(let k=0;k<2;k++)tr(p+'fl'+k,`scale(${(1+.08*Math.sin(lt*17+k*2)).toFixed(3)} ${(1+.12*Math.sin(lt*13+k)).toFixed(3)})`)}
  if(kind==='kucing'){tr(p+'hd',`rotate(${(-8+Math.sin(lt*2.2)*3).toFixed(2)} 0 60)`);const b=blinkAt(lt,[.55]);at(p+'lid','d',`M-130,-118 L130,-118 L130,${(-118+b*120).toFixed(1)} L-130,${(-118+b*120).toFixed(1)}Z`);
    for(let i=0;i<4;i++){const ph=(lt*.4+i*.27)%1;tr(p+'h'+i,`translate(${[-260,250,-200,300][i]} ${([-300,-260,-120,-60][i]-ph*120).toFixed(1)})`);I(p+'h'+i).setAttribute('opacity',(Math.sin(ph*Math.PI)).toFixed(3))}}
}
// which picture the hook shows at time t, and since when
const SHOTS=[['B',0,.85],['F',.85,5.3],['D',5.3,6.4],['F',6.4,7.9],['K',7.9,8.95],['F',8.95,99]];
function renderHook(t){
  let kind,t0;
  if(t>=TAIL){kind='B';t0=TAIL}
  else if(t>=L[15].a-.3){kind='F';t0=L[15].a-.3}
  else for(const [k,a,b] of SHOTS)if(t>=a&&t<b){kind=k;t0=a}
  const lt=t-t0;
  for(const k of ['B','D','K','F'])show('h'+k,k===kind);
  const push=1+.018*lt;
  if(kind==='B'){artAnim('hb','bakso',t>=TAIL?lt:t);tr('hBa',`translate(540 1010) scale(${(1.55*push).toFixed(4)})`)}
  if(kind==='D')artAnim('hd','duka',lt);
  if(kind==='K')artAnim('hk','kucing',lt);
  if(kind==='F'){facePose('hf',lt);tr('hFz',`translate(540 860) scale(${push.toFixed(4)}) translate(-540 -860)`)}
  // guesses
  const g=[[2.62,5.3],[6.65,7.9],[9.07,99]];
  g.forEach(([a,b],i)=>popIn('hG'+i,(t<TAIL&&t<L[15].a-.3)?P(t,a,.22)*(t<b?1:0):0,0,0,0));
  popIn('hG3',t>=L[15].a-.3&&t<TAIL?P(t,L[15].a-.1,.22):0,0,0,0);
  const c=I('cQ');const capOn=t<L[4].a-.05;c.style.display=capOn?'':'none';if(capOn){reveal(c,t,-.6,.1,.5);hlp(c,E.outCubic(P(t,.9,.4)))}
}
function renderSame(t,thumb=false){
  const s4=L[4].a,s5=L[5].a;
  const inn=thumb?1:P(t,s4-.05,.4);
  const merge=thumb?0:E.inOutCubic(P(t,s4+1.0,.7))*(1-E.inOutCubic(P(t,s5+1.55,.6)));
  for(let k=0;k<3;k++){
    const x=lerp(CX[k],CX[1],merge),y=CY+(1-E.outBack(P(inn,k*.18,.7)))*900;
    tr('sc'+k,`translate(${x.toFixed(1)} ${(y-60*merge).toFixed(1)}) rotate(${((1-merge)*[-3,1,3][k]).toFixed(2)}) scale(${(1+.45*merge).toFixed(3)})`);
    I('sc'+k+'t').setAttribute('opacity',1-merge);I('sc'+k+'l').setAttribute('opacity',(1-merge)*(thumb?1:1-P(t,s5+1.55,.3)*0));
    poseChar('sf'+k,{...NEUTRAL,tt:0});
  }
  tr('sAll',thumb?'translate(540 1040) scale(1.15) translate(-490 -930)':'');
  const split=thumb?0:P(t,s5+2.0,.3);
  at('sGlowT','opacity',split*(.75+.25*Math.sin(t*9)));popIn('sBeda',split,0,0,0);popIn('sSama',thumb?0:P(t,s5+2.4,.25),0,0,0);
  slam('sStamp',s4+2.3,t,0,0,0);if(thumb||t<s4+2.3||t>s5+1.5)I('sStamp').setAttribute('opacity',0);
  I('thCap').style.display=thumb?'':'none';if(thumb){reveal(I('thCap'),9,0);hlp(I('thCap'),1)}
}
function renderThumb(){renderSame(0,true)}
function renderHist(t){
  const s6=L[6].a,s7=L[7].a,s8=L[8].a,s9=L[9].a;
  const strip=P(t,s7+1.5,.4);
  I('hsCin').setAttribute('opacity',1-strip);I('hsStrip').setAttribute('opacity',strip);
  tr('hsStrip',`translate(0 ${((1-E.outCubic(strip))*300).toFixed(1)})`);
  facePose('hsf',t-s6);at('hsFlk','opacity',(.06+.06*hash(Math.floor(t*12))).toFixed(3));at('hsBeam','opacity',(.07+.03*hash(Math.floor(t*12)+3)).toFixed(3));
  popIn('hsYr',P(t,s6+.6,.25)*(1-P(t,s7+.55,.2)),0,0,0);
  const kc=P(t,s7+.75,.35)*(1-P(t,s8-.15,.2));I('hsCard').setAttribute('opacity',kc>0?1:0);tr('hsCard',`rotate(${lerp(-8,-2,E.outBack(kc))}) scale(${E.outBack(kc)||.001})`);
  for(let k=0;k<3;k++){show('hsF'+k,t>=s7+1.75+k*.12);poseChar('hsm'+k,{...NEUTRAL,tt:0})}
  [s7+3.95,s7+4.9,s7+5.7].forEach((a,k)=>popIn('hsO'+k,P(t,a,.25),0,0,0));
  popIn('hsBub',P(t,s8+.05,.3)*(1-P(t,s9-.2,.2)),0,0,0);popIn('hsPlok',P(t,s8+.35,.22)*(1-P(t,s8+2.2,.2)),0,0,0);
  [s8+3.75,s8+4.3,s8+4.95].forEach((a,k)=>popIn('hsL'+k,P(t,a,.22)*(1-P(t,s9+.6,.2)),0,0,0));
  at('hsBurn','opacity',(E.inCubic(P(t,s9+.3,.8))*.92).toFixed(3));
  slam('hsLost',s9+1.0,t,0,0,0);if(t<s9+1.0)I('hsLost').setAttribute('opacity',0);
}
function renderLab(t){
  const s9=L[9].a,s10=L[10].a;
  const kc=P(t,s9+1.6,.35);I('lbCard').setAttribute('opacity',kc>0?1:0);tr('lbCard',`rotate(${lerp(-8,-2,E.outBack(kc))}) scale(${E.outBack(kc)||.001})`);
  const cyc=t<s9+2.6?0:Math.floor((t-s9-2.6)/.75)%3;
  for(let k=0;k<3;k++){show('lbC'+k,k===cyc);artAnim('lbm'+k,KINDS[k],t);at('lbO'+k,'fill',(t>=s9+2.6&&k===cyc)?LIME:'#E4DACA')}
  poseChar('lbf',{...NEUTRAL,tt:0});
  slam('lbOk',s9+5.65,t,0,0,0);if(t<s9+5.65)I('lbOk').setAttribute('opacity',0);
}
function renderChat(t){
  const s10=L[10].a,s11=L[11].a,s12=L[12].a,s13=L[13].a;
  for(const p of ['pa','pb'])poseChar(p+'d',{open:.9,look:[0,0],smile:.2,hL:[690,1000],hR:[910,1000],tt:0});
  const mIn=(id,a)=>{const p=E.outBack(P(t,a,.3));I(id).setAttribute('opacity',p>0?1:0);tr(id,`translate(0 ${((1-p)*30).toFixed(1)})`)};
  mIn('pam1',s10+.4);mIn('pbm1',s10+1.2);
  const okA=s11+.12,okB=s11+2.55;
  for(const [id,a] of [['paok',okA],['pbok',okB]]){const p=P(t,a,.25),pulse=P(t,s12+.1,.3)*(1-P(t,s12+1.8,.3));I(id).setAttribute('opacity',p>0?1:0);
    tr(id+'S',`scale(${(E.outBack(p)*(1+.12*pulse)||.001).toFixed(3)})`)}
  popIn('chAman',P(t,s11+1.4,.22),0,0,0);
  for(let k=0;k<3;k++){const ph=P(t,s11+1.4+k*.12,.3);I('chHt'+k).setAttribute('opacity',ph*(1-P(t,s12,.3)));tr('chHt'+k,`translate(0 ${(-ph*40).toFixed(1)})`)}
  popIn('chBahaya',P(t,okB+.95,.22),0,0,0);at('pbred','opacity',(P(t,okB+.95,.2)*.22*(.7+.3*Math.sin(t*14))).toFixed(3));
  popIn('chBang',P(t,okB+.95,.18)*(1-P(t,s12+.2,.2)),0,0,0);
  popIn('chEq',P(t,s12+.15,.25),0,0,0);popIn('chNe',P(t,s12+2.2,.25),0,0,0);
  const cm=P(t,s12+2.6,.3)*(1-P(t,s13-.4,.25));I('chCm').style.opacity=cm;I('chCm').style.transform=`scale(${lerp(.85,1,E.outBack(cm))})`;
}
function renderForm(t){
  const s13=L[13].a;
  const ci=(id,a)=>{const p=P(t,a,.3);I(id).setAttribute('opacity',p>0?1:0);tr(id,`scale(${(E.outBack(p)||.001).toFixed(3)})`)};
  ci('fo2',s13+.35);at('foPlus','opacity',P(t,s13+3.0,.2));ci('fo3',s13+2.75);at('foEq','opacity',P(t,s13+2.75,.2));
  ci('fo1',s13+3.55);at('fo1g','opacity',P(t,s13+3.7,.2)*(.75+.25*Math.sin(t*9)));
  I('foArw').setAttribute('opacity',P(t,s13+4.1,.3));
  poseChar('fof',{...NEUTRAL,tt:0});
}
function renderMom(t){
  const s14=L[14].a,tp=step(t);
  const n1=P(t,s14+1.15,.25)*(1-P(t,s14+3.2,.2)),n2=P(t,s14+3.4,.25);
  popIn('moN1',n1,0,0,0);popIn('moN2',n2,0,0,0);I('moN2b').setAttribute('opacity',P(t,s14+4.95,.2));
  const panic=P(tp,s14+2.3,.12)*(1-P(tp,s14+3.35,.25)),calm=P(tp,s14+5.6,.3);
  poseChar('mo',{open:lerp(.92,1.08,panic)-blinkAt(tp,[s14+.8,s14+4.2,s14+6.6])*.8,look:[0,-.1],headR:panic*Math.sin(tp*30)*3+Math.sin(tp*1.4),headDy:-panic*6,
    smile:lerp(lerp(.1,-.6,panic),.3,calm),mouthO:panic*.9,brow:-panic*.6-calm*.2,browUp:panic*.8+calm*.2,sweat:panic,
    hL:panic>.5?[640,560]:[690,1000],hR:panic>.5?[960,560]:[910,1000],tt:tp});
  popIn('moBang',panic,0,0,0);popIn('moPanik',P(t,s14+2.4,.2)*(1-P(t,s14+3.35,.2)),0,0,0);
  popIn('moSay',P(t,s14+5.75,.3),0,0,0);popIn('moOk',P(t,s14+6.45,.25),0,0,-8);
}

// ---------------------------------------------------------------- timeline
const SC=[
 {id:'hook',a:0,b:L[4].a-.05,r:renderHook},
 {id:'same',a:L[4].a-.05,b:L[6].a,tin:'flash',r:renderSame},
 {id:'hist',a:L[6].a-.3,b:L[9].a+1.5,tin:'flash',r:renderHist},
 {id:'lab',a:L[9].a+1.45,b:L[10].a,tin:'flash',r:renderLab},
 {id:'chat',a:L[10].a-.35,b:L[13].a,tin:'slide',r:renderChat},
 {id:'form',a:L[13].a-.35,b:L[14].a,tin:'slide',r:renderForm},
 {id:'mom',a:L[14].a-.35,b:L[15].a-.3,tin:'slide',r:renderMom},
 {id:'hook',a:L[15].a-.3,b:DUR+1,tin:'flash',r:renderHook},
];
const TR=.35;
async function renderFrame(t){
  PEND=[];
  $$('.scene').forEach(e=>e.style.display='none');
  if(t<0){I('bugLogo').style.display='none';const el=I('same');el.style.display='block';el.style.transform='';renderThumb();I('flashT').style.opacity=0;
    $$('.zw').forEach(z=>z.style.transform='');$('#grain').getContext('2d').drawImage(GRAIN[0],0,0);$('#fade').style.opacity=0;renderSubs(t,true);await Promise.all(PEND);return}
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
  let li=0;for(let i=0;i<L.length;i++)if(t>=L[i].a-.02)li=i;
  const hook=t<L[4].a-.05||t>=L[15].a-.3;
  const z=hook?1:(li%2?1.05:1)*(1+.012*P(t,L[li].a,3));
  vis.forEach(sc=>{const zw=$('.zw',I(sc.id));if(zw)zw.style.transform=`scale(${z.toFixed(4)})`});
  renderSubs(t);await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','600 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();initSubs();await precomputeSubs(renderFrame);await renderFrame(0);return true})();
if(location.hash.startsWith('#play'))window.ready.then(()=>{const t0=performance.now();const loop=()=>{renderFrame(((performance.now()-t0)/1000)%DURATION);requestAnimationFrame(loop)};loop()});
