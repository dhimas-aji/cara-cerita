"use client";

import type { ReactNode } from "react";

import { StickerFlood } from "@/components/ui/sticker-flood";

const settings = {
  fill: 0.3,
  size: 0.085
};

/* The demo's Google Fonts. In a Next.js app, use next/font/google instead. */
if (typeof document !== "undefined" && !document.getElementById("sticker-flood-fonts")) {
  const style = document.createElement("style");
  style.id = "sticker-flood-fonts";
  style.textContent = "@import url('https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@300..800&display=swap'); .rh-host-grotesk { font-family: 'Host Grotesk', sans-serif; }";
  document.head.appendChild(style);
}

const sans = { className: "rh-host-grotesk", style: { fontFamily: "'Host Grotesk', sans-serif" } };

/** A gentle entrance: rises and fades in, a beat after `delay` seconds. */
function Rise({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <div className={className} style={{ animation: `rh-rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both` }}>
      <style>{`@keyframes rh-rise { from { opacity: 0; transform: translateY(28px); } } @media (prefers-reduced-motion: reduce) { @keyframes rh-rise { from { opacity: 0; } } }`}</style>
      {children}
    </div>
  );
}

function DemoContent(props: Partial<typeof settings> = {}) {
  const v = { ...settings, ...props };
  return (
    <main className={`${sans.className} relative h-svh w-full overflow-hidden bg-[#E4DEFF] text-[#16121f]`}>
      {/* The headline sits behind the stickers, so the pour and the splashes wash over it. */}
      <div className="pointer-events-none absolute inset-x-0 top-[22svh] flex justify-center px-[5vw] text-center">
        <Rise>
          <h1 className="text-[clamp(2.75rem,8.5vw,9rem)] leading-[0.92] font-medium tracking-[-0.045em]">
            Let&apos;s Make
            <br />
            <span className="text-[#16121f]/45">Something Fun.</span>
          </h1>
        </Rise>
      </div>
      <StickerFlood look="stickers" fill={Number(v.fill)} size={Number(v.size)} className="relative" />
    </main>
  );
}

/** The demo in its own colours, filling the frame. */
export default function Demo(props: Partial<typeof settings> = {}) {
  return (
    <div className="min-h-svh w-full" style={{ background: "#E4DEFF" }}>
      <DemoContent {...props} />
    </div>
  );
}
