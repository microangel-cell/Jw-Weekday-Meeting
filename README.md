# Jw Weekday Meeting

Weekly midweek meeting schedule and assignments for the congregation. Brothers type names straight into the schedule. New workbooks are added by pasting text, with no coding.

A plain static website: no build step, no server, no database.

## Files

| File | What it is |
|---|---|
| `index.html` | The schedule page. Type names, choose week or month, paper size, language, print. |
| `admin.html` | Paste a workbook, preview it, and download an updated `schedules.js`. |
| `schedules.js` | **The data.** Congregation settings and every workbook's text. |
| `parser.js` | Reads the workbook text format (Cebuano or English). |
| `i18n.js` | All labels in Cebuano and English. |
| `ai-prompt.js` / `AI-PROMPT.txt` | Prompt that makes any AI convert a workbook PDF into the format. |
| `logo.svg` | Logo and browser icon. |
| `bump-version.sh` | Run before pushing changed `.js` files, so browsers load the new versions. |
| `netlify.toml` | Only used if the site is ever hosted on Netlify. |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` | Let phones "Add to Home Screen" with the logo. |
| `mobile/` | The Android and iOS app. See [mobile/README.md](mobile/README.md). |
| `desktop/` | The Windows app. See [desktop/README.md](desktop/README.md). |

## Adding a new workbook

1. Open the site's **Admin** page.
2. Click **Copy AI prompt**, paste it into ChatGPT, Gemini or Claude, and attach the workbook PDF.
3. Paste the AI's answer into Admin and check the preview for warnings.
4. Click **Download schedules.js**.
5. Replace `schedules.js` in this repo, run `sh bump-version.sh`, and push.
   GitHub Pages republishes automatically within a few minutes.

## Viewer page (link to share)

**https://microangel-cell.github.io/Jw-Weekday-Meeting/view.html**

A read-only copy of the schedule for everyone: no typing, no Save, Congregation or Admin, and no member list. Viewers can switch week/month, change the language, and print.

The viewer shows only what is **published** in `schedules.js`, not what is typed in someone's browser. To update it:

1. Type the assignments on the schedule page and click **I-save**.
2. Open **Admin → Download schedules.js** (it includes the saved assignments and assembly/convention marks).
3. Replace `schedules.js` in this repo, run `sh bump-version.sh`, and push.

## Good to know

- **Assignments are saved only when you click Save** (or press Ctrl+S). Unsaved changes show "● Not saved", and the browser warns before you close the page.
- **Each congregation keeps its own assignments and members.** Changing the congregation name asks whether it is a new congregation (start empty) or just a corrected name (keep everything). Switching back to an old name brings its data back.
- **Saved names stay in that browser** (local storage). They are not shared between devices or people.
- The member names listed in `schedules.js` are **public** if the repo or site is public.
- Run locally by double-clicking `index.html`. Nothing needs installing.
