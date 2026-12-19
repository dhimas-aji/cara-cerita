/*
 * Cara Cerita's own sticker sheet for the StickerFlood: brand palette and motifs from the videos
 * (speech bubbles, the lime logo, the two triangles from "Dua Segitiga", popcorn from "Bersambung",
 * a music note from "Tebak Lagu Ini", a phone with rating stars, film, books and ideas).
 * Each sticker is SVG markup drawn in a 100 × 100 box.
 */
import logoSvg from "@/assets/logo-bubble.svg?raw";

const INK = "#17181A";
const LIME = "#D1FD04";
const PAPER = "#FBF6EA";
const RED = "#E0442B";
const TEAL = "#2F7F86";
const ORANGE = "#F2A12D";
const NIGHT = "#1B2438";
const BLUE = "#2F4A7A";

const O = `stroke="${INK}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`;

const star = (cx: number, cy: number, r: number, fill: string, outline = O) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    return `${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`;
  }).join(" ");
  return `<polygon points="${pts}" fill="${fill}" ${outline}/>`;
};

/* The real logo bubble (paths only), scaled into the sticker box. */
const logoPaths = (logoSvg.match(/<g>([\s\S]*)<\/g>/)?.[1] ?? "").trim();

const reelHoles = [-90, -18, 54, 126, 198]
  .map((d) => {
    const a = (d * Math.PI) / 180;
    return `<circle cx="${(50 + Math.cos(a) * 21).toFixed(1)}" cy="${(50 + Math.sin(a) * 21).toFixed(1)}" r="8.5" fill="${PAPER}" ${O}/>`;
  })
  .join("");

export const brandStickers: Record<string, string> = {
  logo: `<rect x="5" y="5" width="90" height="90" rx="16" fill="${LIME}" ${O}/><g transform="translate(11 19) scale(0.0842) translate(-163 -283)">${logoPaths}</g>`,

  bubble: `<path d="M16 18h68a9 9 0 0 1 9 9v34a9 9 0 0 1-9 9H46L28 85l3-15H16a9 9 0 0 1-9-9V27a9 9 0 0 1 9-9z" fill="${LIME}" ${O}/><circle cx="32" cy="44" r="5.5" fill="${INK}"/><circle cx="50" cy="44" r="5.5" fill="${INK}"/><circle cx="68" cy="44" r="5.5" fill="${INK}"/>`,

  quote: `<path d="M50 12c24 0 40 15 40 34S74 80 50 80c-5 0-10-1-14-2L18 90l4-18c-8-7-12-16-12-26 0-19 16-34 40-34z" fill="#fff" ${O}/><path d="M28 54c0-12 6-18 14-21l2 5c-4 2-6 5-6 8h6v12H28z" fill="${RED}"/><path d="M52 54c0-12 6-18 14-21l2 5c-4 2-6 5-6 8h6v12H52z" fill="${RED}"/>`,

  triangles: `<path d="M14 26l46 22-44 26z" fill="${BLUE}" ${O}/><path d="M56 62l30 14-28 14z" fill="${ORANGE}" ${O}/><circle cx="76" cy="24" r="12" fill="${TEAL}" ${O}/>`,

  star: star(50, 52, 42, LIME),

  reel: `<circle cx="50" cy="50" r="40" fill="${NIGHT}" ${O}/>${reelHoles}<circle cx="50" cy="50" r="5" fill="${LIME}"/>`,

  book: `<path d="M5 30v56c16-4 33-3 45 4 12-7 29-8 45-4V30" fill="${RED}" ${O}/><path d="M50 28C38 20 22 20 11 24v54c11-4 27-4 39 4z" fill="${PAPER}" ${O}/><path d="M50 28c12-8 28-8 39-4v54c-11-4-27-4-39 4z" fill="${PAPER}" ${O}/><path d="M19 38c7-2 15-2 22 1M19 50c7-2 15-2 22 1M19 62c7-2 15-2 22 1M59 39c7-3 15-3 22-1M59 51c7-3 15-3 22-1" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>`,

  bulb: `<path d="M50 10C30 10 18 26 22 44c3 12 12 16 14 26h28c2-10 11-14 14-26 4-18-8-34-28-34z" fill="${ORANGE}" ${O}/><path d="M34 30c3-7 9-10 15-10" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/><rect x="36" y="70" width="28" height="10" rx="3" fill="${PAPER}" ${O}/><path d="M40 84h20l-4 8H44z" fill="${INK}" ${O}/>`,

  phone: `<rect x="27" y="7" width="46" height="86" rx="10" fill="${INK}" ${O}/><rect x="32" y="17" width="36" height="64" rx="4" fill="${NIGHT}"/>${star(50, 32, 9, LIME, `stroke="${INK}" stroke-width="1.5"`)}${star(50, 50, 9, LIME, `stroke="${INK}" stroke-width="1.5"`)}${star(50, 68, 9, "#4a5470", `stroke="${INK}" stroke-width="1.5"`)}<rect x="43" y="85" width="14" height="3" rx="1.5" fill="#555"/>`,

  popcorn: `<circle cx="30" cy="38" r="11" fill="${PAPER}" ${O}/><circle cx="70" cy="38" r="11" fill="${PAPER}" ${O}/><circle cx="42" cy="27" r="12" fill="${PAPER}" ${O}/><circle cx="59" cy="26" r="12" fill="${PAPER}" ${O}/><circle cx="50" cy="38" r="11" fill="${PAPER}" ${O}/><path d="M22 44l8 48h40l8-48z" fill="#fff"/><path d="M33 44l4 48h9l-1-48zM55 44l-1 48h9l4-48z" fill="${RED}"/><path d="M22 44l8 48h40l8-48z" fill="none" ${O}/>`,

  note: `<path d="M38 72V24l42-10v46" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M38 24l42-10v12L38 36z" fill="${INK}"/><ellipse cx="29" cy="74" rx="13" ry="10" transform="rotate(-18 29 74)" fill="${TEAL}" ${O}/><ellipse cx="71" cy="62" rx="13" ry="10" transform="rotate(-18 71 62)" fill="${TEAL}" ${O}/>`,

  clapper: `<rect x="10" y="40" width="80" height="48" rx="5" fill="${INK}" ${O}/><g transform="rotate(-14 12 40)"><rect x="10" y="24" width="80" height="15" rx="2" fill="${INK}" ${O}/><path d="M22 25.5l-8 12M38 25.5l-8 12M54 25.5l-8 12M70 25.5l-8 12M86 25.5l-8 12" stroke="#fff" stroke-width="5"/></g><rect x="20" y="56" width="42" height="6" rx="3" fill="${LIME}"/><rect x="20" y="68" width="28" height="6" rx="3" fill="#fff" opacity=".7"/>`,

  marker: `<g transform="rotate(-35 50 50)"><rect x="35" y="10" width="30" height="56" rx="6" fill="${LIME}" ${O}/><rect x="35" y="38" width="30" height="9" fill="${INK}"/><path d="M38 66h24l-4 12H42z" fill="${PAPER}" ${O}/><path d="M43 78h14l-3 11h-8z" fill="${LIME}" ${O}/></g>`,

  bolt: `<path d="M59 8L23 56h22l-8 36 40-52H55l10-32z" fill="${LIME}" ${O}/>`,

  sparkle: `<path d="M50 6c4 26 18 40 44 44-26 4-40 18-44 44-4-26-18-40-44-44 26-4 40-18 44-44z" fill="${ORANGE}" ${O}/><path d="M50 30c2 10 8 16 18 18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`,

  fire: `<path d="M50 6c4 16 22 24 24 46 2 22-12 40-24 40S24 80 26 60c1-12 8-18 10-28 6 6 7 12 6 18 6-8 10-22 8-44z" fill="${RED}" ${O}/><path d="M50 50c3 8 12 12 12 24 0 9-6 14-12 14s-12-5-12-13c0-6 4-9 5-14 3 3 4 6 4 9 3-5 4-12 3-20z" fill="${ORANGE}" ${O}/>`,

  play: `<circle cx="50" cy="50" r="40" fill="${LIME}" ${O}/><path d="M41 32l28 18-28 18z" fill="${INK}" ${O}/>`,

  heart: `<path d="M50 86C20 66 9 47 17 30c8-15 26-14 33 1 7-15 25-16 33-1 8 17-3 36-33 56z" fill="${RED}" ${O}/><path d="M28 32c4-5 10-5 13 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
};
