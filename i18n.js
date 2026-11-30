/* Language strings for the schedule page and admin page.
   Static HTML uses data-i18n="key" (text), data-i18n-title, data-i18n-ph (placeholder).
   Code uses I18N.t("key", { n: 3 }). */
(function () {
  "use strict";
  const LANG_KEY = "jwmw-lang";

  const S = {
    ceb: {
      // ---- shared / schedule sheet
      docTitle: "Eskedyul sa Midweek nga Tigom",
      chairman: "Tsirman",
      prayer: "Pag-ampo",
      song: "Awit",
      intro: "Introduksiyon",
      concl: "Konklusyon",
      min: "min.",
      secBahandi: "BAHANDI GIKAN SA PULONG SA DIYOS",
      secMinistry: "MAGMAEPEKTIBO SA MINISTERYO",
      secLife: "KRISTOHANONG PAGKINABUHI",
      name: "ngalan",
      role_Estudyante: "Estudyante", role_Asistant: "Asistant", role_Tigdumala: "Tigdumala",
      role_Tigbasa: "Tigbasa", role_Tsirman: "Tsirman",
      // ---- toolbar
      langLabel: "Pinulongan",
      modeTitle: "Unsa ang ipakita",
      modeWeek: "Usa ka semana",
      modeMonth: "Tibuok bulan",
      prev: "Miaging", next: "Sunod",
      paperTitle: "Gidak-on sa papel",
      portrait: "Patindog", landscape: "Pahigda",
      perPageTitle: "Pila ka semana kada panid",
      perPage1: "1 semana/panid", perPage2: "2 semana/panid",
      print: "I-print",
      cong: "Kongregasyon",
      congTitle: "Ngalan sa kongregasyon ug mga membro",
      admin: "Admin",
      adminTitle: "Pagdugang ug eskedyul",
      saved: "✓ Na-save",
      saveBtn: "I-save",
      saveTitle: "I-save ang mga assignment (Ctrl+S)",
      unsaved: "● Wala pa ma-save",
      congNewConfirm: "Bag-ong kongregasyon ba ang \"{new}\"?\n\nOK = Bag-ong kongregasyon: limpyo ang mga assignment ug lista sa membro. Ang sa \"{old}\" gitipigan ra, ug mobalik kon ibalik nimo ang ngalan.\n\nCancel = Gi-usab ra ang ngalan (parehas nga kongregasyon): ipabilin ang mga assignment ug membro.",
      congSwitched: "Bag-ong kongregasyon: limpyo na ang eskedyul.",
      congRenamed: "Na-usab ang ngalan.",
      pageCap: "{paper} · {orient} · panid {i} sa {n}",
      formatWarn: "Pahibalo sa format:",
      noSchedule: "Walay eskedyul nga nakit-an. Adto sa <a href=\"admin.html\">Admin</a> aron mo-paste ug workbook.",
      // ---- congregation dialog
      close: "Sirad-i",
      congName: "Ngalan sa kongregasyon",
      members: "Mga membro",
      membersHint: "— kini ang mosugyot samtang nag-type ug ngalan sa eskedyul",
      memNewPh: "I-type ang ngalan, dayon Enter",
      add: "Idugang",
      bulk: "Idugang ug daghan dungan",
      bulkPh: "Usa ka ngalan kada linya",
      bulkAdd: "Idugang tanan",
      filterPh: "Pangita sa lista…",
      fromTyped: "Idugang ang na-type na",
      fromTypedTitle: "Idugang ang mga ngalan nga na-type na sa eskedyul",
      remove: "Kuhaa",
      noneFound: "Walay nakit-an.",
      noMembers: "Wala pay membro. Idugang sa ibabaw.",
      namesAdded: "{n} ka ngalan ang nadugang",
      nothingNew: "Walay bag-o",
      // ---- parser warnings
      wUnread: "Wala masabti (linya {line}, {week}): {text}",
      wSongs: "{week}: {n} ka awit ang nakit-an (dapat 3).",
      wNoMin: "{week}, bahin {num}: walay \"(N min.)\".",
      wNoParts: "{week}: walay mga bahin.",
      noWeeks: "(walay semana)",
      // ---- admin
      aTitle: "Admin — Pagdugang ug Eskedyul",
      aBack: "← Balik sa eskedyul",
      a1: "1. I-paste ang workbook",
      a1sub: "(text gikan sa PDF o .txt)",
      aNamePh: "Ngalan, e.g. MAYO-HUNYO 2027 (automatic kon blangko)",
      aOpenTxt: "Ablihi ang .txt",
      aTemplate: "Ibutang ang template",
      aClear: "Limpyohi",
      aCopyPrompt: "Kopyaha ang AI prompt",
      aCopyPromptTitle: "Kopyaha ang prompt, i-paste sa ChatGPT/Gemini/Claude uban ang PDF",
      aSaveNew: "I-save sa kini nga browser",
      aSaveUpdate: "I-update ang na-save",
      aDlTxt: "I-download isip .txt",
      a2: "2. Preview",
      aWeeksCount: "— {n} ka semana",
      aPreviewEmpty: "I-paste ang text sa wala aron makita ang preview.",
      aCheck: "Susiha ni:",
      aReplace: "Ma-ilisan niini ang daan nga semana:",
      aAlready: "{week} (naa na sa {where})",
      aAllGood: "✓ Walay problema nga nakit-an.",
      aNoWeekFound: "Walay semana nga nakit-an. Siguroha nga naay linya nga sama sa <code>WEEK: MAYO 3-9 | EZEQUIEL 40</code>.",
      aEnds: "matapos",
      aNotUsual: "Lahi sa normal nga {t}",
      a3: "3. Mga eskedyul",
      aSavedHere: "Na-save sa kini nga browser",
      aSavedHereSub: "(ikaw ra ang makakita hangtod i-publish)",
      aInFile: "Naa na sa schedules.js",
      aInFileSub: "(makita sa tanan)",
      aColInclude: "Iapil", aColName: "Ngalan", aColWeeks: "Mga semana", aColSaved: "Gi-save",
      aHidden: "gitago", aEditingTag: "gi-edit",
      aEdit: "Usba", aHide: "Itago", aShow: "Ipakita", aDelete: "Papasa",
      aCopyToEditor: "Kopyaha sa editor",
      aNoneSaved: "Wala pay na-save dinhi.",
      aFileEmpty: "Walay sulod ang schedules.js (o wala ma-load).",
      aWeeksRange: "{n} ka semana · {a} – {b}",
      a4: "4. I-publish para makita sa tanan",
      aStep1: "I-tsek ang mga eskedyul nga iapil (sa duha ka lista sa ibabaw).",
      aStep2: "I-klik ang “I-download ang schedules.js”.",
      aStep3: "Ilisi ang daan nga schedules.js sa folder sa website (o i-upload sa imong hosting).",
      aStep4: "Human ana, puwede na nimong papason ang kopya dinhi sa browser.",
      aStep5: "Apil sab sa file ang ngalan sa kongregasyon ug ang mga membro gikan sa “Kongregasyon”.",
      aPublish: "I-download ang schedules.js",
      aEditingNow: "Nag-edit: {name}",
      aSavedMsg: "✓ Na-save. Makita na sa eskedyul niini nga browser.",
      aNoWeeksAlert: "Walay semana nga nakit-an — susiha ang format.",
      aConfirmTemplate: "Ilisan ang naa sa editor ug template?",
      aConfirmClear: "Limpyohan ang editor?",
      aConfirmReplace: "Ilisan ang naa sa editor?",
      aConfirmDelete: "Papason ang \"{name}\" gikan niini nga browser?",
      aConfirmEmpty: "Walay gi-tsek. Mag-download gihapon ug walay sulod nga schedules.js?",
      aPublished: "✓ Na-download ({n} ka workbook). Ilisi ang schedules.js sa folder.",
      aPromptCopied: "✓ Na-kopya ang prompt. I-paste sa AI uban ang workbook PDF.",
      aPromptMissing: "Wala makit-i ang ai-prompt.js.",
      calDays: "Lu,Ma,Mi,Hu,Bi,Sa,Do",
      calToday: "Karon",
      calHas: "Naay eskedyul",
      calSel: "Gipakita",
      calPrevMonth: "Miaging bulan",
      calNextMonth: "Sunod nga bulan",
      calMonthTitle: "Ipakita ang tibuok bulan"
    },

    en: {
      docTitle: "Midweek Meeting Schedule",
      chairman: "Chairman",
      prayer: "Prayer",
      song: "Song",
      intro: "Opening Comments",
      concl: "Concluding Comments",
      min: "min.",
      secBahandi: "TREASURES FROM GOD'S WORD",
      secMinistry: "APPLY YOURSELF TO THE FIELD MINISTRY",
      secLife: "LIVING AS CHRISTIANS",
      name: "name",
      role_Estudyante: "Student", role_Asistant: "Assistant", role_Tigdumala: "Conductor",
      role_Tigbasa: "Reader", role_Tsirman: "Chairman",
      langLabel: "Language",
      modeTitle: "What to show",
      modeWeek: "One week",
      modeMonth: "Whole month",
      prev: "Previous", next: "Next",
      paperTitle: "Paper size",
      portrait: "Portrait", landscape: "Landscape",
      perPageTitle: "Weeks per page",
      perPage1: "1 week/page", perPage2: "2 weeks/page",
      print: "Print",
      cong: "Congregation",
      congTitle: "Congregation name and members",
      admin: "Admin",
      adminTitle: "Add schedules",
      saved: "✓ Saved",
      saveBtn: "Save",
      saveTitle: "Save the assignments (Ctrl+S)",
      unsaved: "● Not saved",
      congNewConfirm: "Is \"{new}\" a new congregation?\n\nOK = New congregation: the assignments and member list start empty. The ones for \"{old}\" are kept, and come back if you change the name back.\n\nCancel = Just a corrected name (same congregation): keep the assignments and members.",
      congSwitched: "New congregation: the schedule is now empty.",
      congRenamed: "Name changed.",
      pageCap: "{paper} · {orient} · page {i} of {n}",
      formatWarn: "Format notices:",
      noSchedule: "No schedule found. Go to <a href=\"admin.html\">Admin</a> to paste a workbook.",
      close: "Close",
      congName: "Congregation name",
      members: "Members",
      membersHint: "— these are suggested while typing names on the schedule",
      memNewPh: "Type a name, then Enter",
      add: "Add",
      bulk: "Add many at once",
      bulkPh: "One name per line",
      bulkAdd: "Add all",
      filterPh: "Search the list…",
      fromTyped: "Add names already typed",
      fromTypedTitle: "Add every name already typed on the schedule",
      remove: "Remove",
      noneFound: "Nothing found.",
      noMembers: "No members yet. Add some above.",
      namesAdded: "{n} name(s) added",
      nothingNew: "Nothing new",
      wUnread: "Not understood (line {line}, {week}): {text}",
      wSongs: "{week}: {n} song(s) found (should be 3).",
      wNoMin: "{week}, part {num}: missing \"(N min.)\".",
      wNoParts: "{week}: no parts.",
      noWeeks: "(no weeks)",
      aTitle: "Admin — Add Schedules",
      aBack: "← Back to schedule",
      a1: "1. Paste the workbook",
      a1sub: "(text from the PDF or a .txt)",
      aNamePh: "Name, e.g. MAY-JUNE 2027 (automatic if blank)",
      aOpenTxt: "Open .txt",
      aTemplate: "Insert template",
      aClear: "Clear",
      aCopyPrompt: "Copy AI prompt",
      aCopyPromptTitle: "Copy the prompt, paste into ChatGPT/Gemini/Claude with the PDF",
      aSaveNew: "Save in this browser",
      aSaveUpdate: "Update saved copy",
      aDlTxt: "Download as .txt",
      a2: "2. Preview",
      aWeeksCount: "— {n} week(s)",
      aPreviewEmpty: "Paste text on the left to see the preview.",
      aCheck: "Please check:",
      aReplace: "This will replace existing weeks:",
      aAlready: "{week} (already in {where})",
      aAllGood: "✓ No problems found.",
      aNoWeekFound: "No weeks found. Make sure there is a line like <code>WEEK: MAY 3-9 | EZEKIEL 40</code>.",
      aEnds: "ends",
      aNotUsual: "Different from the usual {t}",
      a3: "3. Schedules",
      aSavedHere: "Saved in this browser",
      aSavedHereSub: "(only you can see these until published)",
      aInFile: "Already in schedules.js",
      aInFileSub: "(everyone sees these)",
      aColInclude: "Include", aColName: "Name", aColWeeks: "Weeks", aColSaved: "Saved",
      aHidden: "hidden", aEditingTag: "editing",
      aEdit: "Edit", aHide: "Hide", aShow: "Show", aDelete: "Delete",
      aCopyToEditor: "Copy to editor",
      aNoneSaved: "Nothing saved here yet.",
      aFileEmpty: "schedules.js is empty (or did not load).",
      aWeeksRange: "{n} week(s) · {a} – {b}",
      a4: "4. Publish so everyone sees it",
      aStep1: "Tick the schedules to include (in both lists above).",
      aStep2: "Click “Download schedules.js”.",
      aStep3: "Replace the old schedules.js in the website folder (or upload it to your hosting).",
      aStep4: "After that you can delete the copy saved in this browser.",
      aStep5: "The congregation name and the members from “Congregation” are included in the file too.",
      aPublish: "Download schedules.js",
      aEditingNow: "Editing: {name}",
      aSavedMsg: "✓ Saved. It now shows on the schedule in this browser.",
      aNoWeeksAlert: "No weeks found — check the format.",
      aConfirmTemplate: "Replace the editor contents with the template?",
      aConfirmClear: "Clear the editor?",
      aConfirmReplace: "Replace the editor contents?",
      aConfirmDelete: "Delete \"{name}\" from this browser?",
      aConfirmEmpty: "Nothing is ticked. Download an empty schedules.js anyway?",
      aPublished: "✓ Downloaded ({n} workbook(s)). Replace schedules.js in the folder.",
      aPromptCopied: "✓ Prompt copied. Paste it into an AI together with the workbook PDF.",
      aPromptMissing: "ai-prompt.js was not found.",
      calDays: "Mo,Tu,We,Th,Fr,Sa,Su",
      calToday: "Today",
      calHas: "Has schedule",
      calSel: "Showing",
      calPrevMonth: "Previous month",
      calNextMonth: "Next month",
      calMonthTitle: "Show the whole month"
    }
  };

  const CEB_MONTHS = ["ENERO","PEBRERO","MARSO","ABRIL","MAYO","HUNYO","HULYO","AGOSTO","SEPTIYEMBRE","OKTUBRE","NOBYEMBRE","DISYEMBRE"];
  const EN_MONTHS = ["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];

  function lang() {
    const l = localStorage.getItem(LANG_KEY);
    return l === "en" ? "en" : "ceb";
  }
  function setLang(l) { localStorage.setItem(LANG_KEY, l === "en" ? "en" : "ceb"); }

  function t(key, vars) {
    let s = (S[lang()] && S[lang()][key]) ?? S.ceb[key] ?? key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return s;
  }

  // "Estudyante/Asistant" -> "Student/Assistant" in English
  function role(r) {
    return String(r || "").split("/").map(x => t("role_" + x.trim())).join("/");
  }

  // Month names in a week label follow the chosen language.
  function months(text) {
    const to = lang() === "en" ? EN_MONTHS : CEB_MONTHS;
    return String(text).replace(new RegExp("\\b(" + CEB_MONTHS.concat(EN_MONTHS).join("|") + ")\\b", "gi"), m => {
      const u = m.toUpperCase();
      let i = CEB_MONTHS.indexOf(u); if (i < 0) i = EN_MONTHS.indexOf(u);
      return i < 0 ? m : to[i];
    });
  }

  function apply(root) {
    root = root || document;
    document.documentElement.lang = lang() === "en" ? "en" : "ceb";
    root.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = t(el.dataset.i18nTitle); });
    root.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    root.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  }

  window.I18N = { lang, setLang, t, role, months, apply, CEB_MONTHS, EN_MONTHS };
})();
