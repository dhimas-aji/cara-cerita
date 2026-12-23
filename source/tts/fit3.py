# fit3.py ep1|ep2  -> vo.json + timing.js using the tightened lines (s##.wav)
import json, sys, soundfile as sf, numpy as np
ep = sys.argv[1]
if ep == 'ep1':
    d, out_js, S = 'el1/v2', '/home/user/ep01/timing.js', json.load(open('el1/script_ep01_v2.json'))
else:
    d, out_js, S = 'ep02/v2', '/home/user/ep02/timing.js', json.load(open('ep02/script_v2.json'))
dur = [len(sf.read(f'{d}/s{i:02d}.wav')[0]) / 48000 for i in range(len(S))]
B = 0.45; beats = [.75,.25,1,1,1,2,.75,.25,1,1,1,2]
TAPS = [round(float(x), 3) for x in np.cumsum([0] + [x * B for x in beats[:-1]])]
at = [0.0] * len(S); extra = {}
t = 0.4
for i in range(len(S)):
    if i == 12: t = at[11] + dur[11] + 0.3 + 3.2
    at[i] = t; b = t + dur[i]
    if ep == 'ep1':
        if i == 0: extra['F0'] = b + 0.15; t = extra['F0'] + 7.0 / 1.45
        else: t = b + (0.5 if i + 1 in (3, 8, 9, 10) else 0.22)
    else:
        if i == 0: extra['TAP0'] = b + 0.35; t = extra['TAP0'] + TAPS[-1] + 0.5 + 0.3
        elif i == 7: extra['TAP1'] = b + 0.25; t = extra['TAP1'] + TAPS[5] + 0.6
        else: t = b + (0.5 if i + 1 in (2, 6, 9) else 0.22)
vo = [{'at': round(at[i], 3), 'file': f's{i:02d}.wav', 'dur': round(dur[i], 3), 'text': S[i]} for i in range(len(S))]
json.dump(vo, open(f'{d}/vo.json', 'w'), ensure_ascii=False, indent=1)
tl = ',\n'.join(f' [{at[i]:.2f}, {at[i]+dur[i]:.2f}]' for i in range(len(S)))
ext = ''.join(f', {k}: {v:.2f}' for k, v in extra.items() if k != 'F0') + (f', TAPS: {json.dumps(TAPS)}' if ep == 'ep2' else '')
open(out_js, 'w').write(f'// Voiceover slots [start, end] in seconds, fitted to the generated voiceover.\nwindow.TL = {{L: [\n{tl}\n]{ext}}};\n')
print(open(out_js).read()); print('end of VO', round(at[12] + dur[12], 2), 'video ~', round(at[12] + dur[12] + (1.3 if ep == 'ep1' else 1.3), 2))
