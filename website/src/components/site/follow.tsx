import { ArrowUpRight } from "lucide-react"

import { Logo } from "@/components/site/logo"
import { SocialIcon } from "@/components/site/social-icon"
import { Sticker } from "@/components/site/sticker"
import { socials, type SocialKey } from "@/data/site"

/** A torn paper edge along the top of the lime panel. */
function TornEdge() {
  return (
    <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className="absolute inset-x-0 -top-[22px] h-6 w-full fill-lime" aria-hidden>
      <path d="M0 24V14l28-6 31 7 40-9 36 8 29-11 44 10 33-6 38 7 26-9 45 9 30-5 41 8 27-10 39 9 34-7 30 6 43-8 28 9 36-6 41 7 25-9 44 10 31-8 37 6 29-7 42 9 33-5 30 6 38-10 27 8 40-6 34 7 26-5 39 9V24z" />
    </svg>
  )
}

export function Follow() {
  const keys = Object.keys(socials) as SocialKey[]
  return (
    <section id="follow" className="relative scroll-mt-16 bg-lime px-4 pt-24 pb-20 sm:px-6 sm:pt-28">
      <TornEdge />
      <Sticker name="star" className="wobble absolute top-10 left-4 size-14 sm:left-[12%] sm:size-20" />
      <Sticker name="heart" className="wobble absolute top-24 right-5 size-12 sm:right-[14%] sm:size-16" />
      <Sticker name="sparkle" className="absolute bottom-40 left-[6%] hidden size-14 sm:block" />
      <div data-reveal className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <div className="slam w-[min(58vw,280px)]">
          <Logo className="w-full drop-shadow-[0_10px_14px_rgba(23,24,26,.25)]" />
        </div>
        <h2 className="mt-10 max-w-3xl font-display text-[clamp(2rem,8vw,3.5rem)] leading-[1.02] text-ink">
          Mau belajar cara bercerita kayak gini lagi?
        </h2>
        <p className="mt-4 text-[17px] font-bold text-ink/80">Follow Cara Cerita, ya.</p>
        <ul className="mt-10 grid w-full max-w-3xl gap-3 sm:grid-cols-3">
          {keys.map((k) => {
            const s = socials[k]
            return (
              <li key={k}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-2xl bg-ink px-5 py-4 text-left text-lime shadow-[0_10px_24px_-14px_rgba(23,24,26,.8)] transition-transform duration-200 hover:-translate-y-1"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lime text-ink">
                    <SocialIcon name={k} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-bold text-white/60">{s.label}</span>
                    <span className="block truncate font-bold">{s.handle}</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink px-4 py-8 text-sm text-white/60 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p>
          © {new Date().getFullYear()} <span className="font-bold text-white">Cara Cerita</span> · Belajar bercerita, 1 menit sehari.
        </p>
        <a href="#top" className="font-bold text-lime hover:underline">
          Balik ke atas ↑
        </a>
      </div>
    </footer>
  )
}
