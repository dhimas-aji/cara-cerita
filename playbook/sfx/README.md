# Sound effects library

15 short meme and editing sounds used in Cara Cerita from Episode 6 on. They're all in `sounds/` as 48 kHz mono WAV, normalized to a peak of 0.89, with tight starts (no silence before the sound) so they land exactly on a beat.

The owner chose these sounds from two reference videos and accepted the licensing risk, since they circulate widely online. Another project should make its own call on that.

## The sounds

"Hit" is how far into the file the main transient or peak sits. Place the file at `beat - hit` so the hit lands on the beat.

| File | Length | Hit | What it is | Use it for |
|---|---|---|---|---|
| `fahh.wav` | 1.70 s | 0.11 s | The "FAHHH" meme shout | Someone fails or gets roasted, a cringe moment |
| `camera_flash.wav` | 0.62 s | 0.05 s | Shutter click and flash | Scene changes (pair with a white flash frame), "proof" moments, photos |
| `metal_riser.wav` | 1.48 s | 1.42 s (peak at the end) | Rising metallic swell | Building up to a reveal; place so it ends on the reveal |
| `right.wav` | 0.51 s | 0.03 s | Correct-answer ding | Check marks, the right choice, approval |
| `wrong.wav` | 0.57 s | 0.07 s | Wrong-answer buzzer | Cross marks, the wrong choice |
| `vine_boom.wav` | 1.64 s | 0.12 s (swell peaks about 0.6 s) | The Vine boom | A punchline, a surprising fact, a dramatic stare |
| `bass_impact.wav` | 2.07 s | 0.10 s | Deep cinematic hit | Big stamps (BERSALAH, DITOLAK), the main reveal |
| `fail.wav` | 3.31 s | start | Sad "fail" sting | A plan collapsing. Long, so use rarely |
| `shocked.wav` | 1.14 s | 0.45 s | Shocked reaction | A number jumping, a jaw-drop result |
| `quack.wav` | 0.18 s | 0.04 s | Duck quack | Comic honks, a silly interruption; works doubled (two 0.2 s apart) |
| `shocking.wav` | 1.15 s | start | "Shocking" sting | Alternative to `shocked` |
| `rizz.wav` | 1.52 s | 0.10 s | The "rizz" sound | Someone being smooth or confident, a cool entrance |
| `dun_dun.wav` | 4.13 s | 0.03, 0.49, main hit about 0.95 s | "Dun dun DUNNN" | A twist or an accusation. Long: cut it with the next line |
| `slap.wav` | 0.52 s | about 0.12 s | Slap | Rejecting an excuse, a message getting crossed out |
| `metal_gear.wav` | 1.04 s | 0.21 s | Alert "!" sting | Getting caught, a red "!" over a character. Great as the very first sound of a video |

## How we used them (Episode 6)

Episode 6 (65 s) used 13 of the 15 sounds, all on visual beats. Fail and Shocking were left out so it didn't get noisy. That came to 23 cues in 65 seconds, about one every 3 seconds, always tied to something happening on screen. The full cue sheet is in `source/ep06/audio.py`.

- 0.0 s: `metal_gear` with a red "!" over the boss, before the first word ends
- The quiz answer: `wrong` on card A, `right` on card B, then `dun_dun` into a stamp
- A friend's lame excuse: `camera_flash` scene change, then `fahh` on the roast
- A smooth story: `rizz`, then two `quack`s for the honking ibu-ibu
- The study result: `metal_riser` ending on the result, `shocked` as the meter jumps, `bass_impact` on the BERSALAH stamp
- The chat: `slap` as "macet" gets crossed out, `vine_boom` and `metal_gear` on the absurd excuse

## Mixing

In our mixer (`source/ep06/audio.py`):

```python
def S(name):                       # load a sound as mono at the project sample rate
    x, sr = sf.read(f'{SFX_DIR}/{name}.wav')
    if x.ndim > 1: x = x.mean(1)
    if sr != SR: x = signal.resample_poly(x, SR, sr)
    return x

def meme(name, at, g=0.3, pan=0.0, hit=0.0):
    place(sfx, S(name), at - hit, g * 1.35, pan)   # sfx bus, ducked under the voice later
```

- Gains of 0.28–0.40 (×1.35) on the sfx bus worked, before ducking under the voice.
- Final mix while the narrator speaks: voice about -22 dB RMS, music about -34 dB, sfx about -30 dB. The whole file is then loudness-normalized to -15 LUFS.
- Meme sounds can punch through a little louder than ordinary whooshes, but never over a word the viewer needs to hear. Put them in the gaps between phrases where possible.

## Tools

- `tools/clean.py <reference.mp4> <out_dir>` cuts sounds out of a video where a narrator demos them. It denoises each cut with a noise profile taken from gaps in the video, high-passes away hum, and rebuilds tails that were cut off (continues the last spectrum with random phase and fades it out). Edit the `noise` gaps and the `cuts` table for a new video. Needs `numpy scipy soundfile noisereduce` and ffmpeg.
- `tools/match.py <reference_cut.wav> <candidates...>` scores how closely candidate files match a reference sound (mel-spectrogram cross-correlation; about 0.85 or higher means the same sound). Useful for checking whether a download is the real original.

## Where each sound came from

- `fahh.wav`: the clean original from the npm package `@shreyash1601/oopsify` (`sounds/faaah.wav`), resampled and trimmed. The copy in our reference video had a narrator over it.
- `camera_flash`, `metal_riser`, `right`, `wrong`, `vine_boom`, `bass_impact`: cut from reference video 1 (a narrator demoing sounds) with `tools/clean.py`. `vine_boom` and `bass_impact` had their tails rebuilt.
- `fail`, `shocked`, `quack`, `shocking`, `rizz`, `dun_dun`, `slap`, `metal_gear`: cut from reference video 2 (a sound pack with digital silence between sounds), so these cuts are clean without processing.

## Lessons from building this

- **Don't fake a meme sound with the narrator's voice.** We tried generating "FAHHH" with the ElevenLabs narrator and the owner rejected it straight away. Meme sounds only work as the recognizable original.
- **Synthetic or generic stock sounds don't work for meme beats either.** A Mixkit scream edited to sound like FAHHH was also rejected.
- **Cutting from a video with a narrator** needs tight cuts (find the edges on a spectrogram), noise reduction and rebuilt tails. Otherwise you hear voice bleed and hum.
- **Sound packs with silence between sounds** cut perfectly clean. Prefer those as sources.
- **Many GitHub copies of meme sounds are Git LFS pointers** (a tiny text file, not audio). npm and PyPI packages often bundle the real files. Check a download with `file` and its duration before using it.
- The ElevenLabs key we had worked for text-to-speech only; its sound-generation endpoint needs a separate permission.
- We can't listen to audio in this setup, so every sound was checked with spectrograms and levels. Have a person listen before posting.
