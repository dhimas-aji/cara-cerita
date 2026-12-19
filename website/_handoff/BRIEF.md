# Cara Cerita website: brief

This folder is the handoff from the video session to the website session. Build the site in `website/` and remove `_handoff/` once its contents are moved into the project.

## The ask (from Aji, the owner)

> Create the website for Cara Cerita and deploy it on Cloudflare Pages. It has to look like Cara Cerita branding: good, nice, fun and interesting. Put some of our videos on it, and find the highest-traction videos on our Instagram Reels and feature those. Use the sticker flood UI: fun UI and animation, but not too much. It should still look legit, nice and clean.

Integrate the React component in `sticker-flood.tsx` (and see `demo.tsx` for how it is used). The project must use the **shadcn project structure, Tailwind CSS and TypeScript**. Put the component at `components/ui/sticker-flood.tsx`, relative to the project's component root. If the setup puts components somewhere other than `components/ui`, create that folder anyway: shadcn's CLI and its `@/components/ui` import alias expect it, and `demo.tsx` imports from `@/components/ui/sticker-flood`.

Suggested stack: Vite + React + TypeScript + Tailwind v4, initialised with `npx shadcn@latest init`, built as a static site for Cloudflare Pages. With Vite the default is `src/components/ui` with the `@` alias pointing at `src/`. Next.js with `output: "export"` is also fine.

## Brand

- **Name:** Cara Cerita. **Tagline:** "Belajar bercerita, 1 menit sehari."
- **What it is:** short vertical videos in Bahasa Indonesia about storytelling and communication: how to tell a story so it lands, in movies, books, at work and in everyday talk. Each video takes one everyday situation, shows the research behind it, and turns it into a storytelling lesson.
- **Language:** the site copy should be in casual, natural Indonesian, like the videos.
- **Logo:** `assets/brand/logo-lime-cut-paper.svg` (lime cut-paper speech bubble with "CARA CERITA").
- **Colours:** lime `#D1FD04` (brand accent, highlighter marks, stickers), ink `#17181A`, warm paper `#EFE6D3` / `#FBF6EA`, tape `rgba(232,222,196,.92)`. Supporting colours used in the videos: red `#E0442B`, teal `#2F7F86`, green `#2E9E6B`, orange `#F2A12D`, night blue `#1B2438`.
- **Look:** Vox-style paper cutout. Paper texture, a little film grain, taped photo prints, highlighter-marker strokes behind key words (lime), hand-written notes, rubber stamps, sticker cut-outs with white borders and soft shadows. Brand mood references are in `assets/references/`.
- **Fonts used in the videos** (all on Google Fonts / Fontsource, SIL Open Font License):
  - Archivo Black, for big titles and stamps
  - Archivo 800/900
  - Inter 500/700/800, for UI text and subtitles
  - Caveat 700, for hand-written notes
  - Courier Prime 700, for typewriter labels such as researcher cards
- **Sticker flood:** keep it on-brand. Consider a custom sticker set in the brand palette and video motifs (speech bubbles, the lime logo bubble, stars, film reel, book, lightbulb, the two triangles from Episode 1, a phone with stars), alongside or instead of the default candy set. Use it as one or two moments, such as the hero or the footer, not the whole page.
- Fun, but legit and clean: generous whitespace, a clear hierarchy, motion that is subtle by default, and `prefers-reduced-motion` respected.

## Content

### Socials
- Instagram: https://www.instagram.com/caracerita.id
- TikTok: https://www.tiktok.com/@cara.cerita
- YouTube: https://youtube.com/@cara.cerita

### Videos (in `media/`)
Each video has a full 720p MP4 with sound, an 8-second muted preview loop for hovering or autoplay, and a cover image.

| File prefix | Title | Story | Research |
|---|---|---|---|
| `dua-segitiga` | Dua Segitiga dan Satu Drama | Two triangles and a circle on screen, and everyone sees a love drama. People always invent a story, so make sure it's yours. | Heider & Simmel (1944) |
| `tebak-lagu-ini` | Tebak Lagu Ini | You hear the song in your head; they only hear "tok tok tok". Why explanations that feel clear to you still confuse people. | Elizabeth Newton (1990), Stanford |
| `bersambung` | Bersambung | One word that keeps you up until 2 a.m.: "bersambung" (to be continued). Use the same curiosity gap so people listen to your report. | Loewenstein (1994); Kang et al. (2009) |
| `satu-nama` | Satu Nama | Two identical proposals, only one approved: one brought a number, the other brought a name and a face. | Small, Loewenstein & Slovic (2007) |
| `intro` | Channel intro | A portal through worlds of stories, ending on the logo. | |

More detail on every episode (story, sources, captions) is in `docs/episodes.md`.

### Highest-traction reels
Find these on Instagram if you can reach it. This session's network allowlist does not include instagram.com, and reel view counts need a logged-in session, so you will probably need to ask Aji for the reel links and view counts.

What Aji has said so far: on Instagram, the first two videos (**Dua Segitiga** and **Tebak Lagu Ini**) got about 7,000 to 10,000 views each within a day, and **Bersambung** did noticeably worse. Feature those two as the most popular until real numbers come in. Don't invent view counts on the page: show numbers only if Aji confirms them.

For embeds, Instagram's embed script (`instagram.com/embed.js`) or YouTube Shorts iframes need the post URLs, which Aji can provide. Self-hosted MP4s from `media/` work without any of that; links out to each platform can sit next to them.

## Deployment

- Cloudflare Pages project, for example `cara-cerita`. Build output is static.
- You need a Cloudflare API token with Pages edit access, and the account ID. Ask for the token with the `request_credential` tool for host `api.cloudflare.com`; never ask for it in chat, and never commit it. Then deploy with `npx wrangler pages deploy <dist> --project-name cara-cerita`. Wrangler reads `CLOUDFLARE_API_TOKEN`; give it a dummy value, since the proxy adds the real one. It also needs `CLOUDFLARE_ACCOUNT_ID`, which Aji can tell you; it is not a secret.
- Cloudflare Pages caps single files at 25 MB. Every file in `media/` is well under that.
- Report the `*.pages.dev` URL back to Aji.

## Notes

- Keep the user's email and other personal details out of the site and out of requests to outside services.
- Use only Aji's own videos and brand assets plus your own drawings. No platform logos beyond simple social icons, and no third-party artwork.
- Don't use the name "Dimas" anywhere on the site. The owner goes by Aji.
