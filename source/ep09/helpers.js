function card(id,l1,l2,w=640){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="-95" width="${w}" height="190" rx="6" fill="#FBF6EA"/></g>
  <rect x="-80" y="-112" width="160" height="34" fill="rgba(232,222,196,.92)" transform="rotate(-3)"/>
  <text y="-10" text-anchor="middle" font-family="Type" font-weight="700" font-size="44" fill="${INK}">${l1}</text>
  <text y="46" text-anchor="middle" font-family="Type" font-weight="700" font-size="28" fill="#5E554A">${l2}</text></g>`}
function tapeLabel(id,txt,fs=40,bg='rgba(232,222,196,.95)',fg=INK){const w=txt.length*fs*.62+56;return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.8}" width="${w}" height="${fs*1.6}" fill="${bg}" transform="rotate(-2)"/>
  <text y="${fs*.32}" text-anchor="middle" font-family="Type" font-weight="700" font-size="${fs}" fill="${fg}" letter-spacing="2">${txt}</text></g>`}
function stamp(id,txt,col,w=520,fs=86){return `<g id="${id}" opacity="0"><rect x="${-w/2}" y="${-fs*.75}" width="${w}" height="${fs*1.5}" rx="14" fill="rgba(255,253,247,.8)" stroke="${col}" stroke-width="11"/>
  <text y="${fs*.34}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${col}" letter-spacing="3">${txt}</text></g>`}
function sticker(id,txt,bg,fg,w,fs=50){return `<g id="${id}" opacity="0"><g filter="url(#sticker)"><rect x="${-w/2}" y="${-fs*.95}" width="${w}" height="${fs*1.9}" rx="18" fill="${bg}"/></g>
  <text y="${fs*.36}" text-anchor="middle" font-family="ArchBlack" font-size="${fs}" fill="${fg}">${txt}</text></g>`}
const CHECK=(id,s=1)=>`<g id="${id}" opacity="0"><g transform="scale(${s})"><g filter="url(#sticker)"><circle r="46" fill="${LIME}" stroke="${INK}" stroke-width="5"/></g><path d="M-22,2 L-6,18 L24,-16" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
function cloud(id,w,h,tail,inner=''){const R=mulberry(id.length*53+w);let bumps='';const n=Math.round((w+h)/62);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;bumps+=`<circle cx="${(Math.cos(a)*w*.46).toFixed(1)}" cy="${(Math.sin(a)*h*.42).toFixed(1)}" r="${(h*.2+R()*h*.07).toFixed(1)}"/>`}
  const tl=tail?`<circle cx="${tail[0]*.55}" cy="${tail[1]*.55}" r="16"/><circle cx="${tail[0]}" cy="${tail[1]}" r="10"/>`:'';
  return `<g id="${id}" opacity="0"><g filter="url(#sticker)" fill="#FFFDF7"><ellipse rx="${w*.5}" ry="${h*.45}"/>${bumps}${tl}</g>${inner}</g>`}
const BALL=(id)=>`<g id="${id}"><g filter="url(#sticker)"><circle r="24" fill="#E8742C"/></g><path d="M-24,0 L24,0 M0,-24 L0,24 M-17,-17 C-6,-6 -6,6 -17,17 M17,-17 C6,-6 6,6 17,17" stroke="#7A3410" stroke-width="2.6" fill="none"/></g>`;
const SNEAKER=(s=1,col=LIME)=>`<g transform="scale(${s})"><g filter="url(#sticker)"><path d="M-60,10 C-60,-20 -40,-34 -20,-34 L6,-34 C14,-18 34,-10 60,-4 C70,0 70,22 60,24 L-60,24Z" fill="${col}"/></g><path d="M-62,18 L64,18" stroke="#FFFDF7" stroke-width="8"/><path d="M-14,-26 L4,-14 M-6,-30 L12,-18" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>`;
