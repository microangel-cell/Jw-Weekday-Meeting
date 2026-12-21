/* =====================================================================
   Shared data for the Midweek schedule (Google Apps Script).
   Setup steps: README.md → "Shared data (Google Sheet)".

   The Google Sheet has two tabs:
     Codes  A Code | B PIN | C Congregation | D Claimed at | E Wrong PINs | F Locked until
            You fill A and B. The script fills C–F.
     Data   one row per congregation code: A Code | B Updated | C… the data (JSON, in pieces)
            Created and filled by the script. Do not edit by hand.

   A congregation connects with its code + PIN. The first connection claims the code
   and uploads that device's members and assignments; later connections load them.
   The viewer link (view.html?c=CODE) reads the assignments without a PIN.
   ===================================================================== */

const CODES = "Codes", DATA = "Data";
const MAX_FAILS = 8;          // wrong PINs in a row ...
const LOCK_MINUTES = 15;      // ... lock the code for this long
const CHUNK = 40000;          // a cell holds at most 50,000 characters

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.view) return out(handle({ action: "view", code: p.view }));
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
  const code = cleanCode(b.code);
  if (!code) return fail("unknown_code");
  const codes = sheet(CODES);
  const row = findRow(codes, code);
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
    s.appendRow(name === CODES
      ? ["Code", "PIN", "Congregation", "Claimed at", "Wrong PINs", "Locked until"]
      : ["Code", "Updated", "Data (do not edit)"]);
    s.setFrozenRows(1);
  }
  return s;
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
