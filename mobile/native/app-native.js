// Runs only inside the Android / iOS app (added to the page by native/loader.html).
(function () {
  var Cap = window.Capacitor;
  if (!Cap || !Cap.isNativePlatform || !Cap.isNativePlatform()) return;

  // ---------------------------------------------------------------- printing
  // window.print() does nothing inside an app's web view, so the Print button
  // opens the phone's own print screen (printers, Save as PDF, share) instead.
  var Print = Cap.registerPlugin("Print");

  function paperMm() {
    // index.html keeps the chosen paper in <style id="pageSize">@page { size: Wmm Hmm; ... }
    var css = (document.getElementById("pageSize") || {}).textContent || "";
    var m = css.match(/size:\s*([\d.]+)mm\s+([\d.]+)mm/);
    return m ? { width: parseFloat(m[1]), height: parseFloat(m[2]) } : { width: 210, height: 297 };
  }

  var printBtn = document.getElementById("print");
  if (printBtn) {
    printBtn.onclick = function () {
      window.dispatchEvent(new Event("beforeprint")); // fits the pages to the paper
      var p = paperMm();
      Print.printPage({ name: document.title, widthMm: p.width, heightMm: p.height })
        .catch(function (e) { alert(String((e && e.message) || e)); })
        .then(function () { window.dispatchEvent(new Event("afterprint")); });
    };
  }

  // ---------------------------------------------------------------- page as a picture
  // Android's web view ignores downloads, so page-image.js hands the PNG over to be saved in the gallery.
  // (iPhone needs nothing here: page-image.js uses the share sheet.)
  if (Cap.getPlatform() === "android") {
    var SaveImage = Cap.registerPlugin("SaveImage");
    window.__saveImage = function (name, base64) {
      return SaveImage.savePng({ name: name, data: base64 }).then(function (r) {
        if (!r.saved) return;   // older Android: the share screen was opened instead
        var en = window.I18N && window.I18N.lang && window.I18N.lang() === "en";
        showNotice(en ? "Saved in your gallery (Pictures / Midweek Schedule)."
          : "Na-save sa imong gallery (Pictures / Midweek Schedule).");
      });
    };
  }

  // ---------------------------------------------------------------- admin
  // The Admin page downloads a file to commit to the repo; do that on a computer.
  var admin = document.querySelector('a[href="admin.html"]');
  if (admin) admin.style.display = "none";

  // ---------------------------------------------------------------- offline notice
  if (window.__APP_OFFLINE) {
    var en = window.I18N && window.I18N.lang && window.I18N.lang() === "en";
    showNotice(en
      ? "No internet: showing the last saved copy. New schedules appear when you are online."
      : "Walay internet: ang katapusang na-save nga kopya ang gipakita. Makita ang bag-ong eskedyul kon naa nay internet.");
  }

  function showNotice(msg) {
    var d = document.createElement("div");
    d.textContent = msg;
    d.className = "no-print";
    d.style.cssText = "position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));" +
      "z-index:9999;background:#1a1a1a;color:#fff;padding:12px 14px;border-radius:8px;font-size:14px;" +
      "box-shadow:0 4px 16px rgba(0,0,0,.25)";
    d.onclick = function () { d.remove(); };
    document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 8000);
  }
})();
