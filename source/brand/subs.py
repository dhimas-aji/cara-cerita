"""Make burned-in subtitle chunks from a voiceover manifest.
usage: python3 subs.py path/to/vo.json out/subs.js
Each line is split at punctuation, then into chunks of at most MAXC characters.
Chunk times follow the line's real speech: pauses found in the audio are skipped,
and time inside speech is shared out by character count."""
import json, os, re, sys
import numpy as np, soundfile as sf

MAXC = 28
REPL = [('enam puluh persen', '60%'), ('sembilan puluh empat', '94%'), ('sembilan puluh tiga', '93%'), ('dua puluh lembar', '20 lembar'), ('karena-nya', '"karena"-nya'), ('tahun sembilan puluh sembilan', 'tahun 1999'), ('Lima belas', '15'), ('Kulesyov', 'Kuleshov'), ('tahun dua ribu enam belas', 'tahun 2016'), ('seratus tahun', '100 tahun'), ('lima puluh meter', '50 meter'), ('delapan puluhan', '80-an'), ('tiga tahun', '3 tahun'), ('empat puluh menit', '40 menit'), ('lima belas menit', '15 menit'), ('Dua ratus meter', '200 meter'), ('bintang dua', 'bintang 2'), ('Bintang lima', 'Bintang 5'), ('dua puluh dua dari tiga puluh dua', '22 dari 32'), ('tiga puluh menit', '30 menit'), ('satu menit terakhir', '1 menit terakhir'), ('enam puluh detik', '60 detik'), ('empat belas derajat', '14 derajat'), ('tiga puluh detik', '30 detik'), ('satu momen', '1 momen'), ('tiga kali lipat', '3× lipat'), ('tiga deadline', '3 deadline'), ('tiga puluh tujuh persen', '37%'), ('jam sembilan malam', 'jam 9 malam'), ('tujuh tahun', '7 tahun'), ('jam dua pagi', 'jam 2 pagi'), ('seratus pelanggan', '100 pelanggan'), ('cuma tiga yang', 'cuma 3 yang'), ('tiga puluh tiga dari tiga puluh empat', '33 dari 34'), ('seratus dua puluh', '120'), ('tiga puluh empat', '34'), ('tiga puluh tiga', '33'), ('tiga puluh dua pemain', '32 pemain')]
vo_path, out = sys.argv[1], sys.argv[2]
base = os.path.dirname(vo_path)

def speech_segments(path, thr_db=-36, min_gap=0.11):
    x, sr = sf.read(path)
    if x.ndim > 1: x = x.mean(1)
    hop = int(sr * 0.01)
    rms = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2) + 1e-12) for i in range(0, len(x) - hop, hop)])
    on = 20 * np.log10(rms) > thr_db
    segs, i, n = [], 0, len(on)
    while i < n:
        if on[i]:
            j = i
            while j < n and on[j]: j += 1
            segs.append([i * 0.01, j * 0.01]); i = j
        else: i += 1
    merged = []
    for s in segs:
        if merged and s[0] - merged[-1][1] < min_gap: merged[-1][1] = s[1]
        else: merged.append(s)
    return [s for s in merged if s[1] - s[0] > 0.04] or [[0, len(x) / sr]]

def chunks(text):
    text = re.sub(r'\[[^\]]*\]', ' ', text)
    text = re.sub(r'\s+', ' ', text).strip()
    for a_, b_ in REPL: text = text.replace(a_, b_)
    phrases = re.findall(r'[^.,?!:;…]+[.,?!:;…]*', text)
    res = []
    for ph in phrases:
        words = ph.strip().split()
        if not words: continue
        k = -(-len(' '.join(words)) // MAXC)
        while True:  # balanced split into k chunks (smallest possible longest chunk)
            best = None
            def rec(i, k, acc):
                nonlocal best
                if k == 1:
                    cand = acc + [' '.join(words[i:])]
                    m = max(len(c) for c in cand)
                    if best is None or m < best[0]: best = (m, cand)
                    return
                for j in range(i + 1, len(words) - k + 2):
                    rec(j, k - 1, acc + [' '.join(words[i:j])])
            rec(0, min(k, len(words)), [])
            if best[0] <= MAXC + 4 or k >= len(words): break
            k += 1
        res += best[1]
    # glue tiny leftovers (one short word) onto the previous chunk when it fits
    out = []
    for c in res:
        if out and len(c) <= 6 and len(out[-1]) + 1 + len(c) <= MAXC + 6: out[-1] += ' ' + c
        else: out.append(c)
    return out

subs = []
for li, ln in enumerate(json.load(open(vo_path))[:None if os.environ.get('KEEPLAST') else -1]):  # last line is the follow call, already shown on the end card
    segs = speech_segments(os.path.join(base, ln['file']))
    cs = chunks(ln['text'])
    w = [len(c) + 3 for c in cs]
    total_speech = sum(b - a for a, b in segs)
    def at_speech(u):  # map seconds of speech -> seconds in file
        for a, b in segs:
            if u <= b - a: return a + u
            u -= b - a
        return segs[-1][1]
    acc = 0
    starts = []
    for k in range(len(cs)):
        starts.append(at_speech(acc / sum(w) * total_speech)); acc += w[k]
    for k, c in enumerate(cs):
        a = ln['at'] + starts[k] - 0.05
        b = ln['at'] + (starts[k + 1] if k + 1 < len(cs) else segs[-1][1]) + (0.0 if k + 1 < len(cs) else 0.25)
        subs.append({'a': round(a, 3), 'b': round(b, 3), 'text': c, 'line': li})
open(out, 'w').write('window.SUBS=' + json.dumps(subs, ensure_ascii=False, indent=0) + ';\n')
for s in subs: print(f"{s['a']:6.2f}-{s['b']:6.2f} L{s['line']:<2} {s['text']}")
