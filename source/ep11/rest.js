// ===================== worlds after the hook =====================
const TB=s5-.25, C0=s10-.1, D0=s11-.2, E0=s12-.2, F0=s13-.25;
const CUTS=[TB,C0,D0,E0,F0];
const SEP='#3A2A1C';
const ptxt=(s,css)=>`<div style="${css}">${s}</div>`;
// map a point given in a d=1 layer's coords to the coords of a layer at depth d, so both land on the same pixel
function toLayer(x,y,d,cam){const [cx,cy,z]=cam;const zl=1+(z-1)/d,px=540+(cx-540)/d,py=960+(cy-960)/d;return [px+z*(x-cx)/zl,py+z*(y-cy)/zl]}

// ---------------------------------------------------------------- B: the 1949 classroom
const B_ROWS=[{y:1040,s:.62,n:13,sp:80,ox:0,d:1.22,blur:1.4},{y:1235,s:.76,n:13,sp:96,ox:48,d:1.1,blur:.5},{y:1465,s:.92,n:13,sp:116,ox:0,d:1.0,blur:0}];
const STU=[];
const SHIRTS=['#6B5B45','#3E4A5C','#7A3E2E','#C9B99A','#4F5D3A','#5A4A6A','#8A7A5A','#2F3B4A'];
const SKINS=['#E0B48C','#C98B62','#B5754C','#D9A27A','#A86A45','#EAC39C'];
const HAIRS=['#2A1E16','#4A3424','#1A1410','#6B4A2E','#8A6A3E','#3A2A20'];
function student(i,x,y,s){
  const R=mulberry(i*31+7),pk=a=>a[Math.floor(R()*a.length)];
  const sk=pk(SKINS),sh=pk(SHIRTS),hr=pk(HAIRS),fem=R()<.45,gl=R()<.25,tie=!fem&&R()<.5;
  const back=fem?`<path d="M-44,-100 C-58,-200 58,-200 44,-100 C30,-92 -30,-92 -44,-100Z" fill="${hr}"/>`:'';
  const hair=fem?`<path d="M-36,-138 C-40,-186 40,-186 36,-138 C30,-160 10,-168 -4,-160 C-16,-170 -32,-160 -36,-138Z" fill="${hr}"/>`
    :`<path d="M-35,-146 C-38,-190 36,-192 35,-146 C30,-166 4,-172 -12,-166 C-22,-162 -30,-158 -35,-146Z" fill="${hr}"/>`;
  return `<g id="st${i}" transform="translate(${x} ${y}) scale(${s})">
    <g id="sb${i}">
    <path d="M-64,0 C-64,-72 -42,-94 0,-94 C42,-94 64,-72 64,0Z" fill="${sh}"/>
    ${fem?`<path d="M-18,-92 C-10,-78 10,-78 18,-92" stroke="#EFE6D2" stroke-width="7" fill="none"/>`:`<path d="M-17,-92 L0,-70 L17,-92Z" fill="#EFE6D2"/>`}
    ${tie?`<path d="M-5,-74 L5,-74 L8,-26 L0,-16 L-8,-26Z" fill="${pk(['#7A2E2E','#2E3A5A','#5A4A2A'])}"/>`:''}
    <rect x="-11" y="-106" width="22" height="18" fill="${sk}"/><rect x="-11" y="-98" width="22" height="6" fill="#000" opacity=".15"/>
    <g id="sh${i}">${back}
      <ellipse cx="0" cy="-140" rx="34" ry="40" fill="${sk}"/>
      <ellipse cx="-34" cy="-136" rx="6" ry="9" fill="${sk}"/><ellipse cx="34" cy="-136" rx="6" ry="9" fill="${sk}"/>
      ${hair}
      <g id="se${i}"><ellipse cx="-12" cy="-138" rx="3.8" ry="4.6" fill="#22180F"/><ellipse cx="12" cy="-138" rx="3.8" ry="4.6" fill="#22180F"/></g>
      <path d="M-20,-152 l12,-2 M8,-154 l12,2" stroke="${hr}" stroke-width="3.5" stroke-linecap="round"/>
      ${gl?`<g stroke="#2A2018" stroke-width="2.5" fill="none"><circle cx="-12" cy="-138" r="10"/><circle cx="12" cy="-138" r="10"/><path d="M-2,-138 L2,-138"/></g>`:''}
      <path id="sm${i}" d="M-9,-119 Q0,-118 9,-119" stroke="#6A2E22" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="-20" cy="-126" rx="6" ry="3.5" fill="#E0705A" opacity=".18"/><ellipse cx="20" cy="-126" rx="6" ry="3.5" fill="#E0705A" opacity=".18"/>
    </g></g>
    <path d="M-70,-34 L70,-34 L84,0 L-84,0Z" fill="#9A6E44"/><path d="M-84,0 L84,0 L80,62 L-80,62Z" fill="#6A4628"/><path d="M-84,0 L84,0 L84,6 L-84,6Z" fill="#B8865A"/>
    <g id="pp${i}"><g id="ppG${i}">
      <path id="ppS${i}" d="M-46,-33 L40,-33 L50,-3 L-40,-3Z" fill="#F4ECD8"/>
      <path d="M-36,-27 L30,-27 M-34,-21 L24,-21 M-31,-9 L36,-9" stroke="#8A7E6A" stroke-width="2.4"/>
      <path id="pb${i}" d="M-33,-15 L-33,-15" stroke="${LIME}" stroke-width="8" stroke-linecap="round"/>
    </g></g>
    <ellipse cx="-44" cy="-10" rx="12" ry="9" fill="${sk}"/><ellipse cx="44" cy="-10" rx="12" ry="9" fill="${sk}"/>
  </g>`}
function buildClass(){
  CUR_W='B';
  // wall, chalkboard, window, floor
  layer('bWall',1.6,svgWrap(`
    <rect x="-1400" y="-1200" width="3900" height="2250" fill="url(#bw)"/>
    <rect x="-1400" y="1040" width="3900" height="2200" fill="url(#bfl)"/>
    ${Array.from({length:30},(_,k)=>`<path d="M${-1400+k*130},1040 L${-2600+k*260},3200" stroke="#3A2616" stroke-width="3" opacity=".35"/>`).join('')}
    <rect x="-1400" y="1000" width="3900" height="40" fill="#4A3220"/>
    <g transform="translate(560 560)"><rect x="-470" y="-200" width="940" height="380" rx="8" fill="#6A4A2C"/><rect x="-450" y="-182" width="900" height="344" fill="#2F3A30"/>
      <rect x="-450" y="-182" width="900" height="344" fill="url(#chalkG)"/>
      <text x="-410" y="-100" font-family="Hand" font-weight="700" font-size="64" fill="#EDE6D2" opacity=".9">Psikologi Dasar</text>
      <text x="-410" y="-20" font-family="Hand" font-weight="700" font-size="52" fill="#EDE6D2" opacity=".75">Tes Kepribadian</text>
      <text x="260" y="-100" font-family="Hand" font-weight="700" font-size="56" fill="#EDE6D2" opacity=".8">1949</text>
      <path d="M-410,10 L-60,4" stroke="#EDE6D2" stroke-width="4" opacity=".6"/>
      <text x="-410" y="100" font-family="Hand" font-weight="700" font-size="40" fill="#EDE6D2" opacity=".5">"Siapa saya?"</text>
      <rect x="-200" y="166" width="400" height="14" fill="#5A3E24"/><rect x="-140" y="160" width="50" height="10" fill="#EDE6D2"/></g>
    <g transform="translate(-420 560)"><rect x="-260" y="-330" width="520" height="640" fill="#FFF2D2"/><rect x="-260" y="-330" width="520" height="640" fill="url(#winG)"/>
      <path d="M0,-330 L0,310 M-260,-10 L260,-10" stroke="#5A3E24" stroke-width="22"/><rect x="-272" y="-342" width="544" height="664" fill="none" stroke="#5A3E24" stroke-width="26"/></g>
    <g transform="translate(1330 380)"><circle r="70" fill="#EDE2C6" stroke="#4A3220" stroke-width="12"/><path id="clkH" d="M0,0 L0,-40" stroke="#2A1E14" stroke-width="7" stroke-linecap="round"/><path id="clkM" d="M0,0 L28,0" stroke="#2A1E14" stroke-width="8" stroke-linecap="round"/></g>`,
    `<linearGradient id="bw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A7C58"/><stop offset="1" stop-color="#7A5E40"/></linearGradient>
     <linearGradient id="bfl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A4A2E"/><stop offset="1" stop-color="#3A2616"/></linearGradient>
     <radialGradient id="chalkG" cx="40%" cy="40%" r="70%"><stop offset="0" stop-color="#4A584A" stop-opacity=".6"/><stop offset="1" stop-color="#1E261E" stop-opacity=".3"/></radialGradient>
     <linearGradient id="winG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".6"/><stop offset="1" stop-color="#F0C890" stop-opacity=".4"/></linearGradient>`),{blur:2.2,z:1});
  // three rows of students (39), each row its own depth
  let idx=0;
  B_ROWS.forEach((r,ri)=>{let h='';for(let k=0;k<r.n;k++){const x=540+(k-(r.n-1)/2)*r.sp+r.ox,y=r.y;STU.push({i:idx,ri,k,x,y,s:r.s,d:r.d});h+=student(idx,x,y,r.s);idx++}
    layer('bRow'+ri,r.d,svgWrap(h),{blur:r.blur,z:2+ri})});
  layer('bLight',1.0,`<div id="lmapB" style="position:absolute;left:-1600px;top:-1600px;width:4280px;height:5120px"></div>`,{blend:'multiply',z:7});
  layer('bGlow',1.0,svgWrap(`
    <g id="shafts">${[0,1,2,3].map(k=>`<path d="M${-640+k*150},-40 L${-480+k*150},-40 L${700+k*260},2300 L${380+k*260},2300Z" fill="url(#shG)" opacity="${[.5,.35,.45,.3][k]}"/>`).join('')}</g>
    <g id="bdust">${Array.from({length:50},(_,i)=>`<circle id="bd${i}" r="${(1.6+(i%4)*1.2).toFixed(1)}" fill="#FFF0D0"/>`).join('')}</g>`,
    `<linearGradient id="shG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE7B8" stop-opacity=".55"/><stop offset="1" stop-color="#FFE7B8" stop-opacity="0"/></linearGradient>`),{blend:'screen',z:8});
  // out-of-focus foreground: the lecturer's desk edge and a stack of papers
  layer('bFg',.6,svgWrap(`<path d="M-600,1880 L1700,1820 L1700,2600 L-600,2600Z" fill="#3A2414"/>`),{blur:16,z:9});
  CUR_W='T';
}
// screen-space panels of world B
function buildBPanels(){
  const paper=(id,no,rot,dx)=>`<div id="${id}" style="position:absolute;left:${270+dx}px;top:600px;width:540px;height:700px;background:linear-gradient(170deg,#FBF4E2,#EADDBE);box-shadow:0 30px 60px rgba(20,10,0,.5);transform-origin:50% 100%;opacity:0;z-index:${30+(id.slice(-1)|0)}">
    <div style="position:absolute;left:44px;top:46px;font:700 30px/1.2 Type;color:${SEP};letter-spacing:1px">HASIL TES<br>KEPRIBADIAN</div>
    <div style="position:absolute;left:44px;top:140px;font:700 42px/1 Hand;color:#2A3A6A">Untuk: Mahasiswa No. ${no}</div>
    <div style="position:absolute;right:36px;top:40px;padding:8px 14px;border:4px solid #B83A2A;color:#B83A2A;font:700 26px/1 Type;transform:rotate(8deg);opacity:.85">RAHASIA</div>
    ${Array.from({length:9},(_,k)=>`<div style="position:absolute;left:44px;top:${226+k*46}px;height:12px;width:${[440,410,450,380,430,400,445,300,0][k]}px;background:#B8AC92;border-radius:6px;opacity:.8"></div>`).join('')}
    <div style="position:absolute;left:44px;bottom:40px;font:700 28px/1 Type;color:${SEP}">Prof. B. R. Forer</div></div>`;
  const rate=`<div id="pRate" style="position:absolute;left:60px;top:262px;width:960px;height:470px;border-radius:18px;background:linear-gradient(170deg,#FBF4E2,#EADDBE);box-shadow:0 30px 60px rgba(20,10,0,.5);opacity:0;z-index:30">
    <div id="rTitle" style="position:absolute;left:50px;top:44px;font:700 46px/1.1 Type;color:${SEP}">Seberapa akurat hasilnya?</div>
    <div style="position:absolute;left:50px;top:110px;font:700 38px/1 Hand;color:#6A5A44">0 = meleset jauh &nbsp;·&nbsp; 5 = ini aku banget</div>
    <div style="position:absolute;left:90px;top:330px;width:780px;height:10px;border-radius:5px;background:${SEP}"></div>
    ${[0,1,2,3,4,5].map(v=>`<div style="position:absolute;left:${90+v*156-40}px;top:356px;width:80px;text-align:center;font:400 54px/1 ArchBlack;color:${SEP}">${v}</div><div style="position:absolute;left:${90+v*156-4}px;top:314px;width:8px;height:42px;border-radius:4px;background:${SEP}"></div>`).join('')}
    <div id="rMk" style="position:absolute;left:0;top:186px;width:0;height:0;opacity:0">
      <div id="rVal" style="position:absolute;left:-90px;top:0;width:180px;height:92px;border-radius:46px;background:#B83A2A;color:#FFF6E6;text-align:center;font:400 62px/92px ArchBlack">?</div>
      <div style="position:absolute;left:-18px;top:90px;width:0;height:0;border-left:18px solid transparent;border-right:18px solid transparent;border-top:30px solid #B83A2A"></div></div>
    <div id="rStamp" style="position:absolute;left:46px;top:176px;padding:10px 18px;background:${LIME};color:${INK};font:400 40px/1 ArchBlack;transform:rotate(6deg);opacity:0;box-shadow:0 8px 20px rgba(0,0,0,.25)">HAMPIR SEMPURNA</div></div>`;
  const Z=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
  const wheel=`<svg width="380" height="380" viewBox="-190 -190 380 380"><circle r="170" fill="none" stroke="${GOLD}" stroke-width="4"/><circle r="110" fill="none" stroke="${GOLD}" stroke-width="2"/>
    ${Z.map((z,k)=>{const a=k/12*Math.PI*2-Math.PI/2;return `<path d="M${(Math.cos(a+Math.PI/12)*110).toFixed(1)},${(Math.sin(a+Math.PI/12)*110).toFixed(1)} L${(Math.cos(a+Math.PI/12)*170).toFixed(1)},${(Math.sin(a+Math.PI/12)*170).toFixed(1)}" stroke="${GOLD}" stroke-width="2"/><text x="${(Math.cos(a)*140).toFixed(1)}" y="${(Math.sin(a)*140+13).toFixed(1)}" text-anchor="middle" font-family="DejaVu Sans" font-size="36" fill="${GOLD}">${z}&#xFE0E;</text>`}).join('')}
    <circle r="52" fill="${GOLD}"/><text y="16" text-anchor="middle" font-family="DejaVu Sans" font-size="48" fill="#1E1A4A">☾&#xFE0E;</text></svg>`;
  const mag=`<div id="pMag" style="position:absolute;left:50px;top:420px;width:980px;height:700px;opacity:0;z-index:32;transform-origin:50% 50%">
    <div style="position:absolute;left:0;top:0;width:490px;height:700px;border-radius:14px 0 0 14px;background:radial-gradient(circle at 50% 55%,#2E2A70,#15123A 75%);box-shadow:0 34px 70px rgba(0,0,0,.55)">
      <div style="position:absolute;left:0;right:0;top:36px;text-align:center;font:400 58px/1 ArchBlack;color:${GOLD};letter-spacing:1px">RAMALAN</div>
      <div style="position:absolute;left:0;right:0;top:100px;text-align:center;font:400 58px/1 ArchBlack;color:${GOLD};letter-spacing:1px">BINTANG</div>
      <div style="position:absolute;left:55px;top:196px">${wheel}</div>
      <div style="position:absolute;left:0;right:0;bottom:28px;text-align:center;font:700 26px/1 Type;color:${GOLD};opacity:.8">edisi mingguan · 1949</div></div>
    <div style="position:absolute;left:490px;top:0;width:490px;height:700px;border-radius:0 14px 14px 0;background:linear-gradient(100deg,#D9CCAA,#F4EBD3 12%,#F7EFDA);box-shadow:0 34px 70px rgba(0,0,0,.55)">
      <div style="position:absolute;left:40px;top:44px;font:700 30px/1 Type;color:#8A2E7A">Bintangmu minggu ini:</div>
      ${['Kamu ingin disukai dan dikagumi orang lain.','Kadang kamu ramah dan terbuka, kadang tertutup dan curiga.','<span id="magHL" style="background-image:linear-gradient(${LIME},${LIME});background-repeat:no-repeat;background-size:0% 100%">Kamu punya potensi besar yang belum kamu pakai.</span>','Kamu cenderung kritis pada dirimu sendiri.']
        .map((l,k)=>`<div style="position:absolute;left:40px;right:36px;top:${104+k*142}px;font:700 33px/1.3 Type;color:${SEP}">${l}</div>`).join('')}</div></div>`;
  const cnt=`<div id="cB2" class="abs cap light" style="left:70px;top:250px;font-size:96px;z-index:20;display:none"><span id="cntN" style="display:inline-block;min-width:1.2em">0</span> mahasiswa</div>`;
  const d=document.createElement('div');
  d.innerHTML=paper('pP0','03',-7,-90)+paper('pP1','31',5,80)+paper('pP2','17',-1.5,0)+rate+mag+cnt
    +capBlock('cB1',[words('Tahun'),mark('1949.')],'left:70px;top:250px;font-size:96px;z-index:20;display:none','cap light');
  [...d.children].forEach(c=>stage.appendChild(c));
}
const CAMB=[
  [TB,   540,1330,1.9,-1],
  [22.9, 540,1290,1.72,-.4, 2.6, x=>x],
  [25.9, 540,1180,.95,0, 2.9],
  [28.9, 540,1000,.9,0, 1.3],
  [36.2, 540, 980,.98,.3, 7.2, x=>x],
  [38.8, 540,1385,2.1,0, 2.2],
  [39.75,540,1180,.95,0, .7],
  [C0,   540,1170,1.02,-.4, 4.4, x=>x],
];
const T_PAPER0=21.25,T_LOOK=28.9,T_43=33.64,T_DIM=36.42,T_SAME=40.12,T_MAG=41.66;
const ORDER=(()=>{const o=STU.map(()=>0);return o})();
function renderClass(t){
  let [cx,cy,z,r]=camAt(CAMB,t);cx+=fbm(t*.35,21)*6;cy+=fbm(t*.3,22)*5;r+=fbm(t*.25,23)*.2;
  applyCam(cx,cy,z,r,'B');
  const dim=ease.io3((t-T_DIM)/.6)*(1-ease.io3((t-39.0)/.6));
  // students: papers arrive from the lecturer (camera) in a wave from the front centre
  const ranked=STU.map(s=>({s,dd:Math.abs(s.x-540)/100+(2-s.ri)*1.1})).sort((a,b)=>a.dd-b.dd);
  let landed=0;
  ranked.forEach(({s},rank)=>{
    const a=T_PAPER0+rank*.07,p=sat((t-a)/.5),pp=ease.io3(p);if(t>=a+.5)landed++;
    const dx=(540-s.x)/s.s,dy=(2350-s.y)/s.s,k=lerp_(2.6/s.s,1,pp);
    I('pp'+s.i).setAttribute('opacity',t<a?0:1);
    tr('ppG'+s.i,`translate(${(dx*(1-pp)).toFixed(1)} ${(dy*(1-pp)-Math.sin(Math.PI*pp)*120/s.s).toFixed(1)}) rotate(${((1-pp)*(s.k%2?40:-40)).toFixed(1)}) scale(${k.toFixed(3)})`);
    // head: reading (down) → looks up at the question → smiles at 4.3 → freezes in the dark
    const R=mulberry(s.i*17+3),off=R()*.5;
    const up=ease.io3((t-T_LOOK-off*.6)/.4)*(1-ease.io3((t-T_DIM-off*.3)/.5));
    const read=sat((t-a-.4)/.3);
    const ey=lerp_(0,3.5,read)*(1-up)-2.5*up, hy=lerp_(0,4,read)*(1-up);
    const blinkP=(t*(.25+R()*.2)+R())%1,bl=blinkP<.03?.15:1;
    tr('se'+s.i,`translate(0 ${ey.toFixed(2)}) translate(0 -138) scale(1 ${bl}) translate(0 138)`);
    tr('sh'+s.i,`translate(0 ${hy.toFixed(2)}) rotate(${(fbm(t*.5+s.i,s.i)*3).toFixed(2)} 0 -104)`);
    tr('sb'+s.i,`translate(0 ${(Math.sin(t*1.3+s.i)*1.2).toFixed(2)})`);
    const sm=ease.o3((t-T_43-.25-off*.5)/.35)*(1-ease.io3((t-T_DIM)/.5));
    at('sm'+s.i,'d',`M${(-9-3*sm).toFixed(1)},${(-119-2*sm).toFixed(1)} Q0,${(-118+10*sm).toFixed(1)} ${(9+3*sm).toFixed(1)},${(-119-2*sm).toFixed(1)}`);
    // the same line gets highlighted on every single paper at once
    const hl=ease.io3((t-T_SAME-.1)/.5);at('pb'+s.i,'d',`M-33,-15 L${(-33+68*hl).toFixed(1)},-15`);
    at('ppS'+s.i,'fill',hl>0?'#FFF8E4':'#F4ECD8');
  });
  // light: window warmth, the dim-down, a pool on the paper we push into
  const amb=[lerp_(.82,.42,dim),lerp_(.74,.36,dim),lerp_(.64,.40,dim)].map(v=>Math.round(v*255));
  const same=ease.o3((t-T_SAME)/.3)*(1-ease.io3((t-T_MAG-.2)/.5));
  I('lmapB').style.background=[
    `radial-gradient(ellipse 900px 1100px at ${1600-300}px ${1600+600}px, rgba(255,236,200,${(.9*(1-dim*.7)).toFixed(3)}), rgba(255,236,200,0) 70%)`,
    `radial-gradient(ellipse 260px 300px at ${1600+540}px ${1600+1380}px, rgba(255,236,200,${(.95*dim).toFixed(3)}), rgba(255,236,200,0) 75%)`,
    `radial-gradient(ellipse 900px 500px at ${1600+540}px ${1600+1250}px, rgba(255,250,220,${(.5*same).toFixed(3)}), rgba(255,250,220,0) 75%)`,
    `rgb(${amb.join(',')})`].join(',');
  at('shafts','opacity',(1-dim*.85).toFixed(3));
  for(let i=0;i<50;i++){const R=mulberry(i*41+9);const u=(R()+t*(.012+R()*.02))%1;const x=-500+u*1500+Math.sin(t*.6+i)*20,y=-40+u*2300*(.9+R()*.2)+R()*200-100;
    at('bd'+i,'cx',x.toFixed(1));at('bd'+i,'cy',y.toFixed(1));at('bd'+i,'opacity',((.3+.5*Math.abs(Math.sin(t*.8+i)))*(1-dim*.8)).toFixed(3))}
  tr('clkM',`rotate(${(t*6).toFixed(1)})`);
  // captions + counter
  const c1=I('cB1');c1.style.display=t<22.85?'block':'none';reveal(c1,t,20.45,.06,.45);hlp(c1,ease.o3((t-20.9)/.35));c1.style.opacity=1-ease.io3((t-22.55)/.3);
  const c2=I('cB2');const on2=t>=22.9&&t<26.3;c2.style.display=on2?'block':'none';
  if(on2){I('cntN').textContent=Math.min(39,landed);c2.style.opacity=ease.o3((t-22.9)/.25)*(1-ease.io3((t-26.0)/.3));c2.style.transform=`translateY(${(1-ease.o3((t-22.9)/.3))*30}px)`}
  // three of the 39 'personal' results fan in
  [['pP0',26.14],['pP1',26.5],['pP2',26.86]].forEach(([id,a],k)=>{const e=I(id);const p=spring(t-a,13,.55),out=ease.io3((t-28.55)/.35);
    e.style.opacity=t<a?0:1-out;const base=[-7,5,-1.5][k];
    e.style.transform=`translateY(${((1-p)*1300+out*1300).toFixed(1)}px) rotate(${(base+(1-p)*12).toFixed(2)}deg)`});
  // the rating card
  const pr=I('pRate'),rin=spring(t-28.84,12,.6),rout=ease.io3((t-T_DIM)/.45);
  pr.style.opacity=t<28.84?0:1-rout;pr.style.transform=`translateY(${((1-rin)*-700-rout*700).toFixed(1)}px) rotate(${((1-rin)*-4).toFixed(2)}deg)`;
  let v;const g0=31.35;
  if(t<g0)v=0;else if(t<T_43)v=2.5+2.3*fbm(t*2.4,31)*Math.min(1,(t-g0)/.3);else v=lerp_(2.5+2.3*fbm(T_43*2.4,31),4.26,ease.io5((t-T_43)/.7));
  const mk=I('rMk');mk.style.opacity=ease.o3((t-g0)/.25);mk.style.left=(90+v*156)+'px';
  mk.style.transform=t>=T_43?`scale(${(1+.25*Math.sin(Math.PI*sat((t-T_43-.6)/.35))).toFixed(3)})`:'';
  I('rVal').textContent=t<T_43?'?':(Math.min(4.26,v)).toFixed(1).replace('.',',');
  const st=I('rStamp'),sp=sat((t-34.64)/.18);st.style.opacity=sp;st.style.transform=`rotate(-4deg) scale(${lerp_(1.9,1,ease.o3(sp))})`;
  // the astrology magazine
  const pm=I('pMag'),mp=spring(t-T_MAG,15,.5);pm.style.opacity=t<T_MAG?0:1;
  pm.style.transform=`translateY(${((1-mp)*80).toFixed(1)}px) rotate(${(-3+(1-mp)*-8).toFixed(2)}deg) scale(${lerp_(1.7,1,Math.min(1,mp)).toFixed(3)})`;
  I('magHL').style.backgroundSize=`${(ease.io3((t-42.95)/.7)*100).toFixed(1)}% 100%`;
}

// ---------------------------------------------------------------- C: everyone's phone
const PH_C=7,PH_R=11,PHW=160,PHH=320,PSX=196,PSY=372;
function miniScreen(k){
  return `<div style="position:absolute;inset:7px;border-radius:20px;overflow:hidden;background:radial-gradient(circle at 50% 30%,#3A3570,#17153A 70%)">
    <div style="position:absolute;left:50%;top:44px;width:56px;height:56px;margin-left:-28px;border-radius:50%;background:radial-gradient(circle at 40% 38%,#7FD8FF,#2B3C8A 70%);box-shadow:0 0 18px #6A9CFF"></div>
    ${[0,1,2].map(j=>`<div style="position:absolute;left:${12+j*44}px;top:${150+(j===1?-4:0)}px;width:38px;height:60px;border-radius:4px;background:#F7EEDC;transform:rotate(${[-8,0,8][j]}deg)">
      ${[0,1,2].map(l=>`<div style="position:absolute;left:5px;top:${16+l*10}px;width:${[28,24,26][l]}px;height:4px;border-radius:2px;background:#8A7E9A"></div>`).join('')}
      ${`<div class="phl" style="position:absolute;left:3px;top:${j===2?22:-100}px;width:0;height:11px;border-radius:3px;background:${LIME};box-shadow:0 0 8px ${LIME}"></div>`}</div>`).join('')}
    <div style="position:absolute;left:12px;right:12px;bottom:28px;height:6px;border-radius:3px;background:rgba(255,255,255,.5)"></div>
    <div style="position:absolute;left:12px;width:70px;bottom:16px;height:5px;border-radius:3px;background:rgba(255,255,255,.3)"></div></div>`}
function buildPhones(){
  CUR_W='C';
  layer('cBg',2,svgWrap(`<rect x="-2000" y="-2000" width="5080" height="5920" fill="#0C0B1C"/>`),{z:1});
  const cases=['#E8E4DA','#2A2A30','#D86A4A','#6A8ACF','#E9C24A','#8ACF9A','#C77ACF','#F2A2B8'];
  let h='',g='';
  for(let rI=0;rI<PH_R;rI++)for(let c=0;c<PH_C;c++){const k=rI*PH_C+c,x=540+(c-(PH_C-1)/2)*PSX,y=960+(rI-(PH_R-1)/2)*PSY;
    h+=`<div id="ph${k}" style="position:absolute;left:${x-PHW/2}px;top:${y-PHH/2}px;width:${PHW}px;height:${PHH}px;border-radius:26px;background:${cases[(k*5+rI)%cases.length]};box-shadow:0 14px 30px rgba(0,0,0,.6)">${miniScreen(k)}</div>`;
    g+=`<circle cx="${x}" cy="${y}" r="210" fill="url(#phG)"/>`}
  layer('cPh',1,h,{z:2});
  layer('cGlow',1,svgWrap(g,`<radialGradient id="phG"><stop offset="0" stop-color="#6A7CFF" stop-opacity=".35"/><stop offset="1" stop-color="#6A7CFF" stop-opacity="0"/></radialGradient>`),{blend:'screen',z:3});
  CUR_W='T';
  const d=document.createElement('div');d.innerHTML=capBlock('cC',[words('Semua dapet'),mark('yang sama.')],'left:70px;top:250px;font-size:96px;z-index:20;display:none','cap light');stage.appendChild(d.firstElementChild);
}
const CAMC=[[C0,540,960,3.1,0],[45.1,540,960,2.8,0,1.0,x=>x],[48.2,540,960,.72,-1.5,3.0],[D0,540,960,.66,-2,1.3,x=>x]];
function renderPhones(t){
  let [cx,cy,z,r]=camAt(CAMC,t);cx+=fbm(t*.4,41)*4;cy+=fbm(t*.35,42)*4;
  applyCam(cx,cy,z,r,'C');
  for(let k=0;k<PH_C*PH_R;k++){const R=mulberry(k*13+1);const e=I('ph'+k);
    e.style.transform=`translate(${(Math.sin(t*.9+k)*4).toFixed(1)}px,${(Math.cos(t*.7+k*1.3)*6).toFixed(1)}px) rotate(${((R()-.5)*8).toFixed(2)}deg)`}
  const hl=ease.io3((t-46.6)/.5);$$('.phl').forEach(e=>e.style.width=(32*hl).toFixed(1)+'px');
  const c=I('cC');const on=t>=46.6;c.style.display=on?'block':'none';if(on){reveal(c,t,46.6,.06,.45);hlp(c,ease.o3((t-47.1)/.35))}
}

// ---------------------------------------------------------------- E: the FYP feed
const POSTS=[
  {bg:'linear-gradient(170deg,#4A1F6E,#8A2E7A)',tag:'@zodiak.harian',big:'♏',t1:'Ciri-ciri kamu Scorpio:',t2:'kelihatan cuek, padahal mikirin semuanya.'},
  {bg:'linear-gradient(170deg,#0F4A55,#1F7A6E)',tag:'@mbti.indo',big:'INFJ',t1:'INFJ tuh diem',t2:'bukan karena nggak peduli.'},
  {bg:'linear-gradient(170deg,#4A1028,#8A2440)',tag:'@tarot.malam',big:'🔮',t1:'Kartu tarot buat kamu',t2:'hari ini. Jangan di-skip.'},
  {bg:'linear-gradient(170deg,#141E4A,#2E3A8A)',tag:'@zodiak.harian',big:'♓',t1:'Zodiak paling overthinking?',t2:'Kamu. Iya, kamu.'},
];
const PW=500,PH=1000,PX=290,PY=380,SCRW=PW-28,SCRH=PH-28;
function buildFeed(){
  CUR_W='E';
  layer('eBg',2.2,svgWrap(`
    <rect x="-1500" y="-1500" width="4080" height="4920" fill="url(#eRoom)"/>
    <g transform="translate(860 420)"><rect x="-260" y="-320" width="520" height="640" fill="#1E2A5A"/><circle cx="90" cy="-120" r="70" fill="#E8E2C0"/><path d="M0,-320 L0,320 M-260,0 L260,0" stroke="#0E1230" stroke-width="18"/></g>
    ${Array.from({length:18},(_,k)=>{const x=-300+k*95,y=180+Math.sin(k*.7)*60+k*8;return `<circle cx="${x}" cy="${y}" r="${26+(k%3)*8}" fill="#FFC56A" opacity=".55"/>`}).join('')}
    <path d="M-1200,1500 C-400,1250 300,1450 900,1300 C1400,1200 1900,1350 2300,1300 L2300,3400 L-1200,3400Z" fill="#3A2E5A"/>
    <path d="M-1200,1750 C-300,1550 500,1800 1300,1620 L2300,1700 L2300,3400 L-1200,3400Z" fill="#2A2246"/>`,
    `<linearGradient id="eRoom" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A1838"/><stop offset="1" stop-color="#0E0C22"/></linearGradient>`),{blur:6,z:1});
  const post=(p,k)=>`<div style="position:absolute;left:0;top:${k*SCRH}px;width:${SCRW}px;height:${SCRH}px;background:${p.bg};overflow:hidden">
    <div style="position:absolute;left:0;right:0;top:170px;text-align:center;font:400 ${p.big.length>2?130:170}px/1 ArchBlack,'Noto Color Emoji';color:#FFF;opacity:.92;text-shadow:0 10px 40px rgba(0,0,0,.3)">${p.big}</div>
    <div style="position:absolute;left:40px;right:90px;top:470px;font:800 50px/1.12 Arch;color:#FFF">${p.t1}</div>
    <div style="position:absolute;left:40px;right:90px;top:600px;font:700 38px/1.2 Int;color:rgba(255,255,255,.9)">${p.t2}</div>
    <div style="position:absolute;left:40px;bottom:120px;font:700 26px/1 Int;color:#FFF">${p.tag}</div>
    <div style="position:absolute;left:40px;bottom:80px;font:500 22px/1 Int;color:rgba(255,255,255,.75)">#fyp #zodiak #relate</div>
    ${[0,1,2].map(j=>`<div style="position:absolute;right:22px;bottom:${330-j*96}px;width:56px;height:56px;border-radius:50%;background:rgba(255,255,255,.22)"></div>`).join('')}
    ${k===3?`<div id="likeB" style="position:absolute;right:22px;bottom:330px;width:56px;height:56px;border-radius:50%;background:#FF3B5C;opacity:0;font:400 34px/56px 'Noto Color Emoji';text-align:center">🤍</div>`:''}
  </div>`;
  const zod=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
  const sheet=`<div id="eSheet" style="position:absolute;left:0;right:0;bottom:0;height:640px;border-radius:30px 30px 0 0;background:#FFFFFF;transform:translateY(700px)">
    <div style="position:absolute;left:50%;top:14px;width:60px;height:7px;margin-left:-30px;border-radius:4px;background:#D8D8DE"></div>
    <div style="position:absolute;left:0;right:0;top:36px;text-align:center;font:700 26px/1 Int;color:#17181A">12.408 komentar</div>
    ${[['#C77ACF','♌ Leo hadir, ini aku bgt'],['#6A8ACF','gemini dan ini akurat parah'],['#E9C24A','kok tau sih 😭']].map(([c,tx],j)=>`<div class="ecm" style="position:absolute;left:28px;right:28px;top:${92+j*82}px;opacity:0"><div style="position:absolute;left:0;top:0;width:52px;height:52px;border-radius:50%;background:${c}"></div><div style="position:absolute;left:70px;top:2px;font:600 20px/1 Int;color:#8A8A92">user${(j*317+41)%999}</div><div style="position:absolute;left:70px;top:28px;font:500 26px/1.1 Int,'Noto Color Emoji';color:#17181A">${tx}</div></div>`).join('')}
    <div style="position:absolute;left:20px;right:20px;top:352px;height:84px;display:flex;gap:8px;flex-wrap:wrap;justify-content:center">${zod.map((z,j)=>`<div class="ezc" style="width:66px;height:66px;border-radius:33px;background:#F0EEF6;text-align:center;font:400 38px/66px 'DejaVu Sans';color:#5A2E7A">${z}&#xFE0E;</div>`).join('')}</div>
    <div style="position:absolute;left:24px;right:24px;bottom:34px;height:84px;border-radius:42px;background:#F0EEF6;border:4px solid ${LIME}"><div id="eIn" style="position:absolute;left:30px;top:0;font:700 32px/76px Int;color:#17181A">Zodiak kamu apa?</div><div id="eCur" style="position:absolute;top:18px;width:4px;height:40px;background:#17181A"></div></div></div>`;
  const ph=`<div id="ePh" style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:64px;background:#111216;box-shadow:0 40px 90px rgba(0,0,0,.7),inset 0 0 0 3px #3A3A44">
    <div id="eScr" style="position:absolute;left:14px;top:14px;width:${SCRW}px;height:${SCRH}px;border-radius:52px;overflow:hidden;background:#000">
      <div id="eFeed" style="position:absolute;left:0;top:0;width:${SCRW}px">${POSTS.map(post).join('')}</div>
      <div style="position:absolute;left:0;right:0;top:34px;text-align:center;font:700 26px/1 Int;color:#FFF"><span style="opacity:.6">Mengikuti</span> &nbsp; Untuk Anda</div>
      <div id="eBubs"></div>
      ${sheet}
    </div>
    <div style="position:absolute;left:50%;top:26px;width:120px;height:32px;margin-left:-60px;border-radius:16px;background:#000"></div></div>`;
  const hand=svgWrap(`<g id="eHand">
    <path d="M${PX-40},${PY+PH+40} C${PX-90},${PY+PH+220} ${PX+80},${PY+PH+600} ${PX+360},${PY+PH+700} L${PX+700},${PY+PH+700} C${PX+640},${PY+PH+400} ${PX+560},${PY+PH+150} ${PX+PW+30},${PY+PH-60}Z" fill="${SKIN}"/>
    ${[0,1,2].map(j=>`<rect x="${PX-36}" y="${PY+PH-430+j*110}" width="70" height="96" rx="35" fill="${SKIN}"/>`).join('')}
    ${[0,1,2,3].map(j=>`<rect x="${PX+PW-34}" y="${PY+PH-520+j*100}" width="66" height="88" rx="33" fill="${SKIN2}"/>`).join('')}
    <g id="eThumbB" transform="translate(90 250) scale(.85)"><g id="eThumb"><path d="M${PX+PW+40},${PY+PH-60} C${PX+PW-60},${PY+PH-140} ${PX+PW-170},${PY+PH-250} ${PX+PW-200},${PY+PH-330} C${PX+PW-215},${PY+PH-380} ${PX+PW-150},${PY+PH-400} ${PX+PW-120},${PY+PH-350} C${PX+PW-80},${PY+PH-280} ${PX+PW},${PY+PH-210} ${PX+PW+80},${PY+PH-150}Z" fill="${SKIN}"/>
      <ellipse cx="${PX+PW-170}" cy="${PY+PH-360}" rx="22" ry="16" fill="#E8B898" transform="rotate(-40 ${PX+PW-170} ${PY+PH-360})"/></g></g></g>`);
  layer('ePhone',1,ph,{z:2});
  layer('eHandL',1,hand,{z:3});
  layer('eLight',1,`<div id="lmapE" style="position:absolute;left:-1600px;top:-1600px;width:4280px;height:5120px"></div>`,{blend:'multiply',z:7});
  layer('eGlow',1,svgWrap(`<ellipse id="eG" cx="540" cy="880" rx="560" ry="760" fill="url(#eGl)"/>`,`<radialGradient id="eGl"><stop offset=".5" stop-color="#8A7CFF" stop-opacity=".35"/><stop offset="1" stop-color="#8A7CFF" stop-opacity="0"/></radialGradient>`),{blend:'screen',z:8});
  CUR_W='T';
}
const SCR=[[E0,0],[57.95,1],[58.8,2],[59.6,3]];
const CAME=[[E0,540,900,1.12,-1.6],[60.2,540,880,1.2,-.6,4.1,x=>x],[61.75,540,1150,1.36,0,1.1],[F0,540,1170,1.42,.3,2.0,x=>x]];
const POSTCOL=['#B04AFF','#2FC2B0','#FF4A7A','#5A7CFF'];
function renderFeed(t){
  let [cx,cy,z,r]=camAt(CAME,t);cx+=fbm(t*.5,51)*5;cy+=fbm(t*.45,52)*5;r+=fbm(t*.3,53)*.3;
  applyCam(cx,cy,z,r,'E');
  // snap scrolling with a flick of the thumb
  let pos=0,vel=0,flick=0;
  for(let k=1;k<SCR.length;k++){const a=SCR[k][0],p=ease.io5((t-a)/.32);pos+=p;vel=Math.max(vel,Math.sin(Math.PI*sat((t-a)/.32)));flick=Math.max(flick,Math.sin(Math.PI*sat((t-a+.12)/.4)))}
  I('eFeed').style.transform=`translateY(${(-pos*SCRH).toFixed(1)}px)`;I('eFeed').style.filter=vel>.05?`blur(${(vel*5).toFixed(2)}px)`:'none';
  tr('eThumb',`translate(${(-flick*30).toFixed(1)} ${(-flick*110).toFixed(1)})`);
  const cur=Math.min(3,Math.round(pos));
  // "kerasa aku banget": like + reactions float up
  const lk=sat((t-60.3)/.2),lb=I('likeB');lb.style.opacity=lk;lb.style.transform=`scale(${(1+.6*Math.sin(Math.PI*sat((t-60.3)/.35))).toFixed(3)})`;
  if(!I('eBub0')){I('eBubs').innerHTML=['aku banget 😭','kok tau sih','INI AKU','spill dong','😭😭😭'].map((s,j)=>`<div id="eBub${j}" style="position:absolute;left:${[40,170,60,210,90][j]}px;top:0;padding:12px 20px;border-radius:24px;background:rgba(255,255,255,.92);font:700 28px/1 Int,'Noto Color Emoji';color:#17181A;white-space:nowrap;opacity:0">${s}</div>`).join('')}
  for(let j=0;j<5;j++){const a=60.35+j*.18,p=sat((t-a)/1.6),e=I('eBub'+j);e.style.opacity=(t<a||t>61.35)?0:Math.min(1,p*6)*(1-sat((t-61.0)/.3));e.style.top=(700-p*360+j*40)+'px';e.style.transform=`scale(${ease.o5(p*4).toFixed(3)})`}
  // the comment sheet: "Zodiak kamu apa? Tulis di komen."
  const sh=ease.o5((t-61.3)/.55);I('eSheet').style.transform=`translateY(${((1-sh)*700).toFixed(1)}px)`;
  $$('.ecm').forEach((e,j)=>{e.style.opacity=ease.o3((t-61.6-j*.15)/.3)});
  $$('.ezc').forEach((e,j)=>{const on=t>62.3&&Math.floor((t-62.3)*7)%12===j;e.style.background=on?LIME:'#F0EEF6';e.style.transform=`scale(${on?1.12:1})`});
  const inW=(window._MC=window._MC||document.createElement('canvas').getContext('2d'),_MC.font='700 32px Int',_MC.measureText('Zodiak kamu apa?').width);I('eCur').style.left=(32+inW+6)+'px';I('eCur').style.opacity=Math.floor(t*2.5)%2?1:0;
  // light: the room is dark, the phone lights the hand and the face of the screen tint
  const col=POSTCOL[cur];
  at('eG','opacity',(.75+.2*Math.sin(t*2)).toFixed(3));
  I('lmapE').style.background=[`radial-gradient(ellipse 700px 900px at ${1600+540}px ${1600+900}px, rgba(255,250,255,.98), rgba(255,250,255,0) 70%)`,`#3A3866`].join(',');
  I('eG').setAttribute('fill','url(#eGl)');I('ePh').style.boxShadow=`0 40px 90px rgba(0,0,0,.7),0 0 120px ${col}55,inset 0 0 0 3px #3A3A44`;
}

// ---------------------------------------------------------------- table extras: polaroids, story card, follow card
const POL=[
  {x:150,y:1040,r:-9,a:51.1,lbl:'jam 2 pagi',svg:`<rect width="202" height="196" fill="#1C2142"/><circle cx="160" cy="44" r="22" fill="#F4E6B0"/><rect x="0" y="130" width="202" height="66" fill="#3A3F6A"/><ellipse cx="70" cy="128" rx="44" ry="18" fill="#EDE6F6"/><circle cx="70" cy="112" r="20" fill="#C98B62"/><path d="M52,104 C56,88 86,88 90,104" fill="#2A1E16"/><rect x="96" y="92" width="22" height="38" rx="4" fill="#BFE3FF"/><circle cx="107" cy="110" r="40" fill="#BFE3FF" opacity=".18"/>`},
  {x:480,y:1015,r:7,a:51.85,lbl:'habis nongkrong',svg:`<rect width="202" height="196" fill="url(#pg1)"/><path d="M0,30 Q100,60 202,26" stroke="#5A3A2A" stroke-width="2" fill="none"/>${[20,50,80,110,140,170].map((x,j)=>`<circle cx="${x}" cy="${36+Math.sin(j)*8}" r="5" fill="#FFF2B0"/>`).join('')}${[[45,'#3E4A5C'],[100,'#7A3E2E'],[155,'#4F5D3A']].map(([x,c])=>`<circle cx="${x}" cy="112" r="20" fill="#2A1E16"/><path d="M${x-34},196 C${x-34},150 ${x+34},150 ${x+34},196Z" fill="${c}"/>`).join('')}<rect x="0" y="176" width="202" height="20" fill="#5A3A2A"/>`},
  {x:500,y:1370,r:9,a:53.05,lbl:'chat cuma di-read',svg:`<rect width="202" height="196" fill="#DCD3F0"/><rect x="56" y="16" width="92" height="170" rx="14" fill="#222"/><rect x="62" y="24" width="80" height="154" rx="10" fill="#FFFFFF"/><rect x="88" y="54" width="48" height="20" rx="10" fill="${LIME}"/><text x="91" y="68" font-family="Int" font-weight="700" font-size="10" fill="#17181A">udah sampe?</text><text x="98" y="86" font-family="Int" font-weight="500" font-size="8" fill="#8A8A92">Dibaca 23.41</text><circle cx="78" cy="150" r="3" fill="#B8B8C0"/><circle cx="88" cy="150" r="3" fill="#B8B8C0"/><circle cx="98" cy="150" r="3" fill="#B8B8C0"/>`},
];
const STORY=[['putus','lega','#8A2E7A'],['pindah kota','sepi','#1F6A6E'],['dimarahin','pengen nangis','#B8452A']];
function buildTableExtras(){
  const lc=I('lCards');
  POL.forEach((p,k)=>{const d=document.createElement('div');d.id='pol'+k;
    d.style.cssText='position:absolute;left:0;top:0;width:0;height:0;opacity:0';
    d.innerHTML=`<div style="position:absolute;left:-115px;top:-135px;width:230px;height:270px;background:#FBF8F0;box-shadow:0 16px 30px rgba(10,4,16,.55)">
      <svg style="position:absolute;left:14px;top:14px" width="202" height="196"><defs><linearGradient id="pg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8A25A"/><stop offset="1" stop-color="#9A4A2E"/></linearGradient></defs>${p.svg}</svg>
      <div style="position:absolute;left:0;right:0;bottom:10px;text-align:center;font:700 31px/1 Hand;color:#2A2238">${p.lbl}</div>
      <div style="position:absolute;left:70px;top:-16px;width:90px;height:30px;background:rgba(232,222,196,.85);transform:rotate(-4deg)"></div></div>`;
    lc.appendChild(d)});
  const s=document.createElement('div');s.id='stc';s.style.cssText='position:absolute;left:0;top:0;width:0;height:0;opacity:0';
  s.innerHTML=`<div style="position:absolute;left:-280px;top:-165px;width:560px;height:330px;border-radius:18px;background:linear-gradient(160deg,#FFF8EA,#EFE2C6);box-shadow:inset 0 0 0 8px #FFF8EA,inset 0 0 0 10px ${GOLD},0 24px 44px rgba(8,4,16,.6)">
    <div style="position:absolute;left:0;right:0;top:26px;text-align:center;font:400 34px/1 serif;color:${GOLD}">✦</div>
    <div style="position:absolute;left:44px;right:44px;top:84px;font:700 47px/1.45 Hand;color:#2A2238">Waktu itu aku <span class="sb" id="sb0"><span id="sf0"></span></span>,<br>dan rasanya <span class="sb" id="sb1"><span id="sf1"></span></span>.</div></div>`;
  lc.appendChild(s);
  [0,1].forEach(j=>{const b=I('sb'+j);b.style.cssText=`display:inline-block;position:relative;min-width:${j?250:230}px;height:56px;vertical-align:bottom;border-bottom:4px dashed #8A7E9A;text-align:center`;
    I('sf'+j).style.cssText='position:absolute;left:50%;bottom:2px;white-space:nowrap;font-size:46px'});
  const c=document.createElement('div');c.id='ctaW';c.style.cssText='position:absolute;left:0;top:0;perspective:1300px;opacity:0';
  c.innerHTML=`<div id="ctaC" style="position:absolute;left:${-CW/2}px;top:${-CH/2}px;width:${CW}px;height:${CH}px;transform-style:preserve-3d">
    <div style="position:absolute;inset:0;backface-visibility:hidden;border-radius:16px;background:${LIME};box-shadow:inset 0 0 0 7px ${LIME},inset 0 0 0 10px ${INK}">
      <div style="position:absolute;left:0;right:0;top:34px;display:flex;justify-content:center">${logoSVG(170)}</div>
      <div style="position:absolute;left:18px;right:18px;top:200px;text-align:center;font:800 33px/1.12 Arch;color:${INK}">Satu trik<br>bercerita,<br>tiap hari.</div>
      <div id="ctaPill" style="position:absolute;left:40px;right:40px;bottom:30px;height:62px;border-radius:31px;background:${INK};color:${LIME};text-align:center;font:800 32px/62px Arch">+ Ikuti</div></div>
    <div style="position:absolute;inset:0;backface-visibility:hidden;transform:rotateY(180deg);border-radius:16px;background:radial-gradient(circle at 50% 45%,#2E2A66,#17153A 70%);box-shadow:inset 0 0 0 8px #17153A,inset 0 0 0 10px ${GOLD}"></div></div>`;
  lc.appendChild(c);
  const d=document.createElement('div');
  d.innerHTML=capBlock('cD',[words('Kalimatnya'),words('sengaja')+' <span id="kabur" style="display:inline-block">'+mark('kabur.')+'</span>'],'left:70px;top:250px;font-size:96px;z-index:20;display:none','cap light')
    +capBlock('cF',[words('Kasih ruang'),mark('buat hidup mereka.')],'left:70px;top:250px;font-size:86px;z-index:20;display:none','cap light');
  [...d.children].forEach(e=>stage.appendChild(e));
  const lk=document.createElement('div');lk.id='leak';lk.style.cssText='position:absolute;inset:0;z-index:690;pointer-events:none;mix-blend-mode:screen;opacity:0';stage.appendChild(lk);
}
