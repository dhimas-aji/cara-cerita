import json, subprocess, numpy as np, soundfile as sf, re, sys
d = sys.argv[1]
PLAN = [[0.6,2.2],[9.6,10.8],[11.6,16.8],[17.6,24.6],[25.0,28.0],[28.8,33.8],[34.2,37.6],[38.2,42.2],[43.2,50.2],[51.2,55.2],[56.0,64.0],[64.8,71.8]]
S = json.load(open('script_ep01.json'))
out = []; prev_b = -1; shift = 0
for i in range(len(S)):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{d}/l{i:02d}.mp3','-ar','48000','-ac','1',f'{d}/l{i:02d}.wav'])
    x, sr = sf.read(f'{d}/l{i:02d}.wav')
    env = np.convolve(np.abs(x), np.ones(480)/480, 'same'); on = np.where(env > 0.01)[0]
    a0 = max(0, on[0] - int(0.03*sr)); a1 = min(len(x), on[-1] + int(0.12*sr))
    seg = x[a0:a1]; seg[:240] *= np.linspace(0,1,240); seg[-480:] *= np.linspace(1,0,480)
    sf.write(f'{d}/s{i:02d}.wav', seg, sr); dur = len(seg)/sr
    gap = 0.95 if i in (3, 8, 9, 10) else 0.45
    if i < 12: a = max(PLAN[i][0] + shift, prev_b + gap)
    else: a = prev_b + 0.3 + 6.3      # outro line after the end card has landed
    if i < 12: shift = a - PLAN[i][0]
    b = a + dur
    out.append({'at': round(a,3), 'file': f's{i:02d}.wav', 'dur': round(dur,3), 'text': S[i]})
    print(f'{i:2d} {a:6.2f} -> {b:6.2f} ({dur:4.2f}s)  plan {PLAN[i] if i<12 else "-"}')
    prev_b = b
json.dump(out, open(f'{d}/vo.json','w'), ensure_ascii=False, indent=1)
tl = ',\n'.join(f' [{o["at"]:.2f}, {o["at"]+o["dur"]:.2f}]' for o in out)
open('/home/user/ep01/timing.js','w').write('// Voiceover slots [start, end] in seconds, fitted to the generated voiceover.\nwindow.TL = {L: [\n' + tl + '\n]};\n')
