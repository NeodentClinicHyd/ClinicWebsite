/**
 * One-off generator for the Dr. Mohd. Siraj Ur Rahman profile OG image.
 *
 * The only portrait of him in the project is the transparent studio
 * cut-out (714 x 623). It is composited at its native size (never
 * upscaled) on the page header's ground: charcoal-to-near-black with the
 * red spotlight behind the head, the lower edge fading into the ground.
 * Output: public/assets/dr-siraj/og-dr-siraj-ur-rahman-1200x630.jpg.
 * Re-run with `node scripts/derive-og-siraj.mjs` if the cut-out changes.
 */
import sharp from "sharp";
import { existsSync, mkdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "public", "assets", "Dr. Mohd. Siraj Ur Rahman - Neodent Dental Hospital Hyd.png");
const outDir = path.join(root, "public", "assets", "dr-siraj");
const output = path.join(outDir, "og-dr-siraj-ur-rahman-1200x630.jpg");

if (!existsSync(source)) {
  console.error(`Source portrait not found: ${source}`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

const W = 1200;
const H = 630;
const meta = await sharp(source).metadata();
const pw = meta.width ?? 714;
const ph = meta.height ?? 623;
const left = Math.round((W - pw) / 2);
const top = H - ph;
/* Head centre: 0.168 x width from the top of the file; face centre at
   about 0.54 of the width (see "Slide 1: portrait stage", globals.css). */
const headX = left + pw * 0.54;
const headY = top + pw * 0.168 + 60;

const ground = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#161c1e"/>
      <stop offset="1" stop-color="#0f1315"/>
    </linearGradient>
    <radialGradient id="r" cx="${headX}" cy="${headY}" r="${pw * 0.55}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#d71920" stop-opacity="0.34"/>
      <stop offset="0.42" stop-color="#d71920" stop-opacity="0.16"/>
      <stop offset="0.72" stop-color="#d71920" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#d71920" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect width="${W}" height="${H}" fill="url(#r)"/>
</svg>`);

/* Fade the cut-out's lower 20% into the ground (alpha mask). */
const fade = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${pw}" height="${ph}">
  <defs>
    <linearGradient id="f" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff"/>
      <stop offset="0.8" stop-color="#fff"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${pw}" height="${ph}" fill="url(#f)"/>
</svg>`);

const portrait = await sharp(source)
  .ensureAlpha()
  .composite([{ input: fade, blend: "dest-in" }])
  .png()
  .toBuffer();

await sharp(ground)
  .composite([{ input: portrait, left, top }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(output);

const out = await sharp(output).metadata();
console.log(`Wrote ${output} (${out.width}x${out.height}, ${Math.round(statSync(output).size / 1024)} KB)`);
