// ===================== Cara Cerita brand helpers (shared by every episode) =====================
// LOGO_P: the logo's <path> tags in file order (index 0 = lime background), injected by build.py
const LIME = '#D1FD04';
const LOGO_VB = '166 286 921 745';
// letter groups (path indices) and their centres, from the logo file
const LOGO_LET = [
  [[13], 327, 468], [[8, 9], 478, 466], [[4, 5], 639, 467], [[11, 12], 794, 469],          // C A R A
  [[10], 314, 759], [[14], 462, 756], [[2, 3], 607, 756], [[16], 717, 756], [[15], 821, 756], [[6, 7], 951, 756] // C E R I T A
];
const LOGO_TAIL = [860, 1000];
function logoSVG(w) {
  return `<svg width="${w}" height="${(w * 745 / 921).toFixed(0)}" viewBox="${LOGO_VB}">${LOGO_P.slice(1).join('')}</svg>`;
}
// animated logo: bubble slams in from its tail, letters stamp in one by one, then a little "speech" bounce
function logoAnimSVG(pre, w) {
  const lets = LOGO_LET.map(([ix], i) => `<g id="${pre}L${i}" opacity="0">${ix.map(k => LOGO_P[k]).join('')}</g>`).join('');
  return `<svg width="${w}" height="${(w * 745 / 921).toFixed(0)}" viewBox="${LOGO_VB}" style="overflow:visible">
    <g id="${pre}All"><g id="${pre}B" opacity="0">${LOGO_P[1]}</g>${lets}</g></svg>`;
}
const LOGO_LEN = 1.25; // seconds until the logo has settled
function renderLogoAnim(pre, t, t0) {
  const r = t - t0, ts = Math.floor(t * 8) / 8;
  const [tx, ty] = LOGO_TAIL, rot0 = Math.sin(r * 1.6) * .8 * P(r, 1.2, .6);
  // bubble
  const pb = P(r, 0, .38), sb = E.outBack(pb);
  I(pre + 'B').setAttribute('opacity', pb > 0 ? 1 : 0);
  I(pre + 'B').setAttribute('transform', `translate(${tx} ${ty}) rotate(${lerp(-16, 0, sb).toFixed(2)}) scale(${(sb || .001).toFixed(3)}) translate(${-tx} ${-ty})`);
  // letters
  LOGO_LET.forEach(([, cx, cy], i) => {
    const s0 = .22 + i * .055, p = P(r, s0, .22), sp = E.outBack(p);
    const R0 = (hash(i * 7.3 + 1) - .5) * 50, R1 = (hash(i * 3.1 + 9) - .5) * 5;
    const idle = r > 1 ? (hash(i * 11.7 + ts * 3.3) - .5) * 1.6 : 0;
    const g = I(pre + 'L' + i); g.setAttribute('opacity', p > 0 ? 1 : 0);
    g.setAttribute('transform', `translate(${cx} ${cy}) rotate(${(lerp(R0, R1 * (1 - P(r, s0 + .3, .4)), E.outCubic(p)) + idle).toFixed(2)}) scale(${lerp(1.9, 1, sp).toFixed(3)}) translate(${-cx} ${-cy})`);
  });
  // squash & stretch "speech" bounce once everything has landed
  const q = P(r, .95, .4), sq = Math.sin(q * Math.PI) * (1 - q * .4);
  I(pre + 'All').setAttribute('transform', `translate(${tx} ${ty}) rotate(${rot0.toFixed(2)}) scale(${(1 + .05 * sq).toFixed(3)} ${(1 - .07 * sq).toFixed(3)}) translate(${-tx} ${-ty})`);
}

// ---------------------------------------------------------------- burned-in subtitles
// window.SUBS = [{a,b,text}] from subs.py. A chunk is hidden while a big animated caption already shows its words.
const SUB_TOP = 1350;
function initSubs() {
  const d = document.createElement('div'); d.id = 'subs';
  d.style.cssText = `position:absolute;left:60px;width:880px;top:${SUB_TOP}px;text-align:center;z-index:890;pointer-events:none`;
  d.innerHTML = '<span id="subsT" style="display:inline-block;background:#17181A;color:#fff;font:800 46px/1.22 Int;letter-spacing:-.01em;padding:12px 24px 14px;border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,.25);transform-origin:50% 100%"></span>';
  document.getElementById('stage').appendChild(d);
}
const _norm = s => s.toLowerCase().replace(/[“”"'.,?!:;…()]/g, ' ').split(/\s+/).filter(Boolean);
function visibleCapWords() {
  const set = new Set();
  document.querySelectorAll('.scene').forEach(sc => {
    if (sc.style.display !== 'block') return;
    sc.querySelectorAll('.cap,[data-cap]').forEach(c => {
      if (!c.getClientRects().length) return;
      for (let e = c; e && e !== sc; e = e.parentElement) if (+getComputedStyle(e).opacity < .05) return;
      const ws = c.querySelectorAll('.wi');
      if (!ws.length) { _norm(c.textContent).forEach(w => set.add(w)); return }
      ws.forEach(w => { const m = /translateY\((-?[\d.]+)%\)/.exec(w.style.transform); if (!m || Math.abs(+m[1]) < 60) _norm(w.textContent).forEach(x => set.add(x)) });
    });
  });
  return set;
}
function renderSubs(t, off = false) {
  if (SUBS_PRE) return;
  const el = document.getElementById('subs'); if (!el) return;
  const s = off ? null : (window.SUBS || []).find(c => t >= c.a && t < c.b);
  const cfg = window.SUB_CFG || {};
  const show = !!s && !s.hide && !(cfg.hideLines || []).includes(s.line);
  el.style.top = (cfg.y ? cfg.y(t) : SUB_TOP) + 'px';
  el.style.display = show ? 'block' : 'none'; if (!show) return;
  const T = document.getElementById('subsT'); if (T.textContent !== s.text) T.textContent = s.text;
  const p = clamp((t - s.a) / .12), q = clamp((s.b - t) / .08);
  T.style.opacity = Math.min(p * 1.5, q, 1); T.style.transform = `scale(${(.9 + .1 * E.outBack(p)).toFixed(3)})`;
}
// run once before rendering: hide every chunk whose words a big caption shows while it is spoken
let SUBS_PRE = false;
async function precomputeSubs(renderFn) {
  SUBS_PRE = true;
  for (const c of (window.SUBS || [])) {
    const w = _norm(c.text);
    for (const f of [.3, .65, .97]) {
      await renderFn(c.a + (c.b - c.a) * f);
      const vis = visibleCapWords();
      if (w.filter(x => vis.has(x)).length >= Math.max(1, w.length * .6)) { c.hide = true; break }
    }
  }
  const S = window.SUBS || [];
  for (let i = 1; i < S.length - 1; i++) if (!S[i].hide && S[i - 1].hide && S[i + 1].hide && S[i - 1].line === S[i].line && S[i + 1].line === S[i].line) S[i].hide = true;
  SUBS_PRE = false;
}

// ---------------------------------------------------------------- real footage in taped photo prints
let PEND = [];
function foot(id, name, t0, t) {
  const n = window.FOOT[name]; const i = clamp(Math.floor((t - t0) * 30) + 1, 1, n);
  const src = `foot/${name}/${String(i).padStart(4, '0')}.jpg`;
  const im = I(id); if (im.dataset.s !== src) { im.dataset.s = src; im.src = src; PEND.push(im.decode().catch(() => {})) }
}
function fpan(id, x, y, w, h, rot, label = 'ilustrasi') {
  return `<div class="fpan" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg)">
  <img id="${id}i" width="${w}" height="${h}"><div class="lbl">${label}</div>
  <div class="tp" style="left:-40px;top:-14px;transform:rotate(-38deg)"></div><div class="tp" style="right:-40px;top:-14px;transform:rotate(38deg)"></div></div>`;
}

// ---------------------------------------------------------------- end card: lime panel, animated logo, tagline
const TAGLINE = 'Belajar bercerita,<br>1 menit sehari.';
function endBrandHTML() {
  return `<div class="abs" id="limeP" style="z-index:2;left:0;top:0;width:1080px;height:2100px;background:${LIME};clip-path:polygon(0 3%,9% 1.2%,21% 2.6%,33% .6%,47% 2.2%,60% .4%,72% 2.4%,85% .9%,100% 2.8%,100% 100%,0 100%);transform:translateY(2100px)"></div>
    <div class="abs" id="logo" style="z-index:3;left:180px;top:430px;opacity:0;transform-origin:50% 60%">${logoAnimSVG('ccLg', 720)}</div>
    <div class="abs" id="tagline" style="z-index:3;left:0;width:1080px;top:1080px;text-align:center;opacity:0"><div style="font:900 66px/1.05 Arch;letter-spacing:-.02em;color:#17181A">${TAGLINE}</div></div>`;
}
// restyle an episode's existing follow question + button to sit on the lime panel
function brandCTA() {
  const q = I('ctaQ'), b = I('ctaBtn'), p = I('ctaPill');
  Object.assign(q.style, { zIndex: 3, top: '1250px', color: '#17181A' });
  Object.assign(b.style, { zIndex: 3, top: '1340px', left: '340px' });
  Object.assign(p.style, { background: '#17181A', color: LIME, boxShadow: '0 10px 0 #0B0C0A' });
}
function ctaState(done) { const p = I('ctaPill'); p.style.background = done ? '#FFFFFF' : '#17181A'; p.style.color = done ? '#17181A' : LIME }
function renderEndBrand(t, s) { // s = when the lime panel starts rising
  const lp = E.inOutCubic(P(t, s, .45)); I('limeP').style.transform = `translateY(${(1 - lp) * 2000 - 90}px)`;
  I('logo').style.opacity = t >= s + .45 ? 1 : 0; renderLogoAnim('ccLg', t, s + .45);
  const tg = P(t, s + 1.15, .45); I('tagline').style.opacity = tg; I('tagline').style.transform = `translateY(${(1 - E.outCubic(tg)) * 30}px)`;
}
// small lime logo badge for cover frames
function logoBadge(id, x, y, w = 240) {
  return `<div class="abs" id="${id}" style="z-index:20;left:${x}px;top:${y}px;background:${LIME};padding:26px 30px 20px;border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,.35);transform:rotate(-2deg)">${logoSVG(w)}</div>`;
}
