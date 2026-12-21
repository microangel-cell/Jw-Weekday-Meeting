/* =====================================================================
   Shared data for the Midweek schedule (Google Apps Script).
   Setup steps: README.md → "Shared data (Google Sheet)".

   The Google Sheet has two tabs:
     Codes  A Code | B PIN | C Congregation | D Claimed at | E Wrong PINs | F Locked until
            | G Email | H Phone | I Same name as
            You fill A and B (or the page makes a code: "Kuhaa ang code"). The script fills C–I.
            "Kuhaa ang code" gives out your unused codes first (C, G, H, I empty), then makes
            new ones. To keep a code for someone, write a note in its column G.
            Column I (yellow) lists other codes claimed with the same congregation name:
            contact them with G/H so one congregation does not end up with two codes.
     Data   one row per congregation code: A Code | B Updated | C… the data (JSON, in pieces)
            Created and filled by the script. Do not edit by hand.

   A congregation connects with its code + PIN. The first connection claims the code
   and uploads that device's members and assignments; later connections load them.
   The viewer link (view.html?c=CODE) reads the assignments without a PIN.
   "register" makes a new code + PIN for a congregation by itself (name, email and phone needed).
   ===================================================================== */

const CODES = "Codes", DATA = "Data";
const MAX_FAILS = 8;          // wrong PINs in a row ...
const LOCK_MINUTES = 15;      // ... lock the code for this long
const CHUNK = 40000;          // a cell holds at most 50,000 characters
const MAX_NEW_PER_HOUR = 15;  // new codes made from the page, all together, per hour

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.view) return out(handle({ action: "view", code: p.view }));
  if (p.check) return out(handle({ action: "check" }));
  return out({ ok: true, service: "midweek-schedule" });
}

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return out(fail("bad_request")); }
  return out(handle(body));
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function fail(error, detail) { return detail ? { ok: false, error, detail } : { ok: false, error }; }

// One request at a time, so two devices saving together cannot overwrite each other.
function handle(b) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return fail("busy");
  try { return route(b || {}); }
  catch (err) { return fail("server", String((err && err.message) || err)); }
  finally { lock.releaseLock(); }
}

function route(b) {
  if (b.action === "check") return check();
  if (b.action === "register") return register(b);
  const code = cleanCode(b.code);
  if (!code) return fail("unknown_code");
  let codes = sheet(CODES);
  let row = findRow(codes, code);
  if (!row && fixSheet()) { codes = sheet(CODES); row = findRow(codes, code); }   // codes in another tab?
  if (!row) return fail("unknown_code");
  const rec = readCode(codes, row);

  // Viewer: no PIN, assignments only (no member list).
  if (b.action === "view") {
    if (!rec.name) return fail("not_claimed");
    const d = readData(code);
    return { ok: true, code, name: rec.name, assignments: d.assignments || {}, updatedAt: d.updatedAt || null };
  }

  // Everything else needs the PIN.
  const now = Date.now();
  if (rec.lockedUntil > now) return fail("locked");
  if (!pinOk(b.pin, rec.pin)) {
    const fails = rec.fails + 1;
    if (fails >= MAX_FAILS) {
      setCells(codes, row, { fails: 0, lockedUntil: new Date(now + LOCK_MINUTES * 60000) });
      return fail("locked");
    }
    setCells(codes, row, { fails });
    return fail("wrong_pin");
  }
  if (rec.fails || rec.lockedUntil) setCells(codes, row, { fails: 0, lockedUntil: "" });

  if (b.action === "connect") {
    if (rec.name) return view(code, rec.name, readData(code), false);
    // First connection: claim the code with this device's data.
    const name = cleanName(b.name);
    if (!name) return fail("name_missing");
    const d = b.data || {};
    const data = Object.assign(cleanMembers(d), { assignments: applyChanges({}, d.assignments) });
    writeData(code, data);
    setCells(codes, row, { name, claimedAt: new Date() });
    return view(code, name, data, true);
  }

  if (!rec.name) return fail("not_claimed");
  if (b.action === "load") return view(code, rec.name, readData(code), false);
  if (b.action === "save") {
    const data = readData(code);
    let name = rec.name;
    const newName = cleanName(b.name);
    if (newName && newName !== name) { name = newName; setCells(codes, row, { name }); }
    if (b.members) Object.assign(data, cleanMembers(b.members));
    if (b.assignments) data.assignments = applyChanges(data.assignments || {}, b.assignments);
    writeData(code, data);
    return view(code, name, data, false);
  }
  return fail("bad_request");
}

// ------------------------------------------------------------------ new code from the page
// { name, email, phone, data, confirmSame } → a new row in Codes with a random code + PIN.
// When a code with the same congregation name exists, the first try answers "same_name"
// (so they can ask their own congregation for the code); confirmSame makes it anyway,
// and column I links the codes so they can be contacted.
const CODE_HEAD = ["Code", "PIN", "Congregation", "Claimed at", "Wrong PINs", "Locked until", "Email", "Phone", "Same name as"];
const SAME_COLOR = "#fff2a8";
function register(b) {
  const name = cleanName(b.name);
  if (!name) return fail("name_missing");
  const email = String(b.email == null ? "" : b.email).trim().slice(0, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("email_bad");
  const phone = String(b.phone == null ? "" : b.phone).replace(/[\s().-]/g, "");
  if (!/^\+?\d{7,15}$/.test(phone)) return fail("phone_bad");

  let codes = sheet(CODES);
  if (!countCodes(codes) && fixSheet()) codes = sheet(CODES);
  const n = codes.getLastRow();
  const vals = n ? codes.getRange(1, 1, n, 9).getValues() : [];
  const key = sameKey(name);
  const same = [];
  vals.forEach((v, i) => { if (CODE_RE.test(cleanCode(v[0])) && v[2] && sameKey(v[2]) === key) same.push({ row: i + 1, code: cleanCode(v[0]), was: String(v[8] || "") }); });
  if (same.length && !b.confirmSame) return fail("same_name");

  // Not too many at once (protects the sheet from someone pressing it in a loop).
  const props = PropertiesService.getScriptProperties();
  const hour = Date.now() - 3600000;
  let recent = [];
  try { recent = JSON.parse(props.getProperty("newCodes") || "[]").filter(t => t > hour); } catch (e) {}
  if (recent.length >= MAX_NEW_PER_HOUR) return fail("too_many");

  // Use a code you typed in first (has a PIN, not claimed, columns G–I empty, not locked);
  // only when none is left, make a new one. Write anything in G to keep a code for someone.
  const blank = x => String(x == null ? "" : x).trim() === "";
  const lockedNow = x => (x instanceof Date ? x.getTime() : (x ? Date.parse(x) || 0 : 0)) > Date.now();
  let code = "", pin = "", row = 0;
  for (let i = 0; i < vals.length; i++) {
    const v = vals[i];
    if (CODE_RE.test(cleanCode(v[0])) && !blank(v[1]) && blank(v[2]) && blank(v[6]) && blank(v[7]) && blank(v[8]) && !lockedNow(v[5])) {
      row = i + 1; code = cleanCode(v[0]); pin = String(v[1]).trim();
      if (/^\d{1,5}$/.test(pin)) pin = pin.padStart(6, "0");   // Sheets dropped the leading zeros
      break;
    }
  }
  if (!row) {
    const taken = new Set(vals.map(v => cleanCode(v[0])));
    const ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";   // no O/0 or I/1
    do { code = "CONG-" + Array.from({ length: 4 }, () => ABC.charAt(Math.floor(Math.random() * ABC.length))).join(""); } while (taken.has(code));
    pin = String(100000 + Math.floor(Math.random() * 900000));
  }

  // Headers for the new columns (only where row 1 is a header, not a code).
  if (n && !CODE_RE.test(cleanCode(vals[0][0]))) {
    const h = vals[0];
    codes.getRange(1, 1, 1, 9).setValues([h.map((v, i) => v === "" || v == null ? CODE_HEAD[i] : v)]);
  } else if (!n) codes.getRange(1, 1, 1, 9).setValues([CODE_HEAD]);

  const sameAs = same.map(x => x.code).join(", ");
  if (row) {                       // your code: fill C–I, keep A and B as they are
    codes.getRange(row, 3).setNumberFormat("@");
    codes.getRange(row, 7, 1, 3).setNumberFormat("@");
    codes.getRange(row, 3, 1, 7).setValues([[name, new Date(), 0, "", email, phone, sameAs]]);
  } else {                         // a new row
    row = Math.max(codes.getLastRow(), 1) + 1;
    codes.getRange(row, 1, 1, 3).setNumberFormat("@");
    codes.getRange(row, 7, 1, 3).setNumberFormat("@");
    codes.getRange(row, 1, 1, 9).setValues([[code, pin, name, new Date(), 0, "", email, phone, sameAs]]);
  }
  if (same.length) {
    codes.getRange(row, 9).setBackground(SAME_COLOR);
    same.forEach(x => {
      const c = codes.getRange(x.row, 9);
      c.setNumberFormat("@");
      c.setValue(x.was ? x.was + ", " + code : code);
      c.setBackground(SAME_COLOR);
    });
  }
  recent.push(Date.now());
  props.setProperty("newCodes", JSON.stringify(recent));

  const d = b.data || {};
  const data = Object.assign(cleanMembers(d), { assignments: applyChanges({}, d.assignments) });
  writeData(code, data);
  const r = view(code, name, data, true);
  r.pin = pin;            // only here, once: the page shows it to write down
  r.sameName = same.length > 0;
  return r;
}
// "Kapalong Proper Congregation" and "proper kapalong" give the same key.
function sameKey(n) {
  return cleanName(n).toUpperCase().replace(/[^A-Z0-9 ]/g, " ").split(/\s+/)
    .filter(w => w && !/^(CONGREGATION|KONGREGASYON|CONG)$/.test(w)).sort().join(" ");
}

// What the page gets back (never the PIN).
function view(code, name, d, claimed) {
  return {
    ok: true, code, name, claimed: !!claimed,
    members: d.members || [], removed: d.removed || [], gender: d.gender || {},
    assignments: d.assignments || {}, updatedAt: d.updatedAt || null
  };
}

// Sheets turns a PIN like 012345 into the number 12345, so all-digit PINs also match by value.
function pinOk(typed, stored) {
  const a = String(typed == null ? "" : typed).trim(), b = String(stored || "").trim();
  if (!a || !b) return false;
  return a === b || (/^\d+$/.test(a) && /^\d+$/.test(b) && Number(a) === Number(b));
}

// ------------------------------------------------------------------ cleaning
function cleanCode(c) { return String(c == null ? "" : c).trim().toUpperCase(); }
function cleanName(n) { return String(n == null ? "" : n).trim().replace(/\s+/g, " ").slice(0, 120); }

function cleanMembers(d) {
  d = d || {};
  const list = v => (Array.isArray(v) ? v : []).map(cleanName).filter(Boolean).slice(0, 3000);
  const gender = {};
  const g = d.gender && typeof d.gender === "object" ? d.gender : {};
  Object.keys(g).forEach(k => { if (g[k] === "m" || g[k] === "f") gender[cleanName(k).toLowerCase()] = g[k]; });
  return { members: list(d.members), removed: list(d.removed), gender };
}

// changes: { "2026-12-21": { chair: "Name", p3: "" , _mark: "assembly" } }
// An empty value is kept: it means "cleared on purpose" (hides a name from schedules.js).
function applyChanges(assignments, changes) {
  const outA = assignments || {};
  const c = changes && typeof changes === "object" ? changes : {};
  Object.keys(c).forEach(week => {
    const slots = c[week];
    if (!/^\d{4}-\d{2}-\d{2}$/.test(week) || !slots || typeof slots !== "object") return;
    outA[week] = outA[week] || {};
    Object.keys(slots).forEach(slot => {
      if (!/^[A-Za-z0-9_]{1,24}$/.test(slot)) return;
      outA[week][slot] = cleanName(slots[slot]);
    });
    if (!Object.keys(outA[week]).length) delete outA[week];
  });
  return outA;
}

// ------------------------------------------------------------------ sheet access
function sheet(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(name);
  if (!s) {
    s = ss.insertSheet(name);
    s.appendRow(name === CODES ? CODE_HEAD : ["Code", "Updated", "Data (do not edit)"]);
    s.setFrozenRows(1);
  }
  return s;
}

// ------------------------------------------------------------------ keeping the sheet in shape
// A code looks like CONG-2EW2: letters, a dash, then 3 or more letters/digits.
const CODE_RE = /^[A-Z]+-[A-Z0-9]{3,}$/;
function countCodes(s) {
  const n = s.getLastRow();
  if (!n) return 0;
  return s.getRange(1, 1, n, 1).getValues().filter(r => CODE_RE.test(cleanCode(r[0]))).length;
}

// If the codes were typed into a tab with another name, that tab becomes "Codes"
// (an empty "Codes" tab made by mistake is removed). Returns true when something changed.
function fixSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const tabs = ss.getSheets();
  const current = tabs.filter(s => s.getName() === CODES)[0] || null;
  if (current && countCodes(current) > 0) return false;
  let best = null, bestN = 0;
  tabs.forEach(s => {
    if (s === current || s.getName() === DATA) return;
    const n = countCodes(s);
    if (n > bestN) { best = s; bestN = n; }
  });
  if (!best) return false;
  if (current) {
    if (current.getLastRow() <= 1) ss.deleteSheet(current);           // only a header: made by mistake
    else current.setName(CODES + " (old " + new Date().toISOString().slice(0, 10) + ")");
  }
  best.setName(CODES);
  // Headers for the columns the script fills in (only where row 1 is a header, not a code).
  if (!CODE_RE.test(cleanCode(best.getRange(1, 1).getValue()))) {
    const h = best.getRange(1, 1, 1, 6).getValues()[0];
    const want = ["Code", "PIN", "Congregation", "Claimed at", "Wrong PINs", "Locked until"];
    best.getRange(1, 1, 1, 6).setValues([h.map((v, i) => v === "" || v == null ? want[i] : v)]);
  }
  return true;
}

// What the script sees (no PINs, no code list): ?check=1
function check() {
  const fixed = fixSheet();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return {
    ok: true, fixed, spreadsheet: ss.getName(),
    tabs: ss.getSheets().map(s => ({ name: s.getName(), rows: s.getLastRow(), codes: countCodes(s) }))
  };
}

// Row number (1-based) of a code in column A, or 0.
function findRow(s, code) {
  const n = s.getLastRow();
  if (!n) return 0;
  const col = s.getRange(1, 1, n, 1).getValues();
  for (let i = 0; i < n; i++) if (cleanCode(col[i][0]) === code) return i + 1;
  return 0;
}

function readCode(s, row) {
  const v = s.getRange(row, 1, 1, 6).getValues()[0];
  const t = x => x instanceof Date ? x.getTime() : (x ? Date.parse(x) || 0 : 0);
  return {
    pin: String(v[1] == null ? "" : v[1]).trim(),
    name: cleanName(v[2]),
    fails: Number(v[4]) || 0,
    lockedUntil: t(v[5])
  };
}

const CODE_COLS = { name: 3, claimedAt: 4, fails: 5, lockedUntil: 6 };
function setCells(s, row, obj) {
  Object.keys(obj).forEach(k => {
    const r = s.getRange(row, CODE_COLS[k]);
    if (k === "name") r.setNumberFormat("@");   // keep the name as plain text
    r.setValue(obj[k]);
  });
}

// The data is JSON split over cells C, D, E… Each piece starts with "~" and the cells are
// plain text, so Sheets never turns a piece into a number, date or formula.
function readData(code) {
  const s = sheet(DATA);
  const row = findRow(s, code);
  if (!row) return {};
  const last = s.getLastColumn();
  if (last < 3) return {};
  const v = s.getRange(row, 1, 1, last).getValues()[0];
  const json = v.slice(2).map(x => String(x || "")).filter(Boolean).map(x => x.charAt(0) === "~" ? x.slice(1) : x).join("");
  if (!json) return {};
  const d = JSON.parse(json);
  d.updatedAt = v[1] ? String(v[1]) : null;
  return d;
}

function writeData(code, data) {
  const s = sheet(DATA);
  const updatedAt = new Date().toISOString();
  data.updatedAt = updatedAt;
  const json = JSON.stringify({ members: data.members || [], removed: data.removed || [], gender: data.gender || {}, assignments: data.assignments || {} });
  const pieces = [];
  for (let i = 0; i < json.length; i += CHUNK) pieces.push("~" + json.slice(i, i + CHUNK));
  const rowVals = [code, updatedAt].concat(pieces);
  let row = findRow(s, code);
  if (!row) row = s.getLastRow() + 1;
  const old = s.getLastColumn();
  if (old > rowVals.length) s.getRange(row, rowVals.length + 1, 1, old - rowVals.length).clearContent();
  const r = s.getRange(row, 1, 1, rowVals.length);
  r.setNumberFormat("@");
  r.setValues([rowVals]);
}
