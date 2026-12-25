# Jw Weekday Meeting

Weekly midweek meeting schedule and assignments for the congregation. Brothers type names straight into the schedule. New workbooks are added by pasting text, with no coding.

A plain static website: no build step and no server. Shared data (members and assignments on every device) is kept in a Google Sheet; see [Shared data](#shared-data-google-sheet).

## Files

| File | What it is |
|---|---|
| `index.html` | The schedule page. Type names, choose week or month, paper size, language, print, or download each page (or the whole month) as images. |
| `admin.html` | Paste a workbook, preview it, and download an updated `schedules.js`. |
| `schedules.js` | **The data.** Congregation settings and every workbook's text. |
| `parser.js` | Reads the workbook text format (Cebuano or English). |
| `i18n.js` | All labels in Cebuano and English. |
| `page-image.js` | Draws one page as a PNG for the **Download image** button above each page and the **Download month** button. |
| `ai-prompt.js` / `AI-PROMPT.txt` | Prompt that makes any AI convert a workbook PDF into the format. |
| `logo.svg` | Logo and browser icon. |
| `bump-version.sh` | Run before pushing changed `.js` files, so browsers load the new versions. |
| `backend/Code.gs` | The Google Apps Script that stores shared data in a Google Sheet. Not run by the website itself. |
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

## Shared data (Google Sheet)

Members, genders, assignments and assembly/convention marks are shared between devices through a **congregation code + PIN**. The data lives in a Google Sheet in your Google account.

### One-time setup

1. Create a new Google Sheet (go to **sheets.new**) and name it, e.g. *Midweek Schedule Data*.
2. Rename the first tab to **Codes**. Type `Code` in A1 and `PIN` in B1, then click **A2** and paste the code list from *Congregation Codes and PINs.txt* (each line puts the code in column A and the PIN in column B). Columns C–F are filled in by the script.
3. **Extensions → Apps Script**. Delete what is there, paste the whole of [`backend/Code.gs`](backend/Code.gs), and click **Save**.
4. **Deploy → New deployment** → gear icon → **Web app**.
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**

   Click **Deploy**, then **Authorize access**, pick your account, **Advanced → Go to … (unsafe)** (it is your own script) → **Allow**.
5. Copy the **Web app URL** (it ends in `/exec`). Put it in `index.html` at `const SYNC_URL = "";`, then push.

To change the script later: paste the new code, **Save**, then **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. The URL stays the same.

### Using a code

- On the schedule page open **Kongregasyon**, type the **code** and **PIN**, and click **Konektar**.
- The **first** connection to a code claims it: that device's congregation name, members and assignments are uploaded. Every later connection, on any device, loads the online data.
- After that, **I-save** saves online, and member changes are saved online right away. Other devices pick up changes when the page is opened or brought back to the front, or with **I-refresh**.
- Two people typing different parts at the same time do not overwrite each other: only the changed boxes are sent.
- 8 wrong PINs in a row lock the code for 15 minutes.
- To free a code again, clear its columns C–I in the **Codes** tab and delete its row in the **Data** tab.

### Getting a code without the admin ("Wala pay code? Kuhaa dinhi")

Under **Kongregasyon**, a congregation with no code types its name, an email and a phone number and presses **Kuhaa ang code ug PIN**. The script gives them one of your unused codes first (a row with a code and PIN whose columns C, G, H and I are empty) and fills in the name, email (column G) and phone (column H). When none is left, it adds a new row with a random code and 6-digit PIN. The device connects right away.

**To keep a code for someone you sent it to, write a note in its column G** (e.g. "gihatag kang …"); the page then skips it.

The code and PIN are shown to write down; later, **Ipakita ang PIN** shows them again on that device.

- If a code with the same congregation name already exists (capitals, spacing, word order and the word "Congregation" ignored), the page first suggests asking their own congregation for the code. If they go ahead anyway, column **I (Same name as)** of both rows names the other code, in yellow: use G/H to contact them.
- At most 15 new codes per hour from the page. Email and phone are never sent back to any page.
- After updating `backend/Code.gs`, redeploy it (**Deploy → Manage deployments → ✏ → Version: New version → Deploy**) so the web app URL stays the same.

## Blank link for another congregation

**https://microangel-cell.github.io/Jw-Weekday-Meeting/?new**

Opens the site without Kapalong Proper's names, members or assignments. The meeting parts (workbooks) still show. The **Kongregasyon** window opens first: type the congregation name, add members, and (optional) connect a congregation code + PIN to share the data across devices. After that, the plain link works on that device too.

## Viewer page (link to share)

**https://microangel-cell.github.io/Jw-Weekday-Meeting/view.html?c=CONG-XXXX**. After connecting, the link with your code is shown under **Kongregasyon**, with a **Copy** button.

A read-only copy of the schedule for everyone: no typing, no Save, Congregation or Admin, and no member list. Viewers can switch week/month, change the language, print, and download each page as an image. It shows the assignments saved online for that code, live; no PIN is needed to view.

Without `?c=…`, the viewer shows only what is published in `schedules.js` (Admin → Download schedules.js).

## Good to know

- **Assignments are saved only when you click Save** (or press Ctrl+S). Unsaved changes show "● Not saved", and the browser warns before you close the page.
- **Each congregation keeps its own assignments and members.** Changing the congregation name asks whether it is a new congregation (start empty) or just a corrected name (keep everything). Switching back to an old name brings its data back.
- **Without a congregation code, saved names stay in that browser** (local storage) and are not shared. With a code they are shared through the Google Sheet (a copy also stays in the browser).
- Anyone who has a code can **view** its assignments through the viewer link; editing needs the PIN. The PINs are only in the Google Sheet, never in this repo.
- The member names listed in `schedules.js` are **public** if the repo or site is public.
- Run locally by double-clicking `index.html`. Nothing needs installing.
