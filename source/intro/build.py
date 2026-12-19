# Assemble index.html for the Cara Cerita intro
import json
head = open('/home/user/vox-chars/index_en.html').read().split('<style>')[1].split('html.v,html.v body')[0]
head = head.replace('1920px','__W__').replace('1080px','__H__').replace('__W__','1080px').replace('__H__','1920px')
css = head + '''
.cap{font-size:96px}
#world{position:absolute;left:0;top:0;width:1080px;height:1920px}
'''
html = f'''<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><title>Cara Cerita: Intro</title>
<style>{css}</style></head><body>
{open('_defs.html').read()}
<div id="stage"></div>
<script>window.SUBS=[];
const LOGO_P={json.dumps([l.strip() for l in open('/home/user/brand/logo.svg').read().split(chr(10)) if l.strip().startswith('<path')])};
{open('_utils.js').read()}
{open('/home/user/brand/brand.js').read()}
{open('main.js').read()}
</script></body></html>'''
open('index.html','w').write(html)
print(len(html))
