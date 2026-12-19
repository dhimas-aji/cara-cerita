import { useEffect, useRef } from "react"
import { Play } from "lucide-react"

import { SocialIcon } from "@/components/site/social-icon"

import { reelHref, videoMedia, type Video } from "@/data/site"
import { prefersReducedMotion } from "@/hooks/use-reveal"
import { cn } from "@/lib/utils"

/**
 * A vertical video thumbnail: the cover, which plays its muted 8-second preview loop on hover
 * (or while in view on touch screens). Clicking opens the reel on Instagram in a new tab.
 */
export function VideoThumb({
  video,
  className,
  priority = false,
  asDiv = false,
}: {
  video: Video
  className?: string
  priority?: boolean
  /** Render as a plain block, for use inside a card that is already the link. */
  asDiv?: boolean
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const href = reelHref(video)
  const m = videoMedia(video.slug)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const coarse = window.matchMedia("(hover: none)").matches
    if (!coarse) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => {})
        else el.pause()
      },
      { threshold: 0.6 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const play = () => {
    if (prefersReducedMotion()) return
    ref.current?.play().catch(() => {})
  }
  const stop = () => ref.current?.pause()
  const Wrap = asDiv ? "div" : "a"

  return (
    <Wrap
      {...(asDiv
        ? { "aria-hidden": true }
        : { href, target: "_blank", rel: "noreferrer", "aria-label": `Tonton “${video.title}” di Instagram (tab baru)` })}
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
      className={cn(
        "group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-[4px] bg-night text-left",
        className
      )}
    >
      <video
        ref={ref}
        poster={m.cover}
        src={m.preview}
        muted
        loop
        playsInline
        preload={priority ? "metadata" : "none"}
        aria-hidden
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/55 to-transparent" />
      <span className="absolute right-3 bottom-3 grid size-11 sm:size-14 place-items-center rounded-full bg-lime text-ink shadow-lg transition-transform duration-300 group-hover:scale-110">
        <Play className="ml-0.5 size-5 fill-ink sm:size-6" />
      </span>
      <span className="absolute bottom-4 left-3 inline-flex items-center gap-1.5 rounded-sm bg-ink/85 px-1.5 py-0.5 font-type text-xs text-white">
        <SocialIcon name="instagram" className="size-3.5" />
        {video.duration}
      </span>
    </Wrap>
  )
}
