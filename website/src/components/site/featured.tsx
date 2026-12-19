import { ArrowUpRight, BookOpen } from "lucide-react"

import { VideoThumb } from "@/components/site/video-thumb"
import { featured, more, reelHref, socials, type Video } from "@/data/site"
import { cn } from "@/lib/utils"

function ResearchTag({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-sm border border-ink/15 bg-white px-2 py-1 font-type text-xs text-ink/80 shadow-[2px_2px_0_rgba(23,24,26,.08)]">
      <BookOpen className="size-3.5" /> {text}
    </span>
  )
}

function FeaturedItem({ video, index }: { video: Video; index: number }) {
  const flip = index % 2 === 1
  return (
    <article
      data-reveal
      className={cn("grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14", flip && "md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]")}
    >
      <div className={cn("mx-auto w-full max-w-[320px]", flip && "md:order-2")}>
        <div className={cn("print", flip ? "rotate-[2deg]" : "-rotate-[2deg]")}>
          <VideoThumb video={video} priority />
        </div>
      </div>
      <div className={cn(flip && "md:order-1")}>
        <p className="font-type text-sm text-ink/60">No. {String(index + 1).padStart(2, "0")}</p>
        <h3 className="mt-2 font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.02] text-ink">{video.title}</h3>
        <p className="mt-4 text-lg font-bold text-ink">{video.hook}</p>
        <p className="mt-3 max-w-xl text-pretty text-ink/75">{video.blurb}</p>
        {video.research && (
          <div className="mt-5">
            <ResearchTag text={video.research} />
          </div>
        )}
        {video.lesson && (
          <p className="mt-6 max-w-md -rotate-1 font-hand text-[1.7rem] leading-tight text-ink">
            “{video.lesson}”
          </p>
        )}
        <a
          href={reelHref(video)}
          target="_blank"
          rel="noreferrer"
          className="group mt-6 inline-flex items-center gap-1.5 border-b-2 border-ink pb-0.5 text-sm font-bold text-ink"
        >
          Tonton di Instagram
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </article>
  )
}

function MoreCard({ video, i }: { video: Video; i: number }) {
  return (
    <article data-reveal style={{ ["--d" as string]: `${i * 0.08}s` }} className="flex flex-col">
      <div className={cn("print", i % 2 ? "rotate-[1.5deg]" : "-rotate-[1.5deg]")}>
        <VideoThumb video={video} />
      </div>
      <h3 className="mt-6 font-display text-xl text-ink sm:text-2xl">{video.title}</h3>
      <p className="mt-2 text-pretty text-sm text-ink/75 sm:text-base">{video.blurb}</p>
      {video.research && (
        <div className="mt-4">
          <ResearchTag text={video.research} />
        </div>
      )}
    </article>
  )
}

export function Featured() {
  return (
    <section id="video" className="relative scroll-mt-16 px-4 pt-28 pb-20 sm:px-6 sm:pt-36">
      <div className="mx-auto max-w-6xl">
        <header data-reveal className="max-w-2xl">
          <span className="inline-block -rotate-2 rounded-sm bg-brand-red px-2.5 py-1 font-display text-xs tracking-wider text-white uppercase shadow-sm">
            Paling ramai
          </span>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.75rem)] leading-[1] text-ink">
            Yang paling banyak <span className="hl">ditonton</span> di Instagram.
          </h2>
          <p className="mt-4 text-lg text-ink/75">Baru pertama mampir? Mulai dari dua video ini. Ketuk videonya buat nonton reel lengkapnya di Instagram.</p>
        </header>

        <div className="mt-16 flex flex-col gap-24 sm:mt-20 sm:gap-28">
          {featured.map((v, i) => (
            <FeaturedItem key={v.slug} video={v} index={i} />
          ))}
        </div>

        <div className="mt-28 sm:mt-36">
          <h2 data-reveal className="font-display text-[clamp(1.8rem,3.6vw,2.75rem)] leading-[1.05] text-ink">
            Video lainnya
          </h2>
          <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-14 sm:gap-x-10 lg:grid-cols-3 lg:gap-12">
            {more.map((v, i) => (
              <MoreCard key={v.slug} video={v} i={i} />
            ))}
            <a
              data-reveal
              style={{ ["--d" as string]: "0.16s" }}
              href={socials.instagram.href}
              target="_blank"
              rel="noreferrer"
              className="group flex aspect-[9/14] flex-col items-start justify-between rounded-[4px] border-2 border-dashed border-ink/30 p-7 transition-colors hover:border-ink hover:bg-lime col-span-2 aspect-auto min-h-56 lg:col-span-1 lg:aspect-[9/16] lg:max-h-[560px]"
            >
              <span className="font-type text-sm text-ink/60">Dan masih ada lagi…</span>
              <span className="my-6 font-display text-[2rem] leading-[1.02] text-ink">
                Semua videonya ada di Instagram.
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-lime">
                {socials.instagram.handle}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
