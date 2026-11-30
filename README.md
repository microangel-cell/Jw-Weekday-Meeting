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

## Congregation codes (same data on every device)

A small backend (`netlify/functions/cong.mjs`, storage in Netlify Blobs) lets a congregation open its members and assignments on any device, protected by a PIN.

**Set up once, on Netlify:**

1. Go to **Site configuration → Environment variables → Add a variable**.
2. Key: `CONG_CODES`. Value: the codes you hand out, separated by commas, e.g. `KAP-01, KAP-02, TAGUM-01`.
3. Redeploy (**Deploys → Trigger deploy**).

**How a congregation uses it:**

1. Click **Congregation → Pick a new code**, choose a code, set a PIN (6 or more characters) and click **Use this code**.
   The congregation name, members and assignments on that device are uploaded, and the code disappears from the list for everyone else.
2. On other devices: **Congregation → I have a code**, type the code and PIN, then **Connect**.
3. **Save** now saves online. Other devices see the changes when they reopen the page or click **Refresh**.

**Security:**
- Without the PIN, nobody can read or change a congregation's data. The PIN is stored hashed (scrypt), never in plain text.
- After 8 wrong PINs, the code is locked for 15 minutes.
- Codes live only in the Netlify setting, not in this repo. To add more, edit `CONG_CODES` and redeploy.
- Anyone who opens the site can see the codes nobody has taken yet, and claim one. Add codes only when a congregation is ready to claim them.
- A connected device remembers the code and PIN. Use **Disconnect** on a shared computer.
- A forgotten PIN can't be recovered from the site. Delete the code's entry under **Netlify → Blobs → congregations** to free it, then claim it again.

Codes only work on the Netlify site. On a file opened from your computer the page works offline, as before. For the GitHub Pages copy, set `apiBase` in `schedules.js` to the Netlify address.

## Good to know

- **Assignments are saved only when you click Save** (or press Ctrl+S). Unsaved changes show "● Not saved", and the browser warns before you close the page.
- **Each congregation keeps its own assignments and members.** Changing the congregation name asks whether it is a new congregation (start empty) or just a corrected name (keep everything). Switching back to an old name brings its data back.
- **Without a congregation code, saved names stay in that browser** (local storage). Connect to a code to share them between devices.
- The congregation name and enrolled member names go into `schedules.js` when you publish from Admin. That makes them **public** if the repo or site is public.
- Run locally by double-clicking `index.html`. Nothing needs installing.
