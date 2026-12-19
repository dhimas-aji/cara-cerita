"""Sound for the Kurzgesagt-like hook test: warm ambient pad, twinkles, phone sounds, a glass-shatter break, then a cold drone."""
import numpy as np, soundfile as sf, sys, wave
from scipy import signal
SR = 48000; DUR = 8.6; N = int(SR * DUR); rng = np.random.default_rng(3)
T2, TB = 3.15, 4.3
def t_(d): return np.arange(int(SR * d)) / SR
def lp(x, f, o=2): return signal.sosfilt(signal.butter(o, f, fs=SR, output='sos'), x)
def hp(x, f, o=2): return signal.sosfilt(signal.butter(o, f, btype='high', fs=SR, output='sos'), x)
def bp(x, a, b, o=2): return signal.sosfilt(signal.butter(o, [a, b], btype='band', fs=SR, output='sos'), x)
def noise(d): return rng.standard_normal(int(SR * d))
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
music = np.zeros((N, 2)); sfx = np.zeros((N, 2))
def place(buf, x, at, g=1.0, pan=0.0):
    i = int(at * SR)
    if i >= N: return
    if i < 0: x = x[-i:]; i = 0
    x = x[:N - i] * g; buf[i:i + len(x), 0] += x * np.sqrt((1 - pan) / 2); buf[i:i + len(x), 1] += x * np.sqrt((1 + pan) / 2)
def pad(notes, d, cut=1800, att=0.8, rel=1.2):
    t = t_(d); y = np.zeros(len(t))
    for m in notes:
        for det in (-0.06, 0.06):
            f = mtof(m) * 2 ** (det / 12); y += signal.sawtooth(2 * np.pi * f * t + rng.random() * 6) * 0.5
    y = lp(y, cut, 3); env = np.minimum(1, t / att) * np.minimum(1, np.maximum(0, d - t) / rel)
    return y * env / len(notes)
def bell(m, d=1.6):
    t = t_(d); f = mtof(m)
    y = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t / 0.3) + 0.25 * np.sin(2 * np.pi * 5.4 * f * t) * np.exp(-t / 0.12)
    return y * np.exp(-t / 0.7) * np.minimum(1, t / 0.002)
def swell(d, f0=300, f1=3000):
    t = t_(d); y = noise(d); out = np.zeros(len(t)); seg = 2400
    for k in range(0, len(t), seg):
        f = f0 * (f1 / f0) ** (k / len(t)); out[k:k + seg] = bp(y[k:k + seg], f * .7, min(f * 1.4, 20000))
    return out * (t / d) ** 2
def boom(d=2.5):
    t = t_(d); return np.sin(2 * np.pi * np.cumsum(38 + 60 * np.exp(-t / 0.08)) / SR) * np.exp(-t / 0.9) + lp(noise(d), 200) * np.exp(-t / 0.3) * 0.6
def shatter(d=1.6):
    y = hp(noise(d), 3000) * np.exp(-t_(d) / 0.12)
    for k in range(40):
        a = rng.uniform(0, 1.2) ** 1.8; f = rng.uniform(2500, 7500); dd = 0.12; tt = t_(dd)
        tk = np.sin(2 * np.pi * f * tt) * np.exp(-tt / 0.03); i = int(a * SR); y[i:i + len(tk)] += tk * rng.uniform(.2, .6)
    return y / np.abs(y).max()
def buzz(d=0.3):
    t = t_(d); return lp(signal.square(2 * np.pi * 150 * t) * (0.6 + 0.4 * np.sin(2 * np.pi * 30 * t)), 900) * np.minimum(1, np.minimum(t, d - t) / 0.02)
def pop(f0=1200, f1=500, d=0.1):
    t = t_(d); return np.sin(2 * np.pi * np.cumsum(f0 * (f1 / f0) ** (t / d)) / SR) * np.exp(-t / 0.03)
def ding():
    return bell(88, 1.0) * 0.6 + bell(93, 1.0) * 0.4

# ---- music: warm until the break, then a cold drone ----
place(music, pad([53, 57, 60, 64], 2.4), 0, 0.5)          # Fmaj7
place(music, pad([50, 53, 57, 60, 64], 2.4), 1.95, 0.5)   # Dm9
place(music, pad([46, 53, 57, 62], 1.9, att=.4, rel=.2), 3.75, 0.45)  # Bbmaj7, cut by the break
for k, m in enumerate([72, 76, 79, 84, 81, 79, 76, 72, 74, 77, 81, 79]):
    at = 0.05 + k * 0.33
    if at < TB - 0.1: place(music, bell(m, 1.2), at, 0.07, -0.5 + (k % 5) * 0.25)
cold = pad([38, 45, 50, 53], DUR - TB, cut=700, att=1.2, rel=0.6); place(music, cold, TB + 0.2, 0.55)
t = t_(DUR - TB); air = bp(noise(DUR - TB), 1800, 4000) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.3 * t)) * np.minimum(1, t / 1.5); place(music, air, TB + 0.2, 0.05)
place(music, bell(69, 3.0), TB + 1.2, 0.05, 0.3); place(music, bell(64, 3.0), TB + 2.6, 0.04, -0.3)
# ---- effects ----
for k, a in enumerate([0.5 + 1.15 * (j + 1) / 3 for j in range(3)]): place(sfx, bell(91 + k * 2, 0.8), a - 0.05, 0.05)
place(sfx, swell(1.0, 800, 5000), 0.5, 0.04)
place(sfx, swell(0.5, 300, 1500), T2 - 0.35, 0.06)
place(sfx, pop(900, 1400, 0.08), T2 + 0.05, 0.12, 0.2); place(sfx, pop(900, 1400, 0.08), T2 + 0.2, 0.12, 0.2)
place(sfx, buzz(0.25), T2 + 0.1, 0.2); place(sfx, buzz(0.25), T2 + 0.42, 0.2)
place(sfx, ding(), TB - 0.32, 0.12, -0.1)
place(sfx, swell(0.6, 200, 2000), TB - 0.6, 0.12)
place(sfx, boom(2.6), TB, 0.7); place(sfx, shatter(1.6), TB + 0.02, 0.32, 0.1)
for k in range(5): place(sfx, bell(rng.integers(84, 96), 0.6), TB + 0.6 + k * 0.33, 0.025, rng.uniform(-.6, .6))
# ---- voice ----
vo = np.zeros(N); x, sr = sf.read('/home/user/tts/ep05k/v2/hook.wav')
if x.ndim > 1: x = x.mean(1)
x = signal.resample_poly(x, SR, sr); i = int(0.15 * SR); vo[i:i + len(x)] += x[:N - i]
vo = hp(vo, 90); vo = vo + 0.3 * bp(vo, 2500, 6000); vo /= np.abs(vo).max()
act = np.clip(lp((np.abs(vo) > 0.02).astype(float), 3) * 4, 0, 1)
music *= (1 - 0.55 * act)[:, None]
rv = np.zeros_like(music)
for dl, g in [(0.09, .35), (0.17, .27), (0.26, .2), (0.38, .14), (0.55, .09)]:
    k = int(dl * SR); rv[k:, 0] += (music + sfx)[:-k, 1] * g; rv[k:, 1] += (music + sfx)[:-k, 0] * g
mix = music + sfx + lp(rv.T, 3000).T + (vo * 0.8)[:, None]
fade = np.ones(N); nf = int(0.4 * SR); fade[-nf:] = np.linspace(1, 0, nf); mix *= fade[:, None]
mix = np.tanh(mix * 1.2) / np.tanh(1.2); mix /= np.abs(mix).max() / 0.89
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
m = act > 0.5; r = lambda z: 20 * np.log10(np.sqrt(np.mean(z[m] ** 2)) + 1e-9)
print('voice %.1f  music %.1f  sfx %.1f dB' % (r(vo * .8), r(music.mean(1)), r(sfx.mean(1))))
