"""Procedural score + sound design for the motion piece, cue-locked to index.html's timeline."""
import numpy as np
from scipy import signal
import wave, sys

SR = 48000
DUR = 57.6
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

# ---------------- cue sheet ----------------
S1, S2, S3, S4, S5, S6, S7 = 0, 7.6, 12.4, 22.0, 34.0, 43.0, 51.6
place(sfx, swoosh(0.9, 900, 2600), S1 + 0.05, 0.35)
place(sfx, thud(90, 0.4), S1 + 0.85, 0.25)
place(sfx, marker(0.55), 1.7, 0.18, 0.1)
place(sfx, marker(0.6), 2.55, 0.2, -0.3)
place(sfx, marker(0.4), 3.05, 0.16, -0.4)
place(sfx, marker(0.65), 3.25, 0.12, -0.6)
place(sfx, tape_slap(), 4.2, 0.4, -0.5)
type_run('APRIL 26, 1956', 4.45, 0.8)
type_run('Port Newark, New Jersey', 5.3, 0.8, 0.25)
place(sfx, swoosh(0.78, 300, 5000, 0.92), 6.84, 0.55)
place(sfx, boom(), S2, 0.8)
place(sfx, marker(0.45), S2 + 1.05, 0.2)
place(sfx, zip_down(0.55), S2 + 1.6, 0.13)
place(sfx, marker(0.55), S2 + 2.35, 0.2, 0.2)
for at in [S3, S4, S6]: place(sfx, swoosh(0.6, 400, 3000), at - 0.02, 0.38, 0.4)
for at in [S5, S7]: place(sfx, swoosh(0.6, 300, 2200), at - 0.02, 0.38)
# S3
for i in range(28):
    land = S3 + 1.0 + i * 0.085 + 0.42
    place(sfx, knock(rng.uniform(170, 330)), land, 0.22, rng.uniform(-.5, .5))
place(sfx, marker(0.5), S3 + 2.2, 0.2, -0.4)
place(sfx, tape_slap(), S3 + 4.25, 0.35, 0.5)
type_run('Every sack, barrel and crate\nloaded by hand.', S3 + 4.5, 1.1, 0.24)
for i in range(28):
    place(sfx, pop(1200, 500, 0.06), S3 + 6.7 + ((i * 7) % 28) * 0.018 + 0.25, 0.05, rng.uniform(-.4, .4))
place(sfx, marker(0.45), S3 + 7.05, 0.2, -0.4)
place(sfx, swoosh(0.36, 2500, 400, 0.9), S3 + 7.3, 0.4)
place(sfx, slam(), S3 + 7.64, 0.95)
place(sfx, marker(0.4), S3 + 8.15, 0.17, 0.6)
place(sfx, marker(0.6), S3 + 8.35, 0.13, 0.6)
# S4
place(sfx, pop(700, 260, 0.15), S4 + 0.62, 0.4)
type_run('PORT NEWARK, N.J.', S4 + 0.9, 0.7, 0.26)
place(sfx, thud(120, 0.3), S4 + 1.4, 0.4); place(sfx, tape_slap(), S4 + 1.4, 0.2)
place(sfx, pop(900, 500, 0.08), S4 + 1.95, 0.12)
place(sfx, sea(7.0), S4 + 2.0, 0.09)
place(sfx, pop(700, 260, 0.15), S4 + 8.82, 0.4, -0.4)
type_run('HOUSTON, TEX.', S4 + 9.1, 0.7, 0.26)
place(sfx, swoosh(0.55, 900, 3000), S4 + 9.3, 0.3, 0.5)
type_run('IDEAL-X', S4 + 9.7, 0.35, 0.3)
type_run('Converted WWII tanker\nCargo: 58 containers\nOwner: Malcom McLean\nRoute: Newark → Houston', S4 + 10.0, 1.5, 0.2)
# S5
place(sfx, riser(1.4, 160, 520), S5 + 1.75, 0.1)
place(sfx, pop(500, 200, 0.2), S5 + 3.0, 0.2)
place(sfx, pop(1500, 700, 0.08), S5 + 3.6, 0.3)
place(sfx, marker(0.6), S5 + 4.45, 0.18, 0.2)
place(sfx, marker(0.4), S5 + 5.0, 0.16)
place(sfx, marker(0.45), S5 + 5.2, 0.18, 0.2)
# S6
for i in range(58):
    c, r = i % 29, i // 29
    place(sfx, pop(1800, 1100, 0.04), S6 + 0.55 + (c * 2 + r) * 0.014 + 0.05, 0.05, -0.8 + c / 29 * 1.6)
place(sfx, marker(0.45), S6 + 1.2, 0.18)
place(sfx, swoosh(3.4, 2500, 250, 0.35), S6 + 2.2, 0.22)
prev = 0
for k in range(1, 3000):
    tt = k / 1000 * 2.9
    v = 1 - (1 - tt / 2.9) ** 3
    if int(v * 48) > prev:
        prev = int(v * 48)
        place(sfx, click(), S6 + 3.0 + tt, 0.12, 0.3)
place(sfx, pop(600, 240, 0.2), S6 + 6.0, 0.35)
# S7
place(sfx, thud(70, 0.8), S7 + 0.55, 0.35)
place(sfx, thud(60, 0.9), S7 + 1.15, 0.35)
place(sfx, marker(0.5), S7 + 1.75, 0.2)

# ---------------- music ----------------
BPM = 100; B = 60 / BPM
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def pluck(f, d=0.9):
    t = t_(d)
    y = sum((1 / k ** 1.4) * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (2.5 + k * 2.2)) for k in range(1, 9))
    y *= np.minimum(1, t / 0.003)
    return y
def pad(notes, d):
    t = t_(d)
    y = np.zeros_like(t)
    for m in notes:
        for det in (-0.08, 0, 0.07):
            f = mtof(m + det)
            y += sum((1 / k) * np.sin(2 * np.pi * f * k * t + rng.random() * 6) for k in range(1, 7))
    y = lp(y, 900)
    e = np.minimum(1, t / 0.8) * np.minimum(1, (d - t) / 0.9)
    return y * e / (len(notes) * 6)
def bass(m, d):
    t = t_(d); f = mtof(m)
    y = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t)
    return y * np.minimum(1, t / 0.01) * np.exp(-t / 1.2)

# F major: F  C  Dm  Bb  (two bars each)
PROG = [(53, [65, 69, 72, 77]), (48, [64, 67, 72, 76]), (50, [62, 65, 69, 74]), (46, [62, 65, 70, 74])]
bar = 4 * B
# intro bed (pad only) 0..7.6
place(music, pad([62, 65, 69], 8.2), 0.0, 0.5)
for k in range(6):
    place(music, pluck(mtof([74, 77, 81, 77, 74, 72][k])), 1.2 + k * 1.0, 0.10, rng.uniform(-.3, .3))
# main 7.6 .. 51.6
t0 = S2; nb = int((S7 - S2) / bar) + 1
for b in range(nb):
    st = t0 + b * bar
    if st >= S7: break
    root, ch = PROG[(b // 2) % 4]
    seg = min(bar, S7 - st + 0.6)
    place(music, pad(ch[:3], seg + 0.5), st, 0.32)
    place(music, bass(root - 12 + 12, seg), st, 0.22)
    place(music, bass(root - 12 + 12, 1.0), st + 2.5 * B, 0.12)
    arp = [ch[0], ch[2], ch[1], ch[3], ch[2], ch[1] + 12, ch[3], ch[2]]
    for k in range(8):
        at = st + k * B / 2
        if at >= S7: break
        g = 0.085 if k % 2 == 0 else 0.06
        place(music, pluck(mtof(arp[k] + (12 if b % 4 == 3 and k > 5 else 0))), at, g, -0.4 + 0.8 * (k % 2))
    for k in range(4):  # soft tick on beats
        at = st + k * B
        if at < S7:
            place(music, hp(click(), 3000), at, 0.035 if k % 2 else 0.05, 0.2)
# outro: F chord, slow arpeggio
place(music, pad([65, 69, 72, 77], 6.2), S7, 0.4)
place(music, bass(41, 5.5), S7, 0.25)
for k, m in enumerate([65, 69, 72, 77, 81]):
    place(music, pluck(mtof(m), 2.0), S7 + 0.55 + k * 0.6, 0.11, -0.5 + k * 0.25)

# duck music under the big hits
duck = np.ones(N)
for at, d in [(S2, 1.0), (S3 + 7.64, 1.0)]:
    i = int(at * SR); n = int(d * SR)
    duck[i:i + n] = np.minimum(duck[i:i + n], 0.35 + 0.65 * np.linspace(0, 1, n) ** 2)
music *= duck[:, None]

# light room reverb on sfx (simple multi-tap)
rv = np.zeros_like(sfx)
for dl, g in [(0.031, .22), (0.047, .18), (0.071, .14), (0.113, .10), (0.167, .07)]:
    k = int(dl * SR); rv[k:, 0] += sfx[:-k, 1] * g; rv[k:, 1] += sfx[:-k, 0] * g
sfx = sfx + lp(rv.T, 4000).T * 0.8

mix = music * 0.9 + sfx
fade = np.ones(N); nf = int(0.8 * SR); fade[-nf:] = np.linspace(1, 0, nf) ** 2
mix *= fade[:, None]
mix = np.tanh(mix * 1.2) / np.tanh(1.2)
mix /= np.abs(mix).max() / 0.89
out = (mix * 32767).astype(np.int16)
with wave.open(sys.argv[1] if len(sys.argv) > 1 else 'audio.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print('audio ok', DUR, 's')
