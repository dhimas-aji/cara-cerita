# Assemble index.html from parts
head = open('/home/user/vox-chars/index_en.html').read().split('<style>')[1].split('html.v,html.v body')[0]
head = head.replace('1920px','__W__').replace('1080px','__H__').replace('__W__','1080px').replace('__H__','1920px')
head = head.replace('background-size:1080px 1920px','background-size:1080px 1920px')
css = head + '''
.cap{font-size:76px}
'''
html = f'''<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><title>Dua Segitiga dan Satu Drama</title>
<style>{css}</style></head><body>
{open('_defs.html').read()}
<div id="stage"></div>
<script src="timing.js"></script>
<script>
{open('_utils.js').read()}
{open('main.js').read()}
</script></body></html>'''
open('index.html','w').write(html)
print(len(html))
