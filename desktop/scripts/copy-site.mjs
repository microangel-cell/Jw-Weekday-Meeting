// Copies the website (folder above) into desktop/site. This is the copy the app
// falls back to if it has never been online. Run with: npm run copy-site
import { cpSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const out = join(here, "..", "site");

const FILES = [
  "index.html", "admin.html", "schedules.js", "i18n.js", "parser.js", "page-image.js", "ai-prompt.js",
  "AI-PROMPT.txt", "logo.svg", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png",
];

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of FILES) if (existsSync(join(root, f))) cpSync(join(root, f), join(out, f));
console.log("Copied website into desktop/site");
