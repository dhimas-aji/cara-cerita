# Assemble index.html (Cara Cerita brand: lime / ink / white, Anton + Inter)
FN='../vox-motion/node_modules/@fontsource'
css=f'''
@font-face{{font-family:Anton;src:url({FN}/anton/files/anton-latin-400-normal.woff2)}}
@font-face{{font-family:Int;font-weight:500;src:url({FN}/inter/files/inter-latin-500-normal.woff2)}}
@font-face{{font-family:Int;font-weight:700;src:url({FN}/inter/files/inter-latin-700-normal.woff2)}}
@font-face{{font-family:Int;font-weight:800;src:url({FN}/inter/files/inter-latin-800-normal.woff2)}}
@font-face{{font-family:Hand;font-weight:700;src:url({FN}/caveat/files/caveat-latin-700-normal.woff2)}}
:root{{--lime:#D1FD04;--ink:#0B0C0A;--paper:#F4F3EC}}
*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{width:1080px;height:1920px;overflow:hidden;background:#000}}
#stage{{position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden}}
.scene{{position:absolute;inset:0;overflow:hidden;display:none}}
.abs{{position:absolute}}
svg.full{{position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden}}
.w{{display:inline-block;overflow:hidden;vertical-align:bottom;padding:.04em .02em .06em;margin:-.04em -.02em -.06em;position:relative}}
.wi{{display:inline-block}}
.bub{{position:absolute;display:inline-block;color:#fff;font:400 96px/1.0 Anton;text-transform:uppercase;letter-spacing:.004em;padding:26px 40px 32px;white-space:nowrap;transform-origin:30% 60%}}
.bub .bg{{position:absolute;inset:0;background:var(--ink)}}
.bub .tl{{position:absolute;width:92px;height:84px;background:var(--ink);clip-path:polygon(0 0,100% 0,14% 100%);bottom:-80px}}
.bub .tx{{position:relative}}
.bub.lime{{color:var(--ink)}} .bub.lime .bg,.bub.lime .tl{{background:var(--lime)}}
.bub.white{{color:var(--ink)}} .bub.white .bg,.bub.white .tl{{background:#fff}}
.hi{{color:var(--lime)}} .bub.lime .hi,.bub.white .hi{{color:var(--ink);background:var(--lime);padding:0 .08em}}
.pill{{position:absolute;background:#55534B;color:var(--lime);font:700 36px/1 Int;padding:18px 30px 17px;border-radius:44px;white-space:nowrap}}
.pill.ink{{background:var(--ink)}}
.panel{{position:absolute}}
.panel .pf{{position:absolute;inset:-18px;background:#fff}}
.panel .pi{{position:absolute;inset:0;overflow:hidden;background:#222}}
.panel img{{position:absolute;left:0;top:0;width:100%;height:100%;display:block}}
#grain{{position:absolute;left:0;top:0;width:1080px;height:1920px;mix-blend-mode:overlay;opacity:.16;pointer-events:none;z-index:900}}
#wipe{{position:absolute;left:-60px;width:1200px;height:2700px;z-index:920;display:none}}
'''
html=f'''<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><title>Dua Segitiga dan Satu Drama</title>
<style>{css}</style></head><body>
{open('_defs.html').read()}
<div id="stage"></div>
<script src="timing.js"></script>
<script>
{open('_utils.js').read()}
const LOGO_PATHS=`{''.join(l for l in open('logo.svg').read().split(chr(10)) if '<path' in l and 'H1254V1254' not in l)}`;
{open('main.js').read()}
</script></body></html>'''
open('index.html','w').write(html)
print(len(html))
