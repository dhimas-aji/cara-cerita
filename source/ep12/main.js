// ===================== Episode 12: Satu Kata yang Bikin Curiga ("When Words Sweat") =====================
// Audience: people who feel they said it right but still don't get listened to / trusted.
const INK='#17181A',CREAM='#FFF8EA',RED='#E8432E';
const L=window.TL.L.map(([a,b])=>({a,b}));
const CLIP=window.CLIP_END||0;
const DUR=CLIP||L[14].b-.04;
const [s0,s1,s2,s3]=L.map(l=>l.a);
window.SUB_CFG={hideLines:[],y:()=>1560};
const CUT1=s2-.12;                      // chat → the flight through the loans
// ---------------------------------------------------------------- world T: a friend's chat at a night warung
const PH={x:170,y:500,w:740,h:1180};
const TARGETS=['mogok','bengkel','minggu','janji'];
const WPOS={};                          // measured word boxes, in layer coords
function buildChat(){
  CUR_W='T';
  const R=mulberry(77);
  const bokeh=Array.from({length:46},()=>{const c=['#FFB85A','#FF7A4A','#6AD0C0','#FFE0A0','#D86A8A'][Math.floor(R()*5)];
    return `<circle cx="${(-700+R()*2500).toFixed(0)}" cy="${(-300+R()*1500).toFixed(0)}" r="${(18+R()*52).toFixed(0)}" fill="${c}" opacity="${(.18+R()*.42).toFixed(2)}"/>`}).join('');
  layer('tBg',2.8,svgWrap(`<rect x="-1500" y="-1500" width="4100" height="5000" fill="url(#nite)"/>${bokeh}
    <g transform="translate(0 -260)">${Array.from({length:16},(_,k)=>`<path d="M${-900+k*180},-900 l180,0 l0,820 q-90,90 -180,0Z" fill="${k%2?'#C8402E':'#E9DCC0'}"/>`).join('')}</g>`,
    `<linearGradient id="nite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2450"/><stop offset=".55" stop-color="#2C2A5A"/><stop offset="1" stop-color="#160F24"/></linearGradient>`),{blur:9,z:1});
  layer('tTable',1.35,svgWrap(`<path d="M-1300,1420 L2400,1420 L2900,3300 L-1800,3300Z" fill="url(#wood)"/>
    ${Array.from({length:12},(_,k)=>`<path d="M${-1000+k*280},1420 L${-1500+k*380},3300" stroke="#2C170B" stroke-width="5" opacity=".5"/>`).join('')}
    <path d="M-1300,1420 L2400,1420" stroke="#C98A4E" stroke-width="7"/>
    <ellipse cx="540" cy="1600" rx="560" ry="90" fill="#000" opacity=".45"/>`,
    `<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A5230"/><stop offset="1" stop-color="#3A1F10"/></linearGradient>`),{blur:1.5,z:2});
  // iced tea left, sambal right: they sit behind the phone
  layer('tProps',1.45,svgWrap(`
    <g transform="translate(20 1180)"><path d="M-110,-270 L110,-270 L84,270 L-84,270Z" fill="#E8F2F4" opacity=".28"/><path d="M-102,-190 L102,-190 L82,262 L-82,262Z" fill="url(#teh)"/>
      ${[[-50,-150,14],[30,-120,-20],[-10,-60,35],[50,-30,10]].map(([x,y,r])=>`<rect x="${x-34}" y="${y-34}" width="68" height="68" rx="12" fill="#FFF" opacity=".34" transform="rotate(${r} ${x} ${y})"/>`).join('')}
      <path d="M40,-420 L-20,180" stroke="#F2483A" stroke-width="17"/><path d="M-92,-250 L-70,250" stroke="#FFF" stroke-width="9" opacity=".5"/></g>
    <g transform="translate(1090 1210)"><rect x="-74" y="-190" width="148" height="420" rx="34" fill="#C92E1E"/><path d="M-30,-190 L-14,-300 L14,-300 L30,-190Z" fill="#2E8A4A"/><rect x="-74" y="-50" width="148" height="150" fill="#F7E3B0"/><rect x="-56" y="-170" width="16" height="370" rx="8" fill="#FFF" opacity=".35"/></g>`,
    `<linearGradient id="teh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E0913A"/><stop offset="1" stop-color="#8A3E14"/></linearGradient>`),{blur:3.5,z:3});
  const w=(id,s)=>`<span id="w_${id}" style="display:inline-block">${s}</span>`;
  layer('tPhone',1.0,`<div id="phB" style="position:absolute;left:${PH.x}px;top:${PH.y}px;width:${PH.w}px;height:${PH.h}px;border-radius:84px;background:linear-gradient(120deg,#4A4C58,#15161C 30%,#0B0C10);box-shadow:0 60px 90px rgba(0,0,0,.65),inset 0 0 0 4px #6A6C78">
    <div style="position:absolute;inset:18px;border-radius:68px;overflow:hidden;background:#12232B">
      <div style="position:absolute;inset:0;opacity:.09;background:repeating-linear-gradient(45deg,#FFF 0 3px,transparent 3px 46px),repeating-linear-gradient(-45deg,#FFF 0 3px,transparent 3px 46px)"></div>
      <div style="position:absolute;left:0;right:0;top:0;height:150px;background:#1D343E"><div style="position:absolute;left:40px;top:48px;width:80px;height:80px;border-radius:50%;background:#F2A23A;font:400 42px/80px ArchBlack;text-align:center;color:#3A1F10">B</div>
        <div style="position:absolute;left:142px;top:52px;font:700 38px/1 Int;color:#FFF">Bimo</div><div style="position:absolute;left:142px;top:98px;font:500 25px/1 Int;color:#8FD0B0">online</div></div>
      <div id="bub" style="position:absolute;left:32px;top:192px;width:610px;padding:34px 36px 52px;box-sizing:border-box;border-radius:14px 44px 44px 44px;background:${CREAM};transform-origin:0 0;font:600 51px/1.38 Int;color:${INK};letter-spacing:-.01em">
        Bro, boleh pinjem 500rb? Motorku ${w('mogok','mogok,')} harus masuk ${w('bengkel','bengkel.')} Aku <span id="jwrap" style="margin:0 .13em">${w('janji','janji')}</span> ${w('minggu','minggu&nbsp;depan')} aku balikin 🙏
        <div style="position:absolute;right:32px;bottom:18px;font:500 24px/1 Int;color:#8A8A80">22.41</div></div></div></div>
    <svg id="rings" width="${W}" height="${H}" style="position:absolute;left:0;top:0;overflow:visible"></svg>`,{z:4});
  layer('tLight',1.0,`<div id="lmap" style="position:absolute;left:-1600px;top:-1600px;width:4280px;height:5120px"></div>`,{blend:'multiply',z:7});
  layer('tGlow',1.0,svgWrap(`<circle id="bulb" cx="880" cy="-40" r="620" fill="url(#bulG)"/>
    <ellipse id="spotE" rx="250" ry="150" fill="url(#spoG)"/>
    ${Array.from({length:34},(_,i)=>`<circle id="mo${i}" r="${(2+(i%4)*1.3).toFixed(1)}" fill="#FFE2A8"/>`).join('')}`,
    `<radialGradient id="bulG"><stop offset="0" stop-color="#FFC56A" stop-opacity=".6"/><stop offset="1" stop-color="#FF9A3C" stop-opacity="0"/></radialGradient>
     <radialGradient id="spoG"><stop offset="0" stop-color="#FFF6D8" stop-opacity=".34"/><stop offset=".6" stop-color="#FFF6D8" stop-opacity=".12"/><stop offset="1" stop-color="#FFF6D8" stop-opacity="0"/></radialGradient>`),{blend:'screen',z:8});
  // out-of-focus foreground: a plate edge and a krupuk jar lid close to the lens
  layer('tFg',.5,svgWrap(`<ellipse cx="60" cy="2020" rx="420" ry="150" fill="#D8CDB8"/><ellipse cx="60" cy="2010" rx="330" ry="105" fill="#A8502A"/><rect x="1130" y="1330" width="330" height="900" rx="60" fill="#B8302A"/>`),{blur:20,z:9});
}
function measure(){
  const b=I('phB');
  for(const k of TARGETS){let e=I('w_'+k),x=0,y=0;const w=e.offsetWidth,h=e.offsetHeight;while(e&&e!==b){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}
    WPOS[k]={x:PH.x+x+w/2,y:PH.y+y+h/2,w,h}}
  I('rings').innerHTML=TARGETS.map(k=>{const p=WPOS[k],a=p.w/2+(k==='janji'?14:20),c=p.h/2+4;
    return `<path id="r_${k}" d="M${p.x-a-2},${p.y+c*.5} C${p.x-a-22},${p.y-c*1.15} ${p.x+a*.4},${p.y-c*1.5} ${p.x+a},${p.y-c*.25} C${p.x+a+16},${p.y+c*1.05} ${p.x-a*.4},${p.y+c*1.45} ${p.x-a+4},${p.y+c*.1}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="${RED}" stroke-width="9" stroke-linecap="round"/>
      <g id="q_${k}" opacity="0"><circle r="38" fill="${RED}"/><text y="19" text-anchor="middle" font-family="ArchBlack" font-size="54" fill="#FFF">?</text></g>`}).join('');
}
const T_DARK=1.45,W1=s1+.03,W2=s1+.62,W3=s1+1.95;     // Mogok? Bengkel? Atau… minggu depan?
function chatCam(){const m=WPOS;return [
  [0,540,1010,1.14,-1.6],
  [1.35,540,985,1.05,0,1.35,ease.o3],
  [2.9,540,975,1.2,.8,1.3],
  [4.85,560,1010,1.3,-.8,1.9,x=>x],
  [5.35,540,960,1.0,0,.42],
  [W1+.12,m.mogok.x+90,m.mogok.y+20,1.9,-3,.34],
  [W2+.12,m.bengkel.x+90,m.bengkel.y+20,1.9,3,.34],
  [W3-.2,m.bengkel.x+30,m.bengkel.y+30,1.75,1,.9],
  [W3+.12,m.minggu.x-30,m.minggu.y+10,2.0,-2,.36],
  [CUT1,m.janji.x+60,m.janji.y,2.7,2,.55,ease.i3],
]}
function beamAt(t){const m=WPOS,y=m.mogok.y,l=m.janji.x,r=720;
  return camAt([[T_DARK,900,560,1,0],[2.1,300,m.mogok.y-140,1,0,.6],[2.95,r,m.mogok.y-140,1,0,.8],[3.35,330,m.mogok.y,1,0,.4],[4.0,r,m.bengkel.y,1,0,.6],[4.8,m.minggu.x,m.minggu.y+30,1,0,.7],
    [5.3,540,m.bengkel.y,1,0,.4],[W1+.1,m.mogok.x,m.mogok.y,1,0,.3],[W2+.1,m.bengkel.x,m.bengkel.y,1,0,.3],[W3+.1,m.minggu.x,m.minggu.y,1,0,.4],[CUT1-.1,m.janji.x,m.janji.y,1,0,.3]],t)}
let KCH=null;
function renderChat(t){
  KCH=KCH||chatCam();
  ['cT7','cT9','cT10','cal','scrB','phBack','typ'].forEach(id=>I(id).style.display='none');I('scrA').style.display='';I('bub').style.display='';I('jwrap').style.margin='0';{const j=I('w_janji');j.style.color=INK;j.style.textShadow='none';j.style.transform='none'}
  let [cx,cy,z,r]=camAt(KCH,t);const bz=Math.exp(-t/.13)*(t<.6?1:0);          // the phone buzzes on arrival
  cx+=fbm(t*.45,1)*8+Math.sin(t*95)*7*bz;cy+=fbm(t*.4,2)*8;r+=fbm(t*.3,3)*.35;
  applyCam(cx,cy,z,r,'T');
  // bubble is already landing at frame 0, so the first frame is never empty
  const p=spring(t+.13,17,.42);I('bub').style.transform=`scale(${p.toFixed(4)}) rotate(${((1-p)*-5).toFixed(2)}deg)`;
  I('phB').style.transform=`rotate(${(Math.sin(t*88)*1.1*bz).toFixed(3)}deg)`;
  // lights: the warung lamp dips, a torch starts searching the message
  const dark=ease.io3((t-T_DARK)/.5),[bx,by]=beamAt(t),wob=[bx+fbm(t*1.6,8)*9,by+fbm(t*1.5,9)*9];
  const sw=Math.sin(t*1.1)*60,O=1600,amb=[lerp_(150,74,dark),lerp_(132,70,dark),lerp_(150,112,dark)].map(Math.round);
  I('lmap').style.background=[
    `radial-gradient(ellipse 330px 190px at ${(O+wob[0]).toFixed(1)}px ${(O+wob[1]).toFixed(1)}px,rgba(255,252,238,${dark.toFixed(3)}) 45%,rgba(255,246,220,0) 100%)`,
    `radial-gradient(ellipse 900px 900px at ${(O+780+sw).toFixed(1)}px ${O+420}px,rgba(255,226,176,${(1-.78*dark).toFixed(3)}),rgba(255,200,130,0) 78%)`,
    `radial-gradient(ellipse 620px 800px at ${O+540}px ${O+980}px,rgba(236,244,255,${(.75-.5*dark).toFixed(3)}),rgba(236,244,255,0) 80%)`,
    `rgb(${amb.join(',')})`].join(',');
  at('spotE','cx',wob[0].toFixed(1));at('spotE','cy',wob[1].toFixed(1));at('spotE','opacity',dark.toFixed(3));
  at('bulb','cx',(880+sw).toFixed(1));at('bulb','opacity',((1-.7*dark)*(.93+.07*fbm(t*7,6))).toFixed(3));
  for(let i=0;i<34;i++){const R=mulberry(i*23+5),x=R()*1200-60+Math.sin(t*.6+i)*30,y=300+((R()*1400-t*(14+R()*22))%1400+1400)%1400;
    at('mo'+i,'cx',x.toFixed(1));at('mo'+i,'cy',y.toFixed(1));at('mo'+i,'opacity',(.15+.4*Math.abs(Math.sin(t*1.1+i))).toFixed(3))}
  // three innocent words get circled; "janji" only slips into the edge of the light
  [['mogok',W1],['bengkel',W2],['minggu',W3]].forEach(([k,a])=>{const q=ease.io3((t-a)/.3),s=spring(t-a-.16,18,.42),pos=WPOS[k];
    at('r_'+k,'stroke-dashoffset',(1-q).toFixed(4));at('r_'+k,'opacity',q>0?1:0);at('q_'+k,'opacity',t>a+.16?1:0);
    tr('q_'+k,`translate(${pos.x-pos.w/2-46} ${pos.y-4}) rotate(-10) scale(${Math.max(.001,s).toFixed(3)})`);
    I('w_'+k).style.transform=`scale(${(1+.1*Math.sin(Math.PI*sat((t-a)/.4))).toFixed(3)})`});
  at('r_janji','opacity',0);
  const c=I('qCap');c.style.display=t<W1-.1?'block':'none';reveal(c,t,-.6,.04,.3);hlp(c,ease.o3((t+.3)/.4));
  c.style.transform=`scale(${(1+.05*Math.sin(Math.PI*sat((t-4.93)/.4))).toFixed(3)})`;c.style.transformOrigin='0 0';
}
// ---------------------------------------------------------------- world P: flying through thousands of loan requests
const NS=230,SL=[];
function buildLoans(){
  CUR_W='P';
  layer('pBg',1,`<div style="position:absolute;inset:-200px;background:radial-gradient(circle at 50% 46%,#3E5A9A 0%,#1C2656 34%,#0B0E24 75%)"></div>`,{z:1});
  let h='';
  for(let i=0;i<NS;i++){const R=mulberry(i*61+11);const a=R()*Math.PI*2,rad=430+R()*900;
    const s={x:Math.cos(a)*rad,y:Math.sin(a)*rad*1.25,z:500-R()*7600,rx:(R()-.5)*50,ry:(R()-.5)*60,rz:(R()-.5)*50,bad:R()<.35,sp:R()};SL.push(s);
    h+=`<div id="sl${i}" style="position:absolute;left:-190px;top:-125px;width:380px;height:250px;transform-style:preserve-3d">
      <div style="position:absolute;inset:0;backface-visibility:hidden;border-radius:12px;background:linear-gradient(150deg,#FFFAEE,#E6DBC2)"><div style="position:absolute;left:28px;top:26px;font:700 29px/1 Type;color:#3A2A1C">PINJAMAN</div>
        ${[300,250,320,190].map((w,k)=>`<div style="position:absolute;left:28px;top:${82+k*34}px;width:${w}px;height:13px;border-radius:6px;background:#B4A88E"></div>`).join('')}</div>
      <div style="position:absolute;inset:0;backface-visibility:hidden;transform:rotateY(180deg);border-radius:12px;background:${s.bad?RED:LIME};color:${s.bad?'#FFF':INK};font:400 66px/250px ArchBlack;text-align:center">${s.bad?'KABUR':'BAYAR'}</div></div>`}
  layer('pSl',1,`<div style="position:absolute;left:0;top:0;width:${W}px;height:${H}px;perspective:900px;perspective-origin:540px 900px"><div id="pCam" style="position:absolute;left:540px;top:900px;transform-style:preserve-3d">${h}</div></div>`,{z:2});
  layer('pGl',1,`<div id="pCore" style="position:absolute;left:40px;top:400px;width:1000px;height:1000px;background:radial-gradient(circle,rgba(150,190,255,.6),rgba(90,130,255,.16) 40%,rgba(0,0,0,0) 70%)"></div>`,{z:3,blend:'screen'});
  CUR_W='T';
}
const T_PAY=13.02,T_RUN=14.12;
function renderLoans(t){
  const u=t-CUT1;applyCam(540,960,1,0,'P');
  const slow=ease.io3((t-12.0)/.9);
  const zc=ease.o3(u/2.6)*3300+u*260;                                  // rush in, then glide
  I('pCam').style.transform=`rotateZ(${(-9+u*2.4+fbm(t*.4,3)*1.5).toFixed(2)}deg) rotateY(${(fbm(t*.35,5)*5).toFixed(2)}deg) translateZ(${zc.toFixed(1)}px)`;
  for(let i=0;i<NS;i++){const s=SL[i],e=I('sl'+i),d=s.z+zc;
    if(d>880||d<-5200){e.style.display='none';continue}e.style.display='';
    const ft=s.bad?T_RUN:T_PAY,f=ease.io5((t-ft-s.sp*.3)/.5),push=ease.io3((t-T_RUN-.25)/1.2)*(s.bad?1:0);
    const fog=sat((d+5200)/3600)*sat((880-d)/260);
    const op=(fog*(s.bad||t<T_RUN+.2?1:lerp_(1,.35,sat((t-T_RUN-.2)/.4)))).toFixed(3);e.children[0].style.opacity=op;e.children[1].style.opacity=op;
    e.style.transform=`translate3d(${(s.x*(1+push*.55)).toFixed(1)}px,${(s.y*(1+push*.55)+Math.sin(t*1.2+i)*18).toFixed(1)}px,${s.z.toFixed(1)}px) rotateX(${(s.rx*(1-f)+Math.sin(t+i)*5).toFixed(2)}deg) rotateY(${(s.ry*(1-f*.7)+180*f).toFixed(2)}deg) rotateZ(${(s.rz*(1-f*.6)).toFixed(2)}deg)`}
  const red=ease.io3((t-T_RUN)/.4),pay=ease.io3((t-T_PAY)/.4);
  I('pCore').style.background=`radial-gradient(circle,rgba(${red>.5?'255,110,80':pay>.5?'209,253,4':'150,190,255'},${(.42+.12*Math.sin(t*3)).toFixed(3)}),rgba(90,130,255,0) 66%)`;
  // the counter in the middle of the tunnel
  const n=Math.round(19446*ease.o5((t-s2-.5)/1.9)),c=I('cnt');c.style.display='block';c.style.opacity=ease.o3((u-.15)/.3);
  I('cntN').textContent=n.toLocaleString('id-ID');c.style.transform=`scale(${(1.25-.25*ease.o5(u/1.4)+.05*slow).toFixed(3)})`;
}
INCLUDE_SCENES
// ---------------------------------------------------------------- build + frame
function build(){
  makeGrain();buildChat();buildLoans();
  const c=document.createElement('div');
  c.innerHTML=capBlock('qCap',[words('Kata mana yang'),mark('mencurigakan?')],'left:70px;top:250px;font-size:92px;z-index:20','cap light')
   +`<div id="cnt" class="abs" style="left:0;width:1080px;top:780px;text-align:center;z-index:20;display:none;color:#FFF;text-shadow:0 8px 50px rgba(5,8,30,.9)"><div id="cntN" style="font:400 190px/1 ArchBlack;letter-spacing:-.03em;font-variant-numeric:tabular-nums"></div><div style="font:800 62px/1.1 Arch;margin-top:12px">pinjaman online</div></div>`;
  [...c.children].forEach(e=>stage.appendChild(e));
  const PAPER=makePaper(W,H,'#EDE4D2',23),ov=document.createElement('div');ov.id='paperOv';ov.style.backgroundImage=`url(${PAPER})`;ov.style.opacity=.14;stage.appendChild(ov);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);
  const v=document.createElement('div');v.id='vig';v.style.background='radial-gradient(ellipse 85% 75% at 50% 50%,rgba(0,0,0,0) 55%,rgba(6,4,16,.45) 100%)';stage.appendChild(v);
  const lk=document.createElement('div');lk.id='leak';lk.style.cssText='position:absolute;inset:0;z-index:690;pointer-events:none;mix-blend-mode:screen;opacity:0;background:radial-gradient(ellipse 80% 60% at 50% 48%,#FFF6DC,rgba(255,170,90,.75) 45%,rgba(255,90,50,0) 85%)';stage.appendChild(lk);
  const bg=document.createElement('div');bg.innerHTML=logoBadge('bugLogo',884,236,74);stage.appendChild(bg.firstElementChild);I('bugLogo').style.zIndex=800;
}
async function renderFrame(t){
  PEND=[];const cover=t<0;if(cover)t=1.2;
  I('bugLogo').style.display=cover?'none':'';
  let w='T';for(const [c,x] of CUTL)if(t>=c)w=x;showWorld(w);
  for(const k in ALLCAP)if(k!==w)ALLCAP[k].forEach(id=>{I(id).style.display='none'});
  if(w==='T')(t<CUT1?renderChat:renderChat2)(t);else RND[w](t);
  let lk=0,col='255,214,150';for(const [c,,q] of CUTL){const v=Math.exp(-(((t-c)/.1)**2));if(v>lk){lk=v;col=q}}
  const Lk=I('leak');Lk.style.opacity=lk.toFixed(3);Lk.style.background=`radial-gradient(ellipse 80% 60% at 50% 48%,#FFF6DC,rgba(${col},.8) 45%,rgba(${col},0) 88%)`;
  $('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);
  renderSubs(cover?-1:t,cover);await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','700 20px Type','500 20px Int','600 20px Int','700 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;build();measure();buildRest();initSubs();await precomputeSubs(renderFrame);await renderFrame(0);return true})();
