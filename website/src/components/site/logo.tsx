import logoUrl from "@/assets/logo-bubble.svg"
import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return <img src={logoUrl} alt="Cara Cerita" width={926} height={750} className={cn("h-auto select-none", className)} draggable={false} />
}
