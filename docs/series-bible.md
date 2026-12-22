# Series bible

Decisions Aji made while producing Episodes 1 to 5. Follow these unless Aji says otherwise.

## Account

- **Name:** Cara Cerita. Handle placeholder `@caracerita` (confirm the real handle with Aji).
- **Tagline:** "Belajar bercerita, 1 menit sehari." (replaced "Biar maksudmu sampai", which Aji found unnatural).
- **Theme:** how to tell a story so it lands, in movies, books, office presentations and everyday talk. Each video stands alone: no "Episode N" text, no series cross-references on screen.
- **Tone:** natural, relatable, casual Indonesian, yet properly informative. Don't force it.
- **Bio (suggested):** "Cara bercerita biar maksudmu sampai. Dari film, buku, sampai rapat kantor. Riset beneran, contoh sehari-hari." (tagline line may need updating to the new tagline).

## Audience (decided after Ep 11)

**Who:** people around 20 to 30 who often think "Aku udah ngomong bener, kok nggak nyampe?" Their idea gets ignored, their chat gets misread, they can't find the words to ask for something. The problem defines them, not a job, so it covers bosses, friends, partners and parents.

**Promise:** cara ngomong biar didengerin (how to say it so people listen).

**Every topic must pass all three:**
1. Is it something you say or write to another person?
2. Would most people pick the wrong answer?
3. Can they use it today?
4. Who would get angry? Read the lesson from the side of the person who got hurt in the story. The advice must help them, not the person who hurt them. Also check for lines that touch religion, poverty or a group's way of dressing. (Added after "Aku Janji" was finished and then dropped.)

Interesting facts about the brain with no "what do I say" fail the first check (Ep 3, 5, 9 and 11, all weak). Ep 6 passed the first and failed the second.

## Episode formula

1. **Hook in the first 3 seconds**, about "you", in an everyday situation. No slow intro.
2. One concrete story people can picture (recurring characters: Raka, Sari).
3. The research, with researcher name and year on screen.
4. The storytelling lesson, tied back to the opening story.
5. End card.

Later episodes (Ep 5) also loop: the last line leads back into the first frame.

The *Storyteller Tactics* book is inspiration only. Find an original scenario and independent research so nothing reads as a rip-off.

## Format

- 1080×1920, 30 fps. Characters animate at 12 fps (stop-motion feel); camera and text stay smooth.
- **Length:** about 60 to 75 seconds. Aji found 90 to 100 s too long.
- Text inside the platform safe zones.
- **Cover:** the first 3 frames are a designed thumbnail (big centred title, lime logo badge); also export it as a PNG.

## Look

- **Vox-style paper cutout**: paper texture, film grain, vignette, slight frame jitter, taped photo prints. Aji rejected a full rebrand to the lime/black look and rejected Kurzgesagt style.
- **A tiny bit of brand:** lime (from the logo) for highlighted words and stickers instead of yellow. On dark backgrounds highlighted words turn black on lime.
- **Footage:** only one or two short real clips per episode, in a taped print labelled "ilustrasi", with a light flash back to animation. Use Mixkit (free commercial use, no credit).
- **End card:** lime torn-paper panel rises, the logo's speech bubble slams in from its tail, letters stamp in one by one, small bounce, with sounds. Then the tagline and a black Follow button with lime text that gets tapped and turns to "Following". (Ep 5 dropped the end card in favour of the loop.)

## Voice

- **ElevenLabs**, model `eleven_v4` with audio tags (e.g. `[curious]`, `[amused]`, `[sighs]`). Avoid whisper tags.
- **Narrator: Angga** (voice id `Aw7qttNp8aSAczVs9nwb`), conversational Indonesian male. Chosen over Pramoedya Chandra, Raka, Mizan and Zephlyn.
- Pace: pauses trimmed to about 0.17 s, voice sped up about 7%, 0.2 s between lines (0.5 s at scene changes).
- Follow line: "Mau belajar cara bercerita kayak gini lagi? Follow Cara Cerita, ya."
- The API key lives in the cloud environment settings (proxy-injected for `api.elevenlabs.io`). It is text-to-speech only; voice library search needs "Voices: Read" turned on.
- Plan is paid, so commercial use is fine. Output is 128 kbps MP3.

## Sound

Ambient music bed plus sound effects timed to the picture. Voice about 11 to 12 dB above the music, music ducks under the voice, overall about −16 LUFS.

## Subtitles

- Short 3 to 5 word chunks on a black box, timed to the voice's pauses.
- Numbers as digits (33 dari 34, 37%, jam 9).
- Hidden whenever a big caption, sticker or slide already shows the same words.
- Moved up or down per scene so they never cover a face. Not shown for the follow call.

## Captions

- Two short lines: a teaser, then a question or takeaway. Catchy, not long.
- Hashtags: `#fyp #fypシ #foryou #storytelling` + 2 to 3 topic tags + `#edukasi #belajardisosmed #caracerita`.
- No source line in the caption. Put the full source in a **pinned comment** ("📚 Sumber: …"). For YouTube Shorts, the source goes in the description.
