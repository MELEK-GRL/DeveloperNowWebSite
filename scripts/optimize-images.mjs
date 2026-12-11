/**
 * Copies Play Store assets into the site as optimized WebP files.
 * Source folders are only READ; nothing is written outside this repo.
 *
 * Usage:
 *   node scripts/optimize-images.mjs <slug> <screenshotsDir> <iconFile>
 * Example:
 *   node scripts/optimize-images.mjs manifest "~/Desktop/Manifest Play Store/English" "~/Desktop/Manifest Play Store/uygulama_simgesi_512.png"
 */
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const [, , slug, screenshotsDir, iconFile] = process.argv;
if (!slug || !screenshotsDir || !iconFile) {
  console.error("Usage: node scripts/optimize-images.mjs <slug> <screenshotsDir> <iconFile>");
  process.exit(1);
}

const outDir = path.resolve("src/assets/products", slug);
await mkdir(outDir, { recursive: true });

// Phone screenshots: numbered files like "1_home.png" (feature graphics are skipped).
const files = (await readdir(screenshotsDir))
  .filter((f) => /^\d+_.*\.(png|jpe?g|webp)$/i.test(f))
  .sort((a, b) => parseInt(a, 10) - parseInt(b, 10));

for (const file of files) {
  const name = path.parse(file).name;
  await sharp(path.join(screenshotsDir, file))
    .resize({ width: 540, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(outDir, `${name}.webp`));
  console.log("screenshot", name);
}

await sharp(iconFile)
  .resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .webp({ quality: 90 })
  .toFile(path.join(outDir, "icon.webp"));
console.log("icon done");
