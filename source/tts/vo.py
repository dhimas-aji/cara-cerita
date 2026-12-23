import sys, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro('kokoro-v1.0.onnx', 'voices-v1.0.bin')
VOICE = sys.argv[1] if len(sys.argv) > 1 else 'af_heart'
# (start time in video, text, slot end)
LINES = [
 (0.6,  "It's eleven at night. You tell yourself, just five more minutes.", 5.6),
 (5.9,  "Then it's one forty-seven A M.", 9.0),
 (10.3, "The feed never ends.", 12.0),
 (12.1, "Infinite scroll was designed in two thousand six.", 15.2),
 (15.3, "So there's no natural place to stop.", 18.9),
 (19.7, "In the nineteen fifties, psychologist B. F. Skinner studied pigeons.", 24.4),
 (24.6, "He found that unpredictable rewards kept them pecking the longest.", 29.8),
 (30.3, "Critics compare pull-to-refresh to a slot machine.", 33.6),
 (33.8, "You pull, and you wait. Will this pull be the one?", 36.8),
 (36.95,"That's the hook.", 38.8),
 (40.0, "The only way to win? Stop pulling the lever.", 45.5),
]
out = []
for i, (at, txt, end) in enumerate(LINES):
    a, sr = k.create(txt, voice=VOICE, speed=1.0, lang='en-us')
    # trim leading/trailing silence
    nz = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, nz[0] - 480): nz[-1] + 2400]
    d = len(a) / sr
    if d > end - at:  # too long for its slot: speed up a touch
        sp = min(1.25, d / (end - at) * 1.02)
        a, sr = k.create(txt, voice=VOICE, speed=sp, lang='en-us')
        nz = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, nz[0] - 480): nz[-1] + 2400]
        d = len(a) / sr
    sf.write(f'line{i:02d}.wav', a, sr)
    out.append({'at': at, 'file': f'line{i:02d}.wav', 'dur': d, 'end': at + d, 'slot': end, 'text': txt})
    print(f'{i:2d} {at:5.2f} -> {at+d:5.2f} (slot {end})  {txt}')
json.dump(out, open('vo.json', 'w'), indent=1)
