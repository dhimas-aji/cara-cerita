import { Featured } from "@/components/site/featured"
import { Follow, Footer } from "@/components/site/follow"
import { Formula } from "@/components/site/formula"
import { Hero } from "@/components/site/hero"
import { Lines } from "@/components/site/lines"
import { Marquee } from "@/components/site/marquee"
import { Nav } from "@/components/site/nav"
import { useReveal } from "@/hooks/use-reveal"

export default function App() {
  useReveal()
  return (
    <div className="paper min-h-svh overflow-x-clip">
      <a href="#video" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-lime">
        Langsung ke video
      </a>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Featured />
        <Formula />
        <Lines />
        <Follow />
      </main>
      <Footer />
      <div className="grain" aria-hidden />
    </div>
  )
}
