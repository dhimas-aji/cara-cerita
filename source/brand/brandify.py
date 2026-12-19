"""Apply the shared brand plumbing to an episode folder: lime highlights, brand.js, subtitles, footage CSS."""
import sys, re, json
d = sys.argv[1].rstrip('/') + '/'
def ed(p, pairs, must=True):
    s = open(d + p).read()
    for a, b in pairs:
        if s.count(a) != 1:
            if must: raise SystemExit(f'{p}: {a[:70]!r} found {s.count(a)}x')
            continue
        s = s.replace(a, b)
    open(d + p, 'w').write(s)
u = open(d + '_utils.js').read()
u = re.sub(r"function hlSVG\(color='#[0-9A-Fa-f]{6}'\)", "function hlSVG(color='#D1FD04')", u)
if "m.style.textShadow" not in u:
    u = u.replace("function hlp(root,p){$$('.hl',root).forEach(h=>h.style.clipPath=`inset(-20% ${(100-p*100).toFixed(2)}% -20% 0)`)}",
      "function hlp(root,p){$$('.hl',root).forEach(h=>h.style.clipPath=`inset(-20% ${(100-p*100).toFixed(2)}% -20% 0)`);"
      "if(root.classList.contains('light'))$$('.mk',root).forEach(m=>{m.style.color=p>.45?'#17181A':'';m.style.textShadow=p>.45?'none':''})}")
old0 = "function exitWords(root,t,start,stagger=.025,dur=.35){if(t<start)return;"
if old0 in u:
    u = u.replace(old0, "function exitWords(root,t,start,stagger=.025,dur=.35){if(t<start){$$('.hl',root).forEach(h=>h.style.opacity=1);return}")
assert "h.style.opacity=1);return}" in u, 'exitWords reset'
if "mkReset" not in u:
    old = "$$('.hl',root).forEach(h=>h.style.opacity=1-E.inExpo(P(t,start+.05,dur)));"
    assert u.count(old) == 1, 'exitWords pattern'
    u = u.replace(old, old + "/*mkReset*/if(root.classList.contains('light')&&P(t,start+.05,dur)>.3)$$('.mk',root).forEach(m=>{m.style.color='';m.style.textShadow=''});")
assert "#D1FD04" in u and "m.style.textShadow" in u
open(d + '_utils.js', 'w').write(u)
b = open(d + 'build.py').read()
if 'brand.js' not in b:
    b = b.replace("# Assemble index.html from parts", "# Assemble index.html from parts\nimport json", 1)
    b = b.replace(".cap{font-size:76px}\n", ".cap{font-size:76px}\n" + open('/home/user/brand/BRAND_CSS.txt').read(), 1)
    b = b.replace('<script src="timing.js"></script>', '<script src="timing.js"></script>\n<script src="subs.js"></script>', 1)
    b = b.replace("<script>\n{open('_utils.js').read()}",
      "<script>\nconst LOGO_P={json.dumps([l.strip() for l in open('/home/user/brand/logo.svg').read().split(chr(10)) if l.strip().startswith('<path')])};\n{open('_utils.js').read()}\n{open('/home/user/brand/brand.js').read()}", 1)
    assert b.count('brand.js') == 1 and 'subs.js' in b and '.fpan' in b, 'build.py patch failed'
    open(d + 'build.py', 'w').write(b)
print('brandified', d)
