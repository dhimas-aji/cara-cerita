// ===================== Episode 1 (rebrand): Dua Segitiga dan Satu Drama =====================
const W=1080,H=1920;
const LIME='#D1FD04',INK='#0B0C0A',WHITE='#FFFFFF',GREY='#55534B';
const L=window.TL.L.map(([a,b])=>({a,b}));
const F0=L[0].b+0.15, F2=L[8].a-0.3, FS=1.45, FILM=9.0;
const DUR=L[12].b+1.3;
const THUMB=0.1;
const stage=document.getElementById('stage');
function scene(id,bg,html){const d=document.createElement('div');d.className='scene';d.id=id;d.style.background=bg;d.innerHTML=html;stage.appendChild(d);return d}
const FOOT={proj1:133,proj2:126,aud:114,think:132,bed1:100,bed2:109,off1:186,off2:190};
let PEND=[];

// ---------------------------------------------------------------- brand pieces
// cut-paper polygon (like the logo's black panel): every corner nudged a little
function cut(seed,j=3.5){const R=mulberry(seed*7919+13);const v=()=>(R()*j).toFixed(2);
  return `polygon(${v()}% ${v()}%, ${(100-R()*j).toFixed(2)}% ${v()}%, 100% ${(100-R()*j).toFixed(2)}%, ${v()}% 100%)`}
const hi=s=>`<span class="hi">${s}</span>`;
// speech bubble caption: lines are HTML strings (use words() for animated words)
function bub(id,lines,{cls='',style='',tail=null,seed=1,j=3.5}={}){
  return `<div class="bub ${cls}" id="${id}" style="${style};opacity:0"><div class="bg" style="clip-path:${cut(seed,j)}"></div>${tail!==null?`<div class="tl" style="left:${tail}%"></div>`:''}<div class="tx">${lines.map(l=>`<div>${l}</div>`).join('')}</div></div>`}
// stop-motion pop: pieces arrive on 12 fps steps with a slight overshoot, then boil
function bubIn(id,t,a,rot=0,out=null){const el=I(id);const ts=step(t);const p=P(ts,a,.25);const q=out===null?0:P(ts,out,.17);
  if(p<=0||q>=1){el.style.opacity=0;return 0}el.style.opacity=1;const b=boil(id.length*7,t,.5);
  const s=(p<1?lerp(.55,1.06,E.outCubic(p)):1)*(1-q*.6);el.style.transform=`rotate(${(rot+b.x*.9).toFixed(2)}deg) scale(${s.toFixed(3)})`;return p}
function pill(id,txt,style='',cls=''){return `<div class="pill ${cls}" id="${id}" style="${style};opacity:0">${txt}</div>`}
function pillIn(id,t,a,out=null){const el=I(id);const ts=step(t);const p=P(ts,a,.25);const q=out===null?0:P(ts,out,.17);
  el.style.opacity=p>0&&q<1?1:0;el.style.transform=`translateX(${((1-E.outCubic(p))*-50).toFixed(1)}px) scale(${(1-q*.5).toFixed(3)})`}
// footage panel (a cut-paper photo)
function panel(id,x,y,w,h,rot,seed,frame='#fff'){return `<div class="panel" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg)">
  <div class="pf" style="background:${frame};clip-path:${cut(seed,1.6)}"></div><div class="pi" style="clip-path:${cut(seed+3,1.2)}"><img id="${id}i"></div></div>`}
function foot(id,name,t0,t){const n=FOOT[name];const i=clamp(Math.floor((t-t0)*30)+1,1,n);const src=`foot/${name}/${String(i).padStart(4,'0')}.jpg`;
  const im=I(id+'i');if(im.dataset.s!==src){im.dataset.s=src;im.src=src;PEND.push(im.decode().catch(()=>{}))}}
function logoSVG(w){return `<svg width="${w}" height="${w*745/921}" viewBox="166 286 921 745">${LOGO_PATHS}</svg>`}

// ---------------------------------------------------------------- shapes film (choreography from the original cut)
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
const WALLS=[['wT','M560,760 L860,760',[710,760],[-20,-120],-26],['wR','M860,760 L860,1060',[860,910],[120,10],22],['wB','M560,1060 L860,1060',[710,1060],[30,110],18],
 ['wL1','M560,760 L560,880',[560,820],[-70,-60],-30],['wL2','M560,980 L560,1060',[560,1020],[-60,70],34]];
function shapesSVG(pre){
  const eye=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="3"/><circle class="pp" cx="${x+r*.35}" cy="${y}" r="${r*.5}" fill="${INK}"/>`;
  return `<g id="${pre}H">${WALLS.map(w=>`<path id="${pre}${w[0]}" d="${w[1]}" stroke="${INK}" stroke-width="14" stroke-linecap="square" fill="none"/>`).join('')}
    <path id="${pre}door" d="M560,880 L560,980" stroke="${INK}" stroke-width="9" stroke-linecap="square"/></g>
   <g id="${pre}T"><path d="M70,0 L-48,-60 L-48,60 Z" fill="${INK}"/><g id="${pre}Te" opacity="0">${eye(4,-18,13)}${eye(4,18,13)}</g></g>
   <g id="${pre}t"><path d="M42,0 L-28,-35 L-28,35 Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="miter"/><g id="${pre}te" opacity="0">${eye(0,-10,8)}${eye(0,10,8)}</g></g>
   <g id="${pre}c"><circle r="32" fill="${LIME}" stroke="${INK}" stroke-width="6"/><g id="${pre}ce" opacity="0">${eye(-10,-6,9)}${eye(10,-6,9)}</g></g>`}
function renderShapesFilm(pre,u,eyes=0){
  for(const k of ['T','t','c']){const [x,y]=trackPos(k,u);let r=k==='c'?0:heading(k,u);
    if(k==='t'&&u>3.4&&u<4.3)r+=Math.sin((u-3.4)*40)*16*(1-P(u,3.4,.9));
    if(k==='T'&&u>8.0&&u<8.75)r+=Math.sin(u*60)*5;
    tr(pre+k,`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})`);I(pre+k+'e').setAttribute('opacity',eyes);
    if(k==='c'&&eyes>0){const hd=heading('c',u)*Math.PI/180;$$('.pp',I(pre+'ce')).forEach(p=>p.setAttribute('transform',`translate(${(Math.cos(hd)*3-3).toFixed(1)} ${(Math.sin(hd)*3).toFixed(1)})`))}}
  const sm=E.outCubic(P(u,8.62,.7));const shake=u>8.0&&u<8.62?Math.sin(u*90)*3:0;
  WALLS.forEach(w=>{const [cx,cy]=w[2],[vx,vy]=w[3];tr(pre+w[0],`translate(${(vx*sm+shake).toFixed(1)} ${(vy*sm).toFixed(1)}) rotate(${(w[4]*sm).toFixed(1)} ${cx} ${cy})`)});
  tr(pre+'door',`translate(${(-90*sm).toFixed(1)} ${(30*sm).toFixed(1)}) rotate(${(doorAngle(u)+40*sm).toFixed(1)} 560 880)`);
}
// the film "screen": white cut-paper card with a black frame
function screenSVG(pre,x,y,w,h,seed){const R=mulberry(seed);const j=()=>(R()*14).toFixed(1);
  return `<path d="M${x-26+ +j()},${y-26+ +j()} L${x+w+26-j()},${y-26+ +j()} L${x+w+26},${y+h+26-j()} L${x-26+ +j()},${y+h+26} Z" fill="${INK}"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/>
    <clipPath id="${pre}clip"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>
    <g clip-path="url(#${pre}clip)"><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="70 500 940 940">${shapesSVG(pre)}</svg></g>`}
function person(id,x,y){return `<g id="${id}" transform="translate(${x} ${y})"><g id="${id}i"><circle cy="-24" r="25" fill="none" stroke="${INK}" stroke-width="7"/><path d="M-38,40 C-38,8 -20,2 0,2 C20,2 38,8 38,40 Z" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g></g>`}

// ---------------------------------------------------------------- build
function build(){
  makeGrain();
  // ===== cover frame =====
  scene('thumb',LIME,`<svg class="full" viewBox="0 0 1080 1920">${screenSVG('th',130,800,820,820,5)}
    <path id="thRing" stroke="${INK}" stroke-width="12" fill="none" stroke-linecap="round" filter="url(#rough)" opacity="0"/></svg>
    ${bub('thB',['SIAPA YANG',hi('JAHAT?')],{style:'left:110px;top:250px;font-size:200px;line-height:.95',seed:21,tail:62})}
    <div class="abs" style="left:420px;top:1690px">${logoSVG(240)}</div>`);

  // ===== 1: the shapes film =====
  scene('shapes',LIME,`<svg class="full" viewBox="0 0 1080 1920"><g id="shCam">${screenSVG('a',70,520,940,940,11)}
      <path id="tRing" pathLength="1" d="" stroke="${INK}" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="1 1" filter="url(#rough)"/></g></svg>
    ${pill('pFilm','▶ FILM PENDEK, 1 MENIT','left:70px;top:1530px','ink')}
    ${bub('bCoba',[words('COBA PERHATIIN INI.')],{style:'left:70px;top:200px;font-size:104px',seed:2,tail:20})}
    ${bub('bSiapa',[words('SIAPA YANG'),hi(words('JAHAT?'))],{style:'left:70px;top:150px;font-size:140px;line-height:.95',seed:3,tail:55})}
    ${['SEGITIGA','SEGITIGA','LINGKARAN','KOTAK'].map((s,i)=>pill('lb'+i,s,'left:0;top:0','ink')).join('')}
    ${bub('bCuma',[words('PADAHAL…'),words('ITU CUMA')+' '+hi(words('SEGITIGA.'))],{style:'left:70px;top:1530px;font-size:104px',seed:4})}`);

  // ===== 2: 1944, the projector =====
  scene('proj',INK,`${panel('pProj',100,560,880,1100,-1.5,31)}
    <div class="abs" id="y1944" style="left:60px;top:150px;font:400 360px/1 Anton;color:${LIME};opacity:0">1944</div>
    ${pill('pg1','PSIKOLOG FRITZ HEIDER','left:60px;top:1460px')}
    ${pill('pg2','&amp; MARIANNE SIMMEL','left:60px;top:1550px')}
    ${pill('pg3','SMITH COLLEGE, AMERIKA SERIKAT','left:60px;top:1700px;background:#fff;color:#0B0C0A')}`);

  // ===== 3: the audience =====
  scene('aud',LIME,`${panel('pAud',40,760,1000,562,1.2,41,INK)}
    <svg class="abs" id="audFilm" style="left:${40+163}px;top:${760+45}px;width:661px;height:364px;transform-origin:${-163+500}px ${-45+281}px;transform:rotate(1.2deg)" viewBox="0 0 661 364">
      <rect width="661" height="364" fill="#F2F2EE"/><svg width="661" height="364" viewBox="70 640 940 700" preserveAspectRatio="xMidYMid meet">${shapesSVG('m')}</svg>
      <rect width="661" height="364" fill="#fff" opacity=".18"/></svg>
    ${pill('pAudT','1944 · MAHASISWI SMITH COLLEGE','left:60px;top:1400px','ink')}
    ${bub('bApa',[words('APA YANG TERJADI'),words('DI FILM ITU?')],{style:'left:70px;top:290px;font-size:108px',seed:5,tail:30})}`);

  // ===== 4: the result, 33 of 34 =====
  const icons=Array.from({length:34},(_,i)=>{const row=Math.floor(i/6),col=i%6,n=row<5?6:4;return person('ic'+i,540+(col-(n-1)/2)*140,860+row*118)}).join('');
  scene('result',LIME,`<svg class="full" viewBox="0 0 1080 1920">${icons}</svg>
    <div class="abs" id="n33" style="left:60px;top:140px;font:400 300px/1 Anton;color:${INK};letter-spacing:-.01em"><span id="n33v">0</span><span style="font-size:150px"> DARI 34</span></div>
    ${bub('bCerita',[words('MENJAWAB DENGAN'),hi(words('CERITA.'))],{style:'left:70px;top:1560px;font-size:100px',seed:6})}
    ${bub('nt1',['PENGGANGGU!'],{style:'left:80px;top:900px;font-size:80px',seed:7,tail:30})}
    ${bub('nt2',['PASANGAN','YANG KABUR'],{style:'left:520px;top:1050px;font-size:80px',seed:8,tail:20})}
    ${bub('nt3',[hi('DIA CEMBURU!')],{style:'left:200px;top:1280px;font-size:84px',seed:9,tail:60})}
    ${bub('nt4',['“ITU BENTUK-BENTUK','YANG BERGERAK.”'],{cls:'white',style:'left:70px;top:1560px;font-size:84px',seed:10,tail:72})}
    ${bub('bSatu',[words('CUMA SATU'),words('YANG BILANG:')],{style:'left:70px;top:150px;font-size:120px',seed:11})}`);

  // ===== 5: the replay (with eyes) =====
  scene('replay',INK,`<svg class="full" viewBox="0 0 1080 1920">${screenSVG('r',70,640,940,940,12).replace(`fill="${INK}"/>`,`fill="${LIME}"/>`)}</svg>
    ${bub('bOtak',[words('KITA NGGAK TAHAN'),words('LIHAT KEJADIAN'),hi(words('TANPA ALASAN.'))],{cls:'lime',style:'left:70px;top:150px;font-size:104px',seed:13})}`);

  // ===== 6: filling in the why =====
  scene('think',LIME,`${panel('pThink',100,420,880,1100,1.5,51,INK)}
    ${bub('sq1',['SIAPA?'],{style:'left:70px;top:520px;font-size:110px',seed:14,tail:70})}
    ${bub('sq2',['MAU APA?'],{style:'left:560px;top:820px;font-size:110px',seed:15,tail:12})}
    ${bub('sq3',[hi('KENAPA?')],{style:'left:200px;top:1180px;font-size:120px',seed:16,tail:50})}
    ${bub('bIsi',[words('JADI KITA'),words('ISI SENDIRI.')],{cls:'white',style:'left:70px;top:1590px;font-size:100px',seed:17})}`);

  // ===== 7: "ok." =====
  scene('bed',INK,`${panel('pBed',100,330,880,1100,-1.2,61)}
    <div class="abs" id="okB" style="left:430px;top:1180px;opacity:0;transform-origin:0 100%">
      <div style="background:#fff;border-radius:44px 44px 44px 8px;padding:26px 50px 30px;font:800 110px/1 Int;color:${INK};box-shadow:0 10px 0 rgba(0,0,0,.35)">ok<span style="position:relative">.<svg style="position:absolute;left:-36px;top:28px;overflow:visible" width="90" height="90"><path id="okRing" pathLength="1" d="M45,10 C80,12 86,62 50,76 C14,88 2,48 18,26 C30,10 58,8 70,20" stroke="${LIME}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="1"/></svg></span></div>
      <div style="font:700 30px/1 Int;color:#fff;margin:16px 0 0 10px;opacity:.8">Sari · 23.48</div></div>
    ${bub('th1',['DIA MARAH?'],{cls:'lime',style:'left:80px;top:420px;font-size:92px',seed:18,tail:60})}
    ${bub('th2',['AKU SALAH','NGOMONG?'],{cls:'lime',style:'left:520px;top:700px;font-size:92px',seed:19,tail:20})}
    ${bub('th3',['KENAPA PAKAI','TITIK?!'],{cls:'lime',style:'left:120px;top:1020px;font-size:100px',seed:20,tail:50})}
    ${pill('pBedT','02.13 · BELUM TIDUR','left:100px;top:1520px')}`);

  // ===== 8: the office =====
  const chartPts=[[0,170],[1,150],[2,160],[3,120],[4,130],[5,95],[6,105],[7,250]];
  const cx=i=>120+i*100,cy=v=>1330+v*1.0;
  const lineD='M'+chartPts.slice(0,7).map(([i,v])=>`${cx(i)},${cy(v)}`).join(' L');
  scene('office',LIME,`${panel('pOff',100,200,880,1100,-1.2,71,INK)}
    <svg class="full" viewBox="0 0 1080 1920">
      <path d="M72,1238 L1010,1222 L1000,1738 L84,1752 Z" fill="#fff"/><path d="M72,1238 L1010,1222 L1000,1738 L84,1752 Z" fill="none" stroke="${INK}" stroke-width="10"/>
      <text x="120" y="1310" font-family="Anton" font-size="54" fill="${INK}">PENJUALAN 2024</text>
      <path d="M120,1660 L960,1660" stroke="${INK}" stroke-width="4"/>
      ${['MEI','JUN','JUL','AGU','SEP','OKT','NOV','DES'].map((m,i)=>`<text x="${cx(i)}" y="1702" text-anchor="middle" font-family="Int" font-weight="700" font-size="24" fill="${GREY}">${m}</text>`).join('')}
      <path id="cLine" d="${lineD}" pathLength="1" stroke="${INK}" stroke-width="10" fill="none" stroke-linejoin="round" stroke-dasharray="1 1" stroke-dashoffset="1"/>
      <path id="cDrop" d="M${cx(6)},${cy(105)} L${cx(7)},${cy(250)}" pathLength="1" stroke="#E0442B" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="1"/>
      <path id="cUp" d="M${cx(6)},${cy(105)} L${cx(7)},${cy(80)}" pathLength="1" stroke="${INK}" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="1"/>
      <circle id="cDot" cx="${cx(7)}" cy="${cy(250)}" r="14" fill="#E0442B" opacity="0"/><circle id="cDot2" cx="${cx(7)}" cy="${cy(80)}" r="16" fill="${LIME}" stroke="${INK}" stroke-width="6" opacity="0"/>
    </svg>
    <div class="abs" id="sticky" style="left:560px;top:1300px;width:400px;padding:22px 26px;background:${LIME};border:6px solid ${INK};font:400 44px/1.05 Anton;color:${INK};opacity:0;clip-path:${cut(77,2)}">TURUN KARENA PINDAH GUDANG. NOV NAIK LAGI ↑</div>
    ${bub('ob1',['TIMNYA','NGGAK BECUS.'],{style:'left:80px;top:300px;font-size:90px',seed:22,tail:70})}
    ${bub('ob2',[hi('PASTI ADA'),hi('YANG MALAS.')],{style:'left:430px;top:620px;font-size:90px',seed:23,tail:30})}
    ${bub('ob3',['OH,',hi('MASUK AKAL.')],{cls:'white',style:'left:120px;top:360px;font-size:100px',seed:24,tail:65})}`);

  // ===== 9: end =====
  scene('end',LIME,`
    ${bub('bEnd',[words('ORANG PASTI'),words('BIKIN CERITA.'),words('PASTIKAN ITU'),hi(words('CERITAMU.'))],{style:'left:70px;top:560px;font-size:130px;line-height:.98',seed:25})}
    <div class="abs" id="logo" style="left:150px;top:420px;opacity:0;transform-origin:50% 60%">${logoSVG(780)}</div>
    <div class="abs" id="tagl" style="left:0;width:1080px;top:1090px;text-align:center;font:800 54px/1 Int;color:${INK};opacity:0">Biar maksudmu sampai.</div>
    <div class="abs" id="ctaQ" style="left:0;width:1080px;top:1260px;text-align:center;font:700 40px/1 Int;color:${INK};opacity:0">Mau belajar bercerita kayak gini lagi?</div>
    <div class="abs" id="ctaBtn" style="left:300px;top:1340px;width:480px;height:130px;opacity:0">
      <div id="ctaPill" style="position:absolute;inset:0;background:${INK};clip-path:${cut(88,3)};display:flex;align-items:center;justify-content:center;font:400 70px/1 Anton;color:${LIME};letter-spacing:.02em"><span id="ctaTxt">+ FOLLOW</span></div></div>`);

  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  const w=document.createElement('div');w.id='wipe';stage.appendChild(w);
}

// ---------------------------------------------------------------- renderers
function renderThumb(){renderShapesFilm('th',5.75);I('thB').style.opacity=1;I('thB').style.transform='rotate(-2deg)';
  const [x,y]=trackPos('T',5.75);const k=820/940,tx=130+(x-70)*k,ty=800+(y-500)*k;I('thRing').setAttribute('opacity',1);
  I('thRing').setAttribute('d',`M${tx+20},${ty-80} C${tx+120},${ty-60} ${tx+140},${ty+90} ${tx},${ty+110} C${tx-140},${ty+120} ${tx-190},${ty+10} ${tx-150},${ty-60} C${tx-110},${ty-120} ${tx-20},${ty-120} ${tx+60},${ty-80}`)}
function filmU(t){return clamp((t-F0)*FS,0,FILM+.6)}
function screenPt(x,y,X,Y,S){return [X+(x-70)*S,Y+(y-500)*S]}
function renderShapes(t){
  const u=filmU(t);renderShapesFilm('a',u);
  const S=lerp(1,1.04,P(t,0,13));tr('shCam',`translate(${540-540*S} ${990-990*S}) scale(${S})`);
  bubIn('bCoba',t,L[0].a,-2,L[1].a-.35);
  bubIn('bSiapa',t,L[1].a,-1.5,L[2].a+1.7);reveal(I('bSiapa'),t,L[1].a,.06,.4);reveal(I('bCoba'),t,L[0].a,.05,.4);
  pillIn('pFilm',t,F0-.1,L[2].a+1.6);
  // marker ring around the big triangle, then plain labels
  const [tx,ty]=trackPos('T',u);I('tRing').setAttribute('d',`M${tx+20},${ty-80} C${tx+120},${ty-60} ${tx+140},${ty+90} ${tx},${ty+110} C${tx-140},${ty+120} ${tx-190},${ty+10} ${tx-150},${ty-60} C${tx-110},${ty-120} ${tx-20},${ty-120} ${tx+60},${ty-80}`);
  drawp('tRing',E.outCubic(P(t,L[2].a+.3,.5)));I('tRing').style.opacity=1-P(t,L[2].a+1.85,.2);
  const pos=[trackPos('T',u),trackPos('t',u),trackPos('c',u),[710,700]];const off=[[-110,-150],[-60,-120],[50,-30],[-70,-100]];
  pos.forEach(([x,y],i)=>{const el=I('lb'+i);const p=P(step(t),L[2].a+2.0+i*.18,.2);el.style.opacity=p>0?1:0;el.style.left=(70+(x-70)+off[i][0])+'px';el.style.top=(520+(y-500)+off[i][1])+'px';
    el.style.transform=`scale(${p<1?lerp(.5,1.05,p):1}) rotate(${(i-1.5)*2}deg)`});
  bubIn('bCuma',t,L[2].a+1.85,1.5);reveal(I('bCuma'),t,L[2].a+1.85,.06,.4);
}
function renderProj(t){
  const s=L[3].a,cut1=s+3.6;
  if(t<cut1)foot('pProj','proj1',s-.25,t);else foot('pProj','proj2',cut1,t);
  const fl=.93+.07*Math.sin(t*41)*Math.sin(t*13.7);I('pProjI'.slice(0,5)+'i').style.filter=`brightness(${fl.toFixed(3)})`;
  const y=P(step(t),s+.05,.25);const el=I('y1944');el.style.opacity=y>0?1:0;el.style.transform=`scale(${y<1?lerp(1.35,1,E.outCubic(y)):1}) rotate(${(-3+boil(3,t,.5).x).toFixed(2)}deg)`;
  pillIn('pg1',t,s+1.95);pillIn('pg2',t,s+2.6);pillIn('pg3',t,s+5.9);
  const z=lerp(1,1.05,P(t,s-.3,8));I('pProj').style.transform=`rotate(-1.5deg) scale(${z.toFixed(4)})`;
}
function renderAud(t){
  const s=L[4].a;foot('pAud','aud',s-.4,t);
  renderShapesFilm('m',((t-s+2)*FS)%9.4);
  pillIn('pAudT',t,s-.1);bubIn('bApa',t,s+.85,-1.5);reveal(I('bApa'),t,s+.85,.05,.4);
}
function renderResult(t){
  const s5=L[5].a,s6=L[6].a,s7=L[7].a;
  const order=Array.from({length:34},(_,i)=>i).filter(i=>i!==27);let n=0;
  order.forEach((ic,k)=>{const a=s5+1.0+k*.085;const p=P(step(t),a,.17);if(t>=a)n++;const g=I('ic'+ic+'i');
    $$('circle,path',g).forEach(e=>e.setAttribute('fill',p>.5?INK:'none'));tr(g,`scale(${p>0&&p<1?1.25:1})`)});
  I('n33v').textContent=n;
  const dim=P(t,s7,.2);for(let i=0;i<34;i++)I('ic'+i).style.opacity=i===27?1:1-dim*.8;
  const odd=E.outBack(P(t,s7+.2,.35));tr('ic27i',`scale(${1+odd*.8})`);
  I('n33').style.opacity=1-dim;
  bubIn('bCerita',t,s5+4.3,-1,s7-.1);reveal(I('bCerita'),t,s5+4.3,.05,.4);
  bubIn('nt1',t,s6+.05,-4,s7-.1);bubIn('nt2',t,s6+1.15,3,s7-.1);bubIn('nt3',t,s6+2.65,-2,s7-.1);
  bubIn('bSatu',t,s7,-1.5);reveal(I('bSatu'),t,s7,.05,.4);
  bubIn('nt4',t,s7+1.25,1.5);
}
function renderReplay(t){
  const u=2.0+Math.max(0,t-F2)*FS;renderShapesFilm('r',u,clamp((t-F2)*3));
  bubIn('bOtak',t,L[8].a+.1,-1.5);reveal(I('bOtak'),t,L[8].a+.1,.05,.4);
}
function renderThink(t){
  const s=L[8].a;foot('pThink','think',s+2.4,t);
  bubIn('bIsi',t,s+2.72,1);reveal(I('bIsi'),t,s+2.72,.05,.4);
  bubIn('sq1',t,s+3.87,-4);bubIn('sq2',t,s+4.23,3);bubIn('sq3',t,s+4.94,-2);
  const z=lerp(1,1.06,P(t,s+2.4,4));I('pThink').style.transform=`rotate(1.5deg) scale(${z.toFixed(4)})`;
}
function renderBed(t){
  const s=L[9].a,c=s+2.64;if(t<c)foot('pBed','bed1',s-.25,t);else foot('pBed','bed2',c,t);
  const ok=P(step(t),s+.68,.2)*(1-P(step(t),c,.17));const el=I('okB');el.style.opacity=ok>0&&t<c+.17?1:0;el.style.transform=`scale(${ok<1?lerp(.4,1.05,ok):1})`;
  drawp('okRing',E.outCubic(P(t,s+1.5,.45)));
  bubIn('th1',t,c+.25,-3);bubIn('th2',t,c+.95,3);bubIn('th3',t,c+1.7,-2);
  pillIn('pBedT',t,c+.1);
}
function renderOffice(t){
  const s=L[10].a,s2=L[11].a,c=s2-.3;if(t<c)foot('pOff','off1',s-.3,t);else foot('pOff','off2',c,t);
  drawp('cLine',E.inOutSine(P(t,s+.3,1.6)));drawp('cDrop',E.inOutSine(P(t,s+1.9,.7)));I('cDot').setAttribute('opacity',P(t,s+2.5,.1)*(1-P(t,s2+.9,.2)));
  I('cDrop').style.opacity=1-P(t,s2+.9,.3);
  drawp('cUp',E.outCubic(P(t,s2+.9,.45)));I('cDot2').setAttribute('opacity',P(t,s2+1.3,.1));
  const st=P(step(t),s2+.3,.25);const k=I('sticky');k.style.opacity=st>0?1:0;k.style.transform=`rotate(${(-5+boil(9,t,.4).x).toFixed(2)}deg) scale(${st<1?lerp(.5,1.06,st):1})`;
  bubIn('ob1',t,s+3.1,-3,s2+2.3);bubIn('ob2',t,s+5.1,3,s2+2.3);bubIn('ob3',t,s2+2.45,-2);
}
function renderEnd(t){
  const s=L[11].b+.3,c=L[12].a;
  bubIn('bEnd',t,s+.15,-1.5,s+2.4);reveal(I('bEnd'),t,s+.15,.07,.4);
  const lp=P(step(t),s+2.5,.25);const lg=I('logo');lg.style.opacity=lp>0?1:0;lg.style.transform=`rotate(${(-1+boil(5,t,.4).x*.6).toFixed(2)}deg) scale(${lp<1?lerp(.5,1.05,lp):1})`;
  const tg=P(t,s+2.9,.3);I('tagl').style.opacity=tg;I('tagl').style.transform=`translateY(${(1-E.outCubic(tg))*24}px)`;
  const q=P(t,c-.1,.3);I('ctaQ').style.opacity=q;
  const bp=P(step(t),c+.35,.25),tap=c+2.05,pr=P(t,tap,.1)*(1-P(t,tap+.1,.2));const b=I('ctaBtn');b.style.opacity=bp>0?1:0;
  b.style.transform=`scale(${(bp<1?lerp(.5,1.05,bp):1)*(1-.08*pr)}) rotate(-1.5deg)`;
  const done=t>=tap+.08;I('ctaTxt').textContent=done?'✓ FOLLOWING':'+ FOLLOW';I('ctaPill').style.background=done?'#fff':INK;I('ctaPill').style.color=done?INK:LIME;
}

// ---------------------------------------------------------------- timeline (hard cuts hidden under cut-paper wipes)
const SC=[
 {id:'shapes',b:L[3].a-.25,r:renderShapes},
 {id:'proj',b:L[4].a-.25,r:renderProj},
 {id:'aud',b:L[5].a-.25,r:renderAud},
 {id:'result',b:L[8].a-.25,r:renderResult},
 {id:'replay',b:L[8].a+2.62,r:renderReplay},
 {id:'think',b:L[9].a-.25,r:renderThink},
 {id:'bed',b:L[10].a-.25,r:renderBed},
 {id:'office',b:L[11].b+.3,r:renderOffice},
 {id:'end',b:DUR+1,r:renderEnd},
];
const WIPE_COL=[INK,LIME,INK,LIME,INK,LIME,INK,INK];
async function renderFrame(t){
  PEND=[];
  $$('.scene').forEach(e=>e.style.display='none');
  if(t<THUMB){I('thumb').style.display='block';renderThumb();$('#grain').getContext('2d').drawImage(GRAIN[0],0,0);I('wipe').style.display='none';await Promise.all(PEND);return}
  const i=SC.findIndex(s=>t<s.b);const s=SC[i];I(s.id).style.display='block';s.r(t);
  // wipe: an angular paper sheet sweeps up across each cut
  let wp=null,wi=-1;for(let k=0;k<SC.length-1;k++){const b=SC[k].b;if(t>=b-.3&&t<b+.3){wp=(t-(b-.3))/.6;wi=k}}
  const w=I('wipe');
  if(wp===null)w.style.display='none';else{w.style.display='block';w.style.background=WIPE_COL[wi];
    const y=lerp(1960,-2760,E.inOutCubic(wp));w.style.top=y+'px';w.style.clipPath=`polygon(0 ${4+wi%3}%, 100% 0, 100% ${96-wi%2*2}%, 0 100%)`;w.style.transform=`rotate(${wi%2?-4:4}deg)`}
  $('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);
  await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['20px Anton','700 20px Int','800 20px Int','500 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();await renderFrame(0);return true})();
