// ================= utilities =================
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const ID={};const I=id=>ID[id]||(ID[id]=document.getElementById(id));
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t, P=(t,a,d)=>clamp((t-a)/d);
const E={lin:x=>x,inQuad:x=>x*x,outQuad:x=>1-(1-x)*(1-x),outCubic:x=>1-Math.pow(1-x,3),inCubic:x=>x*x*x,inOutCubic:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,
 outExpo:x=>x>=1?1:1-Math.pow(2,-10*x),inExpo:x=>x<=0?0:Math.pow(2,10*x-10),inOutSine:x=>-(Math.cos(Math.PI*x)-1)/2,
 outBack:x=>{const c1=1.9,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)},inBack:x=>{const c1=1.7,c3=c1+1;return c3*x*x*x-c1*x*x}};
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const step=t=>Math.floor(t*12)/12; // puppets animate "on twos" (12 fps)
function boil(seed,t,a=1){const k=Math.floor(t*8);return{x:(hash(seed*13.1+k)-.5)*2*a,y:(hash(seed*29.7+k*1.7)-.5)*2*a}}
const tr=(el,s)=>{(typeof el==='string'?I(el):el).setAttribute('transform',s)};
const at=(id,k,v)=>I(id).setAttribute(k,v);
const words=s=>s.split(' ').map(w=>`<span class="w"><span class="wi">${w}</span></span>`).join(' ');
let hlSeed=1;
function hlSVG(color='#D1FD04'){const R=mulberry(hlSeed++*977);const top=[],bot=[];const n=9;for(let i=0;i<=n;i++){const x=i/n*100;top.push([x,(.4+R()*1.6).toFixed(2)]);bot.push([x,(8.4+R()*1.4).toFixed(2)])}
  const d='M'+top.map(p=>p.join(',')).join(' L')+' L'+bot.reverse().map(p=>p.join(',')).join(' L')+'Z';
  return `<span class="hl"><svg viewBox="0 0 100 10" preserveAspectRatio="none"><path d="${d}" fill="${color}" opacity=".93"/></svg></span>`}
const mark=s=>`<span class="mk">${hlSVG()}${words(s)}</span>`;
function reveal(root,t,start,stagger=.055,dur=.55){$$('.wi',root).forEach((w,i)=>{const p=E.outExpo(P(t,start+i*stagger,dur));w.style.transform=`translateY(${((1-p)*112).toFixed(2)}%)`})}
function exitWords(root,t,start,stagger=.025,dur=.35){if(t<start){$$('.hl',root).forEach(h=>h.style.opacity=1);return}$$('.hl',root).forEach(h=>h.style.opacity=1-E.inExpo(P(t,start+.05,dur)));/*mkReset*/if(root.classList.contains('light')&&P(t,start+.05,dur)>.3)$$('.mk',root).forEach(m=>{m.style.color='';m.style.textShadow=''});$$('.wi',root).forEach((w,i)=>{const p=E.inExpo(P(t,start+i*stagger,dur));if(p>0)w.style.transform=`translateY(${(-p*115).toFixed(2)}%)`})}
function hlp(root,p){$$('.hl',root).forEach(h=>h.style.clipPath=`inset(-20% ${(100-p*100).toFixed(2)}% -20% 0)`);if(root.classList.contains('light'))$$('.mk',root).forEach(m=>{m.style.color=p>.45?'#17181A':'';m.style.textShadow=p>.45?'none':''})}
function drawp(el,p){I(el).style.strokeDashoffset=(1-p).toFixed(4)}
function typeText(el,full,p){const n=Math.round(full.length*p);el.innerHTML=full.slice(0,n).replace(/\n/g,'<br>')+'<span class="ty-h">'+full.slice(n).replace(/\n/g,'<br>')+'</span>'}
function capBlock(id,lines,style='',cls='cap'){return `<div class="abs ${cls}" id="${id}" style="${style}">${lines.map(l=>`<div>${l}</div>`).join('')}</div>`}
// noodle limb through an IK elbow
function noodle(S,T,L,side){let dx=T[0]-S[0],dy=T[1]-S[1];let d=Math.hypot(dx,dy)||1;const ux=dx/d,uy=dy/d;const dc=Math.min(d,2*L*.999);const h=Math.sqrt(Math.max(0,L*L-(dc/2)**2));
  const E_=[S[0]+dx/2-uy*h*side,S[1]+dy/2+ux*h*side];const C=[2*E_[0]-(S[0]+T[0])/2,2*E_[1]-(S[1]+T[1])/2];return `M${S[0].toFixed(1)},${S[1].toFixed(1)} Q${C[0].toFixed(1)},${C[1].toFixed(1)} ${T[0].toFixed(1)},${T[1].toFixed(1)}`}
function hose(S,T,bend){const dx=T[0]-S[0],dy=T[1]-S[1],d=Math.hypot(dx,dy)||1;const C=[(S[0]+T[0])/2-dy/d*bend,(S[1]+T[1])/2+dx/d*bend];return `M${S[0]},${S[1]} Q${C[0]},${C[1]} ${T[0]},${T[1]}`}
const HAND=`<path d="M-24,10 C-28,-16 -15,-32 2,-32 C20,-32 28,-17 26,4 C24,24 11,32 -2,32 C-17,32 -22,23 -24,10 Z" fill="#C98B62"/><ellipse cx="-21" cy="-6" rx="9" ry="15" transform="rotate(-24 -21 -6)" fill="#C98B62"/><path d="M-4,-22 C6,-25 14,-20 16,-12" stroke="#A86E4A" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const HEART='M0,8 C-14,-4 -12,-16 -4,-16 C0,-16 0,-12 0,-10 C0,-12 0,-16 4,-16 C12,-16 14,-4 0,8Z';

// ================= textures =================
function makePaper(w,h,base,seed){const R=mulberry(seed);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,w,h);
  const blot=(div,alpha,col)=>{const lw=Math.ceil(w/div)+2,lh=Math.ceil(h/div)+2;const n=document.createElement('canvas');n.width=lw;n.height=lh;const nx=n.getContext('2d');const id=nx.createImageData(lw,lh);for(let i=0;i<lw*lh;i++){id.data[i*4]=col[0];id.data[i*4+1]=col[1];id.data[i*4+2]=col[2];id.data[i*4+3]=R()*255}nx.putImageData(id,0,0);x.globalAlpha=alpha;x.imageSmoothingQuality='high';x.drawImage(n,0,0,lw,lh,-div,-div,w+2*div,h+2*div)};
  blot(180,.10,[120,95,60]);blot(60,.08,[120,95,60]);blot(90,.10,[255,252,240]);blot(14,.05,[120,95,60]);x.globalAlpha=1;
  for(let i=0;i<w*h/900;i++){x.strokeStyle=`rgba(90,70,40,${R()*.05})`;x.lineWidth=.6+R()*.6;x.beginPath();const px=R()*w,py=R()*h,a=R()*6.28,l=4+R()*18;x.moveTo(px,py);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}
  for(let i=0;i<w*h/500;i++){x.fillStyle=`rgba(60,45,25,${R()*.12})`;const s=R()*1.4+.3;x.fillRect(R()*w,R()*h,s,s)}
  return c.toDataURL('image/jpeg',.93)}
const GRAIN=[];function makeGrain(){for(let k=0;k<8;k++){const R=mulberry(1000+k);const c=document.createElement('canvas');c.width=960;c.height=540;const x=c.getContext('2d');const id=x.createImageData(960,540);for(let i=0;i<960*540;i++){const v=R()*255;id.data[i*4]=id.data[i*4+1]=id.data[i*4+2]=v;id.data[i*4+3]=255}x.putImageData(id,0,0);GRAIN.push(c)}}

