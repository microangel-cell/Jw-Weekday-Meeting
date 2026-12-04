// Midweek Schedule for Windows.
//
// The app shows the LIVE website, so new or edited schedules (and any change to the
// pages) appear as soon as they are pushed to GitHub. Every file it downloads is kept,
// so the app still works offline with the last copy it saw.
//
// Pages are served from app://midweek/ (never from the website's own address), so the
// names you save stay in the same place whether the app is online or offline.
const { app, BrowserWindow, protocol, net, dialog, shell, Menu } = require("electron");
const path = require("node:path");
const fs = require("node:fs/promises");

const LIVE = "https://microangel-cell.github.io/Jw-Weekday-Meeting/";
const HOME = "app://midweek/index.html";
const BUNDLED = path.join(__dirname, "site");      // copy of the website inside the app
let CACHE;                                           // last files downloaded from LIVE
let offline = false;                                 // true when any file came from a saved copy

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json",
  ".webmanifest": "application/manifest+json", ".css": "text/css; charset=utf-8", ".txt": "text/plain; charset=utf-8",
};

protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true } },
]);

// "/index.html" -> "index.html". Refuses anything that would leave the site folder.
function relPath(url) {
  let p = decodeURIComponent(new URL(url).pathname).replace(/^\/+/, "") || "index.html";
  if (p.endsWith("/")) p += "index.html";
  const norm = path.posix.normalize(p);
  return norm.startsWith("..") || path.isAbsolute(norm) ? null : norm;
}

async function readCopy(rel) {
  for (const dir of [CACHE, BUNDLED]) {
    try { return await fs.readFile(path.join(dir, rel)); } catch {}
  }
  return null;
}

async function serve(request) {
  const rel = relPath(request.url);
  if (!rel) return new Response("Not found", { status: 404 });
  const type = TYPES[path.extname(rel).toLowerCase()] || "application/octet-stream";

  try {
    const res = await net.fetch(LIVE + rel, { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (res.ok) {
      const body = Buffer.from(await res.arrayBuffer());
      const file = path.join(CACHE, rel);
      fs.mkdir(path.dirname(file), { recursive: true }).then(() => fs.writeFile(file, body)).catch(() => {});
      return new Response(body, { headers: { "content-type": type } });
    }
    if (res.status === 404) {
      const copy = await readCopy(rel); // e.g. a file only in an older version
      return copy ? new Response(copy, { headers: { "content-type": type } }) : new Response("Not found", { status: 404 });
    }
  } catch { /* offline or too slow: use the saved copy */ }

  const copy = await readCopy(rel);
  if (!copy) return new Response("Not available offline", { status: 503 });
  offline = true;
  return new Response(copy, { headers: { "content-type": type } });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 900, minWidth: 420, minHeight: 500,
    title: "Midweek Schedule",
    icon: path.join(__dirname, "build", "icon.png"),
    backgroundColor: "#eef0f3",
    show: false,
    webPreferences: { contextIsolation: true, sandbox: true, spellcheck: false },
  });
  win.once("ready-to-show", () => win.show());

  // Show in the title bar when the schedules may be out of date.
  win.webContents.on("did-start-navigation", (_e, _url, isInPlace, isMainFrame) => { if (isMainFrame && !isInPlace) offline = false; });
  win.on("page-title-updated", (e, title) => {
    e.preventDefault();
    win.setTitle(offline ? `${title} — offline copy` : title);
  });
  win.webContents.on("did-finish-load", () => win.setTitle(win.webContents.getTitle() + (offline ? " — offline copy" : "")));

  // Links to other websites open in the normal browser.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("app://")) return { action: "allow" };
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
  win.webContents.on("will-navigate", (e, url) => {
    if (!url.startsWith("app://")) { e.preventDefault(); if (/^https?:/i.test(url)) shell.openExternal(url); }
  });

  // The page warns about unsaved names; Electron needs us to ask the question ourselves.
  win.webContents.on("will-prevent-unload", e => {
    const choice = dialog.showMessageBoxSync(win, {
      type: "warning",
      buttons: ["Leave without saving", "Stay"],
      defaultId: 1, cancelId: 1,
      title: "Not saved",
      message: "You have names that are not saved.",
      detail: "Click Stay, then Save (Ctrl+S), to keep them.",
    });
    if (choice === 0) e.preventDefault(); // leave anyway
  });

  win.loadURL(HOME);
  return win;
}

// Ctrl+S, Ctrl+P etc. belong to the page, so the menu leaves them alone.
const menu = Menu.buildFromTemplate([
  { label: "File", submenu: [
    { label: "Schedule", click: (_m, w) => w && w.loadURL(HOME) },
    { label: "Admin (add a workbook)", click: (_m, w) => w && w.loadURL("app://midweek/admin.html") },
    { type: "separator" },
    { label: "Print…", click: (_m, w) => w && w.webContents.print() },
    { type: "separator" },
    { role: "quit", label: "Exit" },
  ] },
  { label: "View", submenu: [
    { role: "reload", label: "Reload (get latest schedules)" },
    { type: "separator" },
    { role: "zoomIn" }, { role: "zoomOut" }, { role: "resetZoom" },
    { type: "separator" },
    { role: "togglefullscreen" },
    { role: "toggleDevTools", visible: !app.isPackaged },
  ] },
]);

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on("second-instance", () => {
    const [w] = BrowserWindow.getAllWindows();
    if (w) { if (w.isMinimized()) w.restore(); w.focus(); }
  });
  app.whenReady().then(() => {
    CACHE = path.join(app.getPath("userData"), "site-cache");
    protocol.handle("app", serve);
    Menu.setApplicationMenu(menu);
    createWindow();
  });
  app.on("window-all-closed", () => app.quit());
}
