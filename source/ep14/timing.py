import json,numpy as np,soundfile as sf
D='/home/user/tts/gaji/v2/';v=json.load(open(D+'vo.json'));end=v[-1]['at']+v[-1]['dur'];E=np.zeros(int(end*30)+3)
for l in v:
    x,sr=sf.read(D+l['file']);x=x if x.ndim==1 else x.mean(1);n=sr//30
    for k in range(len(x)//n):
        i=int(round(l['at']*30))+k
        if i<len(E):E[i]=np.sqrt((x[k*n:(k+1)*n]**2).mean())
E=np.clip(E/np.percentile(E[E>1e-3],80),0,1)
open('timing.js','w').write('window.TL='+json.dumps({'L':[[l['at'],round(l['at']+l['dur'],3)] for l in v],'ENV':[round(float(e),2) for e in E]})+';')
