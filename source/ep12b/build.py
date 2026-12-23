# Assemble index.html from parts
import json, os
CLIP=os.environ.get('CLIP','')
head = open('/home/user/vox-chars/index_en.html').read().split('<style>')[1].split('html.v,html.v body')[0]
head = head.replace('1920px','__W__').replace('1080px','__H__').replace('__W__','1080px').replace('__H__','1920px')
head = head.replace('background-size:1080px 1920px','background-size:1080px 1920px')
css = head + '''
.cap{font-size:76px}
.fpan{position:absolute;background:#FBF6EA;padding:18px 18px 64px;box-shadow:0 18px 40px rgba(0,0,0,.45)}
.fpan img{display:block;width:100%;height:100%;object-fit:cover;filter:contrast(1.08) sepia(.18)}
.fpan .lbl{position:absolute;left:24px;bottom:16px;font:700 34px/1 Hand;color:#3A342C}
.fpan .tp{position:absolute;width:150px;height:44px;background:rgba(232,222,196,.92);box-shadow:0 2px 6px rgba(0,0,0,.2)}
'''
html = f'''<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><title>Pertanyaan Bumerang</title>
<style>{css}</style></head><body>
{open('_defs.html').read()}
<div id="stage"></div>
{"<script>window.CLIP_END="+CLIP+"</script>" if CLIP else ""}
<script src="three.iife.js"></script>
<script src="thumb.js"></script>
<script src="timing.js"></script>
<script src="subs.js"></script>
<script>
const LOGO_P={json.dumps([l.strip() for l in open('/home/user/brand/logo.svg').read().split(chr(10)) if l.strip().startswith('<path')])};
{open('_utils.js').read()}
{open('/home/user/brand/brand.js').read()}
{open('engine.js').read()}
{open('toys.js').read()}
{open('main.js').read().replace('INCLUDE_SCENES',open('scenes.js').read())}
</script></body></html>'''
open('index.html','w').write(html)
print(len(html))
