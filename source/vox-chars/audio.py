"""Procedural score + sound design for the motion piece, cue-locked to index.html's timeline."""
import numpy as np
from scipy import signal
import wave, sys

SR = 48000
DUR = 50.0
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

# ======================================================================
# "Why you can't stop scrolling" — cue sheet locked to index.html
# ======================================================================
import json
CUE = json.load(open(__file__.rsplit('/', 1)[0] + '/cues.json'))
def step(t): return np.floor(t * 12) / 12

def tap(gain=1.0):  # soft glass tap of a thumb on a phone
    d = 0.06; t = t_(d)
    y = bp(noise(d), 1500, 6000) * np.exp(-t / 0.003) + np.sin(2 * np.pi * 2400 * t) * np.exp(-t / 0.006) * 0.3
    return y / np.abs(y).max() * gain

def flick():  # thumb swipe: tap + short airy swish
    y = np.zeros(int(0.5 * SR)); a = tap(); y[:len(a)] += a * 0.6
    s = swoosh(0.22, 1800, 5200, 0.4); y[:len(s)] += s * 0.35
    return y

def ping(f=1318.5, d=0.6):  # notification ding
    t = t_(d)
    y = np.sin(2 * np.pi * f * t + 1.2 * np.sin(2 * np.pi * f * 3.5 * t) * np.exp(-t / 0.05))
    y += 0.4 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t / 0.08)
    return y * np.minimum(1, t / 0.002) * np.exp(-t / 0.18)

def buzz(d=0.35):  # phone vibrating on a wooden table
    t = t_(d)
    y = signal.square(2 * np.pi * 172 * t, 0.3) * (0.7 + 0.3 * np.sin(2 * np.pi * 23 * t))
    y = bp(y, 120, 2200) + bp(noise(d), 200, 900) * 0.25
    e = np.minimum(1, t / 0.01) * np.minimum(1, (d - t) / 0.02)
    return y * e / np.abs(y).max()

def peck():
    d = 0.08; t = t_(d)
    y = bp(noise(d), 900, 4000) * np.exp(-t / 0.005) + np.sin(2 * np.pi * 520 * t) * np.exp(-t / 0.015) * 0.8
    return y / np.abs(y).max()

def hopper_ding():
    t = t_(1.0)
    y = sum(a * np.sin(2 * np.pi * 1760 * k * t) * np.exp(-t / dd) for k, a, dd in [(1, 1, .35), (2.0, .3, .15), (2.76, .2, .08)])
    return y

def rattle(d=0.25):  # pellet dropping down a chute
    y = np.zeros(int(d * SR))
    for k in range(6):
        c = knock(900 + rng.random() * 900); i = int(rng.random() * (d - 0.05) * SR)
        y[i:i + len(c)] += c[:len(y) - i] * (0.6 - k * 0.07)
    return y

def coo():  # soft pigeon "hmm-hmm"
    d = 0.55; t = t_(d)
    f = 340 + 60 * np.sin(np.pi * t / d) - 40 * t
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    y = lp(y, 900) * np.sin(np.pi * np.minimum(1, t / d)) ** 2 * (0.75 + 0.25 * np.sin(2 * np.pi * 9 * t))
    return y / np.abs(y).max()

def clunk():  # lever ratchet
    y = np.zeros(int(0.5 * SR))
    for k in range(5):
        c = knock(260 + k * 30); i = int(k * 0.05 * SR); y[i:i + len(c)] += c * (0.5 + k * 0.1)
    th = thud(80, 0.4); i = int(0.3 * SR); y[i:i + len(th)] += th[:len(y) - i] * 0.6
    return y

def reel_whirr(d):
    t = t_(d)
    clicks = (np.sin(2 * np.pi * np.cumsum(38 * np.exp(-t / (d * 0.7)) + 6) / SR) > 0.97).astype(float)
    y = bp(clicks, 1500, 6000) + bp(noise(d), 600, 3000) * 0.15 * np.exp(-t / (d * 0.6))
    return y / (np.abs(y).max() + 1e-9)

def chime(notes, sp=0.07, d=1.2):
    y = np.zeros(int((d + sp * len(notes)) * SR))
    for k, m in enumerate(notes):
        p = ping(mtof(m), d); i = int(k * sp * SR); y[i:i + len(p)] += p
    return y / np.abs(y).max()

def coins(n=26, d=1.4):
    y = np.zeros(int((d + 0.3) * SR))
    for k in range(n):
        f = 2600 + rng.random() * 2200; tt = t_(0.18)
        c = (np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(2 * np.pi * f * 1.48 * tt)) * np.exp(-tt / 0.05)
        i = int((rng.random() ** 1.6) * d * SR); y[i:i + len(c)] += c * (0.25 + rng.random() * 0.3)
    return y / np.abs(y).max()

def tick(): return hp(click(), 2500)

def mtof(m): return 440 * 2 ** ((m - 69) / 12)

# ---- word-reveal pops & highlighter swipes for captions ----
import os
VO = os.environ.get('VO')  # path to vo.json -> narrated mix
def caption(at, words_n, gap):
    for k in range(words_n):
        place(sfx, pop(1100, 500, 0.06), at + k * gap + 0.05, 0.02 if VO else 0.05, rng.uniform(-.25, .25))
def hl(at, d=0.45): place(sfx, marker(d), at, 0.16, 0.1)

caption(3.85, 4, .07); caption(6.2, 4, .07); hl(7.0)
caption(10.4, 4, .07); caption(15.4, 6, .07); hl(16.4, 0.6)
caption(19.8, 6, .06); caption(24.9, 7, .06); hl(25.7)
caption(30.3, 7, .05); hl(32.3); caption(33.7, 8, .06); hl(36.9)
caption(40.0, 8, .07); hl(41.8, 0.5)

# ---- night room tone + crickets (bedroom) ----
def room(d):
    t = t_(d); y = lp(noise(d), 250) * 0.6 + lp(noise(d), 2000) * 0.05
    return y / np.abs(y).max()
def cricket():
    d = 0.32; t = t_(d)
    y = np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 30 * t) > 0.2) * np.sin(np.pi * t / d)
    return y
for a, b in [(0, 10.0), (39.0, 50)]:
    place(sfx, room(b - a), a, 0.05)
    x = a + 0.6
    while x < b - 0.6:
        place(sfx, cricket(), x, 0.018, 0.6); x += 1.1 + rng.random() * 1.3

# ---- bedroom part 1: flicks, time-lapse, yawn, whip ----
def phi(tp): return tp / .8 if tp < 3.6 else (3.6 / .8 + (tp - 3.6) / .2 if tp < 6 else 3.6 / .8 + 12 + (tp - 6) / .9)
last = 0
for f in range(1, int(10 * 12)):
    tp = f / 12; k = int(np.floor(phi(tp)))
    if k != last and tp < 9.1:
        fast = 3.6 <= tp < 6.0
        place(sfx, tap(), tp, 0.05 if fast else 0.11, 0.05)
        if not fast: place(sfx, ping(mtof(84 + (k * 5) % 7), 0.4), tp + 0.12, 0.025, rng.uniform(-.3, .3))
    last = k
# time-lapse: clock ticking accelerating + tape-speed swirl
x = 3.6
while x < 6.0:
    place(sfx, tick(), x, 0.06, 0.45); x += max(0.06, 0.25 - (x - 3.6) * 0.12)
place(sfx, riser(2.4, 220, 660), 3.6, 0.05)
place(sfx, swoosh(0.5, 3000, 700), 5.95, 0.12)
# yawn (breathy, filtered noise with a vowel-ish formant)
yt = t_(1.3); yw = bp(noise(1.3), 350, 1300) * np.sin(np.pi * yt / 1.3) ** 1.5
place(sfx, yw / np.abs(yw).max(), 7.0, 0.06)
# whip-zoom into the phone
place(sfx, swoosh(0.85, 400, 6000, 0.85), 9.15, 0.45)
place(sfx, boom(), 9.98, 0.22)

# ---- feed: flicks, counter ticks, marker note ----
for i, f in enumerate(CUE['flicks']):
    place(sfx, flick(), f, 0.25, 0.15)
    place(sfx, tick(), f + 0.25, 0.05, 0.4)
place(sfx, marker(0.7), 12.2, 0.15, -0.4); place(sfx, marker(0.3), 12.9, 0.12, -0.3)

# ---- pigeon: slide transition, tape, pecks, pellets, coos ----
place(sfx, swoosh(0.6, 600, 3000), 19.0, 0.3)
place(sfx, tape_slap(), 20.6, 0.22)
for a in CUE['plan']:
    if a['type'] == 'peck': place(sfx, peck(), a['t0'] + a['d'] * 0.45, 0.17, -0.1)
    if a['type'] == 'pellet':
        place(sfx, hopper_ding(), a['t0'], 0.07, -0.25); place(sfx, rattle(), a['t0'] + 0.05, 0.12, -0.25)
for at in [21.0, 24.2, 27.5]: place(sfx, coo(), at, 0.05, 0.1)
# old-film projector flutter under the 1950s scene
pt = t_(11.6); proj = bp(noise(11.6), 1500, 5000) * (0.5 + 0.5 * (np.sin(2 * np.pi * 24 * pt) > 0.6))
proj *= np.minimum(1, pt / 0.6) * np.minimum(1, (11.6 - pt) / 0.6)
place(sfx, proj / np.abs(proj).max(), 19.2, 0.015)

# ---- slot vs phone ----
place(sfx, swoosh(0.6, 600, 3000), 30.0, 0.3)
for t0, spin in [(30.95, (31.35, [1.2, 1.5, 1.8])), (33.95, (34.35, [1.4, 1.8, 2.3]))]:
    place(sfx, clunk(), t0, 0.32, -0.35)
    s0, ds = spin
    for i, d in enumerate(ds):
        place(sfx, reel_whirr(d), s0, 0.12, -0.45 + i * 0.05)
        place(sfx, knock(420 + i * 60), s0 + d, 0.22, -0.4)
    place(sfx, swoosh(0.4, 1200, 3500), t0 + 0.05, 0.12, 0.45)  # pull-to-refresh drag on the phone
place(sfx, ping(mtof(88)), 32.65, 0.12, 0.45)                       # "+3"
place(sfx, chime([84, 88, 91, 96], 0.07), 36.7, 0.16, 0.45)         # "+48" + hearts
place(sfx, chime([79, 83, 86, 91, 95], 0.06, 1.5), 36.6, 0.18, -0.4)  # 7-7-7 jackpot
place(sfx, coins(), 36.75, 0.2, -0.35)

# ---- bedroom part 2 ----
place(sfx, zip_down(0.5), 39.0, 0.08); place(sfx, swoosh(0.7, 3500, 500), 39.0, 0.25)
place(sfx, knock(180), 39 + 1.6, 0.3, 0.4)             # phone set on the nightstand
place(sfx, swoosh(1.2, 800, 300, 0.5), 39 + 2.4, 0.08)  # sliding down under the blanket
bt = t_(4); br = lp(noise(4), 700) * np.sin(np.pi * ((bt / 2) % 1)) ** 2  # slow sleeping breaths
place(sfx, br / np.abs(br).max(), 39 + 4.0, 0.05)
for a, b in [(7.0, 7.35), (7.5, 7.85)]: place(sfx, buzz(b - a), 39 + a, 0.42, 0.35)
place(sfx, ping(mtof(86), 0.9), 39 + 7.0, 0.06, 0.35)
place(sfx, pop(1500, 600, 0.08), 39 + 7.95, 0.35)       # eye snaps open
place(sfx, metal(330, 1.6), 39 + 7.98, 0.05)

# ======================================================================
# Music: mellow late-night lo-fi, 80 BPM, Dbmaj7 – Cm7 – Bbm7 – Ab
# ======================================================================
BPM = 80; B = 60 / BPM; bar = 4 * B
def ep(m, d=1.6):  # soft electric piano (FM)
    t = t_(d); f = mtof(m)
    y = np.sin(2 * np.pi * f * t + 1.1 * np.exp(-t / 0.4) * np.sin(2 * np.pi * f * t))
    y += 0.15 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t / 0.08)
    return y * np.minimum(1, t / 0.004) * np.exp(-t / 0.9)
def sub(m, d):
    t = t_(d); f = mtof(m + 12); return (np.sin(2 * np.pi * f * t) + 0.2 * np.sin(4 * np.pi * f * t)) * np.minimum(1, t / 0.02) * np.minimum(1, (d - t) / 0.1) * np.exp(-t / 1.4)
def kick():
    d = 0.35; t = t_(d); return np.sin(2 * np.pi * np.cumsum(50 + 90 * np.exp(-t / 0.03)) / SR) * np.exp(-t / 0.12)
def snare():
    d = 0.25; t = t_(d); return (bp(noise(d), 1200, 6000) * 0.8 + np.sin(2 * np.pi * 190 * t) * 0.4) * np.exp(-t / 0.06)
def hat(): d = 0.05; t = t_(d); return hp(noise(d), 7000) * np.exp(-t / 0.012)

PROG = [(37, [60, 65, 68, 72]), (36, [58, 63, 67, 70]), (34, [56, 61, 65, 68]), (32, [56, 60, 63, 67])]
def chord_bar(st, b, beat, end):
    root, ch = PROG[b % 4]
    for k, m in enumerate(ch): place(music, ep(m, 2.4), st + k * 0.018, 0.09, -0.3 + k * 0.2)
    place(music, ep(ch[1] + 12, 1.2), st + 2.5 * B, 0.05, 0.3)
    place(music, sub(root, min(bar, end - st) - 0.05), st, 0.11)
    if st + 2.5 * B < end - 0.3: place(music, sub(root, 1.2), st + 2.5 * B, 0.06)
    if beat:
        for k in range(4):
            at = st + k * B
            if at >= end: break
            if k in (0,) or (k == 2 and beat > 1): place(music, kick(), at, 0.35 if beat > 1 else 0.22)
            if k in (1, 3) and beat > 1: place(music, snare(), at, 0.12, 0.1)
            for h in range(2):
                ah = at + h * B / 2 + (0.03 if h else 0)
                if ah < end: place(music, hat(), ah, 0.05 if h else 0.07, 0.3)

# sections: (start, end, beat-level)
SECT = [(0.3, 9.15, 0), (10.0, 19.0, 1), (19.0, 30.0, 2), (30.0, 39.0, 2), (39.0, 45.9, 0)]
b = 0
for a, e, lvl in SECT:
    st = a
    while st < e - 0.3:
        chord_bar(st, b, lvl, e); st += bar; b += 1
# vinyl crackle throughout
cr = np.zeros(N)
idx = rng.integers(0, N, 1400); cr[idx] = rng.standard_normal(1400)
cr = hp(cr, 1500) + lp(noise(DUR), 120) * 0.02
place(music, cr[:N] / np.abs(cr).max(), 0, 0.06)
# music cuts out for the buzz; one soft chord after the eye opens
gate = np.ones(N); i0 = int(45.85 * SR); i1 = int(45.95 * SR); gate[i0:i1] = np.linspace(1, 0, i1 - i0); gate[i1:] = 0
music *= gate[:, None]
for k, m in enumerate([61, 65, 68, 72, 77]): place(music, ep(m, 3.0), 47.3 + k * 0.12, 0.08, -0.4 + k * 0.2)
place(music, sub(37, 2.6), 47.3, 0.15)

# duck music under the whip and the jackpot
duck = np.ones(N)
for at, d in [(9.15, 1.0), (36.6, 1.2)]:
    i = int(at * SR); n = int(d * SR)
    duck[i:i + n] = np.minimum(duck[i:i + n], 0.4 + 0.6 * np.linspace(0, 1, n) ** 2)
music *= duck[:, None]

vo = np.zeros(N)
if VO:
    import soundfile as sf
    base = os.path.dirname(VO)
    for ln in json.load(open(VO)):
        x, sr = sf.read(os.path.join(base, ln['file']))
        if x.ndim > 1: x = x.mean(1)
        x = signal.resample_poly(x, SR, sr)
        i = int(ln['at'] * SR); x = x[:N - i]; vo[i:i + len(x)] += x
    vo = hp(vo, 90)
    vo = vo + 0.35 * bp(vo, 2500, 6000)            # a little presence
    env = np.sqrt(np.clip(lp(vo ** 2, 12), 1e-12, None))          # gentle compression
    thr = np.percentile(env[env > 1e-3], 60)
    vo = vo * np.minimum(1, (thr / env) ** 0.4)
    vo /= np.abs(vo).max()
    # duck music and effects under the voice
    act = lp((np.abs(vo) > 0.02).astype(float), 3)
    act = np.clip(act * 4, 0, 1)
    music *= (1 - 0.7 * act)[:, None]
    sfx *= (1 - 0.3 * act)[:, None]
rv = np.zeros_like(sfx)
for dl, g in [(0.031, .22), (0.047, .18), (0.071, .14), (0.113, .10), (0.167, .07)]:
    k = int(dl * SR); rv[k:, 0] += sfx[:-k, 1] * g; rv[k:, 1] += sfx[:-k, 0] * g
sfx = sfx + lp(rv.T, 4000).T * 0.8
mrv = np.zeros_like(music)
for dl, g in [(0.09, .3), (0.17, .22), (0.26, .15), (0.38, .1)]:
    k = int(dl * SR); mrv[k:, 0] += music[:-k, 1] * g; mrv[k:, 1] += music[:-k, 0] * g
music = music + lp(mrv.T, 2500).T

mix = music * 0.85 + sfx
VOG = float(os.environ.get('VOGAIN', '0.8'))
if VO: mix += (vo * VOG)[:, None]
if VO:
    m = act > 0.5; r = lambda x: 20 * np.log10(np.sqrt(np.mean(x[m] ** 2)) + 1e-9)
    print('during VO  voice %.1f dB  music %.1f dB  sfx %.1f dB' % (r(vo * VOG), r(music.mean(1) * 0.85), r(sfx.mean(1))))
fade = np.ones(N); nf = int(1.0 * SR); fade[-nf:] = np.linspace(1, 0, nf) ** 2
fi = int(0.4 * SR); fade[:fi] *= np.linspace(0, 1, fi)
mix *= fade[:, None]
mix = np.tanh(mix * 1.2) / np.tanh(1.2)
mix /= np.abs(mix).max() / 0.89
out = (mix * 32767).astype(np.int16)
with wave.open(sys.argv[1] if len(sys.argv) > 1 else 'audio.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print('audio ok', DUR, 's')
