/* Shared schedule reader used by the main page and admin.html.
   Turns the plain-text workbook format (Cebuano or English) into week objects. */
(function () {
  "use strict";

  const T = (k, v) => (window.I18N ? window.I18N.t(k, v) : k);

  const MONTHS = ["ENERO","PEBRERO","MARSO","ABRIL","MAYO","HUNYO","HULYO","AGOSTO","SEPTIYEMBRE","OKTUBRE","NOBYEMBRE","DISYEMBRE"];
  const EN_MONTHS = ["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];
  const monthIndex = name => {
    const u = name.toUpperCase();
    const i = MONTHS.indexOf(u);
    return i >= 0 ? i : EN_MONTHS.indexOf(u);
  };
  const MONTH_RE = new RegExp("^(" + MONTHS.concat(EN_MONTHS).join("|") + ")\\s+(\\d{1,2})\\b", "i");

  // Section headings (Cebuano or English workbook)
  const SEC_BAHANDI = /^(BAHANDI|TREASURES)/;
  const SEC_MINISTRY = /^(MAGMAEPEKTIBO|MINISTERYO|APPLY YOURSELF|FIELD MINISTRY)/;
  const SEC_LIFE = /^(KRISTOHANON|LIVING AS CHRISTIANS|LIVING)/;
  const SEC_FRAGMENT = /^(PULONG SA DIYOS|SA MINISTERYO|PAGKINABUHI|FROM GOD'S WORD|FROM GOD’S WORD|TO THE FIELD MINISTRY|AS CHRISTIANS)\b/;

  function parseWorkbook(text, warnings) {
    warnings = warnings || [];
    const lines = String(text).replace(/\r/g, "").split("\n");
    const weeks = [];
    let year = null, week = null, section = null, part = null, songIdx = 0, prevMonth = -1;

    lines.forEach((raw, i) => {
      const line = raw.replace(/ /g, " ").trim();
      if (!line || line.startsWith("//")) return;
      const upper = line === line.toUpperCase();
      let m;

      // Year / workbook title line
      if ((m = line.match(/^(?:WORKBOOK|YEAR|TUIG)\s*:\s*(.*)$/i))) {
        const y = m[1].match(/(20\d\d)/); if (y) year = +y[1];
        return;
      }

      // Week header
      const weekText = line.replace(/^(?:WEEK|SEMANA)\s*:\s*/i, "");
      const isWeekLabel = /^(WEEK|SEMANA)\s*:/i.test(line);
      if ((m = weekText.match(MONTH_RE)) && (isWeekLabel || upper)) {
        const monthIdx = monthIndex(m[1]);
        if (year == null) year = new Date().getFullYear();
        if (prevMonth !== -1 && monthIdx < prevMonth) year++;
        prevMonth = monthIdx;
        const split = weekText.match(/^(.+?\d+(?:\s*[-–]\s*(?:[A-Za-z]+\s+)?\d+)?)\s*(?:\||\s{2,}|\s)\s*(.*)$/);
        week = {
          id: year + "-" + String(monthIdx + 1).padStart(2, "0") + "-" + String(+m[2]).padStart(2, "0"),
          date: new Date(year, monthIdx, +m[2]),
          label: (split ? split[1] : weekText).toUpperCase().replace(/\s*-\s*/g, "-").replace(/\s*–\s*/g, "–"),
          reading: split ? split[2].replace(/^\|\s*/, "").trim() : "",
          songs: [], note: "",
          sections: { bahandi: [], ministry: [], life: [] }
        };
        weeks.push(week);
        section = null; part = null; songIdx = 0;
        return;
      }

      if (!week) {
        // Text before the first week: a title like "NOBYEMBRE-DISYEMBRE 2026" sets the year.
        const y = line.match(/\b(20\d\d)\b/); if (y && upper) year = +y[1];
        return;
      }

      if ((m = line.match(/^(?:NOTE|PAHIBALO)\s*:\s*(.*)$/i))) { week.note = m[1]; return; }
      if ((m = line.match(/^(?:SONGS|AWIT)\s*:\s*(.*)$/i))) {
        week.songs = (m[1].match(/\d+/g) || []).map(Number); songIdx = week.songs.length; return;
      }

      // Section headings
      if (upper && SEC_BAHANDI.test(line)) { section = "bahandi"; part = null; return; }
      if (upper && SEC_MINISTRY.test(line)) { section = "ministry"; part = null; return; }
      if (upper && SEC_LIFE.test(line)) { section = "life"; part = null; return; }
      if (upper && SEC_FRAGMENT.test(line)) return;

      // Numbered part
      if ((m = line.match(/^(\d{1,2})\.\s*(.*)$/))) {
        const num = +m[1];
        if (!section) section = num <= 3 ? "bahandi" : "ministry";
        part = { num, title: "", minutes: null, desc: "", role: null, section };
        absorbPartText(part, m[2]);
        week.sections[section].push(part);
        return;
      }

      // Songs ("Awit 128 ug Pag-ampo", "Song 128 and Prayer", "Konklusyon (3 min.)  Awit 154 ug Pag-ampo")
      if ((m = line.match(/\b(?:Awit|Song)\s+(\d+)/i))) { week.songs[songIdx++] = +m[1]; part = null; return; }
      if (/^(Introduksiyon|Konklusyon|Pag-ampo|Opening Comments|Concluding Comments|Prayer)\b/i.test(line)) { part = null; return; }

      // Continuation of the previous part
      if (part) { absorbPartText(part, line); return; }

      warnings.push(T("wUnread", { line: i + 1, week: week.label, text: line }));
    });

    weeks.forEach(w => {
      if (w.songs.length !== 3) warnings.push(T("wSongs", { week: w.label, n: w.songs.length }));
      const all = [...w.sections.bahandi, ...w.sections.ministry, ...w.sections.life];
      all.filter(p => p.minutes == null).forEach(p => warnings.push(T("wNoMin", { week: w.label, num: p.num })));
      if (!all.length && !w.note) warnings.push(T("wNoParts", { week: w.label }));
    });
    return weeks;
  }

  // Splits "Title (10 min.) description {Role}" into pieces; lines may arrive in several calls.
  function absorbPartText(part, text) {
    let t = text;
    const roleM = t.match(/\{([^}]*)\}\s*$/);
    if (roleM) { part.role = roleM[1].trim(); t = t.slice(0, roleM.index).trim(); }
    if (part.minutes == null) {
      const dm = t.match(/\((\d+)\s*min\.?\)/i);
      if (dm) {
        part.title = (part.title + " " + t.slice(0, dm.index)).trim();
        part.minutes = +dm[1];
        part.desc = (part.desc + " " + t.slice(dm.index + dm[0].length)).trim();
      } else {
        part.title = (part.title + " " + t).trim();
      }
    } else {
      // Join words hyphenated across lines ("pag-\nhisgot")
      part.desc = part.desc && /[a-z]-$/i.test(part.desc) && /^[a-z]/.test(t)
        ? part.desc.slice(0, -1) + t
        : (part.desc + " " + t).trim();
    }
  }

  // English role words in {overrides} map to the same internal names.
  const ROLE_ALIASES = {
    student: "Estudyante", estudyante: "Estudyante",
    assistant: "Asistant", asistant: "Asistant", householder: "Asistant",
    conductor: "Tigdumala", tigdumala: "Tigdumala",
    reader: "Tigbasa", tigbasa: "Tigbasa",
    chairman: "Tsirman", tsirman: "Tsirman"
  };
  const normRole = r => r.split("/").map(x => ROLE_ALIASES[x.trim().toLowerCase()] || x.trim()).join("/");

  // Who does the part. `role` uses internal names (Estudyante, Asistant, Tigdumala, Tigbasa, Tsirman);
  // pages translate them for display with I18N.role().
  function roleFor(part) {
    let role = part.role != null ? normRole(part.role) : null;
    if (role == null) {
      const title = part.title.toLowerCase();
      const desc = part.desc.toLowerCase();
      if (part.section === "bahandi") {
        role = /pagbasa sa bibliya|bible reading/.test(title) ? "Estudyante" : "";
      } else if (part.section === "ministry") {
        if (/pakigpulong sa tsirman|talk by (the )?chairman|chairman.s talk/.test(desc)) role = "Tsirman";
        else if (/unsay imong isulti|what will you say/.test(title)) role = "Tigdumala";
        else if (/^(pakigpulong|talk)\b/.test(title) || /^(pakigpulong|talk)\b/.test(desc)) role = "Estudyante";
        else role = "Estudyante/Asistant";
      } else {
        role = /pagtuon sa kongregasyon|congregation bible study/.test(title) ? "Tigdumala/Tigbasa" : "Tigdumala";
      }
    }
    if (role === "-") role = "";
    const slots = role ? role.split("/").length : 1;
    const shown = window.I18N ? window.I18N.role(role) : role;
    return { role, label: role ? shown + ":" : "", names: role ? shown.split("/") : [], slots, counsel: /estudyante/i.test(role) };
  }

  // Name shown for a workbook: its WORKBOOK: line, else first–last week.
  function workbookTitle(text, weeks) {
    const m = String(text).match(/^\s*(?:WORKBOOK|YEAR|TUIG)\s*:\s*(.+)$/im);
    if (m) return m[1].trim();
    weeks = weeks || parseWorkbook(text, []);
    if (!weeks.length) return T("noWeeks");
    return weeks[0].label + " … " + weeks[weeks.length - 1].label + " " + weeks[weeks.length - 1].date.getFullYear();
  }

  // Saved-in-browser workbooks (admin page). Older single-text storage is migrated.
  const POOLS_KEY = "jwmw-pools-v1";
  const OLD_TXT_KEY = "jwmw-imported-txt-v1";
  function loadPools() {
    let pools;
    try { pools = JSON.parse(localStorage.getItem(POOLS_KEY)) || []; } catch { pools = []; }
    try {
      const old = JSON.parse(localStorage.getItem(OLD_TXT_KEY)) || [];
      if (old.length) {
        old.forEach(t => pools.push({ id: "p" + Date.now() + Math.random().toString(36).slice(2, 6), name: workbookTitle(t), text: t, savedAt: Date.now() }));
        localStorage.setItem(POOLS_KEY, JSON.stringify(pools));
        localStorage.removeItem(OLD_TXT_KEY);
      }
    } catch { /* ignore */ }
    return pools;
  }
  function savePools(pools) { localStorage.setItem(POOLS_KEY, JSON.stringify(pools)); }

  // ------------------------------------------------------------------
  // Congregations: each congregation has its own members and assignments,
  // all saved in this browser. Switching back to an old name restores its data.
  //   jwmw-cong-v2   { current: "NAME", byCong: { KEY: { members: [], removed: [] } } }
  //   jwmw-assign-v2 { KEY: { "2026-12-21": { chair: "…", p3: "…", … } } }
  const CONG_V1 = "jwmw-cong-v1", CONG_KEY = "jwmw-cong-v2";
  const NAMES_V1 = "jwmw-names-v1", ASSIGN_KEY = "jwmw-assign-v2";
  const congKey = n => String(n || "").trim().replace(/\s+/g, " ").toUpperCase() || "_";
  const readJSON = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const cleanName = n => String(n).trim().replace(/\s+/g, " ");

  function readCongStore(config) {
    let s = readJSON(CONG_KEY);
    if (!s) {
      const v1 = readJSON(CONG_V1);   // older single-congregation format
      const name = (v1 && v1.congregation) || (config && config.congregation) || "";
      s = { current: name, byCong: {} };
      if (v1) s.byCong[congKey(name)] = { members: v1.members || [], removed: v1.removed || [] };
    }
    s.byCong = s.byCong || {};
    return s;
  }
  function writeCongStore(s) { localStorage.setItem(CONG_KEY, JSON.stringify(s)); }

  // The current congregation (or the one named): { congregation, members, removed, gender }
  function loadCong(config, forName) {
    config = config || {};
    const s = readCongStore(config);
    const name = forName || s.current || config.congregation || "";
    const rec = s.byCong[congKey(name)] || { members: [], removed: [] };
    const removed = new Set((rec.removed || []).map(n => n.toLowerCase()));
    // Names listed in schedules.js belong to the congregation named there.
    const fromFile = congKey(name) === congKey(config.congregation) ? (config.names || []) : [];
    const set = new Map();
    [...fromFile.filter(n => !removed.has(cleanName(n).toLowerCase())), ...(rec.members || [])].forEach(n => {
      const v = cleanName(n);
      if (v && !set.has(v.toLowerCase())) set.set(v.toLowerCase(), v);
    });
    // gender: { "lowercase name": "m" | "f" }
    const gender = {};
    const fileGender = congKey(name) === congKey(config.congregation) ? (config.gender || {}) : {};
    [fileGender, rec.gender || {}].forEach(g => Object.keys(g).forEach(k => {
      if (g[k] === "m" || g[k] === "f") gender[cleanName(k).toLowerCase()] = g[k];
    }));
    return {
      congregation: name,
      members: [...set.values()].sort((a, b) => a.localeCompare(b)),
      removed: rec.removed || [],
      gender
    };
  }
  function saveCong(c) {
    const s = readCongStore();
    s.current = c.congregation;
    s.byCong[congKey(c.congregation)] = { members: c.members || [], removed: c.removed || [], gender: c.gender || {} };
    writeCongStore(s);
  }

  function readAssignStore() {
    let all = readJSON(ASSIGN_KEY);
    if (!all) {
      all = {};
      const old = readJSON(NAMES_V1);   // older format: assignments without a congregation
      if (old && Object.keys(old).length) all[congKey(readCongStore().current)] = old;
      localStorage.setItem(ASSIGN_KEY, JSON.stringify(all));
    }
    return all;
  }
  function loadAssignments(congName) {
    return JSON.parse(JSON.stringify(readAssignStore()[congKey(congName)] || {}));
  }
  function saveAssignments(congName, data) {
    const all = readAssignStore();
    all[congKey(congName)] = data;
    localStorage.setItem(ASSIGN_KEY, JSON.stringify(all));
  }
  function hasCongData(congName) {
    const a = readAssignStore()[congKey(congName)] || {};
    return Object.values(a).some(w => Object.keys(w).length);
  }

  // mode "new": start the new congregation with its own (usually empty) data.
  // mode "rename": same congregation, corrected name — carry members and assignments over.
  function switchCong(oldName, newName, mode) {
    const s = readCongStore();
    const ok = congKey(oldName), nk = congKey(newName);
    if (mode === "rename" && ok !== nk) {
      if (s.byCong[ok]) { s.byCong[nk] = s.byCong[ok]; delete s.byCong[ok]; }
      const all = readAssignStore();
      if (all[ok]) { all[nk] = Object.assign(all[nk] || {}, all[ok]); delete all[ok]; }
      localStorage.setItem(ASSIGN_KEY, JSON.stringify(all));
    }
    s.current = newName;
    writeCongStore(s);
  }
  const sameCong = (a, b) => congKey(a) === congKey(b);
  // Looser: word order, punctuation and the word "Congregation" do not matter, so the assignments
  // in schedules.js also show when the code was claimed as "Proper Kapalong" (like sameKey in Code.gs).
  const wordKey = n => congKey(n).replace(/[^A-Z0-9 ]/g, " ").split(/\s+/)
    .filter(w => w && !/^(CONGREGATION|KONGREGASYON|CONG)$/.test(w)).sort().join(" ");
  const likeCong = (a, b) => sameCong(a, b) || (wordKey(a) !== "" && wordKey(a) === wordKey(b));

  // Congregations kept in this browser, with how much each holds (the current one first,
  // marked current; left out unless withCurrent). Used to transfer data to a congregation code.
  function otherCongs(config, withCurrent) {
    const s = readCongStore(config), all = readAssignStore();
    const cur = congKey(s.current || (config && config.congregation));
    const keys = new Set([cur, ...Object.keys(s.byCong), ...Object.keys(all)]);
    if (config && config.congregation) keys.add(congKey(config.congregation));   // the one in schedules.js
    return [...keys].filter(k => (withCurrent || k !== cur) && k !== "_").map(k => {
      const c = loadCong(config, k);
      const slots = Object.values(all[k] || {}).reduce((n, w) => n + Object.values(w).filter(Boolean).length, 0);
      return { name: k, members: c.members.length, slots, current: k === cur };
    }).filter(c => c.current || c.members || c.slots);
  }

  window.MW = { MONTHS, parseWorkbook, roleFor, workbookTitle, loadPools, savePools,
    loadCong, saveCong, loadAssignments, saveAssignments, hasCongData, switchCong, sameCong, likeCong, otherCongs };
})();
