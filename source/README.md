# Recovered source

This folder holds the working files from the cloud session that made the Cara Cerita videos: the render engine, every episode project, the voice lines, sound design, fonts, footage clips and thumbnails. Each folder here was `/home/user/<folder-name>/` in that session.

Final MP4s, render frame dumps, `node_modules` and big model files are not in git. See "What is not here" below.

## How a video is made

Every episode folder works the same way:

1. **Voice.** `tts/<episode>/script.json` holds the narration lines, with ElevenLabs audio tags. `python3 tts/gen2.py tts/<episode>/script.json tts/<episode>/v2` calls ElevenLabs (voice Angga, `eleven_v4`, seed 1234+i). It saves `l##.mp3`, then trims each line into `s##.wav`. `vo.json` lists where each line starts in the video.
   - Run `python3 tts/gen2.py <script.json> <dir> none` to rebuild the `s##.wav` files from the saved MP3s without calling the API.
   - The API key is never in a file. In the session it was added to requests by the network proxy. Set it up the same way, or add it to the request in `gen2.py` from an environment variable.
2. **Timing and subtitles.** `<episode>/timing.js` holds the line start and end times, and `subs.js` comes from `brand/subs.py <vo.json> subs.js`.
3. **Animation.** `main.js` is the episode itself: SVG paper-cutout scenes drawn and posed per frame. `python3 build.py` assembles `index.html` from:
   - the CSS in `vox-chars/index_en.html`
   - `_defs.html`, `_utils.js` and `_rig.js` (the character rig)
   - `brand/brand.js` (logo badge, subtitles, footage panels)
   - `timing.js`, `subs.js` and `main.js`
4. **Sound.** `VO=../tts/<episode>/v2/vo.json VOGAIN=0.78 python3 audio.py out/audio.wav` makes the music and sound effects and mixes in the voice.
5. **Render.** `bash brand/queue.sh "<folder>|audio.wav|<name>.mp4"` renders every frame with Playwright through `render.cjs`, then muxes with ffmpeg (libx264 crf 23, loudnorm -15 LUFS). Use `node render.cjs stills 1.5,10,-1 <dir>` for check frames; a negative time renders the cover.

## Before rebuilding

- **Absolute paths.** The scripts expect this folder's contents at `/home/user/<folder-name>/`. The quickest fix is to copy or symlink each folder there. Otherwise, edit the `/home/user/...` paths in the `build.py`, `brand/` and `tts/` scripts.
- **Fonts.** The pages load Archivo, Archivo Black, Caveat, Courier Prime, Inter (and Poppins, Playfair Display, UnifrakturMaguntia in the early tests) from `vox-motion/node_modules/@fontsource/...`. Run `npm install` in `vox-motion` and `kurz-motion` to restore them, or copy `fonts/@fontsource` into those `node_modules` folders. All of them are under the SIL Open Font License; each package's `LICENSE` is included.
- **Footage frames.** Run `bash footage/extract_frames.sh` to rebuild every `<episode>/foot/<name>/` frame folder from the clips in `footage/`. The output was checked against the originals: same frames, identical pixels. ep01b's bedroom and office cuts need three Mixkit clips over 20 MB that are not in git; the script says which.
- **Sound effects.** From Episode 6 on, `audio.py` loads meme sounds from `/home/user/sfx/clean/`. They're in this repo at `playbook/sfx/sounds/`; link that folder there (`mkdir -p /home/user/sfx && ln -s "$PWD/playbook/sfx/sounds" /home/user/sfx/clean` from the repo root) or edit the path in `S()`.
- **Tools.** Node with Playwright and Chromium, Python 3 with numpy, scipy and soundfile, and ffmpeg.

## Folders

| Folder | What it is |
|---|---|
| `brand/` | Shared brand layer (`brand.js`), subtitle maker (`subs.py`), render queue (`queue.sh`), logo, brand CSS notes |
| `vox-motion/` | First Vox-style test, before the series |
| `kurz-motion/` | Kurzgesagt-style test, not used |
| `vox-chars/` | First character-animation test; its `index_en.html` CSS is shared by all episodes |
| `intro/` | Channel intro (portal) |
| `ep01/` | Episode 1, first version |
| `ep01b/` | Episode 1 branding rework, abandoned |
| `ep01c/` | Episode 1, final (Dua Segitiga) |
| `ep02/` | Episode 2 (Tebak Lagu Ini) |
| `ep03/` | Episode 3 (Bersambung) |
| `ep04/` | Episode 4 (Satu Nama), first version |
| `ep04v3/` | Episode 4, rebuilt with the hook-and-loop format |
| `ep05/` | Episode 5 first try (Puncak dan Akhir), rejected |
| `ep05k/` | Kurzgesagt-style hook test for Episode 5, rejected |
| `ep05o/` | Episode 5 option: Bintang 2 (ojol) |
| `ep05m/` | Episode 5 option: Akhir yang Pahit (breakup) |
| `ep06/` | Episode 6 (Alasan Telat): quiz hook, meme sound effects, loop format |
| `ep07/` | Shelved alternate for Episode 7 (Wajah yang Sama): Kuleshov effect, fully illustrated; not posted |
| `ep07b/` | Episode 7 (Hitung Operan): inattentional blindness; rejected as too obvious, not posted |
| `ep08/` | Episode 8 (Satu Kata): "karena" (Langer 1978) + the tapi/makanya story rule, quiz hook, loops |
| `ep09/` | Episode 9 (Kedengarannya Bener): rhyme as reason, truck-slogan hook, loops (voice in `tts/rhyme`) |
| `tts/` | Voice scripts, timing files and ElevenLabs line MP3s per episode. `el/` is the Indah take, `*/angga/` are voice samples |
| `footage/` | Mixkit stock clips: `hd/` are the 720p/1080p sources, `prev/` are 360p previews of candidates; `extract_frames.sh` rebuilds the frame folders |
| `fonts/` | The webfont files the pages use |

## What is not here

- **Final and intermediate MP4s.** All rendered videos (about 4.7 GB) and the render segment folders (`out/.segs/`, about 1.8 GB). Rebuild them with the steps above.
- **WAV files.** Audio mixes in `out/` (from `audio.py`) and processed voice lines (`s##.wav`, `raw##.wav`) from `gen2.py`; both can be rebuilt. One exception: Episode 4 v3's line 3 was refit by hand to its old slot (atempo 1.036, 6.47 s), so a rebuild of that line can come out a few milliseconds different.
- **Frame folders.** `foot/` frame dumps (about 150 MB), rebuilt by `footage/extract_frames.sh`.
- **Clips of 20 MB or more.** Mixkit 39789, 42648, 42649 and 51395, only used by the abandoned ep01b.
- **Models.** Kokoro (`kokoro-v1.0.onnx`, `voices-v1.0.bin`), the Piper Indonesian voice and its archive, and the Whisper speech-recognition model. These were early free-voice and transcription tests, all downloadable again.
- **Third-party reference videos** the user uploaded for analysis, scraped Mixkit search pages, `node_modules` and render logs.
