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
| `netlify.toml` | Netlify settings (publish folder, no-cache for the data files). |

## Adding a new workbook

1. Open the site's **Admin** page.
2. Click **Copy AI prompt**, paste it into ChatGPT, Gemini or Claude, and attach the workbook PDF.
3. Paste the AI's answer into Admin and check the preview for warnings.
4. Click **Download schedules.js**.
5. Replace `schedules.js` in this repo and push (or upload it on GitHub: *Add file → Upload files*).
   Netlify republishes automatically within a minute.

## Publishing on Netlify

1. Push this repo to GitHub.
2. On Netlify: **Add new site → Import an existing project → GitHub**, then pick this repo.
3. Leave the build command empty and the publish directory as `.` (`netlify.toml` already sets this).
4. Deploy. Every push to `main` updates the site.

## Good to know

- **Assignments are saved only when you click Save** (or press Ctrl+S). Unsaved changes show "● Not saved", and the browser warns before you close the page.
- **Each congregation keeps its own assignments and members.** Changing the congregation name asks whether it is a new congregation (start empty) or just a corrected name (keep everything). Switching back to an old name brings its data back.
- **Saved names stay in that browser** (local storage). They are not shared between devices or people.
- The congregation name and enrolled member names go into `schedules.js` when you publish from Admin. That makes them **public** if the repo or site is public.
- Run locally by double-clicking `index.html`. Nothing needs installing.
