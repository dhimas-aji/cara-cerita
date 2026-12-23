// Ep 13 "Mau gaji berapa?" hook, real 3D interview room
const L=TL.L.map(([a,b])=>({a,b})),[s0,s1,s2,s3,s4]=L.map(l=>l.a);const DUR=window.CLIP_END||L[L.length-1].b+.1;
const CA='#FF6B45',CB='#3FB2FF',RED='#FF3B30';const env=t=>{const k=t*30,i=Math.floor(k);return lerp_(TL.ENV[i]||0,TL.ENV[i+1]||0,k-i)};
window.SUB_CFG={hideLines:[1,2,7],y:()=>1560};
// beats
const GRAB=s3+3.25,BACK=s4-.05,MORE=s4+1.75,DROP=s4+4.05,LOSE=s4+5.75;
let R3,SC,CAM,HR,U,G={};
const label=(w,h,cw,draw)=>{const ch=Math.round(cw*h/w);return new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({map:canvasTex(cw,ch,draw),transparent:true,toneMapped:false}))};
const txt=(x,s,px,py,fs,c,f='800')=>{x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';x.font=f==='B'?`${fs}px ArchBlack`:`${f} ${fs}px Arch`;x.fillText(s,px,py)};
const box=(w,h,d,r,m,p,par,sh=true)=>mesh(new T3.RoundedBoxGeometry(w,h,d,6,r),m,p,par,sh);
function num(n,c,s=1){const g=new T3.Group();box(.46,.62,.2,.07,vinyl('#FFF6E4',{roughness:.35}),[0,0,0],g);const l=label(.44,.6,440,(x,w,h)=>txt(x,n,w/2,h/2+18,430,c,'B'));l.position.z=.106;g.add(l);g.scale.setScalar(s);return g}
function board(ch,c,nums,x){const g=new T3.Group();g.position.set(x,3.6,-.75);SC.add(g);const b=new T3.Group();b.position.y=-1.0;g.add(b);
  box(1.36,1.16,.16,.12,vinyl(col(c).offsetHSL(0,.02,-.03)),[0,0,0],b);box(1.24,1.04,.1,.08,vinyl(col(c).offsetHSL(0,0,-.14)),[0,0,.05],b);
  for(const s of [-1,1]){mesh(new T3.CylinderGeometry(.011,.011,3,8),vinyl('#F3E3C2'),[s*.5,2.05,0],b);mesh(new T3.TorusGeometry(.045,.014,8,20),vinyl('#FFD27A',{metalness:.6}),[s*.5,.6,0],b)}
  const bd=mesh(new T3.CylinderGeometry(.19,.19,.12,40),vinyl('#FFF6E4'),[-.62,.52,.12],b);bd.rotation.x=Math.PI/2;const q=label(.34,.34,300,(k,w,h)=>txt(k,ch,w/2,h/2+10,240,c,'B'));q.position.set(-.62,.52,.185);b.add(q);
  const j=label(1.1,.26,900,(k,w,h)=>txt(k,'JUTA',w/2,h/2+8,190,'#FFF6E4','B'));j.position.set(0,-.36,.112);b.add(j);
  const N=nums.map(([n,px])=>{const o=num(n,c);o.position.set(px,.12,.2);b.add(o);o.x0=px;return o});
  if(nums.length>1){const d=box(.16,.07,.12,.03,vinyl('#FFF6E4'),[0,.12,.2],b)}
  return{g,b,N}}
function build3(){
  const cv=document.createElement('canvas');cv.id='gl';cv.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:1';stage.appendChild(cv);
  const bl=document.createElement('canvas');bl.id='bloom';bl.width=270;bl.height=480;bl.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:2;mix-blend-mode:screen;opacity:.34';stage.appendChild(bl);
  R3=new T3.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});R3.setPixelRatio(1);R3.setSize(W,H,false);R3.shadowMap.enabled=true;R3.shadowMap.type=T3.PCFSoftShadowMap;R3.toneMapping=T3.NeutralToneMapping;R3.toneMappingExposure=.95;
  SC=new T3.Scene();SC.background=col('#0E2A33');CAM=new T3.PerspectiveCamera(32,W/H,.1,60);
  const es=new T3.Scene();es.background=col('#22313A');[[0,6,2,7,3,'#FFF4E0',9],[-7,2,3,2,6,'#FFC08A',6],[7,2,3,2,6,'#7AC8FF',5],[0,-5,0,12,12,'#4A3A30',1]].forEach(([x,y,z,w,h,c,k])=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({color:col(c).multiplyScalar(k),side:T3.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)});
  SC.environment=new T3.PMREMGenerator(R3).fromScene(es,.03).texture;
  // room: panelled wall, carpet, evening window with blinds
  mesh(new T3.PlaneGeometry(16,10),cloth('#1F6F72',{roughness:.9}),[0,4,-2.2],SC,false);for(let k=-9;k<=9;k++)box(.05,2.0,.05,.02,vinyl('#17585B'),[k*.62,1.0,-2.17],SC);box(16,.09,.1,.03,vinyl('#F2E2C4'),[0,2.03,-2.15],SC);
  mesh(new T3.PlaneGeometry(16,12),cloth('#B5542F',{roughness:1}),[0,0,1],SC,false).rotation.x=-Math.PI/2;const rug=mesh(new T3.CylinderGeometry(2.3,2.3,.03,80),cloth('#F0C77E'),[0,.015,.7],SC);rug.scale.z=.8;
  // desk
  const d=new T3.Group();d.position.set(0,0,-.1);SC.add(d);G.desk=d;box(2.7,.12,.95,.05,vinyl('#F3DDB4',{roughness:.3}),[0,.92,0],d);box(2.5,.84,.7,.06,vinyl('#8A4B2C'),[0,.44,-.02],d);for(const s of [-1,0,1])box(.72,.6,.04,.05,vinyl('#9C5836'),[s*.8,.44,.34],d);
  const np=new T3.Group();np.position.set(.1,1.09,.34);np.rotation.x=-.2;d.add(np);box(.62,.22,.07,.03,vinyl('#1A1A24'),[0,0,0],np);const nl=label(.56,.18,560,(x,w,h)=>txt(x,'HRD',w/2,h/2+8,150,LIME,'B'));nl.position.z=.037;np.add(nl);
  {const lp=new T3.Group();lp.position.set(-.86,.98,.05);lp.rotation.y=.35;d.add(lp);box(.6,.035,.4,.015,vinyl('#CDD3DA',{metalness:.4}),[0,.02,0],lp);const s=box(.6,.4,.03,.02,vinyl('#CDD3DA',{metalness:.4}),[0,.22,.22],lp);s.rotation.x=.22;const ap=label(.12,.12,120,(x)=>{x.fillStyle='#8A94A0';x.beginPath();x.arc(60,60,40,0,7);x.fill()});ap.position.set(0,.22,.24);ap.rotation.x=.22;lp.add(ap)}
  mesh(new T3.CylinderGeometry(.085,.07,.17,30),vinyl('#FF5E8A'),[.98,1.07,.16],d);mesh(new T3.TorusGeometry(.05,.015,8,20),vinyl('#FF5E8A'),[1.08,1.07,.16],d);
  {const p=new T3.Group();p.position.set(-1.62,0,-1.5);SC.add(p);mesh(new T3.CylinderGeometry(.3,.22,.5,32),vinyl('#F2E2C4'),[0,.25,0],p);for(let k=0;k<11;k++){const l=mesh(new T3.SphereGeometry(.22,18,12),vinyl('#2FA36B'),[Math.sin(k*2.4)*.26,.8+k*.1,Math.cos(k*2.4)*.2],p);l.scale.set(.5,1.6,.2);l.rotation.set(.3*Math.cos(k),k*2.4,.45*Math.sin(k*2.4))}}
  // people
  HR=toy({skin:'#E0A678',shirt:'#2A3566',pants:'#2A3566',hair:'#2A1610',style:'bob'});HR.g.position.set(0,.38,-.95);SC.add(HR.g);
  for(const s of [-1,1]){const l=box(.1,.26,.03,.012,cloth('#FFFFFF'),[s*.075,.8,.215],HR.hip);l.rotation.set(-.42,0,s*.42)}
  {const r=mesh(new T3.TorusGeometry(.19,.012,8,40),vinyl(LIME),[0,.77,.11],HR.hip,false);r.rotation.x=1.02;r.scale.set(1,1.35,1);const c=box(.17,.22,.02,.015,vinyl('#FFF6E4'),[0,.55,.36],HR.hip);c.rotation.x=-.12;const q=label(.15,.08,150,(x,w,h)=>txt(x,'HRD',w/2,h/2+4,62,'#1A1A24','B'));q.position.set(0,.53,.375);q.rotation.x=-.12;HR.hip.add(q)}
  for(const s of [-1,1]){const r=mesh(new T3.TorusGeometry(.118,.013,10,36),vinyl('#1A1A24',{roughness:.2}),[s*.16,.36,.415],HR.hd,false);r.rotation.y=s*.3}const br=mesh(new T3.CapsuleGeometry(.011,.06,4,8),vinyl('#1A1A24'),[0,.38,.45],HR.hd,false);br.rotation.z=Math.PI/2;
  U=toy({skin:'#D69C6E',shirt:LIME,pants:'#2B2F4A',hair:'#1B1420',style:'curly'});SC.add(U.g);
  // chair behind you
  G.ch=new T3.Group();SC.add(G.ch);box(.72,.09,.6,.04,vinyl('#3A2A5A'),[0,.24,0],G.ch);for(const x of [-.28,.28])for(const z of [-.22,.22])mesh(new T3.CylinderGeometry(.03,.025,.24,12),vinyl('#1A1424'),[x,.12,z],G.ch);
  // boards
  G.A=board('A',CA,[['7',0]],-.76);G.B=board('B','#1E8FE0',[['7',-.33],['8',.33]],.76);
  G.C=new T3.Group();SC.add(G.C);box(1.5,1.3,.2,.14,vinyl('#C9241C'),[0,0,0],G.C);box(1.36,1.16,.12,.1,vinyl('#8E1512'),[0,0,.06],G.C);const cq=label(1.2,1.1,900,(x,w,h)=>txt(x,'?',w/2,h/2+40,820,'#FFF6E4','B'));cq.position.z=.125;G.C.add(cq);
  // coins + lost cash
  G.coin=[];const cm=new T3.MeshPhysicalMaterial({color:'#FFC22A',metalness:.75,roughness:.26,clearcoat:.6}),cg=new T3.CylinderGeometry(.085,.085,.026,32);for(let k=0;k<44;k++){const m=mesh(cg,cm,null,SC);G.coin.push(m)}
  const bt=canvasTex(512,256,(x)=>{x.fillStyle='#F06A5A';x.fillRect(0,0,512,256);x.strokeStyle='#FFE2D6';x.lineWidth=12;x.strokeRect(20,20,472,216);x.beginPath();x.arc(256,128,70,0,7);x.stroke();txt(x,'100',100,70,62,'#FFE2D6','B');txt(x,'Rp',256,132,78,'#FFE2D6','B');txt(x,'100',412,196,62,'#FFE2D6','B')});G.bill=[];for(let k=0;k<16;k++){const g=new T3.PlaneGeometry(.46,.23,10,1),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*9)*.035);g.computeVertexNormals();G.bill.push(mesh(g,new T3.MeshStandardMaterial({map:bt,side:T3.DoubleSide,roughness:.7}),null,SC))}
  // light: sunset through blinds (projected), cool rim, practical fill
  const gb=canvasTex(1024,1024,(x)=>{x.fillStyle='#3E3A40';x.fillRect(0,0,1024,1024);x.filter='blur(9px)';x.save();x.translate(512,512);x.rotate(-.16);for(let k=0;k<13;k++){x.fillStyle='#fff';x.fillRect(-460,-470+k*74,430,46);x.fillRect(30,-470+k*74,430,46)}x.restore()});
  const sp=(c,i,p,t,a,sh)=>{const l=new T3.SpotLight(c,i,0,a,.5,1.4);l.position.set(...p);l.target.position.set(...t);if(sh){l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.bias=-.0004;l.shadow.normalBias=.025;l.shadow.camera.near=1;l.shadow.camera.far=20}SC.add(l,l.target);return l};
  G.key=sp('#FFE0B0',110,[-3.2,5.6,6.2],[.1,1.2,-.4],.46,true);G.sun=sp('#FFB46A',150,[-6.5,4.6,3.2],[.4,1.6,-1.8],.5,true);G.sun.map=gb;
  G.sa=sp('#FFE2C8',0,[-1.2,6.2,3.2],[-.76,2.5,-.8],.17,false);G.sb=sp('#E2F2FF',0,[1.2,6.2,3.2],[.76,2.5,-.8],.17,false);G.rim=sp('#5AC8FF',80,[4.2,3.6,-1.6],[0,1.4,-.4],.7,false);
  G.hem=new T3.HemisphereLight('#CFE8F0','#7A4A30',.8);SC.add(G.hem);G.fill=new T3.DirectionalLight('#FFF0DE',.7);SC.add(G.fill);G.red=new T3.PointLight('#FF2A20',0,9);G.red.position.set(0,2.6,2.0);SC.add(G.red);
  G.dust=[];const dm=new T3.MeshBasicMaterial({color:'#FFE9C0',transparent:true,opacity:.35});for(let k=0;k<50;k++){const m=new T3.Mesh(new T3.SphereGeometry(.006+.008*hash(k),6,5),dm);SC.add(m);G.dust.push(m)}
}
const K=[ // t, pos, target, fov, move length
  [0,.5,2.05,8.6,0,2.0,-.4,34],[3.0,-.1,1.95,8.35,0,2.0,-.4,34,3.0],
  [s1+.2,-.2,2.0,5.0,-.66,2.42,-.7,34,.42],[s2-.2,-.4,1.95,4.75,-.68,2.42,-.7,34,1.3],
  [s2+.22,.15,2.0,5.0,.66,2.42,-.7,34,.42],[s3-.15,.45,1.95,4.7,.68,2.42,-.7,34,1.8],
  [s3+.42,-.35,1.65,7.4,.06,2.08,-.5,34,.55],[GRAB-.5,-.1,1.6,7.1,.08,2.1,-.5,34,2.1],[GRAB+.06,.25,1.6,7.3,.1,2.1,-.7,34,.34],[BACK-.05,.3,1.6,7.0,.1,2.1,-.7,34,1.2],
  [BACK+.6,-.5,2.0,7.9,0,2.05,-.4,34,.6],[MORE+.1,0,2.0,8.1,0,2.05,-.4,34,1.2],[DROP-.1,.35,2.05,7.9,0,2.05,-.4,34,2.0],
  [DROP+.35,.1,1.6,8.2,0,1.98,0,35,.3],[LOSE,-.08,1.55,7.8,0,1.98,.1,35,1.8],[LOSE+2,-.12,1.52,7.4,0,1.98,.1,35,1.6]];
function cam3(t){let k=0;while(k<K.length-1&&t>=K[k+1][0])k++;const a=K[k],b=K[Math.min(k+1,K.length-1)],d=b[8]||1,p=b===a?0:(d>1?ease.io3:ease.io5)(sat((t-(b[0]-d))/d)),o=[];for(let i=1;i<8;i++)o.push(lerp_(a[i],b[i],p));
  const h=(s,m)=>(fbm(t*.5,s)-.0)*m;const sh=(at,m)=>t>at?Math.exp(-(t-at)/.12)*m:0,q=sh(DROP+.16,.12)+sh(GRAB,.05);CAM.position.set(o[0]+h(1,.05)+Math.sin(t*70)*q,o[1]+h(2,.04)+Math.cos(t*83)*q,o[2]);CAM.lookAt(o[3]+h(3,.02),o[4]+h(4,.02),o[5]);CAM.rotateZ(h(5,.008)+Math.sin(t*61)*q*.12);CAM.fov=o[6];CAM.updateProjectionMatrix()}
const blink=(t,s)=>{const m=2.6+s*.4,u=(((t+s*1.7)%m)+m)%m;return u<.13?Math.sin(u/.13*Math.PI):0};
const hop=(t,a,d,h)=>{const u=(t-a)/d;return u>0&&u<1?Math.sin(Math.PI*u)*h:0},ramp=(t,a,d=.3)=>ease.io3((t-a)/d);
const squash=(o,v)=>o.hip.scale.set(1-v*.45,1+v,1-v*.45);
const swing=(t,a,k)=>t>a?Math.sin((t-a)*k)*Math.exp(-(t-a)/.55):0;
function scene(t){
  cam3(t);const e=env(t),onA=t>=s1-.1&&t<s2-.12,onB=t>=s2-.12&&t<s3-.1,q3=t>=s3-.1&&t<BACK,l4=t>=BACK;
  const grab=ramp(t,GRAB-.12,.14)*(1-ramp(t,BACK,.35)),more=ramp(t,MORE,.3)*(1-ramp(t,DROP-.1,.2)),dr=t>=DROP;
  // boards on strings
  G.A.b.rotation.z=.02*Math.sin(t*1.5)+swing(t,s1,11)*.07;G.B.b.rotation.z=.02*Math.sin(t*1.4+1)+swing(t,s2,11)*.06-swing(t,GRAB,12)*.2+grab*-.05;
  const up=dr?ease.o3((t-DROP)/.35):0;[G.A,G.B].forEach((o,k)=>{const lift=(k?onB:onA)?hop(t,k?s2:s1,.35,.1):0;o.g.position.y=3.6+lift+up*.12+Math.sin(t*1.3+k)*.012;o.b.scale.setScalar(1+(k?ramp(t,s2,.2)*(1-ramp(t,s3-.2,.3)):ramp(t,s1,.2)*(1-ramp(t,s2-.3,.3)))*.05)});
  const bump=(o,a)=>{const v=t>a&&t<a+.6?spring(t-a,20,.35):1;o.scale.setScalar(t>a&&t<a+.6?.7+.3*v:1)};bump(G.A.N[0],s1+.62);bump(G.B.N[0],s2+.62);bump(G.B.N[1],s2+1.2);
  const hrx=.26*ramp(t,GRAB-.25,.25)*(1-ramp(t,BACK,.4)),hj=hop(t,GRAB-.2,.5,.62)+hop(t,GRAB+.42,.26,.08);
  // the 7 gets snatched, then snaps back
  {const s=G.B.N[0];s.visible=grab<.02;G.hold=G.hold||(()=>{const n=num('7','#1E8FE0');SC.add(n);return n})();const n=G.hold;n.visible=grab>=.02;const from=V(.76-.33,2.72,-.5),hands=V(hrx-.56,1.93+hj+Math.sin(t*9)*.03,-.5),p=ramp(t,GRAB,.32);n.position.lerpVectors(from,hands,l4?1-ramp(t,BACK,.35):p);n.rotation.set(0,0,.12*Math.sin(t*9)*p);n.scale.setScalar(lerp_(1,.82,p));
    const m=G.B.N[1];m.rotation.z=-grab*.5+swing(t,GRAB+.1,13)*.3;m.position.y=.12-grab*.05}
  // HR
  {const lean=ramp(t,s0+.05,.4)*(1-ramp(t,s1-.2,.4)),pl=q3?ramp(t,s3+1.9,.3)*(1-ramp(t,GRAB-.1,.1)):0,j=hj,won=ramp(t,GRAB+.3,.2)*(1-ramp(t,BACK,.3)),sho=dr?ease.o3((t-DROP-.1)/.15):0;
    HR.g.position.set(hrx,.38+j,-.95);squash(HR,j*.25-pl*.08+Math.sin(t*3)*.007-Math.exp(-(((t-GRAB-.32)/.06)**2))*.14);HR.g.rotation.y=.1*Math.sin(t*.8);HR.hip.rotation.x=.14*lean-.1*sho;
    HR.hd.rotation.set(.05*Math.sin(t*2)-.12*pl-(onA||onB?.12:0)-more*.15,(onA?-.45:onB?.45:0)+(pl?.4*pl:0)+(more?Math.sin((t-MORE)*3)*.4:0),.05*Math.sin(t*1.6)+won*Math.sin(t*10)*.07);
    const point=t<s1-.1?1:0,reach=ramp(t,GRAB-.2,.12)*(1-ramp(t,GRAB+.12,.2));
    HR.hand(0,lerp_(lerp_(-.34,-.52,won),-.5,point*lean),lerp_(lerp_(.72,1.32+Math.sin(t*9)*.03,won),1.0+Math.sin(t*6)*.03,point*lean),lerp_(.34,.3,won),.12);HR.hand(1,lerp_(lerp_(lerp_(.34,.3,won),.42,pl),.32,reach),lerp_(lerp_(lerp_(.72,.86,won),1.15,pl),1.62,reach),lerp_(.34,.46,won),.12);
    HR.face({open:t<s1-.1?.12+e*.6:won?.62:sho?.55:0,look:[onA?-1:onB?1:q3&&t<GRAB?.8:more?Math.sin((t-MORE)*3):0,onA||onB||more?.8:q3&&t<GRAB?.7:-.35],lid:Math.max(blink(t,1),pl?.3:.06),brow:won*.8+lean*.4+sho,ang:pl?-.32:won?-.1:.08,smile:1})}
  // you, in the hot seat
  {const w=ramp(t,s3-.05,.35)*(1-ramp(t,BACK,.35)),face=ramp(t,s0+.9,.4)*(1-ramp(t,s1-.35,.3)),jp=dr?hop(t,DROP+.1,.4,.4):0,sho=dr?1:0,turn=Math.max(face,w*(t<GRAB-.2?1:1-ramp(t,GRAB-.2,.25)),dr?1:0);
    U.g.position.set(-.66-.16*sho*ease.o3((t-DROP)/.2),-.02+jp,1.2);U.g.rotation.y=lerp_(Math.PI-.35,.3,turn);G.ch.position.set(U.g.position.x,0,1.2);G.ch.rotation.y=U.g.rotation.y;squash(U,jp*.3+Math.sin(t*3+1)*.007);U.hip.rotation.x=0;
    U.hd.rotation.set(-.06,Math.sin(t*1.7)*.16+(more?Math.sin((t-MORE)*3)*.3:0),.05*Math.sin(t*1.9)-.08*w);
    const th=Math.max(face,w);U.hand(0,-.42,.42+sho*.62,.12+sho*.2);U.hand(1,lerp_(.42,.16,th),lerp_(.42,.94,th)+sho*(1-th)*.62,lerp_(.1,.42,th),.16);
    U.face({open:sho?.7:q3&&t<GRAB?.1+e*.4:0,look:[face?Math.sin(t*3):sho?.7:w?.5:0,sho?.6:.4],lid:Math.max(blink(t,2),w?.18:0),brow:.3+sho,ang:w?.3:-.1,smile:w||sho?-1:1})}
  // the third answer slams down
  {const a=t-DROP,p=ease.i3(a/.16);G.C.visible=a>0;if(a>0){const b=a>.16?Math.abs(Math.sin((a-.16)*11))*Math.exp(-(a-.16)/.16)*.2:0;G.C.position.set(.42,lerp_(4.8,.92,p)+b,1.0);G.C.rotation.set(-.05,-.14+Math.sin(t*1.2)*.05,.06+swing(t,DROP+.16,14)*.12);G.C.scale.setScalar(1+Math.max(0,Math.sin((t-LOSE)*9))*.02)}}
  // money: rains for one of them, drains away for the other
  G.coin.forEach((m,k)=>{const r=mulberry(k*11+2),u=t-MORE-r()*1.5,on=u>0&&u<1.5&&t<DROP+.1;m.visible=on;if(on){const s=k%2?1:-1;m.position.set(s*(.3+r()*1.0),4.5-3.0*u*u*1.1-r()*.2,-.15+r()*.7);if(m.position.y<.05)m.visible=false;m.rotation.set(u*(5+r()*6),r()*6,u*4)}});
  G.bill.forEach((m,k)=>{const r=mulberry(k*7+9),u=t-LOSE-.1-r()*.8,on=u>0;m.visible=on;if(on){const a=r()*6.28;m.position.set(.42+Math.cos(a)*(.2+u*(.5+r()*.6))+Math.sin(u*4+k)*.12,1.2+u*(1.0+r()*.9),1.3+Math.sin(a)*.4+u*.2);m.rotation.set(Math.sin(u*5+k)*.7,u*2+k,Math.cos(u*4)*.6);m.scale.setScalar(Math.min(1,u*5))}});
  // light tells you where to look
  const fa=onA?ramp(t,s1-.1,.15):0,fb=onB?ramp(t,s2-.12,.15):0,alt=more?(Math.floor((t-MORE)/.42)%2):-1,dk=Math.max(fa,fb,more)*.55+(dr?.5*ramp(t,DROP,.1):0);
  G.key.intensity=lerp_(115,45,sat(dk*1.6));G.sun.intensity=lerp_(170,80,sat(dk*1.6));G.hem.intensity=lerp_(.85,.55,sat(dk*1.6));SC.environmentIntensity=lerp_(.46,.32,sat(dk));G.sa.intensity=130*Math.max(fa,alt===0?more:0);G.sb.intensity=130*Math.max(fb,alt===1?more:0);G.red.intensity=dr?14*(.75+.25*Math.sin(t*9))*ramp(t,DROP+.1,.1):0;G.fill.position.copy(CAM.position);G.fill.intensity=.8;
  G.dust.forEach((m,k)=>{const r=mulberry(k*13+5);m.position.set((r()-.5)*5+Math.sin(t*.4+k)*.12,((r()*4.5+t*(.05+r()*.06))%4.5),(r()-.4)*4)});
  shoot(SC);
}
const CAPS=[['c1','Mau gaji','berapa?',-2,s1-.12,1.55],['c3','Pasti HRD','ambil yang 7',s3+1.75,BACK,GRAB+.05],['c4','Salah satunya','dapet lebih',MORE-.1,DROP-.05,MORE+.8],['c5','Satu lagi','bikin rugi',LOSE-1.2,TL.L[5][0]-.12,LOSE+.35]];
INCLUDE_SCENES
function build(){makeGrain();build3();buildMore();const c=document.createElement('div');c.innerHTML=CAPS.map(([id,a,b])=>capBlock(id,[words(a),mark(b)],'left:70px;top:246px;font-size:100px;z-index:20;text-shadow:0 4px 26px rgba(4,20,28,.95),0 0 60px rgba(4,20,28,.8)','cap light')).join('');while(c.firstChild)stage.appendChild(c.firstChild);
  const g=document.createElement('canvas');g.id='grain';g.width=960;g.height=540;stage.appendChild(g);g.style.opacity=.08;const fl=document.createElement('div');fl.id='flash';fl.style.cssText='position:absolute;inset:0;z-index:12;opacity:0;pointer-events:none';stage.appendChild(fl);const v=document.createElement('div');v.id='vig';v.style.background='radial-gradient(ellipse 90% 80% at 50% 52%,rgba(0,0,0,0) 55%,rgba(2,14,20,.5) 100%)';stage.appendChild(v);
  const b=document.createElement('div');b.innerHTML=logoBadge('bugLogo',884,236,74);stage.appendChild(b.firstElementChild);I('bugLogo').style.zIndex=800}
async function renderFrame(t){const cover=t<0;if(cover)t=2.4;whole(t);flash(t);for(const [id,,,a,b,h] of CAPS){const c=I(id),lp=id==='c1'&&t>DUR-.75,on=(t>=a&&t<b)||lp;c.style.display=on?'':'none';if(on){reveal(c,t,lp?DUR-.7:a,.05,.35);hlp(c,lp?0:ease.o3((t-h)/.3))}}
  I('bugLogo').style.display=cover?'none':'';$('#grain').getContext('2d').drawImage(GRAIN[Math.floor(t*12)%GRAIN.length],0,0);renderSubs(cover?-1:t,cover)}
window.DURATION=DUR;window.renderFrame=renderFrame;
window.ready=(async()=>{for(const f of ['800 20px Arch','900 20px Arch','20px ArchBlack','700 20px Hand','600 20px Int','800 20px Int'])await document.fonts.load(f,'Aa1');await document.fonts.ready;await loadImgs();build();initSubs();await renderFrame(0);return true})();
