import { ArrowUpRight, BookOpen } from "lucide-react"

import { SocialIcon } from "@/components/site/social-icon"
import { Sticker } from "@/components/site/sticker"
import { VideoThumb } from "@/components/site/video-thumb"
import { featured, more, reelHref, socials, type Video } from "@/data/site"
import { cn } from "@/lib/utils"

function ResearchTag({ text, className }: { text: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-md bg-white px-2 py-1 font-type text-[11px] leading-tight text-ink shadow-[2px_2px_0_rgba(0,0,0,.18)]", className)}>
      <BookOpen className="size-3.5 shrink-0" /> {text}
    </span>
  )
}

export function SectionTitle({
  icon,
  kicker,
  children,
  className,
}: {
  icon: Parameters<typeof Sticker>[0]["name"]
  kicker: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <header data-reveal className={cn("flex items-end gap-3", className)}>
      <div>
        <p className="font-hand text-[1.6rem] leading-none text-current/70">{kicker}</p>
        <h2 className="mt-1 font-display text-[clamp(2.1rem,8.5vw,3.5rem)] leading-[0.98]">{children}</h2>
      </div>
      <Sticker name={icon} className="wobble ml-auto size-16 shrink-0 sm:size-20" />
    </header>
  )
}

function FeaturedCard({ video, index }: { video: Video; index: number }) {
  return (
    <article
      data-reveal
      style={{ backgroundColor: video.tint, ["--d" as string]: `${index * 0.08}s` }}
      className="relative overflow-hidden rounded-[28px] p-5 pb-6 text-white shadow-[0_24px_40px_-24px_rgba(23,24,26,.7)] sm:p-7"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex -rotate-2 items-center gap-1.5 rounded-full bg-lime px-3 py-1 font-display text-xs text-ink uppercase">
          #{index + 1} Paling ramai
        </span>
        <span className="font-type text-xs text-white/60">{video.duration}</span>
      </div>

      <div className="mx-auto mt-6 w-[72%] max-w-[260px]">
        <div className={cn("print", index % 2 ? "rotate-[2.5deg]" : "-rotate-[2.5deg]")}>
          <VideoThumb video={video} priority />
        </div>
      </div>

      <h3 className="mt-8 font-display text-[1.75rem] leading-[1.02] sm:text-3xl">{video.title}</h3>
      <p className="mt-3 text-[17px] leading-snug font-bold">{video.hook}</p>
      <p className="mt-2 hidden text-pretty text-[15px] leading-relaxed text-white/75 sm:block">{video.blurb}</p>
      {video.research && <ResearchTag text={video.research} className="mt-4" />}
      {video.lesson && <p className="mt-5 -rotate-1 font-hand text-[1.65rem] leading-tight text-lime">“{video.lesson}”</p>}

      <a
        href={reelHref(video)}
        target="_blank"
        rel="noreferrer"
        className="mt-6 flex h-13 items-center justify-center gap-2 rounded-full bg-white text-[15px] font-bold text-ink transition-transform active:scale-[.98] sm:inline-flex sm:px-6"
      >
        <SocialIcon name="instagram" /> Tonton di Instagram <ArrowUpRight className="size-4" />
      </a>
    </article>
  )
}

function MoreCard({ video }: { video: Video }) {
  return (
    <a
      href={reelHref(video)}
      target="_blank"
      rel="noreferrer"
      style={{ backgroundColor: video.tint }}
      className="group flex w-[72vw] max-w-[300px] shrink-0 snap-start flex-col rounded-[24px] p-4 text-white sm:w-auto sm:max-w-none"
    >
      <div className="overflow-hidden rounded-[14px]">
        <VideoThumb video={video} asDiv />
      </div>
      <h3 className="mt-4 font-display text-xl leading-tight">{video.title}</h3>
      <p className="mt-1.5 text-sm leading-snug font-bold text-white/85">{video.hook}</p>
      {video.research && <ResearchTag text={video.research} className="mt-3 self-start" />}
    </a>
  )
}

export function Featured() {
  return (
    <section id="video" className="relative scroll-mt-16 px-4 pt-20 pb-20 text-ink sm:px-6 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle icon="fire" kicker="mulai dari sini">
          Paling banyak <br className="sm:hidden" />
          ditonton.
        </SectionTitle>
        <p data-reveal className="mt-3 max-w-xl text-[17px] text-ink/70">Dua video paling ramai di Instagram kami.</p>

        <div className="mt-8 grid gap-5 md:grid-cols-2 md:gap-6">
          {featured.map((v, i) => (
            <FeaturedCard key={v.slug} video={v} index={i} />
          ))}
        </div>

        <div className="mt-20">
          <SectionTitle icon="play" kicker="masih ada lagi">
            Video lainnya
          </SectionTitle>
          <div className="-mx-4 mt-7 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
            {more.map((v) => (
              <MoreCard key={v.slug} video={v} />
            ))}
            <a
              href={socials.instagram.href}
              target="_blank"
              rel="noreferrer"
              className="flex w-[72vw] max-w-[300px] shrink-0 snap-start flex-col justify-between rounded-[24px] bg-lime p-6 text-ink sm:w-auto sm:max-w-none"
            >
              <Sticker name="logo" className="size-20 -rotate-6" />
              <span className="my-6 font-display text-[1.9rem] leading-[1.02]">Semua videonya ada di Instagram.</span>
              <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-3 text-sm font-bold text-lime">
                {socials.instagram.handle} <ArrowUpRight className="size-4" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
