# usage: relayout.py ep  -> keeps old gaps, new durations; writes v2/vo.json + project timing.js
import json, sys, soundfile as sf
ep=sys.argv[1]; T='/home/user/tts/'+ep
old=json.load(open(T+'/v2_old/vo.json')); S=json.load(open(T+'/script.json'))
oldtl=[(o['at'],o['at']+o['dur']) for o in old]
vo=[]; prev=None
for i,o in enumerate(old):
    d=sf.info(f'{T}/v2/s{i:02d}.wav').duration
    at=o['at'] if i==0 else prev+(o['at']-(old[i-1]['at']+old[i-1]['dur']))
    vo.append({'at':round(at,3),'file':f's{i:02d}.wav','dur':round(d,3),'text':S[i]}); prev=at+d
json.dump(vo,open(T+'/v2/vo.json','w'),ensure_ascii=False,indent=1)
L=',\n'.join(f' [{v["at"]:.2f}, {v["at"]+v["dur"]:.2f}]' for v in vo)
open(f'/home/user/{ep}/timing.js','w').write('// Voiceover slots [start, end] in seconds, fitted to the generated voiceover.\nwindow.TL = {L: [\n'+L+'\n]};\n')
for i,(v,o) in enumerate(zip(vo,old)):
    flag='' if abs(v['dur']-o['dur'])<.01 and abs(v['at']-o['at'])<.01 else ' *'
    print(i, f"{o['at']:.2f}+{o['dur']:.2f} -> {v['at']:.2f}+{v['dur']:.2f}{flag}")
print('last end', round(prev,2))
