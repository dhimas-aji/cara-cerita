// ---------------------------------------------------------------- character rig
function makeChar(pre,o){
  const sk=o.skin||SKIN,sk2=o.skin2||SKIN2;
  const hair=o.helmet?`<path d="M688,446 C674,328 728,276 800,276 C872,276 926,328 912,446 C904,412 890,394 872,386 L728,386 C710,394 696,412 688,446Z" fill="${o.helmet}"/><path d="M714,386 L886,386" stroke="rgba(0,0,0,.18)" stroke-width="12"/><path d="M742,300 C770,288 810,286 840,292" stroke="rgba(255,255,255,.35)" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M694,444 C700,500 732,522 758,524" stroke="#2A2622" stroke-width="5" fill="none"/>`
   :o.hair==='boss'
   ?`<path d="M698,440 C688,350 730,300 800,298 C872,298 914,350 902,440 C896,400 884,372 866,356 C840,352 800,350 770,346 C744,352 718,370 706,404 Z" fill="#A8A39B"/><path d="M712,380 C740,326 800,316 846,322" stroke="#8C877F" stroke-width="7" fill="none"/>`
   :`<g fill="#2A1E1A"><path id="${pre}_tuft1" d="M780,306 C770,262 740,250 724,252 C748,266 762,286 768,312Z"/><path id="${pre}_tuft2" d="M806,302 C812,256 836,240 856,240 C834,256 824,280 822,306Z"/><path id="${pre}_tuft3" d="M792,300 C790,268 798,246 812,234 C806,256 806,280 808,302Z"/></g>
     <path d="M696,446 C680,344 730,298 800,298 C870,298 920,344 904,446 C898,404 888,376 868,362 C842,388 792,372 772,352 C752,374 724,386 706,404 Z" fill="#2A1E1A"/>`;
  const collar=o.collar==='tie'
   ?`<path d="M760,588 L800,700 L840,588 Z" fill="#F4F1EA"/><path d="M792,612 L808,612 L814,700 L800,724 L786,700 Z" fill="#B5352B"/><path d="M742,586 L800,720 L700,640 Z" fill="${o.shirtDark}"/><path d="M858,586 L800,720 L900,640 Z" fill="${o.shirtDark}"/>`
   :`<path d="M758,588 L800,636 L842,588 Z" fill="${sk2}"/><path d="M752,586 L800,642 L848,586" stroke="${o.shirtDark}" stroke-width="10" fill="none" stroke-linejoin="round"/>`;
  const hj=o.hijab;
  const drape=hj?`<path d="M684,470 C654,560 636,640 648,724 C720,770 880,770 952,724 C964,640 946,560 916,470 Z" fill="${hj}"/><path d="M700,640 C760,690 840,690 900,640" stroke="${o.hijab2}" stroke-width="6" fill="none" opacity=".6"/>`:'';
  const glasses=o.glasses?`<g fill="none" stroke="#2A2622" stroke-width="5"><rect x="728" y="400" width="66" height="50" rx="14"/><rect x="806" y="400" width="66" height="50" rx="14"/><path d="M794,420 L806,420 M728,420 L704,412 M872,420 L896,412"/></g>`:'';
  return `<g id="${pre}"><g id="${pre}_in" filter="url(#sticker)">
   <clipPath id="${pre}_ecL"><ellipse cx="762" cy="426" rx="25" ry="19"/></clipPath><clipPath id="${pre}_ecR"><ellipse cx="838" cy="426" rx="25" ry="19"/></clipPath>
   <rect x="772" y="500" width="56" height="100" fill="${sk2}"/>
   <path d="M640,660 C640,606 690,588 742,586 L858,586 C910,588 960,606 960,660 L${o.cut?968:985},${o.cut||1000} L${o.cut?632:615},${o.cut||1000} Z" fill="${o.shirt}"/>${hj?'':collar}${drape}
   <path id="${pre}_armLo" stroke="${o.shirtDark}" stroke-width="54" fill="none" stroke-linecap="round"/><path id="${pre}_armL" stroke="${o.shirt}" stroke-width="44" fill="none" stroke-linecap="round"/>
   <path id="${pre}_armRo" stroke="${o.shirtDark}" stroke-width="54" fill="none" stroke-linecap="round"/><path id="${pre}_armR" stroke="${o.shirt}" stroke-width="44" fill="none" stroke-linecap="round"/>
   <g id="${pre}_head">
    ${hj?`<ellipse cx="800" cy="414" rx="122" ry="136" fill="${hj}"/><ellipse cx="800" cy="440" rx="88" ry="102" fill="${sk}"/>
      <path d="M708,404 C712,326 888,326 892,404 C872,362 842,346 800,346 C758,346 728,362 708,404 Z" fill="${hj}"/><path d="M724,372 C760,338 840,338 876,372" stroke="${o.hijab2}" stroke-width="5" fill="none" opacity=".55"/>`
     :`<ellipse cx="702" cy="432" rx="20" ry="28" fill="${sk}"/><ellipse cx="898" cy="432" rx="20" ry="28" fill="${sk}"/><ellipse cx="705" cy="434" rx="8" ry="14" fill="${sk2}"/><ellipse cx="895" cy="434" rx="8" ry="14" fill="${sk2}"/>
    <ellipse cx="800" cy="420" rx="98" ry="112" fill="${sk}"/>${hair}`}
    <ellipse cx="740" cy="470" rx="17" ry="9" fill="#E07A6A" opacity=".3"/><ellipse cx="860" cy="470" rx="17" ry="9" fill="#E07A6A" opacity=".3"/>
    <ellipse cx="800" cy="458" rx="13" ry="9" fill="${sk2}"/>
    <g clip-path="url(#${pre}_ecL)"><ellipse cx="762" cy="426" rx="25" ry="19" fill="#FBF7EE"/><g id="${pre}_pupL"><circle cx="762" cy="426" r="10" fill="${INK}"/><circle cx="758.5" cy="422" r="3.4" fill="#fff"/></g><path id="${pre}_lidL" fill="${sk}"/></g>
    <g clip-path="url(#${pre}_ecR)"><ellipse cx="838" cy="426" rx="25" ry="19" fill="#FBF7EE"/><g id="${pre}_pupR"><circle cx="838" cy="426" r="10" fill="${INK}"/><circle cx="834.5" cy="422" r="3.4" fill="#fff"/></g><path id="${pre}_lidR" fill="${sk}"/></g>
    <ellipse cx="762" cy="426" rx="25" ry="19" fill="none" stroke="${INK}" stroke-width="2.5" opacity=".5"/><ellipse cx="838" cy="426" rx="25" ry="19" fill="none" stroke="${INK}" stroke-width="2.5" opacity=".5"/>
    <path id="${pre}_lidLnL" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path id="${pre}_lidLnR" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path id="${pre}_browL" d="M732,392 Q752,382 778,388" stroke="${o.hair==='boss'?'#7E7973':'#2A1E1A'}" stroke-width="${o.lashes?8:10}" fill="none" stroke-linecap="round"/><path id="${pre}_browR" d="M822,388 Q848,382 868,392" stroke="${o.hair==='boss'?'#7E7973':'#2A1E1A'}" stroke-width="10" fill="none" stroke-linecap="round"/>
    ${glasses}${o.lashes?`<path d="M738,414 L726,404 M744,409 L736,398 M862,414 L874,404 M856,409 L864,398" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`:''}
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

