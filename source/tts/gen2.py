# usage: gen2.py script.json outdir idx,idx  -> generate (eleven_v4, Angga) then tighten pauses + speed up
import json, sys, subprocess, urllib.request, os, numpy as np, soundfile as sf
S = json.load(open(sys.argv[1])); outdir = sys.argv[2]; os.makedirs(outdir, exist_ok=True)
only = ([] if sys.argv[3] == 'none' else [int(x) for x in sys.argv[3].split(',')]) if len(sys.argv) > 3 else range(len(S))
VOICE = 'Aw7qttNp8aSAczVs9nwb'
for i in only:
    body = {'text': S[i], 'model_id': 'eleven_v4', 'seed': 1234 + i, 'voice_settings': {'stability': 0.5, 'similarity_boost': 0.75}}
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128', data=json.dumps(body).encode(), headers={'Content-Type': 'application/json'})
    open(f'{outdir}/l{i:02d}.mp3', 'wb').write(urllib.request.urlopen(req, timeout=120).read())
for i in range(len(S)):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{outdir}/l{i:02d}.mp3','-ar','48000','-ac','1',f'{outdir}/raw{i:02d}.wav'])
    x, sr = sf.read(f'{outdir}/raw{i:02d}.wav')
    env = np.convolve(np.abs(x), np.ones(480)/480, 'same'); loud = env > 0.008
    on = np.where(loud)[0]; x = x[max(0, on[0]-int(.03*sr)): on[-1]+int(.1*sr)]; loud = loud[max(0, on[0]-int(.03*sr)): on[-1]+int(.1*sr)]
    # shrink internal pauses longer than 0.24 s down to 0.17 s
    out = []; k = 0; n = len(x)
    while k < n:
        if not loud[k]:
            j = k
            while j < n and not loud[j]: j += 1
            L = j - k; keep = L if L < int(.24*sr) else int(.17*sr)
            out.append(x[k:k + keep // 2]); out.append(x[j - (keep - keep // 2):j]); k = j
        else:
            j = k
            while j < n and loud[j]: j += 1
            out.append(x[k:j]); k = j
    y = np.concatenate(out); sf.write(f'{outdir}/tight{i:02d}.wav', y, sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{outdir}/tight{i:02d}.wav','-af','atempo=1.07','-ar','48000',f'{outdir}/s{i:02d}.wav'])
    z, _ = sf.read(f'{outdir}/s{i:02d}.wav'); z[:240] *= np.linspace(0,1,240); z[-480:] *= np.linspace(1,0,480); sf.write(f'{outdir}/s{i:02d}.wav', z, sr)
    r = subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f'{outdir}/s{i:02d}.wav','-af','silencedetect=noise=-32dB:d=0.1','-f','null','-'], capture_output=True, text=True).stderr
    import re
    st = re.findall(r'silence_start: ([\d.]+)', r); en = re.findall(r'silence_end: ([\d.]+)', r)
    print(f'{i:2d} {len(z)/sr:5.2f}s  pauses:', ' '.join(f'{float(a):.2f}-{float(b):.2f}' for a, b in zip(st, en)), '|', S[i][:70])
