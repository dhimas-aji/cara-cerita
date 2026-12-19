import { ArrowDown } from "lucide-react"

import { SocialIcon } from "@/components/site/social-icon"
import { Button } from "@/components/ui/button"
import { StickerFlood } from "@/components/ui/sticker-flood"
import { socials } from "@/data/site"
import { brandStickers } from "@/lib/brand-stickers"
import { cn } from "@/lib/utils"

/*
 * The hero: the headline sits behind the sticker flood so the pour washes over it, and the buttons
 * sit in front so they stay clickable. Both layers share one layout, so they line up exactly:
 * each draws its own half and keeps the other half's space with `invisible`.
 */
function Layer({ front }: { front?: boolean }) {
  const back = !front
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 flex h-full flex-col items-center px-4 pt-[clamp(6rem,13svh,9rem)] text-center",
        front ? "z-20" : "z-0"
      )}
    >
      <p className={cn("rise mb-5 inline-flex items-center gap-2 rounded-full border-2 border-ink/80 bg-paper-light px-3 py-1 font-type text-xs tracking-wide text-ink sm:text-sm", front && "invisible")}>
        <span className="size-2 rounded-full bg-brand-red" /> VIDEO PENDEK · BAHASA INDONESIA
      </p>
      <h1
        className={cn(
          "rise hl-on max-w-5xl font-display text-[clamp(2.6rem,8vw,6.25rem)] leading-[0.95] tracking-[-0.02em] text-ink",
          front && "invisible"
        )}
        style={{ ["--d" as string]: "0.08s" }}
      >
        Belajar <span className="hl">bercerita</span>,<br />1 menit sehari.
      </h1>
      <p
        className={cn("rise mt-6 max-w-xl text-pretty text-base font-medium text-ink/75 sm:text-lg", front && "invisible")}
        style={{ ["--d" as string]: "0.16s" }}
      >
        Cara bercerita biar maksudmu sampai. Dari film, buku, sampai rapat kantor. Riset beneran, contoh sehari-hari.
      </p>
      <div
        className={cn("rise mt-8 flex flex-wrap justify-center gap-3", back && "invisible", front && "pointer-events-auto")}
        style={{ ["--d" as string]: "0.24s" }}
      >
        <Button asChild size="lg">
          <a href="#video">
            Tonton videonya <ArrowDown className="size-4" />
          </a>
        </Button>
        <Button asChild size="lg" variant="outline" className="bg-paper-light/80 backdrop-blur-sm">
          <a href={socials.instagram.href} target="_blank" rel="noreferrer">
            <SocialIcon name="instagram" /> {socials.instagram.handle}
          </a>
        </Button>
      </div>
      <p
        className={cn("rise mt-6 hidden rotate-[-3deg] font-hand text-2xl text-ink/65 [@media(hover:hover)_and_(min-height:760px)]:block", back && "invisible")}
        style={{ ["--d" as string]: "0.4s" }}
      >
        psst… stikernya bisa kamu dorong-dorong pakai kursor ↓
      </p>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <Layer />
      <StickerFlood
        look="stickers"
        sheet={brandStickers}
        fill={0.2}
        size={0.085}
        label="Stiker Cara Cerita yang tumpah dan bisa kamu dorong-dorong pakai kursor"
        className="relative z-10 h-full touch-pan-y"
      />
      <Layer front />
    </section>
  )
}
