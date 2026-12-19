import json, sys, subprocess, urllib.request, os
voice, outdir = sys.argv[1], sys.argv[2]
os.makedirs(outdir, exist_ok=True)
S = json.load(open('/home/user/tts/el1/script_ep01.json'))
only = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else range(len(S))
for i in only:
    body = {'text': S[i], 'model_id': 'eleven_v4', 'seed': 1234 + i,
            'voice_settings': {'stability': 0.5, 'similarity_boost': 0.75}}
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_128',
                                 data=json.dumps(body).encode(), headers={'Content-Type': 'application/json'})
    try:
        data = urllib.request.urlopen(req, timeout=120).read()
    except urllib.error.HTTPError as e:
        print(i, 'ERR', e.code, e.read()[:200]); continue
    p = f'{outdir}/l{i:02d}.mp3'; open(p, 'wb').write(data)
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)
    print(i, round(d, 2), S[i][:60])
