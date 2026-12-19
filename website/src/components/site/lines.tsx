import { lines } from "@/data/site"

/** The lines the videos end on, big, on night blue. */
export function Lines() {
  return (
    <section className="relative overflow-hidden bg-night px-4 py-24 text-paper-light sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <p data-reveal className="font-type text-sm tracking-wide text-lime">KALIMAT YANG NEMPEL</p>
        <ul className="mt-10 flex flex-col gap-14 sm:gap-16">
          {lines.map((l, i) => (
            <li key={l.from} data-reveal style={{ ["--d" as string]: `${i * 0.05}s` }} className={i % 2 ? "sm:ml-auto sm:max-w-4xl sm:text-right" : "sm:max-w-4xl"}>
              <blockquote className="max-w-4xl font-display text-[clamp(1.9rem,5.2vw,4.25rem)] leading-[1.05]">
                {l.text[0]} <span className="hl text-ink">{l.text[1]}</span> {l.text[2]}
              </blockquote>
              <p className="mt-3 font-hand text-2xl text-paper-light/60">— dari “{l.from}”</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
