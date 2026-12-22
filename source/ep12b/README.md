# Ep 12 in real 3D

1. `npm i three esbuild`, then `npx esbuild t3.mjs --bundle --format=iife --global-name=THREE --minify --outfile=three.iife.js`
2. `python3 build.py` (set `CLIP=16` for a short clip)
3. `bash sheet.sh name 1.2 5.3 ...` renders check stills side by side
4. `python3 audio.py out/audio.wav` with `VO` pointing to `tts/bumerang/v2/vo.json`
5. `node render.cjs video out/silent.mp4 30 4`

Each render worker launches its own browser. With one shared browser all workers wait on a single graphics process and it is several times slower.
Every scene sets everything it uses from the time `t` alone, so frames can render in any order. The last scene calls the hook with negative time, which is why the loop has no seam.
Avoid head coverings with hair showing: an early lime hood read as a hijab worn wrong.
