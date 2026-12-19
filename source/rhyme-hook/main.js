// ===================== Hook test: "Kedengarannya Bener" — truck slogans =====================
const W=1080,H=1920;
const SKIN='#C98B62',SKIN2='#B5754C',INK='#17181A';
const L=window.TL.L.map(([a,b])=>({a,b}));
const DUR=L[3].b+.6;
window.SUB_CFG={hideLines:[0],y:()=>1560};
const stage=document.getElementById('stage');
function scene(id,svg,html=''){const d=document.createElement('div');d.className='scene';d.id=id;
  d.innerHTML=`<div class="zw" style="position:absolute;inset:0;transform-origin:540px 960px"><svg class="full" viewBox="0 0 1080 1920">${svg}</svg>${html}</div><div class="shade"></div>`;stage.appendChild(d);return d}
function over(id,html){I(id).insertAdjacentHTML('beforeend',html)}

INCLUDE_RIG

function stamp(id,txt,col,w=520,fs=86){return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.75}" width="${w}" height="${fs*1.5}" rx="14" fill="rgba(255,253,247,.88)" stroke="${col}" stroke-width="11"/>
  <text y="${fs*.34}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${col}" letter-spacing="3">${txt}</text></g>`}
function sticker(id,txt,bg,fg,w,fs=50){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="${-fs*.95}" width="${w}" height="${fs*1.9}" rx="18" fill="${bg}"/></g>
  <text y="${fs*.36}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${fg}">${txt}</text></g>`}
function popIn(id,p,x,y,rot=0){const s=p<=0?0:E.outBack(clamp(p));I(id).setAttribute('opacity',p>0?1:0);tr(id,`translate(${x} ${y}) rotate(${rot}) scale(${Math.max(.001,s)})`)}
function slam(id,a,t,x,y,rot,dur=.2){const st=P(t,a,dur);I(id).setAttribute('opacity',st>0?1:0);const k=st>0?Math.sin(t*80)*7*(1-P(t,a+.05,.3)):0;
  tr(id,`translate(${(x+k).toFixed(1)} ${y}) rotate(${rot}) scale(${lerp(2.1,1,E.outCubic(st))})`)}

// ---------------------------------------------------------------- road geometry
const VX=490,VY=700;                                 // vanishing point
const depthY=u=>VY+(H-VY)*Math.pow(u,2.2);           // u: 0 at horizon -> 1 at the bottom
const halfW=y=>120+(y-VY)/(H-VY)*780;

// ---------------------------------------------------------------- the trucks (back view, wheels at y 0)
const FS=44,FONT=`800 ${FS}px Arch`;
let MC;const mw=s=>{MC=MC||document.createElement('canvas').getContext('2d');MC.font=FONT;return MC.measureText(s).width};
const TRUCKS=[
 {id:'tA',letter:'A',x:258,bak:'#2F8F5B',band:'#E0442B',band2:'#F6D23C',plate:'AB 1209 KC',lines:[['Mau ','untung',','],['jangan ','murung','']]},
 {id:'tB',letter:'B',x:730,bak:'#2F6FB5',band:'#F6D23C',band2:'#E0442B',plate:'L 8817 UJ',lines:[['Mau ','untung',','],['jangan ','sedih','']]},
];
function truck(o){
  const id=o.id;let slogan='';
  o.lines.forEach(([pre,kw,post],li)=>{const y=li?-196:-262,tw=mw(pre+kw+post),x0=-tw/2,x1=x0+mw(pre),w=mw(kw);
    slogan+=`<rect id="${id}H${li}" x="${(x1-6).toFixed(1)}" y="${y-FS*.8}" width="${(w+12).toFixed(1)}" height="${FS*1.06}" rx="8" fill="${LIME}" opacity="0"/>
      <g id="${id}U${li}" opacity="0"><path d="M${(x1+w*.42).toFixed(1)},${y+12} L${(x1+w).toFixed(1)},${y+12}" stroke="#C43A26" stroke-width="7" stroke-linecap="round"/></g>
      <text x="${x0.toFixed(1)}" y="${y+3}" font-family="Arch" font-weight="800" font-size="${FS}" fill="#7A1F14" opacity=".35">${pre}${kw}${post}</text>
      <text x="${(x0-2).toFixed(1)}" y="${y}" font-family="Arch" font-weight="800" font-size="${FS}" fill="${INK}">${pre}${kw}${post}</text>`});
  const zig=Array.from({length:14},(_,k)=>`${-210+k*30},${k%2?-436:-452}`).join(' ');
  return `<g id="${id}"><g id="${id}Sh"><ellipse cx="0" cy="6" rx="240" ry="26" fill="rgba(0,0,0,.25)"/></g><g id="${id}Body">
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
    <g id="${id}Puffs">${[0,1,2,3].map(k=>`<circle id="${id}p${k}" cx="-160" cy="-56" r="16" fill="#CFC9BE" opacity="0"/>`).join('')}</g>
  </g></g>`}

function build(){
  const PAPER=makePaper(W,H,'#EDE4D2',73);makeGrain();
  const R=mulberry(11);
  scene('road',`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FC6D9"/><stop offset="1" stop-color="#F6DDB0"/></linearGradient></defs>
    <rect width="1080" height="${VY+4}" fill="url(#sky)"/>
    <circle cx="820" cy="560" r="70" fill="#FFE7A3" opacity=".9"/>
    <g id="clouds">${[[160,470,1],[600,420,.8],[930,500,.7]].map(([x,y,s],k)=>`<g id="cl${k}" transform="translate(${x} ${y}) scale(${s})"><g filter="url(#sticker)" fill="#FFFDF7"><ellipse rx="90" ry="30"/><ellipse cx="-40" cy="-16" rx="44" ry="30"/><ellipse cx="30" cy="-24" rx="52" ry="36"/></g></g>`).join('')}</g>
    <path d="M0,${VY} C120,640 220,660 330,${VY-30} C430,620 560,650 640,${VY-20} C760,630 900,650 1080,${VY-10} L1080,${VY+4} L0,${VY+4}Z" fill="#7FA36E"/>
    <rect y="${VY}" width="1080" height="${H-VY}" fill="#9DBB7A"/>
    <path d="M${VX-120},${VY} L${VX+120},${VY} L${VX+900},${H} L${VX-900},${H}Z" fill="#5E6168"/>
    <path d="M${VX-120},${VY} L${VX-900},${H}" stroke="#F4F1EA" stroke-width="10"/><path d="M${VX+120},${VY} L${VX+900},${H}" stroke="#F4F1EA" stroke-width="10"/>
    <g id="dashes">${Array.from({length:12},(_,k)=>`<path id="ds${k}" d="M0,0" fill="#F4F1EA"/>`).join('')}</g>
    <g id="trees">${Array.from({length:10},(_,k)=>`<g id="tr${k}"><g filter="url(#sticker)"><rect x="-10" y="-120" width="20" height="120" fill="#7A5A3A"/><circle cy="-150" r="70" fill="${['#4F8A4A','#5E9C55','#3F7A42'][k%3]}"/></g></g>`).join('')}</g>
    ${TRUCKS.map(o=>`<g id="${o.id}T">${truck(o)}</g>`).join('')}
    <g id="votes">${Array.from({length:14},(_,k)=>{const Q=mulberry(k*17+3);return `<g transform="translate(${(110+Q()*340).toFixed(0)} ${(700+Q()*70).toFixed(0)}) rotate(${(Q()*30-15).toFixed(0)})"><g id="vt${k}" opacity="0"><g filter="url(#sticker)"><circle r="30" fill="${LIME}"/></g><path d="M-13,1 L-4,10 L13,-9" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`}).join('')}</g>
    <g transform="translate(492 1040)"><g id="eqG" opacity="0"><g filter="url(#sticker)"><circle r="40" fill="#FFFDF7"/></g><text y="20" text-anchor="middle" font-family="ArchBlack" font-size="60" fill="${INK}">=</text></g></g>
    <g id="cdG">${[1,2,3].map(n=>`<g transform="translate(492 620)"><g id="cd${n}" opacity="0"><g filter="url(#sticker)"><circle r="70" fill="${n===3?'#E0442B':LIME}"/></g><text y="33" text-anchor="middle" font-family="ArchBlack" font-size="92" fill="${n===3?'#FFF3D6':INK}">${n}</text></g></g>`).join('')}</g>
    <g transform="translate(490 1430) rotate(-5)">${stamp('samaSt','SAMA PERSIS',"#C43A26",640,84)}</g>
    <g transform="translate(300 640) rotate(-5)">${sticker('rhTag','BERIMA',LIME,INK,280,52)}</g>`);
  over('road',capBlock('qCap',[words('Truk mana yang'),mark('lebih bener?')],'left:70px;top:250px;font-size:92px'));
  const ov=document.createElement('div');ov.id='paperOv';ov.style.backgroundImage=`url(${PAPER})`;stage.appendChild(ov);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  const v=document.createElement('div');v.id='vig';stage.appendChild(v);
  const f=document.createElement('div');f.id='fade';stage.appendChild(f);
  const fl=document.createElement('div');fl.id='flashT';fl.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;z-index:700;pointer-events:none';stage.appendChild(fl);
  const bg=document.createElement('div');bg.innerHTML=logoBadge('bugLogo',884,236,74);stage.appendChild(bg.firstElementChild);I('bugLogo').style.zIndex=800;
}

// ---------------------------------------------------------------- render
function renderRoad(t){
  const a1=L[1].a,a2=L[2].a,a3=L[3].a;
  const SPEED=.55;
  // lane dashes and roadside trees stream toward the camera
  for(let k=0;k<12;k++){const u0=((k/12)+t*SPEED*.5)%1,u1=Math.min(1,u0+.035);const y0=depthY(u0),y1=depthY(u1);
    const w0=halfW(y0)*.018,w1=halfW(y1)*.018;const x0=VX,x1=VX;
    at('ds'+k,'d',`M${(x0-w0).toFixed(1)},${y0.toFixed(1)} L${(x0+w0).toFixed(1)},${y0.toFixed(1)} L${(x1+w1).toFixed(1)},${y1.toFixed(1)} L${(x1-w1).toFixed(1)},${y1.toFixed(1)}Z`)}
  for(let k=0;k<10;k++){const side=k%2?1:-1;const u=((k/10)+t*SPEED*.5+.03)%1;const y=depthY(u),s=.12+u*1.6;
    const x=VX+side*(halfW(y)+60*s+20);tr('tr'+k,`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})`);I('tr'+k).setAttribute('opacity',u<.02?u/.02:1)}
  const tOrder=[...Array(10).keys()].map(k=>[((k/10)+t*SPEED*.5+.03)%1,'tr'+k]).sort((a,b)=>a[0]-b[0]);tOrder.forEach(([,id])=>I('trees').appendChild(I(id)));
  [0,1,2].forEach(k=>tr('cl'+k,`translate(${([160,600,930][k]+((t*6+k*40)%60)-30).toFixed(1)} ${[470,420,500][k]}) scale(${[1,.8,.7][k]})`));
  // which truck pulls ahead: A on "Satu", B on "dua", level on 3, A again when "most people pick A"
  const aheadA=P(t,a1+.85,.4)*(1-P(t,a1+1.63,.4))+P(t,a2+.1,.5)*(1-P(t,a2+2.0,.5));
  const aheadB=P(t,a1+1.63,.4)*(1-P(t,L[1].b+.35,.4));
  TRUCKS.forEach((o,k)=>{const ah=k?aheadB:aheadA,s=1-.14*ah,y=1350-90*ah,x=o.x+(VX-o.x)*.12*ah;
    const bob=Math.sin(t*11+k*2)*3+Math.sin(t*23+k)*1.2;
    tr(o.id+'T',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})`);tr(o.id+'Body',`translate(0 ${bob.toFixed(1)})`);
    for(let p=0;p<4;p++){const ph=((t*1.6+p/4+k*.13)%1);at(o.id+'p'+p,'cx',(-160-ph*40).toFixed(1));at(o.id+'p'+p,'cy',(-56+ph*30).toFixed(1));at(o.id+'p'+p,'r',(14+ph*34).toFixed(1));I(o.id+'p'+p).setAttribute('opacity',((1-ph)*.55).toFixed(3))}});
  // nearer truck drawn on top
  (aheadA>aheadB?['tA','tB']:['tB','tA']).forEach(id=>I('road').querySelector('svg').appendChild(I(id+'T')));
  ['votes','eqG','cdG','samaSt','rhTag'].forEach(id=>{const e=I(id);const top=e.closest('svg>g')||e;});
  const c=I('qCap');reveal(c,t,0,.06,.45);hlp(c,E.outCubic(P(t,.9,.4)));
  [[1,a1+.85],[2,a1+1.63],[3,L[1].b+.35]].forEach(([n,a])=>popIn('cd'+n,P(t,a,.22)*(1-P(t,a+.72,.12)),0,0,0));
  let sel=-1;if(t>=a1+.85&&t<a1+1.63)sel=0;else if(t>=a1+1.63&&t<L[1].b+.35)sel=1;if(t>=a2&&t<a2+1.8)sel=0;
  TRUCKS.forEach((o,k)=>I(o.id+'Sel').setAttribute('opacity',sel===k?1:0));
  for(let k=0;k<14;k++)popIn('vt'+k,P(t,a2+.15+k*.07,.22)*(1-P(t,a2+1.8,.2)),0,0,0);
  const hw=P(t,a2+2.0,.3);at('tAH1','opacity',hw.toFixed(3));at('tBH1','opacity',(hw*(1-P(t,a3+1.3,.3))).toFixed(3));
  popIn('eqG',hw*(1-P(t,a3-.1,.2)),0,0,0);
  slam('samaSt',a2+2.98,t,0,0,-5);if(t<a2+2.98)I('samaSt').setAttribute('opacity',0);else if(t>a3-.1)I('samaSt').setAttribute('opacity',1-P(t,a3-.1,.2));
  const rh=P(t,a3+1.3,.3);at('tAH0','opacity',rh.toFixed(3));['tAU0','tAU1'].forEach(id=>I(id).setAttribute('opacity',rh));
  I('tBT').setAttribute('opacity',(1-.5*rh).toFixed(3));
  popIn('rhTag',P(t,a3+1.9,.3),0,0,0);
  // keep overlays above the trucks
  const svg=I('road').querySelector('svg');['votes'].forEach(id=>svg.appendChild(I(id)));
  [I('eqG').parentNode,I('cdG'),I('samaSt').parentNode,I('rhTag').parentNode].forEach(n=>svg.appendChild(n));
}

const SC=[{id:'road',a:0,b:DUR+1,r:renderRoad}];
async function renderFrame(t){
  PEND=[];
  $$('.scene').forEach(e=>e.style.display='none');
  const cover=t<0;if(cover)t=L[1].a;
  I('bugLogo').style.display=cover?'none':'';
  SC.forEach((s,i)=>{const el=I(s.id);el.style.display='block';el.style.zIndex=i+1;s.r(t)});
  I('flashT').style.opacity=0;
  $('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);
  $('#fade').style.opacity=0;
  let li=0;for(let i=0;i<L.length;i++)if(t>=L[i].a-.02)li=i;
  const z=cover||t<L[2].a?1:(li%2?1.05:1)*(1+.012*P(t,L[li].a,3));
  $$('.zw').forEach(zw=>zw.style.transform=`scale(${z.toFixed(4)})`);
  renderSubs(cover?-1:t,cover);await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','600 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();initSubs();await precomputeSubs(renderFrame);await renderFrame(0);return true})();
