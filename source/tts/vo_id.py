import json, numpy as np, soundfile as sf, warnings
warnings.filterwarnings('ignore')
from piper import PiperVoice, SynthesisConfig
voice = PiperVoice.load('vits-piper-id_ID-news_tts-medium/id_ID-news_tts-medium.onnx')
# (start, spoken text (spelled for the voice), slot end)
LINES = [
 (0.6,  "Sudah jam sebelas malam. Kamu bilang ke diri sendiri, lima menit lagi aja.", 5.7),
 (5.9,  "Tahu-tahu, sudah jam satu lewat empat puluh tujuh.", 9.0),
 (10.3, "Fid-nya nggak pernah habis.", 12.0),
 (12.1, "Infinit skrol dirancang tahun dua ribu enam.", 15.2),
 (15.3, "Jadi, nggak ada titik alami untuk berhenti.", 18.9),
 (19.6, "Tahun lima puluhan, psikolog Bi Ef Skiner meneliti burung merpati.", 24.5),
 (24.6, "Ternyata, hadiah yang tak terduga bikin mereka mematuk paling lama.", 29.9),
 (30.3, "Kritikus menyamakan pul tu rifresh dengan mesin slot.", 33.7),
 (33.8, "Tarik, lalu tunggu. Apa kali ini beruntung?", 36.85),
 (36.95,"Itulah jebakannya.", 38.9),
 (40.0, "Satu-satunya cara untuk menang? Berhenti menarik tuasnya.", 45.6),
]
def gen(txt, speed):
    cfg = SynthesisConfig(length_scale=1 / speed, noise_scale=0.6, noise_w_scale=0.7)
    x = np.concatenate([c.audio_float_array for c in voice.synthesize(txt, syn_config=cfg)]); sr = voice.config.sample_rate
    nz = np.where(np.abs(x) > 0.01)[0]; return x[max(0, nz[0] - 220): nz[-1] + 1100], sr
out = []
for i, (at, txt, end) in enumerate(LINES):
    sp = 1.0; x, sr = gen(txt, sp); d = len(x) / sr
    if d > end - at:
        sp = d / (end - at) * 1.03; x, sr = gen(txt, sp); d = len(x) / sr
    sf.write(f'id_line{i:02d}.wav', x, sr)
    out.append({'at': at, 'file': f'id_line{i:02d}.wav', 'dur': d, 'speed': sp, 'text': txt})
    print(f'{i:2d} {at:5.2f} -> {at+d:5.2f} (slot {end}) speed {sp:.2f}  {txt}')
json.dump(out, open('vo_id.json', 'w'), indent=1)
