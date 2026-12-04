# Midweek Schedule — Windows app

A Windows program that shows the **live website**. When you add or edit a schedule and push it to GitHub,
the app shows it the next time it opens (or right away with **View → Reload**). No app update is needed.

- **Works offline.** Every file it downloads is kept. With no internet it uses the last copy it saw, and the
  title bar says **"— offline copy"** so you know the schedules might not be the newest.
- **Names you save stay on this computer**, in the app (separate from any browser). They are kept the same
  whether the app is online or offline.
- **Printing works** with the page's Print button, Ctrl+P, or **File → Print**.
- **Admin works too** (**File → Admin**): paste a workbook and download `schedules.js`, then push it as usual.
- If you close the window with unsaved names, it asks first.

## Install

- `MidweekSchedule-Setup.exe` installs it with a desktop and Start menu shortcut.
- `MidweekSchedule-Portable.exe` runs without installing (for example from a USB stick).

The files are not code-signed, so Windows SmartScreen may say "Windows protected your PC".
Click **More info → Run anyway**.

Download them from the repo's **Releases** (*Windows app*), or build them yourself below.

## Build

```sh
cd desktop
npm ci
node node_modules/electron/install.js   # downloads Electron, if npm skipped it
npm start        # run the app
npm run dist     # make dist/MidweekSchedule-Setup.exe and dist/MidweekSchedule-Portable.exe
```

GitHub also builds both files whenever `desktop/` changes (`.github/workflows/desktop.yml`).

| File | What it is |
|---|---|
| `main.js` | The whole app: loads the live site, saves copies for offline, printing, unsaved-names prompt. |
| `scripts/copy-site.mjs` | Copies the website into `site/`, the built-in copy used if the app has never been online. |
| `build/icon.png` | App icon (made from `../logo.svg`). |
