const L=TL.L.map(([a,b])=>({a,b})),[s0,s1,s2,s3,s4]=L.map(l=>l.a);const DUR=window.CLIP_END||L[15].b-.04;
const CREAM='#FFF8EA',CA='#FF6B45',CB='#3FB2FF';
const env=t=>{const k=t*30,i=Math.floor(k);return lerp_(TL.ENV[i]||0,TL.ENV[i+1]||0,k-i)};
// speech bubbles already show these words
window.SUB_CFG={hideLines:[1,2],y:()=>1560};SUBS.forEach(c=>{if(c.text==='Mana yang lebih nyebelin?')c.hide=true});
let R3,SC,CAM,A,B,U,LA,LB,G={};
function build3(){
  const cv=document.createElement('canvas');cv.id='gl';cv.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:1';stage.appendChild(cv);
  const bl=document.createElement('canvas');bl.id='bloom';bl.width=270;bl.height=480;bl.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:2;mix-blend-mode:screen;opacity:.42';stage.appendChild(bl);
  R3=new T3.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});R3.setPixelRatio(1);R3.setSize(W,H,false);R3.shadowMap.enabled=true;R3.shadowMap.type=T3.PCFSoftShadowMap;R3.toneMapping=T3.NeutralToneMapping;R3.toneMappingExposure=.92;
  SC=new T3.Scene();SC.background=col('#120A22');SC.fog=new T3.Fog('#1A0E30',9,19);CAM=new T3.PerspectiveCamera(32,W/H,.1,60);
  // softbox reflections
  const es=new T3.Scene();es.background=col('#1A1428');[[0,6,2,7,3,'#FFF4E0',9],[-7,2,3,2,6,'#FF9A6A',6],[7,2,3,2,6,'#6AB8FF',6],[0,-5,0,12,12,'#3A2050',1]].forEach(([x,y,z,w,h,c,k])=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({color:col(c).multiplyScalar(k),side:T3.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)});
  const pm=new T3.PMREMGenerator(R3);SC.environment=pm.fromScene(es,.03).texture;SC.environmentIntensity=.42;
  // curtain
  const cg=new T3.PlaneGeometry(16,9,220,1),p=cg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,Math.sin(x*5.2)*.16+Math.sin(x*11.3+1)*.05)}cg.computeVertexNormals();mesh(cg,cloth('#6A1F6E',{roughness:.7}),[0,4,-3.4],SC,false);
  mesh(new T3.CircleGeometry(12,64),new T3.MeshPhysicalMaterial({color:'#2A1546',roughness:.34,clearcoat:.6,clearcoatRoughness:.25}),[0,0,0],SC,false).rotation.x=-Math.PI/2;
  // stage disc with a light ring
  mesh(new T3.CylinderGeometry(2.35,2.45,.22,96),vinyl('#4B2A7A'),[0,.11,-.1],SC);mesh(new T3.TorusGeometry(2.42,.028,12,120),glow('#FFD98A',2.6),[0,.2,-.1],SC,false).rotation.x=Math.PI/2;
  // podiums, letters, marquee bulbs
  G.pod=[[-.98,CA],[.98,CB]].map(([x,c])=>{const g=new T3.Group();g.position.set(x,.22,-.55);SC.add(g);mesh(new T3.CylinderGeometry(.6,.66,.42,64),vinyl(col(c).offsetHSL(0,-.05,-.12)),[0,.21,0],g);const r=mesh(new T3.TorusGeometry(.61,.026,10,80),glow(c,3),[0,.4,0],g,false);r.rotation.x=Math.PI/2;return{g,r}});
  G.let=[['A',CA,-1.02],['B',CB,1.02]].map(([ch,c,x])=>{const m=letter(ch,c);m.position.set(x,2.2,-1.75);m.scale.setScalar(.76);m.rotation.y=x<0?.16:-.16;SC.add(m);return m});
  const bg=new T3.SphereGeometry(.045,14,10);G.bulb=[];[-1.02,1.02].forEach((x,j)=>{for(let k=0;k<20;k++){const a=k/20*Math.PI*2,m=mesh(bg,glow('#FFE2A0',2),[x+Math.cos(a)*.84,2.77+Math.sin(a)*.84,-1.72],SC,false);G.bulb.push({m,k,j})}});
  // people
  A=toy({skin:'#C98A5E',shirtMap:floral('#FF5A3C','#FFF3DC','#1F8A6A'),pants:'#F3E3C2',hair:'#2A1712',style:'short'});A.g.position.set(-.98,.64,-.5);
  B=toy({skin:'#E0A678',shirtMap:floral('#1E7FE0','#FFFFFF','#FFC93A'),pants:'#FFE9B8',hair:'#3A1C14',style:'bob'});B.g.position.set(.98,.64,-.5);
  U=toy({skin:'#D69C6E',shirt:LIME,pants:'#2B2F4A',hair:'#1B1420',style:'curly'});U.g.position.set(0,.22,1.05);SC.add(A.g,B.g,U.g);
  // holiday props: sunglasses, straw hat, suitcases, flower garland
  {const sg=new T3.Group();for(const s of [-1,1]){const l=mesh(new T3.SphereGeometry(.13,28,20),new T3.MeshPhysicalMaterial({color:'#1A0F2A',roughness:.05,clearcoat:1}),[s*.16,0,0],sg);l.scale.set(1,.8,.3)}const br=mesh(new T3.CapsuleGeometry(.02,.1,4,8),vinyl('#FFD23A'),[0,.03,.01],sg);br.rotation.z=Math.PI/2;sg.position.set(0,.72,.36);sg.rotation.x=-.75;A.hd.add(sg);G.sg=sg}
  {const h=new T3.Group(),m=cloth('#F2C66E',{map:canvasTex(256,256,(x)=>{x.fillStyle='#F6D084';x.fillRect(0,0,256,256);for(let i=0;i<32;i++){x.fillStyle=i%2?'#E0AE55':'#FFE0A0';x.fillRect(0,i*8,256,3);x.fillRect(i*8,0,2,256)}})});const b=mesh(new T3.TorusGeometry(.47,.17,16,60),m,[0,0,0],h);b.rotation.x=Math.PI/2;b.scale.set(1.05,1.05,.18);const c=mesh(new T3.SphereGeometry(.36,40,20,0,6.3,0,1.6),m,[0,0,0],h);c.scale.y=.95;const r=mesh(new T3.CylinderGeometry(.372,.378,.09,48,1,true),vinyl('#FF4F7A'),[0,.06,0],h);h.position.set(0,.6,-.09);h.rotation.x=-.3;B.hd.add(h)}
  const lei=t=>{const cs=['#FF5E8A','#FFD23A','#FFFFFF','#FF9A3C'];for(let k=0;k<16;k++){const a=k/16*Math.PI*2,m=mesh(new T3.IcosahedronGeometry(.062,1),cloth(cs[k%4]),[Math.sin(a)*.235,.83-.1*Math.max(0,Math.cos(a))-(Math.cos(a)>0?.07*Math.cos(a):0),Math.cos(a)*.24+.03],t.hip)}};lei(A);
  G.case=[[-.98,CA,-.52],[.98,'#FFC93A',.52]].map(([x,c,o])=>{const g=new T3.Group();g.position.set(x+o*.96,.22,.12);mesh(new T3.RoundedBoxGeometry(.5,.62,.24,6,.07),vinyl(c),[0,.4,0],g);for(let k=-1;k<=1;k++)mesh(new T3.RoundedBoxGeometry(.03,.56,.26,3,.012),vinyl(col(c).offsetHSL(0,0,-.1)),[k*.14,.4,0],g);const hn=mesh(new T3.TorusGeometry(.09,.02,10,24,Math.PI),vinyl('#2A2030'),[0,.7,0],g);for(const s of [-1,1])mesh(new T3.SphereGeometry(.05,14,10),vinyl('#1A1420'),[s*.17,.05,0],g);
    const st=mesh(new T3.PlaneGeometry(.26,.17),new T3.MeshStandardMaterial({map:canvasTex(256,168,(q)=>{q.fillStyle='#FFF8EA';q.fillRect(0,0,256,168);q.fillStyle='#FF6B45';q.beginPath();q.arc(128,74,46,0,7);q.fill();q.fillStyle='#1E9A8A';q.fillRect(0,92,256,76);q.fillStyle='#FFF';q.font='60px ArchBlack';q.textAlign='center';q.fillText('BALI',128,150)}),roughness:.7}),[.02,.46,.136],g,false);st.rotation.z=-.12;SC.add(g);return g});
  // lights
  const spot=(c,i,x,y,z,ang,sh)=>{const l=new T3.SpotLight(c,i,0,ang,.55,1.4);l.position.set(x,y,z);l.castShadow=sh;if(sh){l.shadow.mapSize.set(1536,1536);l.shadow.bias=-.0004;l.shadow.normalBias=.025;l.shadow.radius=5;l.shadow.camera.near=2;l.shadow.camera.far=14}SC.add(l,l.target);return l};
  G.key=spot('#FFE6C2',95,1.2,6.2,5.6,.5,true);G.key.target.position.set(0,.9,0);
  G.sa=spot('#FFD9B8',0,-1.9,6.4,2.4,.2,true);G.sa.target.position.set(-.98,1.1,-.5);G.sb=spot('#D8EDFF',0,1.9,6.4,2.4,.2,true);G.sb.target.position.set(.98,1.1,-.5);
  G.rl=spot('#FF5A8A',70,-4.2,3.4,-2.6,.6,false);G.rl.target.position.set(0,1,0);G.rr=spot('#4A9AFF',70,4.2,3.4,-2.6,.6,false);G.rr.target.position.set(0,1,0);
  G.hem=new T3.HemisphereLight('#8A6AD0','#2A1030',.75);SC.add(G.hem);G.fill=new T3.DirectionalLight('#FFE8D8',.7);SC.add(G.fill);G.red=new T3.PointLight('#FF2A3A',0,6);G.red.position.set(-.9,2.4,1.4);SC.add(G.red);
  G.bm=[beam('#FFC9A0',6.6,.78),beam('#A8D4FF',6.6,.78)];aim(G.bm[0],V(-1.9,6.4,1.4),V(-.98,.2,-.5));aim(G.bm[1],V(1.9,6.4,1.4),V(.98,.2,-.5));SC.add(...G.bm);
  // floating dust + party bits
  G.dust=[];const dm=new T3.MeshBasicMaterial({color:'#FFE9C0',transparent:true,opacity:.32});for(let k=0;k<70;k++){const m=new T3.Mesh(new T3.SphereGeometry(.007+.009*hash(k),6,5),dm);SC.add(m);G.dust.push(m)}
  G.conf=[];const cc=['#FF6B45','#FFC93A','#3FB2FF',LIME,'#FF5E8A','#FFFFFF'];for(let k=0;k<90;k++){const m=mesh(new T3.PlaneGeometry(.07,.1),new T3.MeshStandardMaterial({color:cc[k%6],side:T3.DoubleSide,roughness:.5}),null,SC,false);m.visible=false;G.conf.push(m)}
  // bubbles
  const bub=(k,l,o,x,y,z)=>{const b=bubble(l,o);b.position.set(x,y,z);SC.add(b);return G[k]=b};
  bub('bA',['Eh, aku kemarin','ke Bali!'],{w:1.3,fs:165,tail:-1},-.62,2.06,.0);
  bub('bB1',['Liburanmu','gimana? Seru?'],{w:1.24,fs:180,tail:1},.42,2.08,0);bub('bB2',['Aku kemarin','ke Bali!'],{w:1.3,fs:205,tail:1,bg:'#FFC93A'},.3,2.14,.1);
  bub('bU',['Ser—'],{w:.56,fs:420,tail:-1,bg:LIME},.1,1.42,.7);
}
const CK=[ // [t, px,py,pz, tx,ty,tz, fov, dur]
  [0,.35,1.75,9.5,0,1.86,0,32],[3.9,-.25,1.55,8.6,0,1.84,0,32,3.9],
  [s1+.12,.25,1.5,6.7,-.52,1.55,-.3,33,.5],[6.7,.55,1.4,6.2,-.5,1.56,-.3,33,1.8],
  [s2+.16,-.2,1.5,6.7,.55,1.55,-.2,33,.52],[9.6,-.65,1.4,6.1,.5,1.55,-.1,33,2.2],[10.12,-.1,1.15,5.9,.52,1.62,0,34,.3],[11.4,.05,1.1,5.6,.52,1.63,0,34,1.2],
  [12.35,.0,1.7,9.1,0,1.86,0,32,.7],[13.3,.0,1.65,8.7,0,1.86,0,32,.9],[14.0,-.3,1.35,6.1,-.7,1.86,-.4,32,.7],[16.4,-.5,1.25,5.4,-.8,1.8,-.4,32,2.3]];
function cam3(t){let k=0;while(k<CK.length-1&&t>=CK[k+1][0]-0)k++;const a=CK[k],b=CK[Math.min(k+1,CK.length-1)],o=[];const d=b[8]||1,p=(d>1?ease.io3:ease.io5)(sat((t-(b[0]-d))/d));for(let i=1;i<8;i++)o.push(lerp_(a[i],b[i],b===a?0:p));
  const h=(s,m)=>(fbm(t*.5,s)-.5)*m;CAM.position.set(o[0]+h(1,.16),o[1]+h(2,.12),o[2]);CAM.lookAt(o[3]+h(3,.06),o[4]+h(4,.06),o[5]);CAM.rotateZ(h(5,.02));CAM.fov=o[6];CAM.updateProjectionMatrix()}
const pop3=(o,t,a,b=1e9,s=1,wob=0)=>{const on=t>=a&&t<b;o.visible=on;if(on){const p=spring(t-a,17,.42)*(1-ease.i3((t-b+.14)/.14));o.scale.setScalar(Math.max(.001,p*s));o.quaternion.copy(CAM.quaternion);o.rotateZ(wob+Math.sin(t*3)*.012+(1-p)*.25)}};
const blink=(t,s)=>{const m=2.6+s*.4,u=(((t+s*1.7)%m)+m)%m;return u<.13?Math.sin(u/.13*Math.PI):0};
const hop=(t,a,d,h)=>{const u=(t-a)/d;return u>0&&u<1?Math.sin(Math.PI*u)*h:0};
function squash(o,v,y0){o.hip.scale.set(1-v*.45,1+v,1-v*.45)}
function stageBase(){SC.add(A.g,B.g,U.g);for(const o of [A,B,U]){o.g.visible=true;o.g.scale.setScalar(1);o.g.rotation.set(0,0,0);o.hip.rotation.set(0,0,0)}A.g.position.set(-.98,.64,-.5);B.g.position.set(.98,.64,-.5);G.case.forEach(c=>{c.visible=true});[G.bA,G.bB1,G.bB2,G.bU,...(G.extra||[])].forEach(o=>{o.visible=false});G.let.forEach((m,k)=>{m.position.set(k?1.02:-1.02,2.2,-1.75);m.scale.setScalar(.76)});G.conf.forEach(m=>{m.visible=false})}
function render3(t,tail=null){
  stageBase();cam3(t);if(tail)tail.cam();const e=env(t),onA=t>=s1-.1&&t<s2-.12,onB=t>=s2-.12&&t<11.75,late=t>=11.75;
  // ---- A: bursts out with it
  {const ta=t>=5.15&&t<6.75,y=hop(t,5.1,.42,.34)+hop(t,5.56,.3,.12)+(t<s1?Math.abs(Math.sin(t*4.2))*.035:0),l=ta?sat((t-5.12)/.12):0;A.g.position.y=.64+y;const ld=Math.exp(-(((t-5.55)/.07)**2));squash(A,y*.3-ld*.16+Math.sin(t*4.2)*.008);
    const sh=late?ease.o3((t-12.9)/.4):0;A.g.rotation.y=.12+.25*l+Math.sin(t*1.3)*.05-.2*sh;A.hd.rotation.set(-.12*l+.06*Math.sin(t*2.1)+.12*sh,.12*Math.sin(t*1.1)+.2*sh,(ta?Math.sin(t*13)*.06:.04*Math.sin(t*1.7)));
    const w=t<s1-.2?1:0;A.hand(0,lerp_(-.4,-.66,l),lerp_(lerp_(.42,1.32,w),1.42,l)+(w||l?Math.sin(t*13)*.06:0),.16,.14);A.hand(1,lerp_(lerp_(.4,.3,sh),.66,l),lerp_(lerp_(.42,.98,sh),1.4,l)+(l?Math.cos(t*14)*.06:0),lerp_(.12,.38,sh),.14);
    A.face({open:ta?.25+e*.85:(t<s1?.52:0),look:[late?.8*Math.sin(t*2.2):onB?1:.3,late?.2:0],lid:Math.max(blink(t,0),.12),brow:l+.3+sh*.8,ang:sh?-.35:.12,smile:sh>.5?-1:1})}
  // ---- B: leans in sweetly, then can't hold it any longer
  {const q=t>=7.5&&t<9.55,go=t>=10.05&&t<11.5,l1=ease.io3((t-7.3)/.35)*(1-ease.io3((t-9.55)/.3)),l2=go?1:0,l=sat((t-10.0)/.12)*(1-ease.io3((t-11.7)/.4));const hold=ease.io3((t-8.9)/.6)*(t<10.05?1:0);
    const y=hop(t,10.0,.4,.36)+hop(t,10.44,.3,.13)+(t<s1?Math.abs(Math.sin(t*4.2+1.2))*.035:0);B.g.position.y=.64+y;squash(B,y*.3-.07*hold-Math.exp(-(((t-10.43)/.07)**2))*.16+hold*Math.sin(t*46)*.012);
    B.g.rotation.y=-.12-.38*l1-.12*l;B.hip.rotation.x=.16*l1;B.hd.rotation.set(.1*l1-.14*l+.05*Math.sin(t*2),-.12*l1,.2*l1*Math.sign(1)+(go?Math.sin(t*13)*.06:.04*Math.sin(t*1.5)));
    const w=t<s1-.2?1:0;B.hand(0,lerp_(lerp_(-.4,-.14,l1),-.66,l),lerp_(lerp_(.42,.76,l1),1.42,l)+(l?Math.sin(t*14)*.06:0),lerp_(.12,.36,l1),.14);B.hand(1,lerp_(lerp_(.4,.14,l1),.66,l),lerp_(lerp_(lerp_(.42,1.32,w),.76,l1),1.42,l)+(w||l?Math.cos(t*13)*.06:0),lerp_(.12,.36,l1),.14);
    B.face({open:q?.12+e*.6:go?.25+e*.85:(t<s1?.52:0),look:[onA?-1:l1?-.7:late?-.7:0,l1?-.35:0],lid:Math.max(blink(t,1),hold?0:.1),brow:l1*.9+l*1.1+hold+.3,ang:l1?-.25:.1,smile:1})}
  // ---- you: about to answer, never get to
  {const a=onA?ease.o3((t-5.1)/.14):0,b=onB?1:0,rd=ease.io3((t-9.0)/.35)*(t<10.05?1:0),cut=t>=10.05&&t<13?ease.o3((t-10.05)/.12):0;
    const face=t<s1-.05?Math.PI:onA?Math.PI+.62:onB?Math.PI-.62:0;const spun=late?lerp_(Math.PI-.62,0,ease.io5((t-11.8)/.6)):lerp_(t<s2-.12?Math.PI:Math.PI+.62,face,ease.io5((t-(onA?s1-.1:s2-.12))/.45));
    U.g.rotation.y=t<s1-.1?Math.PI*0+Math.sin(t*1.4)*.12:onA?lerp_(0,-2.35,ease.io5((t-s1+.1)/.4)):onB?lerp_(-2.35,2.2,ease.io5((t-s2+.12)/.5)):lerp_(2.2,0,ease.io5((t-11.8)/.6));
    U.g.position.set(onA?.1:onB?lerp_(.1,-.08,ease.io3((t-s2+.12)/.5)):t<s1?0:lerp_(-.08,0,ease.io3((t-11.8)/.6))+.32*ease.io3((t-13.3)/.6),.22,onA||onB?.45:1.05);
    U.hip.rotation.x=-.2*Math.max(a*(t<6.8?1:0),cut*(t<11.7?1:0));squash(U,-.05*cut+rd*.04+Math.sin(t*3)*.008);U.hd.rotation.set(-.08,(t<s1||late)?Math.sin(t*1.9)*.28:0,late?Math.sin(t*2.2)*.1:0);
    U.hand(0,-.42,.42+(cut?.2:0),.1);const sh=late?ease.o3((t-12.2)/.4):0;U.hand(1,lerp_(.42,.36,rd),lerp_(.42,1.02,Math.max(rd,sh)),lerp_(.1,.3,Math.max(rd,sh)));
    U.face({open:rd*.4,look:[(t<s1||late)?Math.sin(t*1.9):0,.35],lid:Math.max(blink(t,2),late?.25:0),brow:.4+cut,ang:late?.3:-.2,smile:late?-1:1})}
  // bubbles
  pop3(G.bA,t,5.12,s2-.1,1,.05);pop3(G.bB1,t,7.62,10.0,1,-.05);pop3(G.bU,t,9.62,10.16,1,.08);pop3(G.bB2,t,10.08,11.8,.9,-.05);
  G.bA.position.y=2.1+hop(t,5.1,.42,.1);G.bB2.position.y=2.1+hop(t,10.0,.4,.1);
  if(t>10.0&&t<10.2)G.bU.rotateZ((t-10)*9);
  // suitcases jump with their owners
  G.case.forEach((c,k)=>{const a=k?10.02:5.12;c.position.y=.22+hop(t,a+.03,.36,.24);c.rotation.z=Math.sin((t-a)*24)*.14*Math.exp(-(t-a)/.25)*(t>a?1:0);c.rotation.y=k?-.35:.35});
  // confetti from whoever just bragged
  G.conf.forEach((m,k)=>{const j=k%2,a=j?10.08:5.15,u=t-a,r=mulberry(k*17+3),ang=r()*6.28,v=1.2+r()*1.9;const on=u>0&&u<2.4;m.visible=on;if(on){const dg=1-Math.exp(-u*2.2);m.position.set((j?.98:-.98)+Math.cos(ang)*v*dg*.8,1.5+(2.3+r()*1.4)*dg*.75-1.15*u*u*.55-.25*u,-.3+Math.sin(ang)*v*dg*.8);m.rotation.set(u*(4+r()*7),u*(3+r()*6),k);if(m.position.y<.25)m.visible=false}});
  // ---- light does the pointing
  const intro=1-ease.io3((t-s1+.3)/.3),fa=onA?ease.o3((t-s1+.05)/.12):0,fb=onB?ease.o3((t-s2+.07)/.12):0,back=late?ease.io3((t-11.8)/.4):0,sus=late?ease.io3((t-13.3)/.35):0,fl=late&&t<14.1&&t>13.25?(hash(Math.floor(t*22))>.4?1:.25):1;
  const full=Math.max(intro,back*(1-.75*sus));G.key.intensity=lerp_(34,92,full);G.hem.intensity=lerp_(.62,.8,full);SC.environmentIntensity=lerp_(.36,.45,full);
  G.sa.intensity=120*Math.max(fa,sus*fl,.16*full);G.sb.intensity=120*Math.max(fb,.16*full);G.sa.castShadow=fa>0||sus>0;G.sb.castShadow=fb>0;G.key.castShadow=full>.2;
  G.bm[0].material.uniforms.a.value=.75*Math.max(fa,sus*fl,.35*full);G.bm[1].material.uniforms.a.value=.75*Math.max(fb,.35*full);
  G.red.intensity=sus*fl*6;
  G.fill.position.copy(CAM.position);G.fill.intensity=lerp_(1.0,.75,full);
  const la=Math.max(full*.8,fa,sus*fl),lb=Math.max(full*.8*(1-sus),fb);[la,lb].forEach((v,k)=>{G.let[k].material.emissiveIntensity=.08+.7*v;G.pod[k].r.material.emissiveIntensity=.3+3*v;G.let[k].position.y=2.2+Math.sin(t*1.6+k)*.025});
  G.bulb.forEach(({m,k,j})=>{m.material.emissiveIntensity=(j?lb:la)*((k+Math.floor(t*9)+900)%3?.9:4)+.12});
  G.dust.forEach((m,k)=>{const r=mulberry(k*13+5);m.position.set((r()-.5)*5+Math.sin(t*.4+k)*.12,((r()*4.5+t*(.05+r()*.08))%4.5),(r()-.62)*4)});
  if(tail)tail.pose();
  shoot(SC);
}
function shoot(S){
  R3.render(S,CAM);
  const b=I('bloom').getContext('2d');b.globalCompositeOperation='copy';b.filter='brightness(.72) contrast(2.6) saturate(1.5) blur(10px)';b.drawImage(R3.domElement,0,0,270,480);
}
INCLUDE_SCENES
function build(){
  makeGrain();build3();buildSets();
  const c=document.createElement('div');c.innerHTML=capBlock('qCap',[words('Mana yang lebih'),mark('nyebelin?')],'left:70px;top:250px;font-size:96px;z-index:20;text-shadow:0 4px 26px rgba(14,4,34,.95),0 0 60px rgba(14,4,34,.8)','cap light')+capBlock('c3',[words('Pasti A...'),mark('ya kan?')],'left:70px;top:250px;font-size:96px;z-index:20;text-shadow:0 4px 26px rgba(14,4,34,.95),0 0 60px rgba(14,4,34,.8);display:none','cap light');c.innerHTML+=capsHTML();[...c.children].forEach(e=>stage.appendChild(e));const fl=document.createElement('div');fl.id='flash';fl.style.cssText='position:absolute;inset:0;z-index:15;pointer-events:none;mix-blend-mode:screen;opacity:0';stage.appendChild(fl);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);g.style.opacity=.1;
  const v=document.createElement('div');v.id='vig';v.style.background='radial-gradient(ellipse 90% 80% at 50% 52%,rgba(0,0,0,0) 55%,rgba(6,2,20,.55) 100%)';stage.appendChild(v);
  const bg=document.createElement('div');bg.innerHTML=logoBadge('bugLogo',884,236,74);stage.appendChild(bg.firstElementChild);I('bugLogo').style.zIndex=800;
}
async function renderFrame(t){
  PEND=[];const cover=t<0;if(cover)t=1.2;I('bugLogo').style.display=cover?'none':'';
  if(t<s4-.1)render3(t);else renderRest(t);
  {const q=I('qCap'),a=DUR-.55,z=t>a;q.style.display=t<4.75||z?'':'none';reveal(q,t,z?a:-2,.04,.3);hlp(q,z?ease.o3((t-a-.18)/.3):1);q.style.opacity=z?1:1-ease.io3((t-4.45)/.25)}caps(t);flash(t);
  const c=I('c3');c.style.display=t>=12.0&&t<s4-.05?'':'none';if(t>=12){reveal(c,t,12.05,.05,.4);hlp(c,ease.o3((t-13.0)/.32))}
  $('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);
  renderSubs(cover?-1:t,cover);await Promise.all(PEND);
}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','600 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;await loadImgs();build();initSubs();await renderFrame(0);return true})();
