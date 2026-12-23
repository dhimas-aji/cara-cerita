import json, numpy as np, soundfile as sf
d = 'angga'; S = json.load(open('script.json'))
B = 0.536; dur = [.75,.25,1,1,1,2,.75,.25,1,1,1,2]
TAPS = list(np.round(np.cumsum([0] + [x * B for x in dur[:-1]]), 3))
TAPLEN = TAPS[-1] + 0.6
out = []; t = 0.5
for i in range(len(S)):
    x, sr = sf.read(f'{d}/l{i:02d}.wav')
    env = np.convolve(np.abs(x), np.ones(480)/480, 'same'); on = np.where(env > 0.01)[0]
    seg = x[max(0, on[0]-int(.03*sr)): on[-1]+int(.12*sr)].copy(); seg[:240] *= np.linspace(0,1,240); seg[-480:] *= np.linspace(1,0,480)
    sf.write(f'{d}/s{i:02d}.wav', seg, sr); du = len(seg)/sr
    out.append({'at': round(t,3), 'file': f's{i:02d}.wav', 'dur': round(du,3), 'text': S[i]})
    b = t + du
    if i == 0: tap0 = b + 0.5; t = tap0 + TAPLEN + 0.5
    elif i == 7: tap1 = b + 0.35; t = tap1 + 2.6
    elif i == 11: t = b + 0.3 + 6.3
    else: t = b + (0.95 if i + 1 in (2, 6, 9) else 0.5)
    print(f'{i:2d} {out[-1]["at"]:6.2f} -> {b:6.2f}  {S[i][:50]}')
json.dump(out, open(f'{d}/vo.json','w'), ensure_ascii=False, indent=1)
tl = ',\n'.join(f' [{o["at"]:.2f}, {o["at"]+o["dur"]:.2f}]' for o in out)
open('/home/user/ep02/timing.js','w').write(f'// Voiceover slots [start, end] in seconds, fitted to the generated voiceover.\nwindow.TL = {{L: [\n{tl}\n], TAP0: {tap0:.2f}, TAP1: {tap1:.2f}, TAPS: {json.dumps([float(x) for x in TAPS])}}};\n')
print(open('/home/user/ep02/timing.js').read())
