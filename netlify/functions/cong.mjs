// Congregation codes: shared, PIN-protected data for each congregation.
//
// The codes are set on Netlify (Site configuration → Environment variables):
//   CONG_CODES = KAP-01, KAP-02, TAGUM-01
// A congregation picks an unused code and sets a PIN. After that the code is
// taken: it no longer appears in the list, and its data can only be read or
// changed with the PIN.
//
// Storage: Netlify Blobs, store "congregations", one JSON entry per code.
import { getStore } from "@netlify/blobs";
import { scryptSync, randomBytes, timingSafeEqual } from "node:crypto";

const MAX_FAILS = 8;               // wrong PINs allowed ...
const LOCK_MINUTES = 15;           // ... before the code is locked for this long
const MAX_BODY = 1_000_000;        // 1 MB is far more than a year of assignments

export const config = { path: "/api/cong" };

const codeList = () =>
  String(process.env.CONG_CODES || "")
    .split(/[\s,;]+/).map(c => c.trim().toUpperCase()).filter(Boolean);

const cleanCode = c => String(c || "").trim().toUpperCase();
const cleanName = n => String(n || "").trim().replace(/\s+/g, " ").slice(0, 120);

function hashPin(pin, salt) {
  return scryptSync(String(pin), salt, 32).toString("hex");
}
function pinMatches(pin, meta) {
  const a = Buffer.from(hashPin(pin, meta.salt), "hex");
  const b = Buffer.from(meta.hash, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};
const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...CORS },
  });
const fail = (status, error) => json(status, { ok: false, error });

// What the page gets back (never the PIN hash).
const publicView = rec => ({
  ok: true,
  code: rec.code,
  name: rec.name,
  members: rec.members || [],
  removed: rec.removed || [],
  gender: rec.gender || {},
  assignments: rec.assignments || {},
  updatedAt: rec.updatedAt || null,
});

// Keep only plain strings in the shapes the page uses.
function cleanMembers(d) {
  const strList = v => (Array.isArray(v) ? v : []).map(cleanName).filter(Boolean).slice(0, 2000);
  const gender = {};
  Object.entries(d && typeof d.gender === "object" && d.gender ? d.gender : {}).forEach(([k, v]) => {
    if (v === "m" || v === "f") gender[cleanName(k).toLowerCase()] = v;
  });
  return { members: strList(d && d.members), removed: strList(d && d.removed), gender };
}
function applyAssignmentChanges(assignments, changes) {
  const out = assignments || {};
  Object.entries(changes && typeof changes === "object" ? changes : {}).forEach(([week, slots]) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(week) || !slots || typeof slots !== "object") return;
    out[week] = out[week] || {};
    Object.entries(slots).forEach(([slot, value]) => {
      if (!/^[A-Za-z0-9_]{1,24}$/.test(slot)) return;
      const v = cleanName(value);
      if (v) out[week][slot] = v; else delete out[week][slot];
    });
    if (!Object.keys(out[week]).length) delete out[week];
  });
  return out;
}

export default async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });

  const store = getStore({ name: "congregations", consistency: "strong" });
  const codes = codeList();

  // ---- list the codes nobody has taken yet
  if (req.method === "GET") {
    const taken = new Set((await store.list()).blobs.map(b => b.key));
    return json(200, { ok: true, codes: codes.filter(c => !taken.has(c)) });
  }
  if (req.method !== "POST") return fail(405, "method");

  const raw = await req.text();
  if (raw.length > MAX_BODY) return fail(413, "too_big");
  let body;
  try { body = JSON.parse(raw); } catch { return fail(400, "bad_json"); }

  const code = cleanCode(body.code);
  const pin = String(body.pin || "");
  if (!codes.includes(code)) return fail(404, "unknown_code");

  // ---- claim an unused code
  if (body.action === "claim") {
    if (pin.length < 6) return fail(400, "pin_short");
    const name = cleanName(body.name);
    if (!name) return fail(400, "name_missing");
    const salt = randomBytes(16).toString("hex");
    const m = cleanMembers(body.data);
    const rec = {
      code, name, salt, hash: hashPin(pin, salt),
      ...m,
      assignments: applyAssignmentChanges({}, body.data && body.data.assignments),
      claimedAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    };
    const res = await store.setJSON(code, rec, { onlyIfNew: true });
    if (res && res.modified === false) return fail(409, "taken");
    return json(200, publicView(rec));
  }

  // ---- everything else needs the right PIN
  const lockKey = "lock/" + code;
  const lock = (await store.get(lockKey, { type: "json" })) || { fails: 0, until: 0 };
  if (lock.until > Date.now()) return fail(429, "locked");

  const entry = await store.getWithMetadata(code, { type: "json" });
  if (!entry || !entry.data) return fail(404, "not_claimed");
  if (!pinMatches(pin, entry.data)) {
    const fails = lock.fails + 1;
    await store.setJSON(lockKey, fails >= MAX_FAILS
      ? { fails: 0, until: Date.now() + LOCK_MINUTES * 60_000 }
      : { fails, until: 0 });
    return fail(403, "wrong_pin");
  }
  if (lock.fails) await store.delete(lockKey);

  if (body.action === "load") return json(200, publicView(entry.data));

  if (body.action === "save") {
    // Read-modify-write, retried if someone else saved at the same moment.
    let cur = entry;
    for (let attempt = 0; attempt < 4; attempt++) {
      const rec = cur.data;
      if (body.assignments) rec.assignments = applyAssignmentChanges(rec.assignments, body.assignments);
      if (body.members) Object.assign(rec, cleanMembers(body.members));
      if (body.name) rec.name = cleanName(body.name) || rec.name;
      rec.updatedAt = new Date().toISOString();
      const res = await store.setJSON(code, rec, { onlyIfMatch: cur.etag });
      if (!res || res.modified !== false) return json(200, publicView(rec));
      cur = await store.getWithMetadata(code, { type: "json" });
    }
    return fail(409, "busy");
  }

  return fail(400, "bad_action");
};
