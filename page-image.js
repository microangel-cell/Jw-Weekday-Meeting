/* Saves paper pages of the schedule as PNG pictures, one picture per page.
   PageImage.save([{ page: pageElement, name: "name.png" }, ...]) -> Promise (rejects with err.code "webview" when the
   browser inside another app cannot save files).

   A page is drawn on a canvas from its own layout: cell colours, borders and text. No library,
   works offline, and looks like the printed page (no input lines, no hints in empty boxes). */
(function () {
  "use strict";
  const DPI = 240;

  const px = v => parseFloat(v) || 0;
  const visible = c => c && c !== "transparent" && !/^rgba\(.*,\s*0\)$/.test(c);
  const fontOf = cs => `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;

  function draw(root, ctx) {
    const o = root.getBoundingClientRect();
    const rectOf = r => ({ x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height });

    function line(x1, y1, x2, y2, width, style, color) {
      if (!width || style === "none" || style === "hidden" || !visible(color)) return;
      ctx.beginPath();
      ctx.lineWidth = width; ctx.strokeStyle = color;
      ctx.setLineDash(style === "dashed" ? [3 * width, 2 * width] : []);
      // Dashes are counted from the page's corner, so the shared edge of two cells lines up.
      ctx.lineDashOffset = x1 === x2 ? y1 : x1;
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.setLineDash([]);
    }
    // inset: 0 = centred on the edge (table cells share their borders), 0.5 = inside the box
    function borders(r, cs, inset) {
      const t = px(cs.borderTopWidth), b = px(cs.borderBottomWidth), l = px(cs.borderLeftWidth), e = px(cs.borderRightWidth);
      line(r.x, r.y + t * inset, r.x + r.w, r.y + t * inset, t, cs.borderTopStyle, cs.borderTopColor);
      line(r.x, r.y + r.h - b * inset, r.x + r.w, r.y + r.h - b * inset, b, cs.borderBottomStyle, cs.borderBottomColor);
      line(r.x + l * inset, r.y, r.x + l * inset, r.y + r.h, l, cs.borderLeftStyle, cs.borderLeftColor);
      line(r.x + r.w - e * inset, r.y, r.x + r.w - e * inset, r.y + r.h, e, cs.borderRightStyle, cs.borderRightColor);
    }
    function fill(r, cs) {
      if (!visible(cs.backgroundColor)) return;
      // Whole pixels only, or a thin line shows between two cells of the same colour.
      const m = ctx.getTransform(), snap = (v, e) => (Math.round(v * m.a + e) - e) / m.a;
      const x = snap(r.x, m.e), y = snap(r.y, m.f);
      ctx.fillStyle = cs.backgroundColor;
      ctx.fillRect(x, y, snap(r.x + r.w, m.e) - x, snap(r.y + r.h, m.f) - y);
    }
    function roundBox(r, cs) {   // the assembly / convention note
      const bw = px(cs.borderTopWidth), rad = px(cs.borderTopLeftRadius);
      const x = r.x + bw / 2, y = r.y + bw / 2, x2 = r.x + r.w - bw / 2, y2 = r.y + r.h - bw / 2;
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.arcTo(x2, y, x2, y2, rad); ctx.arcTo(x2, y2, x, y2, rad);
      ctx.arcTo(x, y2, x, y, rad); ctx.arcTo(x, y, x2, y, rad);
      ctx.closePath();
      ctx.fillStyle = cs.backgroundColor; ctx.fill();
      ctx.lineWidth = bw; ctx.strokeStyle = cs.borderTopColor; ctx.stroke();
    }

    function putText(s, r, maxWidth) {
      const m = ctx.measureText(s), a = m.fontBoundingBoxAscent, d = m.fontBoundingBoxDescent;
      ctx.fillText(s, r.x, r.y + (r.h - a - d) / 2 + a, maxWidth);
    }
    function text(node, cs) {
      const s = node.data, range = document.createRange();
      const at = (i, j) => { range.setStart(node, i); range.setEnd(node, j); return range.getClientRects(); };
      ctx.font = fontOf(cs); ctx.fillStyle = cs.color;
      for (const m of s.matchAll(/\S+/g)) {
        const end = m.index + m[0].length, rects = at(m.index, end);
        if (rects.length === 1 && !px(cs.letterSpacing)) { putText(m[0], rectOf(rects[0])); continue; }
        // spaced letters, or a word broken over two lines: letter by letter
        for (let i = m.index; i < end;) {
          const ch = String.fromCodePoint(s.codePointAt(i)), rs = at(i, i + ch.length);
          if (rs.length) putText(ch, rectOf(rs[rs.length - 1]));
          i += ch.length;
        }
      }
    }
    function inputText(el, cs) {
      if (!el.value) return;
      const r = rectOf(el.getBoundingClientRect());
      const l = px(cs.paddingLeft) + px(cs.borderLeftWidth), t = px(cs.paddingTop) + px(cs.borderTopWidth);
      ctx.font = fontOf(cs); ctx.fillStyle = cs.color;
      // A name longer than its box is squeezed to fit instead of being cut off.
      putText(el.value, {
        x: r.x + l, y: r.y + t,
        h: r.h - t - px(cs.paddingBottom) - px(cs.borderBottomWidth)
      }, r.w - l - px(cs.paddingRight) - px(cs.borderRightWidth));
    }

    function children(el, cs) {
      el.childNodes.forEach(n => {
        if (n.nodeType === 3) text(n, cs);
        else if (n.nodeType === 1) walk(n);
      });
    }
    function table(el) {
      const cells = [...el.querySelectorAll("td")].map(td => ({ td, cs: getComputedStyle(td), r: rectOf(td.getBoundingClientRect()) }));
      cells.forEach(c => fill(c.r, c.cs));          // all colours first, or they cover the shared borders
      cells.forEach(c => borders(c.r, c.cs, 0));
      cells.forEach(c => children(c.td, c.cs));
    }
    // A week marked assembly / convention is blurred. Canvas blur is missing in some Safari
    // versions, so shrink the picture and stretch it back.
    function blurred(paint, opacity) {
      const main = ctx, c = main.canvas, k = main.getTransform().a;
      const big = document.createElement("canvas");
      big.width = c.width; big.height = c.height;
      ctx = big.getContext("2d");
      ctx.setTransform(main.getTransform());
      paint();
      ctx = main;
      const scaled = (src, f) => {                 // f 0.5 or 2: small steps keep it smooth
        const n = document.createElement("canvas");
        n.width = Math.ceil(src.width * f); n.height = Math.ceil(src.height * f);
        n.getContext("2d").drawImage(src, 0, 0, n.width, n.height);
        return n;
      };
      const steps = Math.max(1, Math.round(Math.log2(5 * k)));
      let src = big;
      for (let i = 0; i < steps; i++) src = scaled(src, 0.5);
      for (let i = 1; i < steps; i++) src = scaled(src, 2);
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = opacity;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(src, 0, 0, c.width, c.height);
      ctx.restore();
    }

    function walk(el) {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return;
      if (el.tagName === "INPUT") { inputText(el, cs); return; }
      if (el.tagName === "TABLE") {
        if (cs.filter && cs.filter !== "none") blurred(() => table(el), px(cs.opacity)); else table(el);
        return;
      }
      const r = rectOf(el.getBoundingClientRect());
      if (px(cs.borderTopLeftRadius)) roundBox(r, cs);
      else { fill(r, cs); borders(r, cs, 0.5); }
      children(el, cs);
    }
    walk(root);
  }

  // Draws the page at its natural size, then puts the screen back. All in one go, so nothing flickers.
  function toCanvas(page) {
    const inner = page.querySelector(".page-inner"), foot = page.querySelector(".page-foot");
    const old = { zoom: inner.style.zoom, transform: page.style.transform };
    try {
      page.style.transform = "none";
      inner.style.zoom = 1;
      const k = DPI / 96, cs = getComputedStyle(page), p = page.getBoundingClientRect();
      const padX = px(cs.paddingLeft), padY = px(cs.paddingTop);
      const fit = Math.min((page.clientWidth - 2 * padX) / inner.offsetWidth, (page.clientHeight - 2 * padY) / inner.offsetHeight);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(p.width * k); canvas.height = Math.round(p.height * k);
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(k * fit, 0, 0, k * fit, k * padX, k * padY);
      draw(inner, ctx);
      if (foot) {
        const f = foot.getBoundingClientRect();
        ctx.setTransform(k, 0, 0, k, k * (f.left - p.left), k * (f.top - p.top));
        draw(foot, ctx);
      }
      return canvas;
    } finally {
      inner.style.zoom = old.zoom; page.style.transform = old.transform;
    }
  }

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroidWebView = /Android.*; wv\)/.test(navigator.userAgent);   // our app, or Messenger/Facebook's browser

  async function save(list) {
    // The Android app saves through its own code (mobile/native/app-native.js).
    const native = window.__saveImage;
    if (!native && isAndroidWebView) { const e = new Error("webview"); e.code = "webview"; throw e; }
    // Draw everything first: the pages on screen may be replaced while the files are being made.
    const drawn = list.map(p => ({ name: p.name, canvas: toCanvas(p.page) }));
    const free = c => { c.width = c.height = 0; };   // phones have little canvas memory
    if (native) {
      for (const d of drawn) {
        const data = d.canvas.toDataURL("image/png").split(",")[1];
        free(d.canvas);
        await native(d.name, data);
      }
      return;
    }
    const files = [];
    for (const d of drawn) {
      const blob = await new Promise((ok, no) => d.canvas.toBlob(b => b ? ok(b) : no(new Error("canvas")), "image/png"));
      free(d.canvas);
      files.push(new File([blob], d.name, { type: "image/png" }));
    }
    // iPhone / iPad: the share sheet has "Save Image" (to Photos); a plain download hides it in Files.
    if (isIOS && navigator.canShare && navigator.canShare({ files })) {
      try { await navigator.share({ files }); return; }
      catch (e) { if (e.name === "AbortError") return; }   // closed by the user; anything else: download
    }
    for (const f of files) {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(f); a.download = f.name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      await new Promise(r => setTimeout(r, 200));        // browsers may drop downloads started all at once
    }
  }

  window.PageImage = { save, toCanvas };
})();
