import json, soundfile as sf
S = json.load(open('script.json'))
# gap before each line (s); hook lines leave room for the image cuts
gaps = [0.05, 0.35, 0.35, 0.35, 0.45, 0.55, 0.35, 0.35, 0.4, 0.3, 0.45, 0.35, 0.35, 0.4, 0.45, 0.4]
t = 0; out = []
USE = list(range(16))
for k, i in enumerate(USE):
    txt = S[i]
    d = sf.info(f'v2/s{i:02d}.wav').duration
    t += gaps[k]
    out.append({'at': round(t, 3), 'file': f's{i:02d}.wav', 'dur': round(d, 3), 'text': txt})
    t += d
json.dump(out, open('v2/vo.json', 'w'), ensure_ascii=False, indent=1)
for o in out: print(f"{o['at']:6.2f} {o['at']+o['dur']:6.2f}  {o['text'][:60]}")
print('end', round(t, 2))
