import { SectionTitle } from "@/components/site/featured"
import { Sticker } from "@/components/site/sticker"
import { cn } from "@/lib/utils"

const steps = [
  {
    n: "1",
    icon: "bubble" as const,
    title: "Situasi sehari-hari",
    body: "Chat “ok.” yang bikin overthinking, laporan yang nggak didengerin, nonton sampai jam 2 pagi.",
    card: "bg-brand-orange text-ink",
  },
  {
    n: "2",
    icon: "book" as const,
    title: "Riset beneran",
    body: "Ada penelitian aslinya, lengkap dengan nama peneliti dan tahunnya. Bukan katanya-katanya.",
    card: "bg-brand-teal text-white",
  },
  {
    n: "3",
    icon: "bulb" as const,
    title: "Langsung kepake",
    body: "Satu pelajaran bercerita yang bisa kamu pakai pas presentasi, nulis, atau ngobrol biasa.",
    card: "bg-ink text-white",
  },
]

export function Formula() {
  return (
    <section id="formatnya" className="relative scroll-mt-16 bg-white px-4 py-20 text-ink sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle icon="triangles" kicker="jadi gini formatnya">
          Satu video, <br />
          <span className="hl">satu pelajaran.</span>
        </SectionTitle>
        <ol className="mt-9 grid gap-4 md:grid-cols-3 md:gap-5">
          {steps.map((s, i) => (
            <li
              key={s.n}
              data-reveal
              style={{ ["--d" as string]: `${i * 0.08}s` }}
              className={cn("relative flex items-start gap-4 overflow-hidden rounded-[24px] p-5 md:flex-col md:p-7", s.card)}
            >
              <Sticker name={s.icon} className={cn("size-16 shrink-0 md:size-20", i % 2 ? "rotate-6" : "-rotate-6")} />
              <div>
                <p className="font-type text-xs opacity-70">LANGKAH {s.n}</p>
                <h3 className="mt-1 font-display text-[1.35rem] leading-tight">{s.title}</h3>
                <p className="mt-1.5 text-pretty text-[15px] leading-relaxed opacity-85">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
