import { useEffect, useState } from "react"
import { ArrowDown } from "lucide-react"

import { SocialIcon } from "@/components/site/social-icon"
import { Button } from "@/components/ui/button"
import { StickerFlood } from "@/components/ui/sticker-flood"
import { socials, type SocialKey } from "@/data/site"
import { brandStickers } from "@/lib/brand-stickers"
import { cn } from "@/lib/utils"

/*
 * The hero, on lime: the headline sits behind the sticker flood so the pour washes over it, and the
 * buttons sit in front so they stay tappable. Both layers share one layout so they line up exactly:
 * each draws its own half and keeps the other half's space with `invisible`.
 */
function Layer({ front }: { front?: boolean }) {
  const back = !front
  const keys = Object.keys(socials) as SocialKey[]
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 mx-auto flex h-full max-w-5xl flex-col items-center px-5 pt-[clamp(6.5rem,15svh,9.5rem)] text-center",
        front ? "z-20" : "z-0"
      )}
    >
      <h1
        className={cn("rise font-display text-[clamp(3rem,12.5vw,6.5rem)] leading-[0.92] tracking-[-0.025em] text-ink", front && "invisible")}
      >
        Belajar
        <br />
        <span className="my-1 inline-block -rotate-2 rounded-xl bg-ink px-[0.18em] pb-[0.06em] text-lime shadow-[0.06em_0.08em_0_rgba(23,24,26,.18)]">
          bercerita,
        </span>
        <br />1 menit sehari.
      </h1>
      <p
        className={cn("rise mt-5 max-w-sm text-pretty text-[17px] leading-snug font-bold text-ink/80 sm:max-w-md sm:text-lg", front && "invisible")}
        style={{ ["--d" as string]: "0.1s" }}
      >
        Video 1 menit soal cara bercerita biar maksudmu sampai.
      </p>
      <div
        className={cn("rise mt-7 flex flex-col items-center gap-4", back && "invisible", front && "pointer-events-auto")}
        style={{ ["--d" as string]: "0.2s" }}
      >
        <Button asChild size="lg" className="h-14 px-8 text-base">
          <a href="#video">
            Tonton videonya <ArrowDown className="size-4" />
          </a>
        </Button>
        <ul className="flex items-center gap-2.5" aria-label="Sosial media">
          {keys.map((k) => (
            <li key={k}>
              <a
                href={socials[k].href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${socials[k].label} ${socials[k].handle}`}
                className="grid size-11 place-items-center rounded-full border-2 border-ink bg-white/70 text-ink transition-colors hover:bg-ink hover:text-lime"
              >
                <SocialIcon name={k} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Stickers are sized from the screen's short side, so phones get a larger share. */
function useStickerSize() {
  const pick = () => (typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches ? 0.12 : 0.075)
  const [size, setSize] = useState(pick)
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)")
    const on = () => setSize(pick())
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])
  return size
}

export function Hero() {
  const size = useStickerSize()
  return (
    <section id="top" className="relative h-[100svh] min-h-[600px] overflow-hidden bg-lime">
      <Layer />
      <StickerFlood
        look="stickers"
        sheet={brandStickers}
        fill={0.2}
        size={size}
        label="Stiker Cara Cerita yang tumpah dan bisa kamu dorong-dorong"
        className="relative z-10 h-full touch-pan-y"
      />
      <Layer front />
    </section>
  )
}
