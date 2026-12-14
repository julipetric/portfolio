// Builds the responsive AVIF and WebP variants of the screenshots in assets/screenshots/
// into public/work/<slug>/<name>-<width>.<format>. Static export can't optimize images at
// request time, so every size the pages reference is generated here.
//
// Rules:
// - The slug comes from the file prefix: casabor-* -> casabor,
//   blue-* -> blue-ledger, pitch-* -> pitch-shifter.
// - Mobile shots (780 px wide) -> 390 and 780; desktop shots (1440 px) -> 720 and 1440.
//   Height scales proportionally; images are never enlarged.
// - Metadata is dropped (sharp only copies it when asked to).
// - Outputs are overwritten, so running it twice gives the same result.
// - Global quality: AVIF 50 (effort 5), WebP 75. Everything else uses sharp's defaults.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "assets", "screenshots");
const outRoot = path.join(root, "public", "work");

const SLUGS = { casabor: "casabor", blue: "blue-ledger", pitch: "pitch-shifter" };
const WIDTHS = { mobile: [390, 780], desktop: [720, 1440] };
const AVIF = { quality: 50, effort: 5 };
const WEBP = { quality: 75 };

const rows = [];

for (const file of (await readdir(srcDir)).filter((f) => f.endsWith(".png")).sort()) {
  const name = path.basename(file, ".png");
  const [prefix, kind] = name.split("-");
  const slug = SLUGS[prefix];
  if (!slug || !(kind in WIDTHS)) {
    throw new Error(`File name has no known slug prefix or device kind: ${file}`);
  }

  const outDir = path.join(outRoot, slug);
  await mkdir(outDir, { recursive: true });

  for (const width of WIDTHS[kind]) {
    const base = sharp(path.join(srcDir, file)).resize({ width, withoutEnlargement: true });
    for (const [ext, encode] of [
      ["avif", (s) => s.avif(AVIF)],
      ["webp", (s) => s.webp(WEBP)],
    ]) {
      const out = path.join(outDir, `${name}-${width}.${ext}`);
      await encode(base.clone()).toFile(out);
      rows.push({ file: path.relative(root, out).replaceAll("\\", "/"), kb: (await stat(out)).size / 1024 });
    }
  }
}

const pad = Math.max(...rows.map((r) => r.file.length));
for (const r of rows) {
  console.log(`${r.file.padEnd(pad)}  ${r.kb.toFixed(1).padStart(7)} KB${r.kb > 150 ? "  > 150" : ""}`);
}
