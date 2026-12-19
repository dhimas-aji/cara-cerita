import { useEffect, useState } from "react"

import { Logo } from "@/components/site/logo"
import { Button } from "@/components/ui/button"
import { socials } from "@/data/site"
import { cn } from "@/lib/utils"

const links = [
  { href: "#video", label: "Video" },
  { href: "#formatnya", label: "Formatnya" },
  { href: "#follow", label: "Sosmed" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300",
        scrolled ? "bg-paper-light/85 shadow-[0_1px_0_rgba(23,24,26,.08)] backdrop-blur-md" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-18 sm:px-6">
        <a href="#top" className="-rotate-3 transition-transform hover:rotate-0" aria-label="Cara Cerita, ke atas">
          <Logo className="w-[68px] sm:w-[78px]" />
        </a>
        <div className="flex items-center gap-1 sm:gap-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hidden rounded-full px-3 py-2 text-sm font-bold text-ink/80 transition-colors hover:bg-ink/5 hover:text-ink md:inline-block"
            >
              {l.label}
            </a>
          ))}
          <Button asChild size="sm" className="ml-1">
            <a href={socials.instagram.href} target="_blank" rel="noreferrer">
              Follow
            </a>
          </Button>
        </div>
      </nav>
    </header>
  )
}
