// ===================== Episode 1: Dua Segitiga dan Satu Drama =====================
const W=1080,H=1920;
const SKIN='#C98B62',SKIN2='#B5754C',INK='#17181A';
const L=window.TL.L.map(([a,b])=>({a,b}));
const FILM=9.0;                 // length of the shapes film
const F0=L[0].b+0.15;           // shapes film starts after "Coba perhatiin ini sebentar."
const F2=L[8].a-0.3;            // replay (with eyes)
const FS=1.45;                  // film playback speed
const DUR=L[12].b+1.3;
const THUMB=0.1;                // first 3 frames = cover (thumbnail)
window.FOOT={proj1:133,aud:114};
const FP0=L[3].a-.6,FP1=L[3].a+2.1;   // projector footage, then flash to the animated room
const FA0=L[4].a-.15,FA1=L[5].a-.35;  // audience footage
window.SUB_CFG={hideLines:[6,7],y:t=>t>=L[10].a-.6&&t<L[11].b+.3?1490:1350};
const stage=document.getElementById('stage');
function scene(id,html){const d=document.createElement('div');d.className='scene';d.id=id;d.innerHTML=html+'<div class="shade"></div>';stage.appendChild(d);return d}
const show=(id,on)=>{I(id).style.display=on?'':'none'};
const op=(id,v)=>{I(id).style.opacity=v};

// ---------------------------------------------------------------- shapes film
// keyframes [u, x, y]
const TRK={
 T:[[0,700,950],[1.8,700,950],[2.4,560,930],[2.8,470,950],[3.5,330,1050],[3.9,345,1045],[4.6,400,990],[5.2,520,935],[5.6,600,925],[5.9,720,900],[6.3,790,1000],[6.8,720,850],[7.3,610,930],[7.7,470,960],[8.0,500,955],[8.15,545,950],[8.35,495,955],[8.5,548,950],[8.7,505,955],[9.0,500,955],[9.6,500,955]],
 t:[[0,150,1340],[2.0,400,1060],[2.8,410,1055],[3.5,235,1150],[4.2,240,1150],[5.3,330,1090],[6.2,490,975],[6.6,515,930],[6.9,470,1000],[7.5,330,1170],[8.3,210,1300],[9.0,180,1330],[9.6,180,1330]],
 c:[[0,95,1420],[2.0,330,1130],[2.8,355,1150],[3.5,450,1260],[4.2,520,1110],[4.8,555,935],[5.2,680,870],[5.8,800,820],[6.3,815,1000],[6.6,690,1005],[6.9,600,935],[7.1,520,955],[7.6,370,1200],[8.4,260,1360],[9.0,250,1385],[9.6,250,1385]],
};
function cr(p0,p1,p2,p3,s){const s2=s*s,s3=s2*s;return .5*((2*p1)+(-p0+p2)*s+(2*p0-5*p1+4*p2-p3)*s2+(-p0+3*p1-3*p2+p3)*s3)}
function trackPos(k,u){const K=TRK[k];if(u<=K[0][0])return[K[0][1],K[0][2]];const n=K.length;if(u>=K[n-1][0])return[K[n-1][1],K[n-1][2]];
  let i=0;while(K[i+1][0]<u)i++;const a=K[Math.max(0,i-1)],b=K[i],c=K[i+1],d=K[Math.min(n-1,i+2)];const s=(u-b[0])/(c[0]-b[0]);
  return[cr(a[1],b[1],c[1],d[1],s),cr(a[2],b[2],c[2],d[2],s)]}
const HEAD0={T:180,t:-40,c:0};
function heading(k,u,depth=0){const a=trackPos(k,u-.05),b=trackPos(k,u+.05);const dx=b[0]-a[0],dy=b[1]-a[1];
  if(Math.hypot(dx,dy)>3)return Math.atan2(dy,dx)*180/Math.PI;if(depth>40||u<0)return HEAD0[k];return heading(k,u-.1,depth+1)}
function doorAngle(u){const seg=[[1.9,.4,2.7,.4],[4.5,.3,5.75,.3],[6.45,.3,99,0]];let a=0;
  for(const [o,od,c,cd] of seg){if(u>=o){const po=E.outCubic(P(u,o,od));const pc=cd?E.inOutCubic(P(u,c,cd)):0;a=Math.max(a,78*po*(1-pc))}}return a}
const WALLS=[ // id, path, centre, fly vector, spin
 ['wT','M560,760 L860,760',[710,760],[-20,-120],-26],['wR','M860,760 L860,1060',[860,910],[120,10],22],['wB','M560,1060 L860,1060',[710,1060],[30,110],18],
 ['wL1','M560,760 L560,880',[560,820],[-70,-60],-30],['wL2','M560,980 L560,1060',[560,1020],[-60,70],34]];
function shapesSVG(pre){
  const eye=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FBF7EE" stroke="${INK}" stroke-width="2"/><circle class="pp" cx="${x+r*.35}" cy="${y}" r="${r*.5}" fill="${INK}"/>`;
  return `<g id="${pre}H">${WALLS.map(w=>`<path id="${pre}${w[0]}" d="${w[1]}" stroke="${INK}" stroke-width="12" stroke-linecap="round" fill="none"/>`).join('')}
    <path id="${pre}door" d="M560,880 L560,980" stroke="${INK}" stroke-width="9" stroke-linecap="round"/></g>
   <g id="${pre}T"><path d="M66,0 L-46,-56 L-46,56 Z" fill="#2E4A6B" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><g id="${pre}Te" opacity="0">${eye(6,-17,12)}${eye(6,17,12)}</g></g>
   <g id="${pre}t"><path d="M40,0 L-27,-33 L-27,33 Z" fill="#F2B33D" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><g id="${pre}te" opacity="0">${eye(2,-10,8)}${eye(2,10,8)}</g></g>
   <g id="${pre}c"><circle r="31" fill="#2F7F86" stroke="${INK}" stroke-width="5"/><g id="${pre}ce" opacity="0">${eye(-10,-6,9)}${eye(10,-6,9)}</g></g>`}
function renderShapesFilm(pre,u,eyes=0){
  for(const k of ['T','t','c']){const [x,y]=trackPos(k,u);let r=k==='c'?0:heading(k,u);
    if(k==='t'&&u>3.4&&u<4.3)r+=Math.sin((u-3.4)*40)*16*(1-P(u,3.4,.9)); // knocked about
    if(k==='T'&&u>8.0&&u<8.75)r+=Math.sin(u*60)*5;
    tr(pre+k,`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})`);I(pre+k+'e').setAttribute('opacity',eyes);
    if(k==='c'&&eyes>0){const hd=heading('c',u)*Math.PI/180;$$('.pp',I(pre+'ce')).forEach(p=>p.setAttribute('transform',`translate(${(Math.cos(hd)*3-3).toFixed(1)} ${(Math.sin(hd)*3).toFixed(1)})`))}}
  tr(pre+'door',`rotate(${doorAngle(u).toFixed(1)} 560 880)`);
  const sm=E.outCubic(P(u,8.62,.7));const shake=u>8.0&&u<8.62?Math.sin(u*90)*3:0;
  WALLS.forEach((w,i)=>{const [cx,cy]=w[2],[vx,vy]=w[3];tr(pre+w[0],`translate(${(vx*sm+shake).toFixed(1)} ${(vy*sm).toFixed(1)}) rotate(${(w[4]*sm).toFixed(1)} ${cx} ${cy})`)});
  tr(pre+'door',`translate(${(-90*sm).toFixed(1)} ${(30*sm).toFixed(1)}) rotate(${(doorAngle(u)+40*sm).toFixed(1)} 560 880)`);
}

// ---------------------------------------------------------------- character rig
function makeChar(pre,o){
  const sk=o.skin||SKIN,sk2=o.skin2||SKIN2;
  const hair=o.hair==='boss'
   ?`<path d="M698,440 C688,350 730,300 800,298 C872,298 914,350 902,440 C896,400 884,372 866,356 C840,352 800,350 770,346 C744,352 718,370 706,404 Z" fill="#A8A39B"/><path d="M712,380 C740,326 800,316 846,322" stroke="#8C877F" stroke-width="7" fill="none"/>`
   :`<g fill="#2A1E1A"><path id="${pre}_tuft1" d="M780,306 C770,262 740,250 724,252 C748,266 762,286 768,312Z"/><path id="${pre}_tuft2" d="M806,302 C812,256 836,240 856,240 C834,256 824,280 822,306Z"/><path id="${pre}_tuft3" d="M792,300 C790,268 798,246 812,234 C806,256 806,280 808,302Z"/></g>
     <path d="M696,446 C680,344 730,298 800,298 C870,298 920,344 904,446 C898,404 888,376 868,362 C842,388 792,372 772,352 C752,374 724,386 706,404 Z" fill="#2A1E1A"/>`;
  const collar=o.collar==='tie'
   ?`<path d="M760,588 L800,700 L840,588 Z" fill="#F4F1EA"/><path d="M792,612 L808,612 L814,700 L800,724 L786,700 Z" fill="#B5352B"/><path d="M742,586 L800,720 L700,640 Z" fill="${o.shirtDark}"/><path d="M858,586 L800,720 L900,640 Z" fill="${o.shirtDark}"/>`
   :`<path d="M758,588 L800,636 L842,588 Z" fill="${sk2}"/><path d="M752,586 L800,642 L848,586" stroke="${o.shirtDark}" stroke-width="10" fill="none" stroke-linejoin="round"/>`;
  const glasses=o.glasses?`<g fill="none" stroke="#2A2622" stroke-width="5"><rect x="728" y="400" width="66" height="50" rx="14"/><rect x="806" y="400" width="66" height="50" rx="14"/><path d="M794,420 L806,420 M728,420 L704,412 M872,420 L896,412"/></g>`:'';
  return `<g id="${pre}"><g id="${pre}_in" filter="url(#sticker)">
   <clipPath id="${pre}_ecL"><ellipse cx="762" cy="426" rx="25" ry="19"/></clipPath><clipPath id="${pre}_ecR"><ellipse cx="838" cy="426" rx="25" ry="19"/></clipPath>
   <rect x="772" y="500" width="56" height="100" fill="${sk2}"/>
   <path d="M640,660 C640,606 690,588 742,586 L858,586 C910,588 960,606 960,660 L985,1000 L615,1000 Z" fill="${o.shirt}"/>${collar}
   <path id="${pre}_armLo" stroke="${o.shirtDark}" stroke-width="54" fill="none" stroke-linecap="round"/><path id="${pre}_armL" stroke="${o.shirt}" stroke-width="44" fill="none" stroke-linecap="round"/>
   <path id="${pre}_armRo" stroke="${o.shirtDark}" stroke-width="54" fill="none" stroke-linecap="round"/><path id="${pre}_armR" stroke="${o.shirt}" stroke-width="44" fill="none" stroke-linecap="round"/>
   <g id="${pre}_head">
    <ellipse cx="702" cy="432" rx="20" ry="28" fill="${sk}"/><ellipse cx="898" cy="432" rx="20" ry="28" fill="${sk}"/><ellipse cx="705" cy="434" rx="8" ry="14" fill="${sk2}"/><ellipse cx="895" cy="434" rx="8" ry="14" fill="${sk2}"/>
    <ellipse cx="800" cy="420" rx="98" ry="112" fill="${sk}"/>${hair}
    <ellipse cx="740" cy="470" rx="17" ry="9" fill="#E07A6A" opacity=".3"/><ellipse cx="860" cy="470" rx="17" ry="9" fill="#E07A6A" opacity=".3"/>
    <ellipse cx="800" cy="458" rx="13" ry="9" fill="${sk2}"/>
    <g clip-path="url(#${pre}_ecL)"><ellipse cx="762" cy="426" rx="25" ry="19" fill="#FBF7EE"/><g id="${pre}_pupL"><circle cx="762" cy="426" r="10" fill="${INK}"/><circle cx="758.5" cy="422" r="3.4" fill="#fff"/></g><path id="${pre}_lidL" fill="${sk}"/></g>
    <g clip-path="url(#${pre}_ecR)"><ellipse cx="838" cy="426" rx="25" ry="19" fill="#FBF7EE"/><g id="${pre}_pupR"><circle cx="838" cy="426" r="10" fill="${INK}"/><circle cx="834.5" cy="422" r="3.4" fill="#fff"/></g><path id="${pre}_lidR" fill="${sk}"/></g>
    <ellipse cx="762" cy="426" rx="25" ry="19" fill="none" stroke="${INK}" stroke-width="2.5" opacity=".5"/><ellipse cx="838" cy="426" rx="25" ry="19" fill="none" stroke="${INK}" stroke-width="2.5" opacity=".5"/>
    <path id="${pre}_lidLnL" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path id="${pre}_lidLnR" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path id="${pre}_browL" d="M732,392 Q752,382 778,388" stroke="${o.hair==='boss'?'#7E7973':'#2A1E1A'}" stroke-width="10" fill="none" stroke-linecap="round"/><path id="${pre}_browR" d="M822,388 Q848,382 868,392" stroke="${o.hair==='boss'?'#7E7973':'#2A1E1A'}" stroke-width="10" fill="none" stroke-linecap="round"/>
    ${glasses}
    <path id="${pre}_mouth" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse id="${pre}_mouthO" cx="800" cy="496" rx="11" ry="8" fill="#5A1E22"/>
    <path id="${pre}_sweat" d="M906,360 C918,380 924,392 916,402 C908,410 896,404 898,392 C900,382 904,372 906,360Z" fill="#9FD3F0" stroke="#4E7E9E" stroke-width="2.5" opacity="0"/>
   </g>
   <g id="${pre}_handL">${HAND}</g><g id="${pre}_handR"><g transform="scale(-1 1)">${o.handR||HAND}</g></g>
  </g></g>`}
function poseChar(pre,p){
  const hdy=p.headDy||0;tr(pre,`translate(0 ${p.bodyDy||0})`);
  tr(pre+'_head',`translate(0 ${hdy}) rotate(${p.headR||0} 800 540)`);
  const o=p.open??.95,oR=p.openR??o;
  for(const [s,cx,oo] of [['L',762,o],['R',838,oR]]){const cy=426,y=cy+lerp(21,-21,Math.min(oo,1.05));
    at(pre+'_lid'+s,'d',`M${cx-28},${cy-26} L${cx+28},${cy-26} L${cx+28},${y} Q${cx},${y+8} ${cx-28},${y} Z`);at(pre+'_lidLn'+s,'d',`M${cx-25},${y} Q${cx},${y+8} ${cx+25},${y}`)}
  const [lx,ly]=p.look||[0,0];tr(pre+'_pupL',`translate(${lx*9} ${ly*6})`);tr(pre+'_pupR',`translate(${lx*9} ${ly*6})`);
  const b=p.brow||0,bu=p.browUp||0;tr(pre+'_browL',`translate(0 ${-bu*10}) rotate(${-14*b} 755 388)`);tr(pre+'_browR',`translate(0 ${-bu*10}) rotate(${14*b} 845 388)`);
  const mo=p.mouthO||0;I(pre+'_mouthO').style.display=mo>.05?'':'none';I(pre+'_mouth').style.display=mo>.05?'none':'';
  at(pre+'_mouthO','ry',(4+mo*12).toFixed(1));const s=p.smile||0;at(pre+'_mouth','d',`M${782-Math.abs(s)*4},${490-s*2} Q800,${494+s*12} ${818+Math.abs(s)*4},${490-s*2}`);
  const SL=[680,620+hdy*.3],SR=[920,620+hdy*.3];
  at(pre+'_armL','d',noodle(SL,p.hL,140,1));at(pre+'_armLo','d',I(pre+'_armL').getAttribute('d'));
  at(pre+'_armR','d',noodle(SR,p.hR,140,-1));at(pre+'_armRo','d',I(pre+'_armR').getAttribute('d'));
  tr(pre+'_handL',`translate(${p.hL[0]} ${p.hL[1]}) rotate(${p.hLr??18})`);tr(pre+'_handR',`translate(${p.hR[0]} ${p.hR[1]}) rotate(${p.hRr??-18})`);
  const sw=p.sweat||0;I(pre+'_sweat').setAttribute('opacity',sw);tr(pre+'_sweat',`translate(0 ${sw*14})`);
  if(I(pre+'_tuft1')){const tt=p.tt||0,j=p.jolt||0;tr(pre+'_tuft1',`rotate(${Math.sin(tt*3.1)*4-j*16} 772 310)`);tr(pre+'_tuft2',`rotate(${Math.sin(tt*2.7+1)*4+j*18} 818 304)`);tr(pre+'_tuft3',`rotate(${Math.sin(tt*3.5+2)*3} 800 300)`)}
}
const blinkAt=(t,times)=>{for(const b of times){const p=P(t,b,.16);if(p>0&&p<1)return Math.sin(p*Math.PI)}return 0};

// thought bubble (cloud) with Hand-font text
function thought(id,cx,cy,w,h,lines,tail,fs=46){const R=mulberry(id.length*31+cx);let bumps='';const n=Math.round((w+h)/62);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;bumps+=`<circle cx="${(Math.cos(a)*w*.46).toFixed(1)}" cy="${(Math.sin(a)*h*.42).toFixed(1)}" r="${(h*.22+R()*h*.08).toFixed(1)}"/>`}
  const tl=tail?`<circle cx="${tail[0]*.55}" cy="${tail[1]*.55}" r="13"/><circle cx="${tail[0]}" cy="${tail[1]}" r="8"/>`:'';
  return `<g id="${id}" opacity="0"><g filter="url(#sticker)" fill="#FFFDF7"><ellipse rx="${w*.5}" ry="${h*.45}"/>${bumps}${tl}</g>
   <text text-anchor="middle" font-family="Hand" font-weight="700" font-size="${fs}" fill="${INK}">${lines.map((l,i)=>`<tspan x="0" y="${(i-(lines.length-1)/2)*fs*1.02+fs*.33}">${l}</tspan>`).join('')}</text></g>`}
function popIn(id,p,x,y,rot=0){const s=p<=0?0:E.outBack(clamp(p));I(id).setAttribute('opacity',p>0?1:0);tr(id,`translate(${x} ${y}) rotate(${rot}) scale(${Math.max(.001,s)})`)}

// ---------------------------------------------------------------- build
function build(){
  const PAPER=makePaper(W,H,'#EDE4D2',11);makeGrain();

  // ===== Scene: shapes film =====
  scene('shapes',`<svg class="full" viewBox="0 0 1080 1920"><defs><clipPath id="stageClip"><rect x="70" y="500" width="940" height="940" rx="18"/></clipPath>
      <radialGradient id="scrG" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#FBF6EA"/><stop offset="1" stop-color="#E8DDC6"/></radialGradient></defs>
    <rect width="1080" height="1920" fill="#22304A"/>
    <g id="shCam"><g filter="url(#sticker)"><rect x="70" y="500" width="940" height="940" rx="18" fill="url(#scrG)"/></g>
      <g clip-path="url(#stageClip)" id="shFilm">${shapesSVG('a')}</g>
      <path id="tCircle" pathLength="1" d="M560,880 C640,900 650,1040 540,1060 C420,1080 360,1000 380,930 C400,860 500,850 590,890" stroke="#E0442B" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="1 1" filter="url(#rough)"/>
      ${[['lbT','segitiga'],['lbt','segitiga'],['lbc','lingkaran'],['lbH','kotak']].map(([id,s])=>`<g id="${id}" opacity="0"><rect x="${-s.length*11-22}" y="-26" width="${s.length*22+44}" height="52" rx="6" fill="#F4ECDD" stroke="${INK}" stroke-width="3"/><text y="11" text-anchor="middle" font-family="Type" font-weight="700" font-size="32" fill="${INK}">${s}</text></g>`).join('')}
      ${[['qT','SIAPA?'],['qt','MAU APA?'],['qc','KENAPA?']].map(([id,s])=>`<g id="${id}" data-cap opacity="0"><g filter="url(#sticker)"><rect x="${-s.length*15-24}" y="-34" width="${s.length*30+48}" height="68" rx="34" fill="#D1FD04" stroke="#17181A" stroke-width="3"/></g><text y="13" text-anchor="middle" font-family="ArchBlack" font-size="38" fill="${INK}">${s}</text></g>`).join('')}
    </g></svg>
    <div class="abs" id="thLogo" style="left:390px;top:1560px;display:none;background:#D1FD04;padding:26px 30px 20px;border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,.35);transform:rotate(-2deg)">${logoSVG(240)}</div>
    ${capBlock('cSiapa',[words('Siapa yang jahat?')],'left:70px;top:250px;font-size:84px','cap light')}
    ${capBlock('cCuma',[words('Padahal…'),words('itu')+' '+mark('cuma segitiga.')],'left:70px;top:200px;font-size:80px','cap light')}
    ${capBlock('cOtak',[words('Kita nggak tahan lihat'),words('kejadian')+' '+mark('tanpa alasan.')],'left:70px;top:200px;font-size:72px','cap light')}`);

  // ===== Scene: the 1944 study (two sections, camera pans down) =====
  const heads=[120,330,560,780,990].map((x,i)=>`<g transform="translate(${x} ${1790+(i%2)*30})"><ellipse cy="150" rx="120" ry="110" fill="#14110F"/><circle cy="0" r="78" fill="#1C1815"/><circle cx="${i%2?40:-40}" cy="-60" r="34" fill="#1C1815"/></g>`).join('');
  const icons=Array.from({length:34},(_,i)=>{const row=Math.floor(i/6),col=i%6;const nInRow=row<5?6:4;const x=540+(col-(nInRow-1)/2)*130,y=1920+500+row*112;
    return `<g id="ic${i}" transform="translate(${x} ${y})"><g id="ici${i}"><circle cy="-22" r="24" fill="#B9B2A5"/><path d="M-36,34 C-36,6 -20,0 0,0 C20,0 36,6 36,34 Z" fill="#B9B2A5"/></g></g>`}).join('');
  const note=(id,x,y,rot,lines,font='Hand',fs=50,tape=true,w=440,h=210)=>`<g id="${id}" ${id==="n4"?"data-cap":""} opacity="0" data-x="${x}" data-y="${y}" data-r="${rot}"><g filter="url(#sticker)"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="6" fill="#FBF6EA"/></g>
     ${tape?`<rect x="-60" y="${-h/2-18}" width="120" height="36" fill="rgba(232,222,196,.92)" transform="rotate(-4)"/>`:''}
     <clipPath id="${id}cl"><rect id="${id}cr" x="${-w/2}" y="${-h/2}" width="0" height="${h}"/></clipPath>
     <text clip-path="url(#${id}cl)" text-anchor="middle" font-family="${font}" font-weight="700" font-size="${fs}" fill="#2A2622">${lines.map((l,i)=>`<tspan x="0" y="${(i-(lines.length-1)/2)*fs*1.1+fs*.33}">${l}</tspan>`).join('')}</text></g>`;
  scene('study',`<svg class="full" viewBox="0 0 1080 1920"><defs><clipPath id="scrClipM"><rect x="150" y="480" width="780" height="580"/></clipPath>
      <linearGradient id="beamG" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFF2C8" stop-opacity=".35"/><stop offset="1" stop-color="#FFF2C8" stop-opacity=".05"/></linearGradient></defs>
    <g id="stCam">
      <rect width="1080" height="1920" fill="#2B2622"/>
      <rect x="120" y="440" width="840" height="22" rx="11" fill="#4A3F36"/>
      <g filter="url(#sticker)"><rect x="140" y="462" width="800" height="610" fill="#F5EFE2"/></g>
      <g clip-path="url(#scrClipM)"><g transform="translate(540 770) scale(.6) translate(-540 -970)" id="miniFilm">${shapesSVG('m')}</g></g>
      <polygon id="beam" points="700,1395 150,470 930,470 930,1070 150,1070" fill="url(#beamG)" style="mix-blend-mode:screen"/>
      <g filter="url(#sticker)">
        <rect x="660" y="1350" width="300" height="170" rx="22" fill="#5E675D"/><rect x="600" y="1380" width="80" height="70" rx="10" fill="#3E453D" transform="rotate(-28 640 1415)"/>
        <circle cx="720" cy="1270" r="72" fill="#3E453D"/><circle cx="880" cy="1255" r="72" fill="#3E453D"/>
        <g id="reel1">${[0,1,2].map(i=>`<rect x="716" y="1206" width="8" height="64" fill="#77806F" transform="rotate(${i*120} 720 1270)"/>`).join('')}<circle cx="720" cy="1270" r="14" fill="#9AA392"/></g>
        <g id="reel2">${[0,1,2].map(i=>`<rect x="876" y="1191" width="8" height="64" fill="#77806F" transform="rotate(${i*120} 880 1255)"/>`).join('')}<circle cx="880" cy="1255" r="14" fill="#9AA392"/></g>
        <rect x="700" y="1520" width="24" height="90" fill="#3E453D"/><rect x="896" y="1520" width="24" height="90" fill="#3E453D"/></g>
      ${heads}
      <g font-family="Type" font-weight="700" fill="${INK}">
        <g id="tg1" opacity="0"><rect x="120" y="1110" width="300" height="56" fill="#F4ECDD"/><text x="270" y="1148" text-anchor="middle" font-size="30">Fritz Heider</text></g>
        <g id="tg2" opacity="0"><rect x="120" y="1182" width="380" height="56" fill="#F4ECDD"/><text x="310" y="1220" text-anchor="middle" font-size="30">Marianne Simmel</text></g>
        <g id="tg3" opacity="0"><rect x="120" y="1254" width="400" height="56" fill="#D1FD04"/><text x="320" y="1292" text-anchor="middle" font-size="30">Smith College, AS</text></g></g>
      <!-- section 2 -->
      <rect y="1920" width="1080" height="1920" fill="#EFE6D3"/>
      ${icons}
      <g id="legend" opacity="0" font-family="Int" font-weight="800" font-size="34" fill="${INK}">
        <circle cx="200" cy="${1920+1150}" r="18" fill="#F2B33D"/><text x="232" y="${1920+1162}">33 melihat cerita</text>
        <circle cx="640" cy="${1920+1150}" r="18" fill="#B9B2A5"/><text x="672" y="${1920+1162}">1 melihat bentuk</text></g>
      ${note('n1',300,1920+1330,-3,['“Segitiga besar itu','mengganggu mereka.”'])}
      ${note('n2',770,1920+1420,3,['“Mereka kabur','berdua.”'],'Hand',50,true,380)}
      ${note('n3',420,1920+1640,-2,['“Dia cemburu!”'],'Hand',56,true,400,150)}
      <path id="n4line" d="M0,0" stroke="${INK}" stroke-width="4" stroke-dasharray="10 10" fill="none" opacity="0"/>
      ${note('n4',540,1920+1450,0,['Bentuk-bentuk','yang bergerak.'],'Type',46,false,520,200)}
    </g></svg>
    <div class="abs" id="stFoot" style="left:0;top:0;width:1080px;height:1920px">
      <div class="abs" style="inset:0;background:#2B2622"></div>
      ${fpan('fpP',118,470,844,1010,-1.6,'ilustrasi')}
      <div class="abs" id="fpA" style="left:0;top:0;width:1080px;height:1920px">
        ${fpan('fpAud',50,640,980,551,1.2,'ilustrasi')}
        <svg class="abs" id="audScr" style="left:68px;top:658px;width:980px;height:551px;transform:rotate(1.2deg);transform-origin:490px 298.5px" viewBox="0 0 1000 562">
          <defs><clipPath id="audClip"><rect x="163" y="45" width="661" height="364"/></clipPath></defs>
          <g clip-path="url(#audClip)" style="mix-blend-mode:multiply" opacity=".82"><g transform="translate(493.5 227) scale(.36) translate(-540 -970)">${shapesSVG('f')}</g></g></svg>
      </div>
      <div class="abs" id="flash" style="inset:0;background:#FFF6DA;opacity:0"></div>
    </div>
    <div class="abs tape" id="sTape" style="left:70px;top:160px">TAHUN 1944</div>
    ${capBlock('cApa',[words('“Apa yang terjadi'),words('di film itu?”')],'left:70px;top:250px;font-size:72px','cap light')}
    ${capBlock('c33',[words('33 dari 34 orang'),mark('melihat cerita.')],'left:70px;top:210px;font-size:76px')}
    ${capBlock('c1',[words('Cuma 1 orang'),words('yang bilang:')],'left:70px;top:210px;font-size:76px')}`);

  // ===== Scene: chat =====
  scene('chat',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#BFD6CC"/>
    <g filter="url(#sticker)"><rect x="170" y="200" width="740" height="1230" rx="78" fill="#1E2127"/></g>
    <rect x="190" y="220" width="700" height="1190" rx="60" fill="#EFE9DF"/>
    <rect x="190" y="220" width="700" height="170" rx="60" fill="#F8F5EF"/><rect x="190" y="330" width="700" height="60" fill="#F8F5EF"/>
    <rect x="470" y="236" width="140" height="34" rx="17" fill="#1E2127"/>
    <text x="250" y="300" font-family="Int" font-weight="800" font-size="26" fill="${INK}">20.14</text>
    <circle cx="290" cy="345" r="34" fill="#F4A6B8"/><text x="290" y="357" text-anchor="middle" font-family="Int" font-weight="800" font-size="32" fill="#fff">S</text>
    <text x="345" y="340" font-family="Int" font-weight="800" font-size="34" fill="${INK}">Sari</text><text x="345" y="372" font-family="Int" font-weight="500" font-size="24" fill="#7A8A80">online</text>
    <g id="bubR"><rect x="300" y="450" width="560" height="165" rx="34" fill="#D4F0C2"/><text x="335" y="518" font-family="Int" font-weight="500" font-size="42" fill="${INK}">Besok jadi ketemu</text><text x="335" y="572" font-family="Int" font-weight="500" font-size="42" fill="${INK}">jam 7, kan? :)</text>
      <text x="840" y="600" text-anchor="end" font-family="Int" font-weight="500" font-size="22" fill="#5E8A62">20.13 ✓✓</text></g>
    <g id="typing" opacity="0"><rect x="230" y="660" width="180" height="96" rx="34" fill="#FFFFFF"/>${[0,1,2].map(i=>`<circle class="tdot" cx="${277+i*43}" cy="708" r="12" fill="#9AA39C"/>`).join('')}</g>
    <g id="bubL" opacity="0"><rect x="230" y="660" width="300" height="160" rx="34" fill="#FFFFFF"/><text x="266" y="775" font-family="Int" font-weight="800" font-size="100" fill="${INK}">ok.</text>
      <text x="512" y="806" text-anchor="end" font-family="Int" font-weight="500" font-size="22" fill="#8A948C">20.14</text></g>
    <path id="dotCircle" pathLength="1" d="M420,744 C446,756 436,790 406,792 C376,794 364,770 374,750 C384,730 414,728 430,748" stroke="#E0442B" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="1 1" filter="url(#rough)"/>
    <rect x="220" y="1310" width="560" height="72" rx="36" fill="#FFFFFF"/><circle cx="830" cy="1346" r="36" fill="#5E8A62"/>
    <g transform="translate(-260 1240) scale(1)">${makeChar('rk1',{shirt:'#2F7F86',shirtDark:'#1F5F66'})}</g>
    ${thought('th1',250,1530,330,150,['dia marah?'],[110,70])}
    ${thought('th2',840,1560,360,190,['aku salah','ngomong?'],[-120,60])}
    ${thought('th3',560,1390,460,150,['kenapa pakai titik?!'],[0,95],44)}
  </svg>`);

  // ===== Scene: office =====
  const MON=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt'];const VAL=[60,64,69,72,77,80,63,47,38,71];
  const cx0=190,cx1=930,cy0=880,cy1=420,px=i=>cx0+i*(cx1-cx0)/9,py=v=>cy0-(v-30)/(85-30)*(cy0-cy1);
  const ptsMain=VAL.slice(0,9).map((v,i)=>`${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
  scene('office',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#D9CDB6"/><rect y="1520" width="1080" height="400" fill="#C4B79E"/>
    <g filter="url(#sticker)"><rect x="70" y="210" width="940" height="800" rx="10" fill="#FBF8F1"/></g>
    <text x="130" y="300" font-family="Int" font-weight="800" font-size="40" fill="${INK}">Penjualan per bulan</text>
    <g stroke="#D9D2C4" stroke-width="2">${[0,1,2,3].map(i=>`<path d="M${cx0},${cy0-i*(cy0-cy1)/3} L${cx1},${cy0-i*(cy0-cy1)/3}"/>`).join('')}</g>
    <g font-family="Int" font-weight="700" font-size="24" fill="#8A8476" text-anchor="middle">${MON.map((m,i)=>`<text id="mon${i}" x="${px(i)}" y="930">${m}</text>`).join('')}</g>
    <polyline id="chartLine" pathLength="1" points="${ptsMain}" fill="none" stroke="#2E4A6B" stroke-width="10" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="1 1"/>
    <path id="chartDrop" d="M${px(5)},${py(80)} L${px(6)},${py(63)} L${px(7)},${py(47)} L${px(8)},${py(38)}" fill="none" stroke="#E0442B" stroke-width="10" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/>
    <circle id="dropDot" cx="${px(8)}" cy="${py(38)}" r="14" fill="#E0442B" opacity="0"/>
    <path id="chartUp" d="M${px(8)},${py(38)} L${px(9)},${py(71)}" fill="none" stroke="#3E8E41" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/>
    <circle id="upDot" cx="${px(9)}" cy="${py(71)}" r="14" fill="#3E8E41" opacity="0"/>
    <path id="stArrow" pathLength="1" d="M505,1000 C620,950 760,930 832,842" stroke="#2A2622" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="1 1" filter="url(#rough)"/><path id="stHead" d="M806,846 L834,838 L834,868" stroke="#2A2622" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
    <g id="sticky" opacity="0"><g filter="url(#sticker)"><rect x="-190" y="-110" width="380" height="220" fill="#FFE36E"/></g>
      <text text-anchor="middle" font-family="Hand" font-weight="700" font-size="40" fill="#2A2622"><tspan x="0" y="-48">Turun karena</tspan><tspan x="0" y="-4">pindah gudang.</tspan><tspan x="0" y="58" fill="#2E7D32">Bulan ini naik lagi ↑</tspan></text></g>
    <g transform="translate(-480 980) scale(.95)">${makeChar('rk2',{shirt:'#2F7F86',shirtDark:'#1F5F66'})}</g>
    <g transform="translate(50 1020) scale(.92)">${makeChar('bs',{shirt:'#3B4252',shirtDark:'#2A2F3A',collar:'tie',hair:'boss',glasses:true,skin:'#D9A27A',skin2:'#C48A62'})}</g>
    <g filter="url(#sticker)"><rect x="560" y="1700" width="560" height="260" fill="#8B5A3C"/><rect x="540" y="1680" width="580" height="34" rx="8" fill="#A06A47"/></g>
    <g id="bsHands"></g>
    ${thought('thB1',760,1090,440,190,['Timnya Raka','nggak becus.'],[40,110])}
    ${thought('thB2',760,1090,400,150,['Oh, masuk akal.'],[40,95])}
  </svg>`);
  window.CHART={px,py};

  // ===== Scene: end =====
  const slats=Array.from({length:9},(_,i)=>{const x=326+i*48,u=(x+20-300)/480,y=1186+128*u*(1-u)-12;return `<rect id="sl${i}" x="${x}" y="${y.toFixed(1)}" width="40" height="26" rx="4" fill="#C98A3E" stroke="${INK}" stroke-width="3" opacity="0"/>`}).join('');
  scene('end',`<svg class="full" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#EFE6D3"/>
    <g id="bridge" opacity="0" style="display:none">
      <g filter="url(#sticker)"><path d="M0,1180 L300,1180 C320,1260 300,1400 330,1920 L0,1920Z" fill="#8B5A3C"/><path d="M1080,1180 L780,1180 C760,1260 780,1400 750,1920 L1080,1920Z" fill="#8B5A3C"/></g>
      <path d="M300,1186 Q540,1250 780,1186" stroke="#5E4632" stroke-width="5" fill="none"/>
      ${slats}
      <text x="150" y="1300" text-anchor="middle" font-family="ArchBlack" font-size="44" fill="#F4ECDD">KAMU</text><text x="930" y="1300" text-anchor="middle" font-family="ArchBlack" font-size="44" fill="#F4ECDD">MEREKA</text>
    </g></svg>
    ${capBlock('cEnd',[words('Orang pasti bikin cerita.'),mark('Pastikan itu ceritamu.')],'left:70px;top:720px;font-size:80px')}
    <div class="abs" id="limeP" style="z-index:2;left:0;top:0;width:1080px;height:2100px;background:${LIME};clip-path:polygon(0 3%,9% 1.2%,21% 2.6%,33% .6%,47% 2.2%,60% .4%,72% 2.4%,85% .9%,100% 2.8%,100% 100%,0 100%)"></div>
    <div class="abs" id="logo" style="z-index:3;left:180px;top:430px;opacity:0;transform-origin:50% 60%">${logoAnimSVG('lg',720)}</div>
    <div class="abs" id="tagline" style="z-index:3;left:0;width:1080px;top:1080px;text-align:center;opacity:0"><div style="font:900 66px/1.05 Arch;letter-spacing:-.02em;color:${INK}">Belajar bercerita,<br>1 menit sehari.</div></div>
    <div class="abs" id="ctaQ" style="z-index:3;left:0;width:1080px;top:1250px;text-align:center;opacity:0;font:700 44px/1.1 Int;color:#17181A">Mau belajar bercerita kayak gini lagi?</div>
    <div class="abs" id="ctaBtn" style="z-index:3;left:340px;top:1340px;width:400px;height:116px;opacity:0">
      <div id="ctaRip" style="position:absolute;left:50%;top:50%;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;border:6px solid #17181A;opacity:0"></div>
      <div id="ctaPill" style="position:absolute;inset:0;border-radius:58px;background:#17181A;border:5px solid #17181A;box-shadow:0 10px 0 #0B0C0A;display:flex;align-items:center;justify-content:center;font:900 54px/1 Arch;color:#D1FD04;letter-spacing:-.01em"><span id="ctaTxt">+ Follow</span></div>
    </div><div style="display:none"></div>`);

  const ov=document.createElement('div');ov.id='paperOv';ov.style.backgroundImage=`url(${PAPER})`;stage.appendChild(ov);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  const v=document.createElement('div');v.id='vig';stage.appendChild(v);
  const f=document.createElement('div');f.id='fade';stage.appendChild(f);
  for(const n of ['n1','n2','n3','n4']){const e=I(n);e._x=+e.dataset.x;e._y=+e.dataset.y;e._r=+e.dataset.r}
}

// ---------------------------------------------------------------- renderers
function renderShapes(t){
  const second=t>L[5].a;
  let u,eyes=0;
  if(!second){u=clamp((t-F0)*FS,0,FILM+.6)}else{u=2.0+Math.max(0,t-F2)*FS;eyes=clamp((t-F2)*3)}
  renderShapesFilm('a',u,eyes);
  // freeze-frame call-outs (first appearance only)
  const ringP=second?0:E.outCubic(P(t,L[2].a+.5,.6));drawp('tCircle',ringP);I('tCircle').style.opacity=second?0:1-P(t,L[2].a+1.8,.3);
  const lab=second?-1:t-(L[2].a+2.0);
  const pos={T:trackPos('T',u),t:trackPos('t',u),c:trackPos('c',u)};
  popIn('lbT',P(lab,0,.35),pos.T[0],pos.T[1]-100);popIn('lbt',P(lab,.2,.35),pos.t[0]+20,pos.t[1]-80,-4);popIn('lbc',P(lab,.4,.35),pos.c[0]+40,pos.c[1]+70,3);popIn('lbH',P(lab,.6,.35),720,700,-2);
  // questions stickers in the replay
  const q=second?t-(L[8].a+3.9):-1;
  popIn('qT',P(q,0,.35),pos.T[0],pos.T[1]-110,-4);popIn('qt',P(q,.4,.35),pos.t[0],pos.t[1]-90,3);popIn('qc',P(q,1.6,.35),pos.c[0]+10,pos.c[1]-95,-2);
  // captions
  show('cSiapa',!second);show('cCuma',!second);show('cOtak',second);
  if(!second){reveal(I('cSiapa'),t,L[1].a,.07,.6);exitWords(I('cSiapa'),t,L[2].a+1.6);
    reveal(I('cCuma'),t,L[2].a+1.9,.07,.6);hlp(I('cCuma'),E.outCubic(P(t,L[2].a+3.1,.45)))}
  else{reveal(I('cOtak'),t,L[8].a+.15,.06,.6);hlp(I('cOtak'),E.outCubic(P(t,L[8].a+1.8,.45)))}
  const S=1+.03*P(t,second?F2:0,10);tr('shCam',`translate(${540-540*S} ${970-970*S}) scale(${S})`);
}
function renderStudy(t){
  const pan=E.inOutCubic(P(t,L[5].a-.35,.8));tr('stCam',`translate(0 ${(-pan*1920).toFixed(1)})`);
  // real footage: projector (B&W) -> flash -> animated room; audience shot -> pan down to the result
  const onP=t<FP1+.12,onA=t>=FA0-.12&&t<FA1+.9,fl0=I('stFoot');
  fl0.style.display=onP||onA?'block':'none';fl0.style.transform=`translateY(${(-pan*1920).toFixed(1)}px)`;
  I('fpP').style.display=onP?'block':'none';I('fpA').style.display=onA&&!onP?'block':'none';
  if(onP){foot('fpPi','proj1',FP0,t);const zp=P(t,FP0,FP1-FP0);I('fpP').style.transform=`rotate(-1.6deg) scale(${1+zp*.05})`}
  if(onA){foot('fpAudi','aud',FA0,Math.min(t,FA1+.5));renderShapesFilm('f',((t-FA0)*1.45+2.4)%9);
    const pin=E.outBack(P(t,FA0-.12,.35));I('fpA').style.transform=`translate(${(1-pin)*60}px,${(1-pin)*40}px) scale(${lerp(1.06,1,pin)})`}
  const fla=Math.max(1-Math.abs(t-FP1)/.14,(1-Math.abs(t-FA0+.04)/.1)*.7,0);I('flash').style.opacity=fla;
  renderShapesFilm('m',((t-L[3].a+20)*1.2%9));
  const fl=.75+.25*Math.sin(t*37)*Math.sin(t*11.3);I('beam').style.opacity=fl;
  tr('reel1',`rotate(${t*200} 720 1270)`);tr('reel2',`rotate(${t*200} 880 1255)`);
  for(const [id,d] of [['tg1',2.3],['tg2',3.3],['tg3',6.0]]){const p=E.outBack(P(t,L[3].a+d,.35));I(id).setAttribute('opacity',p>0?1:0);tr(id,`translate(${(1-p)*-60} 0)`)}
  const tp=P(t,L[3].a+.1,.3);I('sTape').style.opacity=(tp>0?1:0)*(1-P(t,L[5].a-.35,.3));I('sTape').style.transform=`rotate(-2deg) scale(${lerp(1.2,1,E.outBack(tp))})`;
  reveal(I('cApa'),t,L[4].a+.9,.07,.6);exitWords(I('cApa'),t,L[5].a-.4);
  // icons fill: 33 of 34 turn yellow
  const order=Array.from({length:34},(_,i)=>i).filter(i=>i!==27);
  order.forEach((ic,k)=>{const p=P(t,L[5].a+1.2+k*.06,.18);$$('circle,path',I('ici'+ic)).forEach(e=>e.setAttribute('fill',p>.5?'#F2B33D':'#B9B2A5'));const s=1+Math.sin(p*Math.PI)*.35;tr('ici'+ic,`scale(${s})`)});
  const dim=E.outCubic(P(t,L[7].a,.4));
  for(let i=0;i<34;i++)I('ic'+i).style.opacity=i===27?1:1-dim*.7;
  const hi=E.outBack(P(t,L[7].a+.2,.4));tr('ici27',`scale(${1+hi*.7})`);
  I('legend').setAttribute('opacity',P(t,L[5].a+3.3,.4)*(1-dim*.7));
  reveal(I('c33'),t,L[5].a+.9,.07,.6);hlp(I('c33'),E.outCubic(P(t,L[5].a+3.5,.45)));exitWords(I('c33'),t,L[7].a-.2);
  reveal(I('c1'),t,L[7].a+.2,.07,.6);
  const notes=[['n1',L[6].a+.1],['n2',L[6].a+1.2],['n3',L[6].a+2.7]];
  for(const [id,s] of notes){const e=I(id);const p=P(t,s,.3);const w=+I(id+'cr').parentNode.previousElementSibling?.getAttribute?.('width')||440;
    const ww=+e.querySelector('rect').getAttribute('width');at(id+'cr','width',(ww*E.outCubic(P(t,s+.15,.7))).toFixed(1));
    e.setAttribute('opacity',(p>0?1:0)*(1-dim*.85));tr(id,`translate(${e._x} ${e._y+dim*60}) rotate(${e._r}) scale(${E.outBack(p)||.001})`)}
  const n4=I('n4'),p4=P(t,L[7].a+1.15,.3);n4.setAttribute('opacity',p4>0?1:0);tr('n4',`translate(${n4._x} ${n4._y}) scale(${E.outBack(p4)||.001})`);
  at('n4cr','width',(520*P(t,L[7].a+1.4,1.6)).toFixed(1));
  const ic27=I('ic27').getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\)/);
  I('n4line').setAttribute('d',`M${ic27[1]},${+ic27[2]+60} L540,${1920+1345}`);I('n4line').setAttribute('opacity',P(t,L[7].a+1.1,.3));
}
function renderChat(t){
  const tp=step(t),s=L[9].a;
  const ty=t>=s-.3&&t<s+.5;I('typing').setAttribute('opacity',ty?1:0);$$('.tdot').forEach((d,i)=>d.setAttribute('cy',708-Math.max(0,Math.sin(t*9-i*.9))*10));
  const ok=P(t,s+.5,.25);I('bubL').setAttribute('opacity',ok>0?1:0);tr('bubL',`translate(230 740) scale(${E.outBack(ok)||.001}) translate(-230 -740)`);
  drawp('dotCircle',E.outCubic(P(t,s+2.2,.5)));
  const shock=E.outBack(P(tp,s+.7,.3));const worry=clamp(P(tp,s+1.2,.8)+P(tp,s+4.2,.4)*.4);
  poseChar('rk1',{open:lerp(.9,1.08,shock)-blinkAt(tp,[s-1.2,s+2.9])*.9,look:[lerp(.3,-.1,shock),-.9],headR:lerp(4,-3,shock)+Math.sin(tp*2)*1.2,headDy:-shock*6,brow:worry*.9,browUp:shock*.6,
    smile:lerp(.6,-.5,P(tp,s+.9,.4)),mouthO:shock*(1-P(tp,s+1.6,.4))*.7,hL:[690,1000],hR:[910,1000],sweat:P(tp,s+4.3,.3),tt:tp,jolt:shock*(1-P(tp,s+1.4,.6))});
  popIn('th1',P(tp,s+2.9,.3),250,1530);popIn('th2',P(tp,s+3.6,.3),840,1560);popIn('th3',P(tp,s+4.3,.3),560,1190);
}
function renderOffice(t){
  const tp=step(t),s=L[10].a,s2=L[11].a;
  const draw=P(t,s+.2,2.4);drawp('chartLine',E.inOutSine(draw));drawp('chartDrop',E.inOutSine(P(t,s+1.9,1.0)));I('dropDot').setAttribute('opacity',P(t,s+2.9,.2));
  drawp('chartUp',E.outCubic(P(t,s2+.9,.5)));I('upDot').setAttribute('opacity',P(t,s2+1.3,.2));I('mon9').setAttribute('opacity',P(t,s2+.9,.3));
  const st=P(t,s2+.3,.3);I('sticky').setAttribute('opacity',st>0?1:0);tr('sticky',`translate(${lerp(120,330,E.outCubic(st))} ${lerp(1400,1070,E.outCubic(st))}) rotate(${lerp(-30,-4,E.outBack(st))}) scale(${lerp(.6,1,E.outBack(st))})`);drawp('stArrow',E.outCubic(P(t,s2+.6,.4)));I('stHead').setAttribute('opacity',P(t,s2+.95,.1));
  const b1=P(tp,s+3.1,.3)*(1-P(tp,s2+2.4,.2)),b2=P(tp,s2+2.5,.3);popIn('thB1',b1,800,1100);popIn('thB2',b2,800,1100);
  // Raka: presenting, then worried, then fixes it and relaxes
  const worried=P(tp,s+3.6,.5)*(1-P(tp,s2+2.6,.5)),fix=P(tp,s2+.1,.4)*(1-P(tp,s2+1.0,.4)),happy=P(tp,s2+2.6,.5);
  const gest=Math.sin(P(tp,s+.3,2.2)*Math.PI);
  poseChar('rk2',{open:.95-blinkAt(tp,[s+1.3,s+5.6,s2+1.8])*.9,look:[lerp(.6,.9,worried),lerp(-.6,.2,worried)],headR:lerp(-4,6,worried)+Math.sin(tp*1.7)*1.5,brow:worried*.9,smile:lerp(.4,-.4,worried)+happy*.6,
    hL:[690,960],hR:fix>0?[lerp(930,1080,fix),lerp(900,720,fix)]:[lerp(930,1010,gest),lerp(900,760,gest)],hRr:-60+fix*-30,sweat:worried,tt:tp,jolt:fix});
  const nod=Math.sin(P(tp,s2+2.7,1.2)*Math.PI*3)*(1-P(tp,s2+2.7,1.2));
  const stern=P(tp,s+2.9,.5)*(1-P(tp,s2+2.4,.4));
  poseChar('bs',{open:.85-blinkAt(tp,[s+2.0,s+5.2,s2+1.0,s2+3.8])*.8,look:[lerp(-.8,-.3,P(tp,s+2.9,.5)),-.7],headR:-3+Math.sin(tp*1.3)*1,headDy:nod*10,brow:-stern*.9,smile:lerp(0,-.5,stern)+P(tp,s2+2.6,.4)*.7,
    hL:[690,1000],hR:[910,1000],tt:tp});
}
function renderEnd(t){
  const s=L[11].b+.3;
  reveal(I('cEnd'),t,s+.2,.05,.55);hlp(I('cEnd'),E.outCubic(P(t,s+1.0,.4)));exitWords(I('cEnd'),t,s+2.1);
  const lp=E.inOutCubic(P(t,s+1.9,.45));I('limeP').style.transform=`translateY(${(1-lp)*2000-90}px)`;
  I('logo').style.opacity=t>=s+2.35?1:0;renderLogoAnim('lg',t,s+2.35);
  const tg=P(t,s+3.05,.45);I('tagline').style.opacity=tg;I('tagline').style.transform=`translateY(${(1-E.outCubic(tg))*30}px)`;
  const c=L[12].a,q=P(t,c-.1,.4);I('ctaQ').style.opacity=q;I('ctaQ').style.transform=`translateY(${(1-E.outCubic(q))*24}px)`;
  const bp=P(t,c+.4,.4),tap=c+2.05,pr=P(t,tap,.12)*(1-P(t,tap+.12,.25));I('ctaBtn').style.opacity=bp>0?1:0;
  I('ctaBtn').style.transform=`scale(${(E.outBack(bp)||.001)*(1-.08*pr)})`;I('ctaPill').style.boxShadow=`0 ${10-8*pr}px 0 #17181A`;I('ctaPill').style.top=(8*pr)+'px';
  const done=t>=tap+.1;I('ctaTxt').textContent=done?'✓ Following':'+ Follow';I('ctaPill').style.background=done?'#FFFFFF':'#17181A';I('ctaPill').style.color=done?'#17181A':LIME;
  const rp=P(t,tap,.5);I('ctaRip').style.opacity=rp>0&&rp<1?(1-rp):0;I('ctaRip').style.transform=`scale(${1+rp*3.2})`;
}

// ---------------------------------------------------------------- timeline
const SC=[
 {id:'shapes',a:0,b:L[3].a,r:renderShapes},
 {id:'study',a:L[3].a-.6,b:L[8].a,tin:'slide',r:renderStudy},
 {id:'shapes',a:L[8].a-.6,b:L[9].a-.3,tin:'slide',r:renderShapes},
 {id:'chat',a:L[9].a-.9,b:L[10].a,tin:'slide',r:renderChat},
 {id:'office',a:L[10].a-.6,b:L[11].b+.9,tin:'slide',r:renderOffice},
 {id:'end',a:L[11].b+.3,b:DUR,tin:'up',r:renderEnd},
];
const TR=.6;
function renderThumb(){
  const el=I('shapes');el.style.display='block';el.style.transform='';el.style.zIndex=1;$('.shade',el).style.opacity=0;
  renderShapesFilm('a',5.75);tr('shCam','');
  const [x,y]=trackPos('T',5.75);I('tCircle').style.opacity=1;drawp('tCircle',1);tr('tCircle',`translate(${x-520} ${y-960})`);
  ['lbT','lbt','lbc','lbH','qT','qt','qc'].forEach(id=>I(id).setAttribute('opacity',0));
  show('cSiapa',true);show('cCuma',false);show('cOtak',false);reveal(I('cSiapa'),99,0,.07,.6);
  I('cSiapa').style.top='240px';I('cSiapa').style.fontSize='112px';
  I('thLogo').style.display='block';
}
async function renderFrame(t){
  PEND=[];I('thLogo').style.display='none';I('cSiapa').style.top='250px';I('cSiapa').style.fontSize='84px';tr('tCircle','');
  if(t<THUMB){document.querySelectorAll('.scene').forEach(e=>e.style.display='none');renderThumb();I('grain').getContext('2d').drawImage(GRAIN[0],0,0);I('fade').style.opacity=0;renderSubs(t,true);return}
  const vis=SC.filter(s=>t>=s.a&&t<s.b);
  $$('.scene').forEach(e=>e.style.display='none');
  SC.forEach((s,i)=>{if(!vis.includes(s))return;const el=I(s.id);el.style.display='block';let x=0,y=0,shade=0;
    if(s.tin&&t<s.a+TR){const p=E.inOutCubic(P(t,s.a,TR));if(s.tin==='slide')x=(1-p)*W;else y=(1-p)*H}
    const nx=SC[i+1];if(nx&&nx.tin&&t>=nx.a){const p=E.inOutCubic(P(t,nx.a,TR));if(nx.tin==='slide')x=-p*W*.29;else y=-p*H*.3;shade=p*.5}
    el.style.transform=`translate(${x}px,${y}px)`;el.style.zIndex=i+1;$('.shade',el).style.opacity=shade;s.r(t)});
  $('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);
  $('#fade').style.opacity=Math.max(P(t,DUR-1.0,1.0),1-P(t,THUMB,.4));
  renderSubs(t);
  await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();initSubs();await precomputeSubs(renderFrame);await renderFrame(0);return true})();
if(location.hash.startsWith('#play'))window.ready.then(()=>{const t0=performance.now();const loop=()=>{renderFrame(((performance.now()-t0)/1000)%DURATION);requestAnimationFrame(loop)};loop()});
