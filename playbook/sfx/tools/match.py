"""Find which candidate audio file contains a reference sound.
Usage: python3 match.py <reference_cut.wav> <candidate1> [candidate2 ...]
Prints a similarity score per file (about 0.85+ means the same sound). Needs librosa."""
import sys, numpy as np, librosa, warnings
warnings.filterwarnings('ignore')
SR=22050
def mel(p):
    y,_=librosa.load(p,sr=SR,mono=True)
    m=librosa.power_to_db(librosa.feature.melspectrogram(y=y,sr=SR,n_mels=64,hop_length=256),ref=np.max)
    return np.maximum(m,-60)+60
ref=mel(sys.argv[1]); R=(ref-ref.mean())/ref.std()
for p in sys.argv[2:]:
    try: c=mel(p)
    except Exception as e: print('ERR',p); continue
    best=-1
    if c.shape[1]<R.shape[1]: c=np.pad(c,((0,0),(0,R.shape[1]-c.shape[1])))
    for o in range(0,c.shape[1]-R.shape[1]+1):
        w=c[:,o:o+R.shape[1]]; s=w.std()
        if s==0: continue
        best=max(best,float(((w-w.mean())/s*R).mean()))
    print(f'{best:.3f}  {librosa.get_duration(path=p):.2f}s  {p}')
