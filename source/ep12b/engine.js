const W=1080,H=1920;const stage=document.getElementById('stage');
// ---------------------------------------------------------------- motion toolkit
const sat=x=>Math.max(0,Math.min(1,x));
const ease={
  io5:x=>{x=sat(x);return x<.5?16*x**5:1-Math.pow(-2*x+2,5)/2},
  io3:x=>{x=sat(x);return x<.5?4*x**3:1-Math.pow(-2*x+2,3)/2},
  o3:x=>1-Math.pow(1-sat(x),3), o5:x=>1-Math.pow(1-sat(x),5), i3:x=>sat(x)**3,
};
// damped spring from 0 to 1 (overshoot + settle); k = stiffness, z = damping ratio
function spring(t,k=14,z=.45){if(t<=0)return 0;const w=k,wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z*w/wd*Math.sin(wd*t))}
const lerp_=(a,b,p)=>a+(b-a)*p;
// smooth value noise for handheld + flicker
function vnoise(x,seed=0){const i=Math.floor(x),f=x-i,h=n=>{const s=Math.sin((n+seed*57.3)*127.1)*43758.5453;return s-Math.floor(s)};const u=f*f*(3-2*f);return lerp_(h(i),h(i+1),u)*2-1}
const fbm=(x,seed)=>vnoise(x,seed)*.6+vnoise(x*2.3,seed+3)*.3+vnoise(x*5.1,seed+7)*.1;
// keyframed camera: [time, cx, cy, zoom, roll]; eased between keys with ease.io5 unless key says otherwise
function camAt(keys,t){
  let k=0;while(k<keys.length-1&&t>=keys[k+1][0])k++;
  const a=keys[k],b=keys[Math.min(k+1,keys.length-1)];
  if(b===a||t<=a[0])return a.slice(1,5);
  const dur=(b[5]||b[0]-a[0]),p=(b[6]||ease.io5)(sat((t-(b[0]-dur))/dur));
  return [0,1,2,3].map(i=>lerp_(a[i+1],b[i+1],p));
}

