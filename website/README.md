# Cara Cerita website

Static site for Cara Cerita ("Belajar bercerita, 1 menit sehari."): Vite + React + TypeScript + Tailwind CSS v4, shadcn project structure (`components.json`, `src/components/ui`, `@/` alias). Deployed on Cloudflare Pages.

```bash
npm install
npm run dev      # local dev server
npm run build    # static build in dist/
npx wrangler pages deploy dist --project-name cara-cerita
```

- Content (videos, socials, quotes): `src/data/site.ts`. Each video's `reel` field takes its Instagram reel URL; without it the card opens the Instagram profile.
- Video cards show the cover and the muted 8-second preview loop from `public/media/`; full videos live on Instagram.
- Sticker flood: `src/components/ui/sticker-flood.tsx`, with the brand sticker sheet in `src/lib/brand-stickers.ts`.
