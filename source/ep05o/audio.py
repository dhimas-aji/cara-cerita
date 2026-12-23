"""Procedural score + sound design for the motion piece, cue-locked to index.html's timeline."""
import numpy as np
from scipy import signal
import wave, sys

SR = 48000
import re, json, os
TLs = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'timing.js')).read()
L = [tuple(map(float, m)) for m in re.findall(r'\[\s*([\d.]+)\s*,\s*([\d.]+)\s*\]', TLs)]
A = [a for a, b in L]; Bn = [b for a, b in L]
DUR = Bn[9] - 0.04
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
VO = os.environ.get('VO')


# ---------------- extra effects ----------------
def creak(d=0.45):  # small hinge creak
    t = t_(d); f = 520 + 160 * np.sin(2 * np.pi * 2.2 * t) + 90 * t
    y = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (0.5 + 0.5 * np.sin(2 * np.pi * 31 * t))
    return bp(y, 600, 3200) * np.sin(np.pi * t / d) ** 2
def crash():
    d = 1.3; t = t_(d); y = bp(noise(d), 300, 5000) * np.exp(-t / 0.18)
    for k in range(6): y[int(rng.random() * 0.5 * SR):][:int(0.2 * SR)] += lp(noise(0.2), 900) * np.exp(-t_(0.2) / 0.04) * 1.4
    return y / np.abs(y).max()
def projector(d):
    t = t_(d); y = (np.sin(2 * np.pi * 24 * t) > 0.6).astype(float)
    y = bp(np.diff(y, prepend=0) * 1.0 + 0.04 * noise(d), 900, 4000) + 0.25 * lp(noise(d), 160)
    return y * np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 0.4)
def receive():  # two-note message ping
    y = np.zeros(int(0.7 * SR)); a = ping(1046.5, 0.5); b = ping(1568, 0.5)
    y[:len(a)] += a; y[int(0.09 * SR):][:len(b)] += b; return y / np.abs(y).max()
def gliss(f0, f1, d=0.7):
    t = t_(d); f = f0 * (f1 / f0) ** (t / d); y = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    return y * np.minimum(1, t / 0.02) * np.exp(-t / (d * 0.6))
def pencil(d=0.8): return marker(d)
def drip():
    t = t_(0.18); return np.sin(2 * np.pi * np.cumsum(700 + 1400 * t / 0.18) / SR) * np.exp(-t / 0.05)

def caption(at, n, gap=.07):
    for k in range(n): place(sfx, pop(1100, 500, 0.06), at + k * gap + 0.05, 0.02 if VO else 0.05, rng.uniform(-.25, .25))
def hl(at, d=0.45): place(sfx, marker(d), at, 0.16, 0.1)
def wh(at, g=0.22): place(sfx, swoosh(0.6, 400, 3000), at, g)

# ======================================================================
# Music: warm, curious lo-fi, 86 BPM, Fmaj7 – Em7 – Dm7 – Cmaj7
# ======================================================================
BPM = 90; B = 60 / BPM; bar = 4 * B
def ep(m, d=1.6):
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
def pluck(m, d=0.5):
    t = t_(d); f = mtof(m); return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * np.exp(-t / 0.14) * np.minimum(1, t / 0.003)




def drone(d):
    t = t_(d); y = np.zeros(len(t))
    for m, a in [(38, .5), (45, .35), (50, .3), (53, .22), (57, .12)]:
        f = mtof(m); y += a * np.sin(2 * np.pi * f * t + 0.3 * np.sin(2 * np.pi * 0.2 * t)) * (1 + 0.15 * np.sin(2 * np.pi * (0.13 + m * 0.003) * t))
    y += lp(noise(d), 400) * 0.08
    return y * np.minimum(1, t / 0.15) * np.minimum(1, (d - t) / 0.2) * (0.6 + 0.4 * t / d)
def heartbeat(at, g):
    place(sfx, thud(48, 0.35), at, g); place(sfx, thud(44, 0.35), at + 0.22, g * 0.7)
def stab(chord, d=1.6):
    t = t_(d); y = np.zeros(len(t))
    for m in chord:
        f = mtof(m); y += signal.sawtooth(2 * np.pi * f * t + rng.random() * 6) + 0.6 * signal.sawtooth(2 * np.pi * f * 1.003 * t)
    y = lp(y, 2200) * np.minimum(1, t / 0.01) * np.exp(-t / 0.55)
    return y / np.abs(y).max()
def wah(d=0.9):  # sad "yaaah" trombone
    y = np.zeros(int(d * SR) * 2)
    for k, (f0, f1) in enumerate([(392, 370), (370, 349), (349, 262)]):
        dd = 0.28 if k < 2 else 0.6; t = t_(dd); f = f0 * (f1 / f0) ** (t / dd) * (1 + 0.012 * np.sin(2 * np.pi * 6 * t) * (k == 2))
        x = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR); x = lp(x, 1100) * (0.6 + 0.4 * np.exp(-t / 0.1)) * np.minimum(1, t / 0.02) * np.minimum(1, (dd - t) / 0.05)
        i = int(k * 0.3 * SR); y[i:i + len(x)] += x
    return y / np.abs(y).max()
def scratch(d=1.2):
    t = t_(d); y = bp(noise(d), 1500, 6000) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 7 * t))) ** 2
    return y * np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.1)
def snap():
    y = np.zeros(int(0.5 * SR)); k = knock(420); y[:len(k)] += k; th = thud(110, 0.3); y[:len(th)] += th * 0.5
    return y / np.abs(y).max()
def beep(f=1200, d=0.12):
    t = t_(d); return np.sin(2 * np.pi * f * t) * np.minimum(1, t / 0.005) * np.minimum(1, (d - t) / 0.01)


def stampfx(at, g=0.35): place(sfx, slam(), at, g)
def paper(at, g=0.18):
    s = swoosh(0.3, 1500, 5000, 0.3); place(sfx, s, at, g); place(sfx, tape_slap(), at + 0.2, g * 0.6)
def splash(d=0.9):
    t = t_(d); y = bp(noise(d), 300, 4000) * np.exp(-t / 0.12) * np.minimum(1, t / 0.004)
    for k in range(10):
        f = rng.uniform(500, 1400); dd = 0.06; tt = t_(dd)
        b = np.sin(2 * np.pi * np.cumsum(f * (1 + 2.5 * tt / dd)) / SR) * np.sin(np.pi * tt / dd)
        i = int(rng.uniform(0.05, 0.6) * SR); y[i:i + len(b)] += b * 0.25
    return y / np.abs(y).max()
def chatter(at, g=0.05, n=9):
    for k in range(n): place(sfx, hp(click(), 1800), at + k * 0.055 + rng.uniform(0, .01), g, rng.uniform(-.2, .2))
def jet(d=2.6):
    t = t_(d); y = lp(noise(d), 900) * 0.7 + bp(noise(d), 1500, 5000) * 0.3
    return y * np.minimum(1, t / 0.6) * np.minimum(1, (d - t) / 0.8)
def cricket(at, g=0.035):
    for k in range(3):
        d = 0.05; t = t_(d); y = np.sin(2 * np.pi * 4600 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 60 * t)) * np.sin(np.pi * t / d)
        place(sfx, y, at + k * 0.07, g, 0.4)
def tickt(at, n, sp=0.25, g=0.08):
    for k in range(n): place(sfx, tick(), at + k * sp, g)

TAIL = A[9] + 5.6
RIDE2 = A[4] + 3.15
def engine(d, rev=1.0):
    t = t_(d); f = (42 + 8 * rev + 3 * np.sin(2 * np.pi * 0.7 * t)) * (1 + 0.04 * np.sin(2 * np.pi * 9 * t))
    y = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR) * 0.6 + bp(noise(d), 80, 400) * 0.5
    y = lp(y, 500) * (0.8 + 0.2 * np.sin(2 * np.pi * 17 * t))
    return y * np.minimum(1, t / 0.25) * np.minimum(1, (d - t) / 0.35) / 1.2
def rainbed(d):
    t = t_(d); y = bp(noise(d), 700, 7000) * 0.5 + lp(noise(d), 300) * 0.3
    idx = rng.integers(0, len(t), int(d * 60)); dr = np.zeros(len(t)); dr[idx] = rng.uniform(.3, 1, len(idx)); y += hp(dr, 2500) * 1.2
    return y * np.minimum(1, t / 0.6) * np.minimum(1, (d - t) / 0.5)
def stars(at, n, sp=0.14, up=True):
    for k in range(n):
        place(sfx, tap(), at + k * sp, 0.25); place(sfx, chime([76 + [0, 2, 4, 7, 9][k] if up else 64], 0.05, 0.5), at + k * sp, 0.05)
# ---- hook: the rating screen ----
caption(-0.02, 3, .15); caption(1.6, 3, .15); caption(3.3, 4, .13)
place(sfx, tap(), 4.12, 0.3); place(sfx, tap(), 4.22, 0.35); hl(4.3, 0.4); place(sfx, wah(0.9), 4.45, 0.05)
# ---- the good ride ----
wh(A[1] - 0.3); place(sfx, engine(A[2] - A[1] + 1.0), A[1] - 0.25, 0.11)
place(sfx, pop(900, 350, 0.12), A[1] + 1.35, 0.14, -0.3); place(sfx, marker(1.0), A[1] + 1.55, 0.09)
place(sfx, pop(1000, 400, 0.12), A[1] + 2.8, 0.14, 0.3); place(sfx, pop(1200, 500, 0.1), A[1] + 3.9, 0.14, -0.2); chatter(A[1] + 3.95, 0.05, 6)
place(sfx, pop(800, 300, 0.12), A[1] + 4.25, 0.15); tickt(A[1] + 4.35, 6, 0.13, 0.07); place(sfx, chime([84, 88], 0.06, 0.8), A[1] + 5.1, 0.05)
# ---- the bad ending at the alley ----
wh(A[2] - 0.35); place(sfx, gliss(1100, 800, 0.35), A[2] + 0.55, 0.05)
place(sfx, rainbed(A[4] - 0.3 - (A[2] + 2.4)), A[2] + 2.4, 0.07)
place(sfx, boom(), A[2] + 2.5, 0.12); place(sfx, swoosh(0.3, 1500, 6000), A[2] + 3.85, 0.12)
place(sfx, swoosh(0.3, 1500, 5000), A[2] + 4.0, 0.08); place(sfx, tape_slap(), A[2] + 4.3, 0.18)
place(sfx, engine(1.3, 1.6), A[2] + 4.5, 0.12)
place(sfx, swoosh(0.6, 400, 2500), A[3] + 1.7, 0.14); caption(A[3] + 1.75, 3, .13)
place(sfx, tap(), A[3] + 2.8, 0.3); place(sfx, tap(), A[3] + 2.9, 0.35); place(sfx, wah(0.9), A[3] + 3.0, 0.05); hl(A[3] + 3.25, 0.4)
# ---- replay ----
place(sfx, scratch(0.8), A[4] - 0.35, 0.12); place(sfx, gliss(1400, 300, 0.6), A[4] - 0.3, 0.05)
place(sfx, engine(3.6, 2.2), A[4] - 0.2, 0.1)
for k, dt in enumerate([0.6, 1.0, 1.4]): place(sfx, pop(1000 + k * 150, 450, 0.1), A[4] + dt, 0.13, -0.3 + k * 0.3)
stampfx(A[4] + 2.05, 0.34)
# ---- the good ending ----
place(sfx, rainbed(A[6] - 0.35 - RIDE2), RIDE2, 0.07)
place(sfx, gliss(1100, 800, 0.35), RIDE2 + 0.4, 0.05); place(sfx, pop(900, 350, 0.12), RIDE2 + 0.6, 0.15)
place(sfx, engine(1.3, 1.0), RIDE2 + 2.1, 0.1); place(sfx, chime([79, 84], 0.08, 0.9), RIDE2 + 3.0, 0.04)
place(sfx, swoosh(0.6, 400, 2500), A[5] - 0.2, 0.14); stars(A[5] + 0.05, 5)
place(sfx, pop(700, 300, 0.12), A[5] + 0.95, 0.15); place(sfx, coins(8, 0.6), A[5] + 1.0, 0.07)
# ---- Kahneman graph ----
wh(A[6] - 0.35); paper(A[6] + 0.05); place(sfx, marker(1.4), A[6] + 0.3, 0.08)
place(sfx, pop(700, 300, 0.12), A[6] + 1.85, 0.12); place(sfx, marker(0.3), A[6] + 3.0, 0.2); place(sfx, thud(70, 0.4), A[6] + 3.05, 0.15)
place(sfx, pop(1000, 400, 0.12), A[6] + 5.6, 0.15); place(sfx, chime([84], 0.06, 0.8), A[6] + 5.65, 0.05)
place(sfx, gliss(700, 220, 0.45), A[6] + 6.4, 0.04); place(sfx, gliss(500, 1100, 0.45), A[6] + 6.75, 0.04)
# ---- ice-water study ----
wh(A[7] - 0.35); place(sfx, splash(0.9), A[7] - 0.2, 0.2); place(sfx, tape_slap(), A[7] + 0.1, 0.2)
place(sfx, swoosh(0.3, 1500, 6000), A[7] + 2.7, 0.12); place(sfx, marker(0.5), A[7] + 2.75, 0.1); place(sfx, marker(0.4), A[7] + 3.45, 0.1)
for k in range(7): place(sfx, pop(1300 + k * 40, 700, 0.05), A[7] + 3.9 + k * 0.09, 0.07, -0.3 + k * 0.1)
stampfx(A[7] + 5.6, 0.34); place(sfx, chime([79, 84, 88], 0.06, 0.9), A[7] + 6.35, 0.05)
# ---- the story at the warung ----
wh(A[8] - 0.35); place(sfx, pop(800, 300, 0.12), A[8] + 0.1, 0.12)
place(sfx, chime([84, 88], 0.06, 0.8), A[8] + 3.4, 0.06); chatter(A[8] + 3.45, 0.05, 8)
place(sfx, pop(900, 350, 0.12), A[8] + 5.3, 0.14); chatter(A[8] + 5.4, 0.06, 10)
paper(A[9] - 0.05); place(sfx, marker(0.3), A[9] + 2.4, 0.2); place(sfx, thud(70, 0.4), A[9] + 2.45, 0.15)
place(sfx, swoosh(0.6, 600, 2500), A[9] + 3.45, 0.12); caption(A[9] + 3.45, 3, .15)
place(sfx, pop(900, 350, 0.12), A[9] + 4.0, 0.15); place(sfx, chime([79, 84, 88, 91], 0.06, 1.1), A[9] + 4.05, 0.06); hl(A[9] + 4.1, 0.4)
place(sfx, gliss(700, 160, 0.5), TAIL - 0.02, 0.06); place(sfx, thud(60, 0.6), TAIL, 0.25)


PROG = [(29, [60, 64, 65, 69]), (28, [59, 62, 64, 67]), (26, [57, 60, 62, 65]), (24, [55, 59, 60, 64])]
MEL = [[77, 76, 72, None], [76, 74, 71, None], [74, 72, 69, None], [72, 71, 67, 64]]
def chord_bar(st, b, beat, end, mel=False):
    root, ch = PROG[b % 4]
    for k, m in enumerate(ch): place(music, ep(m, 2.4), st + k * 0.018, 0.085, -0.3 + k * 0.2)
    place(music, sub(root, min(bar, end - st) - 0.05), st, 0.10)
    if st + 2.5 * B < end - 0.3: place(music, sub(root, 1.2), st + 2.5 * B, 0.05)
    if mel:
        for k, m in enumerate(MEL[b % 4]):
            at = st + (k * 1.0 + (0.5 if k == 3 else 0)) * B
            if m and at < end - 0.2: place(music, pluck(m), at, 0.05, 0.35)
    if beat:
        for k in range(4):
            at = st + k * B
            if at >= end: break
            if k == 0 or (k == 2 and beat > 1): place(music, kick(), at, 0.32 if beat > 1 else 0.2)
            if k in (1, 3) and beat > 1: place(music, snare(), at, 0.10, 0.1)
            for h in range(2):
                ah = at + h * B / 2 + (0.03 if h else 0)
                if ah < end: place(music, hat(), ah, 0.045 if h else 0.06, 0.3)



SECT = [(0.0, A[1] - 0.3, 1, True), (A[1] - 0.3, A[2] - 0.35, 1, True), (A[2] - 0.35, A[4] - 0.3, 0, False), (A[4] - 0.3, A[6] - 0.35, 1, True),
        (A[6] - 0.35, A[8] - 0.35, 0, False), (A[8] - 0.35, DUR, 1, True)]
b = 0
for a, e, lvl, mel in SECT:
    st = a
    while st < e - 0.3:
        chord_bar(st, b, lvl, e, mel); st += bar; b += 1

cr = np.zeros(N); idx = rng.integers(0, N, 1500); cr[idx] = rng.standard_normal(1500)
cr = hp(cr, 1500) + lp(noise(DUR), 120) * 0.02
place(music, cr[:N] / np.abs(cr).max(), 0, 0.05)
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
fade = np.ones(N); nf = int(0.03 * SR); fade[-nf:] = np.linspace(1, 0, nf) ** 2
fi = int(0.005 * SR); fade[:fi] *= np.linspace(0, 1, fi)
mix *= fade[:, None]
mix = np.tanh(mix * 1.2) / np.tanh(1.2)
mix /= np.abs(mix).max() / 0.89
out = (mix * 32767).astype(np.int16)
with wave.open(sys.argv[1] if len(sys.argv) > 1 else 'audio.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print('audio ok', DUR, 's')
