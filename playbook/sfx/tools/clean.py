"""Cut sounds out of a reference video, denoise them and rebuild cut-off tails.
Usage: python3 clean.py <reference.mp4> <out_dir>
Edit `noise` (gaps where only background noise plays) and `cuts` for your own video.
The values below are the ones used for the first Cara Cerita reference video.
Needs: pip install numpy scipy soundfile noisereduce, and ffmpeg."""
import sys, os
import numpy as np, soundfile as sf, subprocess, io, noisereduce as nr
from scipy import signal
SR=48000
src, out_dir = sys.argv[1], sys.argv[2]
os.makedirs(out_dir, exist_ok=True)
def load(a,b):
    return sf.read(io.BytesIO(subprocess.run(['ffmpeg','-loglevel','error','-ss',str(a),'-t',str(b-a),'-i',src,'-ac','1','-ar',str(SR),'-f','wav','-'],capture_output=True).stdout))[0]
noise=np.concatenate([load(4.78,4.97),load(18.2,18.4),load(16.28,16.36)])
def hp(x,f): return signal.sosfiltfilt(signal.butter(4,f,'hp',fs=SR,output='sos'),x)
def extend_tail(x,keep=0.10,dur=0.9,decay=0.28):
    # continue the sound's last spectrum with random phase, fading exponentially
    n=int(keep*SR)
    mag=np.abs(np.fft.rfft(x[-n:]*np.hanning(n)))
    L=int(dur*SR); hop=n//4; out=np.zeros(L+n); win=np.hanning(n)
    rng=np.random.default_rng(3); g=np.sqrt(np.mean(x[-n:]**2))
    for i in range(0,L,hop):
        ph=np.exp(1j*rng.uniform(0,2*np.pi,len(mag)))
        out[i:i+n]+=np.fft.irfft(mag*ph,n)*win
    out=out[:L]; out*=g/np.sqrt(np.mean(out[:n]**2)+1e-12)
    out*=np.exp(-np.arange(L)/SR/decay)
    xf=int(0.06*SR); y=np.concatenate([x,np.zeros(L-xf)])
    ramp=np.linspace(0,1,xf)
    y[len(x)-xf:len(x)]*=np.sqrt(1-ramp)
    y[len(x)-xf:]+=out*np.concatenate([np.sqrt(ramp),np.ones(L-xf)])
    return y
# name: (start s, end s, highpass Hz, tail rebuild (keep s, length s, decay s) or None)
cuts={'camera_flash':(2.84,3.46,40,None),'metal_riser':(5.40,6.88,60,None),'right':(8.20,8.71,80,None),
      'wrong':(9.10,9.67,40,None),'vine_boom':(11.48,12.28,25,(0.10,0.9,0.30)),'bass_impact':(13.71,14.84,25,(0.12,1.0,0.35))}
for k,(a,b,h,tail) in cuts.items():
    x=load(a,b)
    x=nr.reduce_noise(y=x,sr=SR,y_noise=noise,stationary=True,prop_decrease=0.85,n_fft=2048)
    x=hp(x,h)
    if tail: x=extend_tail(x,*tail)
    fi,fo=int(0.003*SR),int(0.05*SR if not tail else 0.15*SR)
    x[:fi]*=np.linspace(0,1,fi); x[-fo:]*=np.linspace(1,0,fo)**2
    sf.write(os.path.join(out_dir, f'{k}.wav'),x/np.abs(x).max()*0.89,SR); print(k,round(len(x)/SR,2))
