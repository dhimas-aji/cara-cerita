import json, subprocess, numpy as np, soundfile as sf
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','indah.mp3','-ar','48000','-ac','1','indah.wav'],check=True)
x, sr = sf.read('indah.wav')
# (source start, source end, place at, text)
SEG = [
 (0.00, 1.51, 0.40, 'Sudah jam sebelas malam.'),
 (2.11, 5.29, 2.15, 'Kamu bilang ke diri sendiri, lima menit lagi aja.'),
 (6.08, 9.72, 5.70, 'Tahu-tahu, sudah jam satu lewat empat puluh tujuh.'),
 (10.13, 11.75, 10.35, 'Feed-nya nggak pernah habis.'),
 (12.17, 14.48, 12.30, 'Infinite scroll dirancang tahun 2006.'),
 (14.85, 17.29, 15.20, 'Jadi, nggak ada titik alami untuk berhenti.'),
 (18.09, 22.81, 19.60, 'Tahun 1950-an, psikolog B.F. Skinner meneliti burung merpati.'),
 (23.32, 27.59, 24.85, 'Ternyata, hadiah yang tak terduga bikin mereka mematuk paling lama.'),
 (28.24, 31.01, 30.30, 'Kritikus menyamakan pull-to-refresh dengan mesin slot.'),
 (31.54, 32.78, 33.50, 'Tarik, lalu tunggu.'),
 (33.21, 34.29, 35.10, 'Apa kali ini beruntung?'),
 (34.77, 35.93, 36.95, 'Itulah jebakannya.'),
 (36.46, 37.91, 40.00, 'Satu-satunya cara untuk menang?'),
 (38.35, 40.05, 41.80, 'Berhenti menarik tuasnya.'),
]
out = []; prev_end = 0
for i, (a, b, at, txt) in enumerate(SEG):
    pre, post = 0.06, 0.18
    s = x[max(0, int((a - pre) * sr)): min(len(x), int((b + post) * sr))].copy()
    f = int(0.01 * sr); s[:f] *= np.linspace(0, 1, f); s[-int(.05*sr):] *= np.linspace(1, 0, int(.05*sr))
    sf.write(f'seg{i:02d}.wav', s, sr)
    start = at - pre; end = start + len(s) / sr
    assert start >= prev_end - 0.05, (i, start, prev_end)
    prev_end = end
    out.append({'at': start, 'file': f'seg{i:02d}.wav', 'dur': len(s) / sr, 'text': txt})
    print(f'{i:2d} {start:6.2f} -> {end:6.2f}  {txt}')
json.dump(out, open('vo_el.json', 'w'), indent=1)
