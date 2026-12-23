// ===================== real 3D: vinyl toys on a lit stage =====================
const T3=THREE,V=(x,y,z)=>new T3.Vector3(x,y,z),col=c=>new T3.Color(c);
const vinyl=(c,o={})=>new T3.MeshPhysicalMaterial({color:c,roughness:.42,clearcoat:.55,clearcoatRoughness:.28,...o});
const cloth=(c,o={})=>new T3.MeshPhysicalMaterial({color:c,roughness:.85,sheen:.22,sheenRoughness:.5,sheenColor:col('#FFFFFF'),...o});
const glow=(c,k=2.2)=>new T3.MeshStandardMaterial({color:'#000',emissive:c,emissiveIntensity:k});
function mesh(g,m,p,parent,sh=true){const o=new T3.Mesh(g,m);if(p)o.position.set(...p);o.castShadow=sh;o.receiveShadow=true;parent&&parent.add(o);return o}
const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;t.anisotropy=8;return t};
// holiday shirt: hibiscus and leaves
const floral=(bg,fl,lf)=>canvasTex(1024,512,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);const R=mulberry(7);for(let i=0;i<44;i++){const px=(i%11)*98+R()*30,py=Math.floor(i/11)*132+((i%11)%2)*62+R()*14,r=22+R()*14;x.save();x.translate(px,py);x.rotate(R()*6);
  if(i%3===2){x.fillStyle=lf;for(let k=0;k<5;k++){x.beginPath();x.ellipse(0,-r,r*.26,r,k*.5-1,0,7);x.fill()}}else{x.fillStyle=fl;for(let k=0;k<5;k++){x.rotate(1.2566);x.beginPath();x.ellipse(0,-r*.6,r*.42,r*.58,0,0,7);x.fill()}x.fillStyle='#FFD84A';x.beginPath();x.arc(0,0,r*.24,0,7);x.fill()}x.restore()}});
function tube(mat,r,parent){const m=mesh(new T3.BufferGeometry(),mat,null,parent);m.setPts=(a,b,c)=>{m.geometry.dispose();m.geometry=new T3.TubeGeometry(new T3.QuadraticBezierCurve3(a,b,c),14,r,12,false)};return m}
function toy({skin,shirt,shirtMap,pants,shoe='#FFF6EA',hair,style,brow}){
  const g=new T3.Group(),hip=new T3.Group();g.add(hip);const S=vinyl(skin),C=cloth(shirtMap?'#FFFFFF':shirt,shirtMap?{map:shirtMap}:{}),P=cloth(pants),H=vinyl(hair,{roughness:.6,clearcoat:.25}),ink=new T3.MeshPhysicalMaterial({color:'#120D16',roughness:.12,clearcoat:1});
  // legs + shoes
  for(const s of [-1,1]){mesh(new T3.CapsuleGeometry(.105,.16,6,18),P,[s*.15,.2,0],g);const f=mesh(new T3.SphereGeometry(.14,24,18),vinyl(shoe),[s*.16,.075,.06],g);f.scale.set(.9,.6,1.35)}
  // body: smooth pear
  const pr=[[0,0],[.2,.0],[.3,.05],[.345,.16],[.335,.3],[.29,.44],[.215,.56],[.13,.63],[0,.65]].map(p=>new T3.Vector2(...p));const prof=new T3.SplineCurve(pr).getPoints(40).map(p=>new T3.Vector2(Math.max(0,p.x),p.y));
  const body=mesh(new T3.LatheGeometry(prof,48),C,[0,.27,0],hip);body.rotation.y=-.6;
  const belt=mesh(new T3.SphereGeometry(.337,40,20,0,6.3,1.75,1.4),P,[0,.44,0],hip);belt.scale.set(1.01,.72,1.01);
  // head
  const hd=new T3.Group();hd.position.set(0,.9,0);hip.add(hd);const skull=mesh(new T3.SphereGeometry(.42,56,40),S,[0,.33,0],hd);skull.scale.set(1.04,.95,.97);
  for(const s of [-1,1]){const e=mesh(new T3.SphereGeometry(.095,20,16),S,[s*.425,.3,0],hd);e.scale.set(.6,1,.8)}
  mesh(new T3.SphereGeometry(.052,20,16),vinyl(col(skin).offsetHSL(0,.06,-.05)),[0,.27,.415],hd);
  for(const s of [-1,1]){const k=mesh(new T3.CircleGeometry(.075,24),new T3.MeshBasicMaterial({color:'#FF6A5A',transparent:true,opacity:.28,depthWrite:false}),[s*.25,.2,.355],hd,false);k.rotation.set(-.12,s*.62,0);k.receiveShadow=false}
  const eyes=[-1,1].map(s=>{const e=new T3.Group();e.position.set(s*.158,.36,.365);e.rotation.y=s*.36;hd.add(e);const w=mesh(new T3.SphereGeometry(.082,24,18),vinyl('#FFFFFF',{roughness:.2}),[0,0,0],e,false);w.scale.set(.92,1.12,.45);const p=mesh(new T3.SphereGeometry(.05,20,16),ink,[0,0,.028],e,false);p.scale.set(1,1.15,.4);const hl=mesh(new T3.SphereGeometry(.014,10,8),new T3.MeshBasicMaterial({color:'#FFF'}),[.016,.026,.05],e,false);
    const lid=mesh(new T3.SphereGeometry(.09,24,12,0,6.3,0,1.6),S,[0,.0,-.004],e,false);lid.scale.set(.96,1.16,.54);return{e,p,hl,lid}});
  const brows=[-1,1].map(s=>{const b=mesh(new T3.CapsuleGeometry(.017,.1,4,10),vinyl(brow||hair),[s*.165,.52,.37],hd,false);b.rotation.z=Math.PI/2;return b});
  const mo=new T3.Group();mo.position.set(0,.135,.375);mo.rotation.x=.22;hd.add(mo);const mI=mesh(new T3.SphereGeometry(.1,28,20),new T3.MeshStandardMaterial({color:'#4A0F1C',roughness:.6}),[0,0,0],mo,false),mT=mesh(new T3.SphereGeometry(.06,20,14),vinyl('#FF6F7A'),[0,-.03,.012],mo,false),mW=mesh(new T3.CapsuleGeometry(.014,.1,4,10),new T3.MeshStandardMaterial({color:'#FFF'}),[0,.05,.03],mo,false);mW.rotation.z=Math.PI/2;
  const sm=mesh(new T3.TorusGeometry(.085,.013,10,28,2.3),ink,[0,.075,.012],mo,false);sm.rotation.z=Math.PI+.42;
  // hair
  if(style==='short'){const c=mesh(new T3.SphereGeometry(.445,48,30,0,6.3,0,1.32),H,[0,.345,-.035],hd);c.scale.set(1.04,.99,1);c.rotation.x=-.28;for(let k=0;k<5;k++){const q=mesh(new T3.SphereGeometry(.13,20,16),H,[-.24+k*.12,.66+.05*Math.sin(k*1.3),.2-Math.abs(k-2)*.035],hd);q.scale.set(1,.72,1.1);q.rotation.z=.3}}
  if(style==='bob'){const c=mesh(new T3.SphereGeometry(.46,48,30,0,6.3,0,1.42),H,[0,.33,-.04],hd);c.rotation.x=-.34;c.scale.set(1.05,1,1.02);const b=mesh(new T3.SphereGeometry(.44,40,30),H,[0,.17,-.13],hd);b.scale.set(1.1,.95,.8);for(const s of [-1,1]){const l=mesh(new T3.CapsuleGeometry(.09,.26,8,18),H,[s*.4,.16,.03],hd);l.rotation.z=s*.1}
    const fr=mesh(new T3.SphereGeometry(.2,24,16),H,[-.14,.6,.25],hd);fr.scale.set(1.35,.6,.75);fr.rotation.z=.35}
  if(style==='curly'){const c=mesh(new T3.SphereGeometry(.43,48,30,0,6.3,0,1.35),H,[0,.35,-.05],hd);c.rotation.x=-.34;const n=46;for(let k=0;k<n;k++){const y=1-k/(n-1)*1.12,r=Math.sqrt(Math.max(0,1-y*y)),a=k*2.39996,px=Math.cos(a)*r,pz=Math.sin(a)*r;if(pz>.35&&y<.62)continue;const q=mesh(new T3.SphereGeometry(.115+.03*hash(k),18,14),H,[px*.42,.35+y*.4,pz*.4-.05],hd)}
    const col_=mesh(new T3.TorusGeometry(.235,.085,18,44),C,[0,.87,-.05],hip);col_.rotation.x=Math.PI/2-.28;col_.scale.set(1.12,1.15,1);const hb=mesh(new T3.SphereGeometry(.23,28,20),C,[0,.76,-.24],hip);hb.scale.set(1.15,.8,.6);
    for(const q of [-1,1]){const d=mesh(new T3.CapsuleGeometry(.013,.13,4,8),vinyl('#FFFFFF'),[q*.07,.7,.25],hip);d.rotation.x=-.35}
    const pk=mesh(new T3.SphereGeometry(.2,28,18),C,[0,.47,.19],hip);pk.scale.set(1.05,.62,.82)}
  // arms: bendy tubes with hands
  const arms=[-1,1].map(s=>{const sl=tube(C,.088,hip),fo=tube(S,.062,hip),h=mesh(new T3.SphereGeometry(.098,22,18),S,null,hip),th=mesh(new T3.SphereGeometry(.04,12,10),S,null,h);th.position.set(-s*.07,.05,.04);return{s,sl,fo,h}});
  const st={g,hip,hd,arms,hand(k,x,y,z,bend=.12){const a=arms[k],s=a.s,A=V(s*.235,.74,.02),B=V(x,y,z),M=A.clone().lerp(B,.5).add(V(s*bend,-bend*.6,-.02));const q=new T3.QuadraticBezierCurve3(A,M,B),E=q.getPoint(.42);a.sl.setPts(A,q.getPoint(.2),E);a.fo.setPts(E,q.getPoint(.72),B);a.h.position.copy(B)},
    face({look=[0,0],lid=0,open=0,smile=1,brow=0,ang=0,wide=1}){eyes.forEach((e,k)=>{e.p.position.set(look[0]*.026-(k?1:-1)*.013,look[1]*.03,.028);e.hl.position.set(.016+look[0]*.026-(k?1:-1)*.013,.026+look[1]*.03,.052);e.lid.rotation.x=lerp_(-1.15,.42,lid)});brows.forEach((b,k)=>{const s=k?1:-1;b.position.y=.52+brow*.05;b.rotation.z=Math.PI/2+s*ang});
      const o=Math.max(0,open);mI.visible=mT.visible=mW.visible=o>.06;sm.visible=o<=.06;mI.scale.set((.75+.35*o)*wide,.12+.95*o,.32);mT.scale.set(1,.35+.4*o,.45);mT.position.y=-.02-.055*o;mW.position.y=.005+.07*o;mW.scale.y=.85*wide;sm.rotation.z=smile>=0?Math.PI+.42:.42;sm.position.y=smile>=0?.075:-.05}};
  st.hand(0,-.42,.42,.08);st.hand(1,.42,.42,.08);st.face({});return st}
// chunky extruded speech bubble with printed text
function bubble(lines,{w=2,fs=150,bg='#FFF8EA',fg='#1A1A1F',tail=0,lh=1.12}={}){
  const pw=1400,ph=Math.round(fs*lh*lines.length+fs*1.05),h=w*ph/pw,r=Math.min(.24,h*.36),s=new T3.Shape(),x0=-w/2,x1=w/2,y0=-h/2,y1=h/2,tx=tail*w*.32;
  s.moveTo(x0+r,y0);s.lineTo(tx-.13,y0);s.lineTo(tx+tail*.05,y0-.26);s.lineTo(tx+.13,y0);s.lineTo(x1-r,y0);s.quadraticCurveTo(x1,y0,x1,y0+r);s.lineTo(x1,y1-r);s.quadraticCurveTo(x1,y1,x1-r,y1);s.lineTo(x0+r,y1);s.quadraticCurveTo(x0,y1,x0,y1-r);s.lineTo(x0,y0+r);s.quadraticCurveTo(x0,y0,x0+r,y0);
  const g=new T3.Group(),b=mesh(new T3.ExtrudeGeometry(s,{depth:.09,bevelEnabled:true,bevelSize:.028,bevelThickness:.028,bevelSegments:5,curveSegments:16}),vinyl(bg,{roughness:.5,clearcoat:.3}),[0,h/2+.26,0],g);
  const tex=canvasTex(pw,ph,(x)=>{x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font=`800 ${fs}px Arch`;lines.forEach((l,k)=>x.fillText(l,pw/2,ph/2+(k-(lines.length-1)/2)*fs*lh+fs*.04))});
  const p=mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({map:tex,transparent:true,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}),[0,h/2+.26,.121],g,false);p.receiveShadow=true;g.h=h;return g}
function letter(ch,c){const s=new T3.Shape();const hole=(pts)=>{const p=new T3.Path();pts.forEach((q,k)=>k?p.lineTo(...q):p.moveTo(...q));p.closePath();s.holes.push(p)};
  if(ch==='A'){[[-.62,0],[-.2,1.5],[.2,1.5],[.62,0],[.28,0],[.2,.32],[-.2,.32],[-.28,0]].forEach((q,k)=>k?s.lineTo(...q):s.moveTo(...q));s.closePath();hole([[-.13,.6],[.13,.6],[0,1.12]])}
  else{s.moveTo(-.52,0);s.lineTo(-.52,1.5);s.lineTo(.1,1.5);s.bezierCurveTo(.62,1.5,.62,.88,.24,.8);s.bezierCurveTo(.74,.72,.72,0,.14,0);s.closePath();const a=new T3.Path();a.moveTo(-.2,.93);a.lineTo(-.2,1.21);a.lineTo(.04,1.21);a.bezierCurveTo(.24,1.21,.24,.93,.04,.93);a.closePath();const b=new T3.Path();b.moveTo(-.2,.29);b.lineTo(-.2,.64);b.lineTo(.08,.64);b.bezierCurveTo(.34,.64,.34,.29,.08,.29);b.closePath();s.holes.push(a,b)}
  const m=mesh(new T3.ExtrudeGeometry(s,{depth:.26,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:4,curveSegments:20}),vinyl(c,{emissive:col(c),emissiveIntensity:.25}),null,null);return m}
// light you can see: a soft additive cone
function beam(c,len,r){const m=new T3.ShaderMaterial({transparent:true,depthWrite:false,side:T3.DoubleSide,blending:T3.AdditiveBlending,uniforms:{c:{value:col(c)},a:{value:.3}},vertexShader:'varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 c;uniform float a;varying vec2 u;varying vec3 n,v;void main(){float e=pow(abs(dot(n,v)),2.2);gl_FragColor=vec4(c,a*e*(.12+.88*pow(u.y,1.1)));}'});
  const g=new T3.ConeGeometry(r,len,48,1,true);g.translate(0,-len/2,0);const o=new T3.Mesh(g,m);return o}
function aim(o,from,to){o.position.copy(from);o.quaternion.setFromUnitVectors(V(0,-1,0),to.clone().sub(from).normalize())}
