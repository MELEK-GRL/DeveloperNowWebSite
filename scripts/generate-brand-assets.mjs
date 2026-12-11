/**
 * Generates the favicon set and the Open Graph share image from code.
 * Run after changing colors or product icons:  node scripts/generate-brand-assets.mjs
 */
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

// Keep in sync with src/theme/colors.ts
const ink900 = "#0F1530";
const ink950 = "#0A0E22";
const lav200 = "#DAD2FB";
const lav300 = "#C2B5F7";
const lav400 = "#A493F0";

const mark = (size) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="9" fill="${ink900}"/>
  <path d="M10 9.5h5.2c4.3 0 7.3 2.7 7.3 6.5s-3 6.5-7.3 6.5H10z" fill="none" stroke="${lav300}" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="23.6" cy="8.6" r="1.9" fill="${lav400}"/>
</svg>`;

await writeFile("src/app/icon.svg", mark(32).trim() + "\n");
await sharp(Buffer.from(mark(180))).png().toFile("src/app/apple-icon.png");

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g1" cx="85%" cy="10%" r="60%">
      <stop offset="0" stop-color="#6E57D4" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${ink900}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${ink900}"/><stop offset="1" stop-color="${ink950}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#g1)"/>
  <g transform="translate(80,80) scale(2)">
    <rect width="32" height="32" rx="9" fill="#1A2142"/>
    <path d="M10 9.5h5.2c4.3 0 7.3 2.7 7.3 6.5s-3 6.5-7.3 6.5H10z" fill="none" stroke="${lav300}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="23.6" cy="8.6" r="1.9" fill="${lav400}"/>
  </g>
  <text x="160" y="125" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="34" font-weight="700" fill="#FFFFFF">Developer<tspan fill="${lav300}">Now</tspan></text>
  <text x="80" y="290" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="62" font-weight="700" fill="#FFFFFF">Building Digital Products That</text>
  <text x="80" y="366" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="62" font-weight="700" fill="#FFFFFF">Make Everyday Life Better.</text>
  <text x="80" y="440" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="28" fill="${lav200}">Health Tracker AI · Manifest — independently built by Melek Gürel</text>
  <text x="80" y="560" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="22" fill="${lav300}" letter-spacing="3">INDEPENDENT PRODUCT STUDIO · İZMİR, TÜRKİYE</text>
</svg>`;

const icon = async (file) =>
  sharp(file).resize(112, 112).png().toBuffer();

await sharp(Buffer.from(og))
  .composite([
    { input: await icon("src/assets/products/health-tracker-ai/icon.webp"), left: 870, top: 470 },
    { input: await icon("src/assets/products/manifest/icon.webp"), left: 1000, top: 470 },
  ])
  .png({ compressionLevel: 9 })
  .toFile("public/og.png");

console.log("Brand assets generated.");
