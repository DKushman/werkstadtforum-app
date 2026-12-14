/**
 * Partner-Logos einfarbig machen (public/logos-svg → src/assets/sponsors).
 * Dunkle/farbige Flächen → Grün, helle Aussparungen → Beige (= Hintergrund der Sponsor-Leiste),
 * hellgraue Flächen (Bezirkskarte) → helle Grün-Tönung. Originale bleiben unverändert.
 * Aufruf: bun scripts/prepare-sponsor-logos.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { optimize } from "svgo";

const src = "public/logos-svg";
const out = "src/assets/sponsors";
const GREEN = "#1B4A14";
const BEIGE = "#F5F1E4";
const TINT = "#D3DBC6";

const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
};

const jobs = [
  { file: "BEZIRKSAMT.svg", name: "bezirksamt.svg" },
  { file: "agcity logo .svg", name: "agcity.svg" },
  { file: "IHKBERLIN.svg", name: "ihkberlin.svg" },
  { file: "VBKI.svg", name: "vbki.svg" },
  { file: "WERKBUNDBERLIN.svg", name: "werkbundberlin.svg" },
];

mkdirSync(out, { recursive: true });

for (const { file, name } of jobs) {
  let svg = readFileSync(join(src, file), "utf8");

  svg = svg.replace(/<path\b([^>]*?)\sfill="(#[0-9A-Fa-f]{6}|white)"([^>]*)\/>/g, (_m, pre: string, fill: string, post: string) => {
    const hex = fill === "white" ? "#FFFFFF" : fill.toUpperCase();
    const next = hex === GREEN ? GREEN : lum(hex) < 0.6 ? GREEN : lum(hex) > 0.94 ? BEIGE : TINT;
    return `<path${pre} fill="${next}"${post}/>`;
  });

  const { data } = optimize(svg, {
    multipass: true,
    floatPrecision: 2,
    plugins: ["preset-default"],
  });
  writeFileSync(join(out, name), data);
  console.log(`${file} → ${out}/${name} (${Math.round(data.length / 1024)} KB)`);
}
