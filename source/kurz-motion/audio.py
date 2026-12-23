"""Procedural score + sound design for the motion piece, cue-locked to index.html's timeline."""
import numpy as np
from scipy import signal
import wave, sys

SR = 48000
DUR = 60.0
N = int(SR * DUR)
rng = np.random.default_rng(7)
music = np.zeros((N, 2))
sfx = np.zeros((N, 2))

def t_(d): return np.arange(int(SR * d)) / SR
def sos_bp(lo, hi, order=2): return signal.butter(order, [lo, hi], btype='band', fs=SR, output='sos')
def lp(x, f, o=2): return signal.sosfilt(signal.butter(o, f, fs=SR, output='sos'), x)
def hp(x, f, o=2): return signal.sosfilt(signal.butter(o, f, btype='high', fs=SR, output='sos'), x)
def bp(x, lo, hi, o=2): return signal.sosfilt(sos_bp(lo, hi, o), x)
def noise(d): return rng.standard_normal(int(SR * d))

def place(buf, x, at, gain=1.0, pan=0.0):
    i = int(at * SR)
    if i >= N: return
    x = x[: N - i]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[i:i + len(x), 0] += x * gain * l * 1.414
    buf[i:i + len(x), 1] += x * gain * r * 1.414

def env_ad(n, a, d):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)

# ---------------- sound effects ----------------
def swoosh(d=0.6, f0=500, f1=3500, peak=0.55):
    """noise with a moving band-pass, done in the STFT domain"""
    x = noise(d + 0.2)
    f, tt, Z = signal.stft(x, SR, nperseg=1024)
    prog = np.clip(tt / d, 0, 1)
    fc = f0 * (f1 / f0) ** prog
    mask = np.exp(-0.5 * (np.log2((f[:, None] + 1) / fc[None, :]) / 0.9) ** 2)
    _, y = signal.istft(Z * mask, SR, nperseg=1024)
    y = y[: len(x)]
    tt2 = np.arange(len(y)) / SR
    e = np.where(tt2 < d * peak, (tt2 / (d * peak)) ** 2, np.exp(-(tt2 - d * peak) / (d * 0.28)))
    y = y * e
    return y / (np.abs(y).max() + 1e-9)

def thud(f=55, d=0.9):
    t = t_(d)
    ph = 2 * np.pi * np.cumsum(f * (1 + 1.8 * np.exp(-t / 0.04))) / SR
    y = np.sin(ph) * np.exp(-t / 0.28)
    y += lp(noise(d), 300) * np.exp(-t / 0.05) * 0.6
    return y / np.abs(y).max()

def metal(f=118, d=1.6):
    t = t_(d)
    parts = [(1, 1, .9), (2.76, .6, .5), (5.40, .4, .32), (8.93, .25, .2), (13.3, .15, .12)]
    y = sum(a * np.sin(2 * np.pi * f * k * t + rng.random() * 6) * np.exp(-t / dd) for k, a, dd in parts)
    return y / np.abs(y).max()

def slam():
    y = thud(46, 1.4) * 1.0
    m = metal(112, 1.4); y[: len(m)] += m * 0.35
    c = bp(noise(0.5), 300, 4000) * np.exp(-t_(0.5) / 0.06); y[: len(c)] += c * 0.5
    return y / np.abs(y).max()

def click():  # typewriter key
    d = 0.05; t = t_(d)
    y = bp(noise(d), 1800, 7000) * np.exp(-t / 0.004)
    y += np.sin(2 * np.pi * (700 + rng.random() * 200) * t) * np.exp(-t / 0.012) * 0.5
    return y / np.abs(y).max()

def marker(d=0.45):  # felt-tip scratch
    t = t_(d)
    y = bp(noise(d), 2200, 7500)
    am = 0.6 + 0.4 * np.abs(np.sin(2 * np.pi * (9 + rng.random() * 5) * t + rng.random()))
    e = np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.06)
    y = y * am * e
    return y / (np.abs(y).max() + 1e-9)

def pop(f0=900, f1=280, d=0.12):
    t = t_(d)
    ph = 2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-t / 0.02)) / SR
    return np.sin(ph) * np.exp(-t / 0.035)

def knock(f=220):
    d = 0.22; t = t_(d)
    y = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t / dd) for k, a, dd in [(1, 1, .05), (2.31, .5, .03), (4.1, .3, .015)])
    y += bp(noise(d), 500, 3000) * np.exp(-t / 0.006) * 0.4
    return y / np.abs(y).max()

def tape_slap():
    d = 0.25; t = t_(d)
    y = bp(noise(d), 400, 5000) * np.exp(-t / 0.03) + np.sin(2 * np.pi * 140 * t) * np.exp(-t / 0.04) * 0.6
    return y / np.abs(y).max()

def zip_down(d=0.5):
    t = t_(d)
    f = 1400 * (0.22 ** (t / d))
    y = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.25)
    return lp(y, 2500) / 1.0

def riser(d=1.5, f0=180, f1=720):
    t = t_(d)
    f = f0 * (f1 / f0) ** (t / d)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    e = (t / d) ** 1.5 * np.minimum(1, (d - t) / 0.08)
    return y * e

def sea(d=6.5):
    t = t_(d)
    y = lp(noise(d), 600) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.35 * t) ** 2)
    e = np.minimum(1, t / 1.5) * np.minimum(1, (d - t) / 1.5)
    return y * e / np.abs(y).max()

def boom():
    y = thud(40, 2.2)
    s = swoosh(0.25, 4000, 600, 0.1); y[: len(s)] += s * 0.4
    return y / np.abs(y).max()

def type_run(full, start, dur, gain=0.32):
    n = len(full)
    for k, ch in enumerate(full):
        if ch in ' \n': continue
        at = start + (k + 0.5) / n * dur
        place(sfx, click(), at + rng.normal(0, 0.004), gain * (0.8 + rng.random() * 0.4), rng.uniform(-.2, .2))

# ================= Kurzgesagt-style ambient score + sfx =================
def bell(f, d=2.5):  # 2-op FM bell
    t = t_(d)
    mod = np.sin(2*np.pi*f*3.5*t) * 2.2*np.exp(-t/0.4)
    y = np.sin(2*np.pi*f*t + mod) * np.exp(-t/0.9)
    return y * np.minimum(1, t/0.004)
def sparkle(d=0.6):
    y = np.zeros(int(SR*d))
    for k in range(6):
        b = bell(mtof(rng.choice([88, 91, 93, 95, 98, 100])), 0.5); i = int(k*0.05*SR)
        y[i:i+len(b)] += b[:len(y)-i]*0.4
    return y
def sub_swell(d=3.0, f=41):
    t = t_(d); y = np.sin(2*np.pi*f*t) + .3*np.sin(4*np.pi*f*t)
    return y * np.sin(np.pi*np.clip(t/d,0,1))**2
def softpop(f=600):
    t = t_(0.14); ph = 2*np.pi*np.cumsum(f*(1+1.2*np.exp(-t/0.015)))/SR
    return np.sin(ph)*np.exp(-t/0.04)
def warm_pad(notes, d, cutoff=1400):
    t = t_(d); y = np.zeros_like(t)
    for m in notes:
        for det in (-0.1, 0, 0.09):
            y += signal.sawtooth(2*np.pi*mtof(m+det)*t + rng.random()*6)
    y = lp(y, cutoff, 2)
    e = np.minimum(1, t/1.6) * np.minimum(1, (d-t)/1.8)
    return y*e/(len(notes)*3)
def mtof(m): return 440*2**((m-69)/12)

# --- music: D major, 72 BPM, chords every 2 bars (6.67s)
B = 60/72; BAR = 4*B
PROG = [(38, [62, 66, 69, 73]), (35, [59, 62, 66, 69]), (31, [62, 67, 71, 74]), (33, [61, 64, 69, 76])]  # Dmaj7 Bm7 Gmaj7 A6
for b in range(9):
    st = b*2*BAR
    if st >= 51.0: break
    root, ch = PROG[b % 4]
    place(music, warm_pad(ch, 2*BAR+1.8, 1100 if b < 1 else 1600), st, 0.55, 0)
    if b >= 1: place(music, sub_swell(2*BAR, mtof(root-12)), st, 0.35)
    if b >= 1:  # bell arpeggio in 8ths
        arp = [ch[0]+12, ch[2]+12, ch[1]+12, ch[3]+12, ch[2]+12, ch[1]+12, ch[3], ch[2]+12]
        for k in range(16):
            at = st + k*B/2
            if 38.0 < at < 39.2 or at > 50.6: continue
            place(music, bell(mtof(arp[k % 8]), 1.6), at, 0.05 if k % 2 else 0.07, -0.5+(k % 4)/3)
# outro chord
place(music, warm_pad([62, 66, 69, 74, 78], 9.5, 1800), 50.6, 0.6)
place(music, sub_swell(9, mtof(26)), 50.8, 0.4)
for k, m in enumerate([74, 78, 81, 85, 86]):
    place(music, bell(mtof(m), 3.0), 51.2+k*0.55, 0.09, -0.6+k*0.3)
for k, m in enumerate([86, 90, 93]):
    place(music, bell(mtof(m), 3.0), 57.7+k*0.12, 0.08, -0.3+k*0.3)

# --- sfx
place(sfx, swoosh(2.5, 200, 1500, 0.6), 0.0, 0.18)
place(sfx, sparkle(), 0.5, 0.18)
place(sfx, swoosh(3.6, 300, 2500, 0.5), 6.5, 0.22)          # pull back
place(sfx, sub_swell(2.5, 36), 7.0, 0.35)
place(sfx, softpop(500), 8.95, 0.25); place(sfx, softpop(700), 10.0, 0.2)
place(sfx, bell(mtof(81), 1.5), 9.85, 0.12)
place(sfx, swoosh(0.4, 3000, 1200), 14.55, 0.15, 0.6)         # photon launch
t_ = t_
tt = np.arange(int(5.0*SR))/SR                                 # photon hum, panning right->left
hum = (np.sin(2*np.pi*660*tt + 3*np.sin(2*np.pi*6*tt))*0.5 + bp(noise(5.0), 2000, 6000)*0.15) * np.minimum(1, tt/.3) * np.minimum(1, (5-tt)/.2)
for ch, g in ((0, np.linspace(.3, 1, len(tt))), (1, np.linspace(1, .3, len(tt)))):
    i = int(14.6*SR); sfx[i:i+len(tt), ch] += hum*g*0.05
for s in range(0, 500, 20):                                    # timer ticks
    place(sfx, hp(click(), 3000), 14.6 + s/500*5.0, 0.05, 0.1)
place(sfx, bell(mtof(86), 2.5), 19.6, 0.22); place(sfx, sparkle(), 19.62, 0.2, -0.6)
place(sfx, swoosh(1.6, 400, 2400, 0.5), 21.0, 0.18)
place(sfx, softpop(650), 22.05, 0.3, -0.5)
for i in range(1, 109):                                        # row of earths: rising ticks
    place(sfx, softpop(500 + i*9), 23.4 + i/109*2.4 + 0.05, 0.07, -0.7 + i/109*1.4)
place(sfx, bell(mtof(81), 2.0), 25.85, 0.15)
fill = bp(noise(3.2), 3000, 9000) * np.sin(np.pi*np.clip(t_(3.2)/3.2, 0, 1))  # shimmer fill
place(sfx, fill, 26.4, 0.09)
for k in range(24): place(sfx, bell(mtof(rng.choice([86, 88, 90, 93, 95])), .6), 26.5 + k*0.12, 0.025, rng.uniform(-.8, .8))
place(sfx, swoosh(1.2, 600, 2000, 0.6), 30.4, 0.18)
place(sfx, swoosh(1.0, 2500, 500, 0.3), 31.5, 0.3, 0.5)        # wedge flies out
place(sfx, thud(60, 0.8), 31.55, 0.25)
for at in (33.0, 33.4, 33.8): place(sfx, softpop(800), at, 0.18, 0.6)
place(sfx, bell(mtof(88), 1.5), 34.85, 0.12, 0.6)
place(sfx, swoosh(1.3, 200, 5000, 0.95), 37.0, 0.45)          # dive into core
place(sfx, boom(), 38.3, 0.55)
for at, s, pan in ((40.2, 1.0, 0), (41.7, 0.5, -0.6), (42.3, 0.5, 0.6)):  # fusion events
    place(sfx, swoosh(0.9, 300, 1500, 0.95), at - 0.9, 0.12*s, pan)
    place(sfx, thud(70, 0.7), at, 0.35*s, pan); place(sfx, sparkle(), at, 0.22*s, pan)
place(sfx, softpop(900), 39.0, 0.15); place(sfx, bell(mtof(83), 1.5), 40.7, 0.15)
place(sfx, swoosh(1.0, 500, 2000, 0.5), 43.0, 0.2)
place(sfx, sub_swell(1.0, 50), 43.2, 0.3)
for k in range(10): place(sfx, softpop(300 + k*30), 43.25 + k*0.04, 0.05)
place(sfx, bell(mtof(81), 1.5), 43.85, 0.12)
for k in range(60):                                            # crystals dissolving
    at = 45.4 + (k/60)**0.8*4.4
    place(sfx, bell(mtof(rng.choice([88, 90, 93, 95, 97, 100])), .5), at, 0.035, rng.uniform(-.9, .9))
place(sfx, swoosh(4.5, 200, 4000, 0.9), 45.4, 0.25)
place(sfx, boom(), 50.4, 0.5)
place(sfx, bell(mtof(86), 2.0), 52.2, 0.15)
place(sfx, sparkle(), 57.8, 0.25)

duck = np.ones(N)
for at in (38.3, 50.4):
    i = int(at*SR); n = int(1.2*SR); duck[i:i+n] = np.minimum(duck[i:i+n], .4+.6*np.linspace(0, 1, n)**2)
music *= duck[:, None]
rv = np.zeros_like(sfx + music)
src_ = sfx + music*0.6
for dl, g in [(0.043, .3), (0.071, .25), (0.113, .2), (0.167, .16), (0.239, .12), (0.331, .09), (0.457, .06)]:
    k = int(dl*SR); rv[k:, 0] += src_[:-k, 1]*g; rv[k:, 1] += src_[:-k, 0]*g
mix = music*0.85 + sfx + lp(rv.T, 3500).T*0.7
fade = np.ones(N); nf = int(1.2*SR); fade[-nf:] = np.linspace(1, 0, nf)**2; mix *= fade[:, None]
mix = np.tanh(mix*1.1)/np.tanh(1.1); mix /= np.abs(mix).max()/0.89
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes())
print('audio ok')
