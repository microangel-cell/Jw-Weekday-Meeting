// Renders ../logo.svg into the source PNGs that `npm run icons` (@capacitor/assets) needs.
// Run with: node scripts/make-icon-sources.mjs && npm run icons
import sharp from "sharp";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "assets");
mkdirSync(out, { recursive: true });

const BG = "#f4f1ea"; // the logo's own tile colour
const svg = readFileSync(join(here, "..", "..", "logo.svg"));
const logo = size => sharp(svg, { density: 1200 }).resize(size, size).png().toBuffer();
const canvas = (size, background) =>
  sharp({ create: { width: size, height: size, channels: 4, background } });

async function onCanvas(file, size, logoSize, background) {
  await canvas(size, background).composite([{ input: await logo(logoSize), gravity: "center" }]).png().toFile(join(out, file));
}

await onCanvas("icon-only.png", 1024, 1024, BG);                          // iOS + legacy Android
await onCanvas("icon-foreground.png", 1024, 640, { r: 0, g: 0, b: 0, alpha: 0 }); // Android adaptive (safe zone)
await canvas(1024, BG).png().toFile(join(out, "icon-background.png"));
await onCanvas("splash.png", 2732, 600, BG);
await onCanvas("splash-dark.png", 2732, 600, BG);
console.log("Icon sources written to mobile/assets");
