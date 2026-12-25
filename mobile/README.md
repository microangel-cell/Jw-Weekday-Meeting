# Midweek Schedule — Android and iOS app

The phone app is the same schedule page as the website, packaged with [Capacitor](https://capacitorjs.com).
The website files in the folder above are never changed by this; `npm run build` copies them into `mobile/www`.

What the app adds:

- **Printing works.** The Print button opens the phone's own print screen (printers, Save as PDF), with the paper size chosen in the app.
- **Saving a page as an image works.** *Download image* puts the picture in the phone's gallery (Pictures / Midweek Schedule). Android 8 and 9 open the share screen instead.
- **Always the same as the website.** Each time it opens, the app loads the page and scripts from the live website, so new schedules and new features (like the assignment frequency table) appear without reinstalling. Offline, it uses the last copy it downloaded and says so; on a first start with no internet it uses the copy built into the app.
- **Admin is hidden.** Adding workbooks still happens on a computer, the same as before.
- Names saved in the app stay on that phone, just like names saved in a browser.

## Android

GitHub builds the app automatically whenever you push. You don't need to install anything.

**One-time setup (do this once):** add the signing key as GitHub secrets. Every build is then signed with the same key, so phones can install updates over the old app.

1. Open the file `KEEP-SAFE-signing-key.txt` in the `app-signing` folder next to this repo (on the computer that set this up).
2. On GitHub, go to the repo's **Settings → Secrets and variables → Actions → New repository secret** and add the three secrets listed in that file.
3. Keep the `app-signing` folder backed up somewhere private. **Never put it in the repo.** If it is lost, everyone has to uninstall the app and install it again.

**To install or update on a phone:** open
`https://github.com/microangel-cell/Jw-Weekday-Meeting/releases/download/android-latest/MidweekSchedule.apk`
on the phone, download it, and open it. The first time, Android asks to allow installing apps from the browser.

You can also download any build from the repo's **Actions** tab (the *MidweekSchedule-android* artifact).

## iPhone and iPad

There are two ways:

1. **Home screen (free, works now).** Open the website in Safari, tap **Share → Add to Home Screen**. It opens full screen like an app, and it is always up to date.
2. **A real App Store / TestFlight app.** This needs a **Mac with Xcode** and an **Apple Developer account** ($99 a year). On the Mac:
   ```sh
   cd mobile
   npm ci
   npm run ios        # copies the website and opens Xcode
   ```
   In Xcode, choose your team under *Signing & Capabilities*, then **Product → Archive** to upload to TestFlight or the App Store.
   GitHub also checks on every push that the iOS app still compiles (the *ios* job in Actions).

## For developers

| Command (run inside `mobile/`) | What it does |
|---|---|
| `npm run build` | Copy the website into `www/` (with the app-only changes). |
| `npm run sync` | `build`, then copy `www/` into the Android and iOS projects. |
| `npm run android` | `sync`, then open Android Studio. |
| `npm run ios` | `sync`, then open Xcode (Mac only). |
| `node scripts/make-icon-sources.mjs && npm run icons` | Remake the app icons from `../logo.svg`. |

| File | What it is |
|---|---|
| `native/loader.html` | Start page: loads the live website (else the saved or built-in copy) and adds the app-only parts. |
| `scripts/build-web.mjs` | Builds `www/`: the start page plus a built-in copy of the website. |
| `native/app-native.js` | App-only behaviour: printing, saving images, offline notice, hiding Admin. |
| `android/app/src/main/java/.../PrintPlugin.java` | Android printing. |
| `android/app/src/main/java/.../SaveImagePlugin.java` | Android: saves a page image to the gallery. |
| `ios/App/App/CapacitorView.swift` | iOS printing. |
| `../.github/workflows/mobile.yml` | Builds the Android APK and checks the iOS build. |
