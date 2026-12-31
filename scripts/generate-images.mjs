/**
 * Makes the smaller, modern versions of the site's pictures, and the picture
 * of the share image.
 *
 *   npm run images            – only what is missing
 *   npm run images -- --all   – everything again, e.g. after replacing a picture
 *
 * Inputs:
 *   assets/portrait/shahriar-ahmed-cutout.webp  – the portrait without its background
 *   public/images/products/covers/<slug>.webp   – product covers, 1400 × 560
 *
 * Outputs (committed to the repo):
 *   public/images/portrait/shahriar-ahmed-<width>.avif and .webp
 *   public/images/products/covers/<slug>-768.avif and <slug>-1400.avif
 *   assets/og/picture.jpg                       – used by lib/og.tsx
 *
 * Run it after adding a cover. A page whose cover has no AVIF version shows
 * the WebP original instead, so nothing breaks without it.
 * Uses `sharp`, which is installed alongside Next.js, and reads a TypeScript
 * file, which needs Node.js 22.18 or later.
 */
import { existsSync } from "node:fs";
import { mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { PORTRAIT, SUN, wellColor, wellSize } from "../lib/brand.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const all = process.argv.includes("--all");

/** Writes one picture, unless it is already there. */
async function write(image, path) {
  if (!all && existsSync(path)) return;
  const { size } = await image.toFile(path);
  console.log(`${path.slice(root.length)} ${(size / 1024).toFixed(1)} KB`);
}

const portrait = join(root, "assets/portrait/shahriar-ahmed-cutout.webp");
const portraitDir = join(root, "public/images/portrait");
await mkdir(portraitDir, { recursive: true });
for (const width of [448, 688, 880]) {
  const base = sharp(portrait).resize({ width });
  const file = join(portraitDir, `shahriar-ahmed-${width}`);
  await write(base.clone().avif({ quality: 58, effort: 9 }), `${file}.avif`);
  await write(base.clone().webp({ quality: 80, alphaQuality: 85, effort: 6 }), `${file}.webp`);
}

const coversDir = join(root, "public/images/products/covers");
const covers = (await readdir(coversDir)).filter((file) => file.endsWith(".webp"));
await Promise.all(
  covers.flatMap((file) =>
    [
      [768, 52],
      [1400, 55],
    ].map(([width, quality]) =>
      write(
        sharp(join(coversDir, file)).resize({ width }).avif({ quality, effort: 7 }),
        join(coversDir, file.replace(/\.webp$/, `-${width}.avif`)),
      ),
    ),
  ),
);

/* The share image, 1200 × 630: the portrait in its well, with the plate around
   it. Twelve wells fit the height, and the disc covers the middle of them. */
const [width, height] = [1200, 630];
const disc = 440;
const pitch = disc / 8.4;
const [cx, cy] = [856, 322];
const full = 12;

let wells = "";
for (let col = 0; col < 14; col++)
  for (let row = 1; row < 12; row++) {
    const behindText = col < 5 && row > 1 && row < 11;
    if (Math.hypot(col - 6, row - 6) < 4.7 || behindText || (col < 2 && row > 10)) continue;
    const t = Math.min(col, full) / full;
    wells += `<circle cx="${cx + (col - 6) * pitch}" cy="${cy + (row - 6) * pitch}" r="${(wellSize(t) * pitch) / 2}" fill="${wellColor(t)}"/>`;
  }
const svg = (body, w = width, h = height) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`);

/* As in `.disc-photo`: the head rises above the disc, the shoulders end at its rim. */
const photoHeight = Math.round(disc * PORTRAIT.height);
const photoWidth = Math.round(disc * PORTRAIT.width);
const photo = await sharp(portrait)
  .resize({ width: photoWidth })
  .extract({ left: Math.round(-PORTRAIT.left * disc), top: 0, width: disc, height: photoWidth })
  .toBuffer();
const top = Math.round(photoHeight - PORTRAIT.bottom * disc - photoWidth);
const cut = await sharp({
  create: { width: disc, height: photoHeight, channels: 4, background: "#ffffff00" },
})
  .composite([
    {
      input: await sharp(photo)
        .extract({ left: 0, top: 0, width: disc, height: photoHeight - top })
        .toBuffer(),
      left: 0,
      top,
    },
    {
      input: svg(
        `<path d="M0 0H${disc}V${photoHeight - disc / 2}A${disc / 2} ${disc / 2} 0 0 1 0 ${photoHeight - disc / 2}Z"/>`,
        disc,
        photoHeight,
      ),
      blend: "dest-in",
    },
  ])
  .png()
  .toBuffer();
await write(
  sharp({ create: { width, height, channels: 3, background: "#ffffff" } })
    .composite([
      { input: svg(`${wells}<circle cx="${cx}" cy="${cy}" r="${disc / 2}" fill="${SUN}"/>`) },
      { input: cut, left: cx - disc / 2, top: Math.round(cy + disc / 2 - photoHeight) },
    ])
    .jpeg({ quality: 92, chromaSubsampling: "4:4:4", mozjpeg: true }),
  join(root, "assets/og/picture.jpg"),
);
