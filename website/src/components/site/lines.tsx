import { Sticker } from "@/components/site/sticker"
import { lines } from "@/data/site"

/** The lines the videos end on, big, on night blue. */
export function Lines() {
  return (
    <section className="relative overflow-hidden bg-night px-4 py-20 text-white sm:px-6 sm:py-28">
      <Sticker name="quote" className="wobble absolute top-8 right-4 size-20 sm:right-10 sm:size-28" />
      <div className="mx-auto max-w-6xl">
        <p data-reveal className="font-hand text-[1.6rem] text-white/60">
          kalimat yang nempel
        </p>
        <ul className="mt-8 flex flex-col gap-10 sm:gap-14">
          {lines.map((l, i) => (
            <li key={l.from} data-reveal style={{ ["--d" as string]: `${i * 0.05}s` }} className="sm:max-w-4xl">
              <blockquote className="font-display text-[clamp(1.9rem,8vw,4rem)] leading-[1.04]">
                {l.text[0]} <span className="hl text-ink">{l.text[1]}</span> {l.text[2]}
              </blockquote>
              <p className="mt-2 font-type text-xs text-lime">— {l.from.toUpperCase()}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
