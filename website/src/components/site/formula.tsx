import { useEffect, useRef } from "react"

import { videoMedia, intro, socials } from "@/data/site"
import { prefersReducedMotion } from "@/hooks/use-reveal"

const steps = [
  {
    n: "01",
    title: "Situasi sehari-hari",
    body: "Mulai dari hal yang kamu alami sendiri: chat “ok.” yang bikin overthinking, laporan yang nggak didengerin, nonton sampai jam 2 pagi.",
    color: "bg-brand-orange",
  },
  {
    n: "02",
    title: "Riset beneran",
    body: "Tiap video bawa penelitian asli, lengkap dengan nama peneliti dan tahunnya. Bukan katanya-katanya.",
    color: "bg-brand-teal",
  },
  {
    n: "03",
    title: "Jadi pelajaran bercerita",
    body: "Ujungnya selalu satu hal yang bisa langsung kamu pakai: pas presentasi, nulis caption, atau ngobrol biasa.",
    color: "bg-lime",
  },
]

/** The channel intro loop in a taped phone print: it plays while on screen, muted. */
function IntroLoop() {
  const ref = useRef<HTMLVideoElement>(null)
  const m = videoMedia(intro.slug)
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <a
      href={socials.instagram.href}
      target="_blank"
      rel="noreferrer"
      aria-label="Kenalan sama Cara Cerita di Instagram"
      className="print block rotate-[3deg] transition-transform duration-500 hover:rotate-[1deg]"
    >
      <video
        ref={ref}
        src={m.preview}
        poster={m.cover}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        className="aspect-[9/16] w-full rounded-[3px] bg-night object-cover"
      />
      <span className="absolute -bottom-4 -left-6 rotate-[-6deg] rounded-sm bg-ink px-3 py-1.5 font-type text-xs text-lime shadow-lg">
        ± 1 menit / video
      </span>
    </a>
  )
}

export function Formula() {
  return (
    <section id="formatnya" className="relative scroll-mt-16 overflow-hidden bg-paper px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
        <div>
          <header data-reveal className="max-w-2xl">
            <p className="font-hand text-2xl text-ink/70">jadi gini formatnya…</p>
            <h2 className="mt-1 font-display text-[clamp(2.2rem,5vw,3.75rem)] leading-[1] text-ink">
              Satu video, <span className="hl">satu pelajaran</span>.
            </h2>
            <p className="mt-4 text-lg text-ink/75">
              Cara Cerita bikin video pendek soal storytelling dan komunikasi: gimana caranya cerita biar nyampe, di film, buku, kerjaan, sampai obrolan sehari-hari.
            </p>
          </header>
          <ol className="mt-12 grid gap-5 sm:grid-cols-3">
            {steps.map((s, i) => (
              <li
                key={s.n}
                data-reveal
                style={{ ["--d" as string]: `${i * 0.1}s` }}
                className="relative rounded-md bg-paper-light p-6 shadow-[0_1px_0_rgba(23,24,26,.06),0_14px_30px_-18px_rgba(23,24,26,.35)]"
              >
                <span className={`inline-grid size-11 -rotate-6 place-items-center rounded-full ${s.color} font-display text-sm text-ink ring-2 ring-ink`}>
                  {s.n}
                </span>
                <h3 className="mt-5 font-archivo text-xl font-black text-ink">{s.title}</h3>
                <p className="mt-2 text-pretty text-[15px] leading-relaxed text-ink/75">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <div data-reveal className="mx-auto w-full max-w-[260px] lg:max-w-none">
          <IntroLoop />
        </div>
      </div>
    </section>
  )
}
