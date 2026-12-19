# Cara Cerita

Short vertical (9:16) explainer videos in Bahasa Indonesia about storytelling and communication.
Tagline: **"Belajar bercerita, 1 menit sehari."**

Each episode takes one everyday situation, explains the research behind it, and turns that into a storytelling lesson. The look is Vox-style paper-cutout animation with a little of the lime Cara Cerita brand, plus at most one or two short real-footage shots.

## What's here

| Path | What it is |
|---|---|
| `docs/series-bible.md` | The house style: format, voice, look, subtitles, captions. Read this before making an episode. |
| `docs/episodes.md` | Every episode so far: story, research, sources, captions and pinned comments. |
| `assets/brand/` | The lime cut-paper logo (SVG). |
| `assets/references/` | Brand mood references Aji shared. |
| `assets/voice/` | An early ElevenLabs take (voice "Indah"), kept for reference. |

## Status

The original animation engine and the source for Episodes 1 to 5 were built in a cloud session whose files were lost when the conversation moved into the project, before anything was pushed. The finished MP4s exist only as Aji's downloads.

This repo is the new home: from now on every episode's source, voice lines and render scripts get committed here. The rendering pipeline (HTML/JS frame engine, Playwright frame capture into ffmpeg, ElevenLabs voice step, subtitle timing) is being rebuilt under `engine/` alongside Episode 6.

Not committed on purpose: the *Storyteller Tactics* PDF (a purchased book) and the downloaded reference reels. They stay in the project's Library.
