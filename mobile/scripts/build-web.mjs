// Builds mobile/www for the app. The website files themselves are never changed.
//   www/index.html  - start page (native/loader.html): loads the LIVE website, else the last
//                     saved copy, else the built-in copy in www/site/
//   www/site/       - built-in copy of the website, for a first start with no internet
// Run with: npm run build
import { mkdirSync, rmSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, "..", "..");
const www = join(here, "..", "www");

// admin.html is left out: it downloads a file to commit to the repo, which an app can't do.
const SITE_FILES = ["index.html", "schedules.js", "i18n.js", "parser.js", "page-image.js"];

rmSync(www, { recursive: true, force: true });
mkdirSync(join(www, "site"), { recursive: true });
for (const f of SITE_FILES) copyFileSync(join(site, f), join(www, "site", f));
copyFileSync(join(site, "logo.svg"), join(www, "logo.svg"));
copyFileSync(join(here, "..", "native", "loader.html"), join(www, "index.html"));
copyFileSync(join(here, "..", "native", "app-native.js"), join(www, "app-native.js"));
copyFileSync(join(here, "..", "node_modules", "@capacitor", "core", "dist", "capacitor.js"), join(www, "capacitor.js"));
console.log("Built mobile/www");
