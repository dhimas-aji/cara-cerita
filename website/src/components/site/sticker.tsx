import { sticker } from "@/components/ui/sticker-flood"
import { brandStickers } from "@/lib/brand-stickers"
import { cn } from "@/lib/utils"

const cache = new Map<string, string>()

/** One brand sticker, cut out with a white border and soft shadow, as a decorative image. */
export function Sticker({ name, className }: { name: keyof typeof brandStickers; className?: string }) {
  let src = cache.get(name)
  if (!src) {
    src = sticker(name, 0.6, brandStickers)
    cache.set(name, src)
  }
  return <img src={src} alt="" aria-hidden draggable={false} className={cn("pointer-events-none size-16 select-none", className)} />
}
