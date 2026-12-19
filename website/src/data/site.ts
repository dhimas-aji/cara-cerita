export const socials = {
  instagram: { label: "Instagram", handle: "@caracerita.id", href: "https://www.instagram.com/caracerita.id" },
  tiktok: { label: "TikTok", handle: "@cara.cerita", href: "https://www.tiktok.com/@cara.cerita" },
  youtube: { label: "YouTube", handle: "@cara.cerita", href: "https://youtube.com/@cara.cerita" },
} as const

export type SocialKey = keyof typeof socials

export type Video = {
  slug: string
  title: string
  /** The hook, as in the caption. */
  hook: string
  blurb: string
  research?: string
  /** The line the video ends on, or its takeaway. */
  lesson?: string
  duration: string
  /** The accent colour of the video's world. */
  tint: string
  /** The reel on Instagram. Until Aji's reel links are in, cards open the profile. */
  reel?: string
}

/** Where a card sends people: the reel if we have its link, otherwise the Instagram profile. */
export const reelHref = (v: Video) => v.reel ?? socials.instagram.href

const media = (slug: string) => ({
  preview: `/media/${slug}-preview.mp4`,
  cover: `/media/${slug}-cover.webp`,
})

export const videoMedia = media

/* Aji reported these two as the strongest on Instagram so far. No view counts on the page until confirmed. */
export const featured: Video[] = [
  {
    slug: "dua-segitiga",
    title: "Dua Segitiga dan Satu Drama",
    hook: "Cuma segitiga… tapi kok kamu lihat drama?",
    blurb:
      "Dua segitiga dan satu lingkaran gerak-gerak di layar, dan semua orang langsung lihat drama: ada yang jahat, ada yang pacaran, ada yang cemburu. Otak kita selalu bikin cerita, mau kamu kasih atau nggak.",
    research: "Heider & Simmel (1944)",
    lesson: "Orang pasti bikin cerita. Pastikan itu ceritamu.",
    duration: "1:08",
    tint: "#1B2438",
  },
  {
    slug: "tebak-lagu-ini",
    title: "Tebak Lagu Ini",
    hook: "Kamu dengar lagunya. Mereka cuma dengar “tok tok tok.”",
    blurb:
      "Coba ketuk lagu “Happy Birthday” di meja. Di kepalamu melodinya jalan, tapi yang dengar cuma “tok tok tok”. Ini alasan penjelasan yang jelas banget buatmu tetap bikin orang lain bingung.",
    research: "Elizabeth Newton (1990), Stanford",
    lesson: "Jelas di kepalamu, belum tentu jelas buat mereka.",
    duration: "1:12",
    tint: "#2F7F86",
  },
]

export const more: Video[] = [
  {
    slug: "bersambung",
    title: "Bersambung",
    hook: "Satu kata yang bikin kamu begadang: bersambung.",
    blurb: "Satu kata yang bikin kamu melek sampai jam 2 pagi. Pakai celah rasa penasaran yang sama biar laporanmu didengerin sampai habis.",
    research: "Loewenstein (1994) · Kang dkk. (2009)",
    lesson: "Buka celahnya. Lalu tutup.",
    duration: "1:18",
    tint: "#E0442B",
  },
  {
    slug: "satu-nama",
    title: "Satu Nama",
    hook: "Data kalah sama satu nama.",
    blurb: "Dua usulan yang sama persis, cuma satu yang disetujui. Yang satu bawa angka, yang satu lagi bawa nama dan wajah.",
    research: "Small, Loewenstein & Slovic (2007)",
    lesson: "Angka bikin paham. Wajah bikin peduli.",
    duration: "1:02",
    tint: "#2E9E6B",
  },
]

export const intro: Video = {
  slug: "intro",
  title: "Kenalan sama Cara Cerita",
  hook: "Satu portal, banyak dunia cerita.",
  blurb: "Intro channel kami.",
  duration: "0:24",
  tint: "#D1FD04",
}

export const lines = [
  { text: ["Orang pasti bikin cerita.", "Pastikan itu", "ceritamu."], from: "Dua Segitiga dan Satu Drama" },
  { text: ["Buka", "celahnya.", "Lalu tutup."], from: "Bersambung" },
  { text: ["Angka bikin paham.", "Wajah", "bikin peduli."], from: "Satu Nama" },
] as const
