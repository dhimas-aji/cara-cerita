const words = ["Film", "Buku", "Rapat kantor", "Chat grup", "Presentasi", "Obrolan sehari-hari", "Laporan bulanan", "Nongkrong"]

/** A strip of lime tape with the places stories happen, drifting slowly. */
export function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="relative z-10 -my-3 -rotate-1 overflow-hidden border-y-2 border-ink bg-lime py-3" aria-hidden>
      <div className="marquee flex w-max gap-8 whitespace-nowrap font-display text-lg text-ink uppercase sm:text-xl">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            {w}
            <svg viewBox="0 0 20 20" className="size-4 fill-ink">
              <path d="M10 0c.8 5.6 3.6 8.4 10 10-6.4 1.6-9.2 4.4-10 10-.8-5.6-3.6-8.4-10-10C6.4 8.4 9.2 5.6 10 0z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}
