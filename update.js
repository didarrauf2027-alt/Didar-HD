//v:2.2
setTimeout(async () => {
  try {
    const n = items.length, html = views.upd();
    items.length = n;
    const have = (html.match(/DIDAR HD ([\d.]+)/) || [])[1];
    if (!have) return;
    const r = JSON.parse(await net("https://api.github.com/repos/didarrauf2027-alt/Didar1/releases/latest"));
    const latest = String(r.tag_name || "").replace(/^v/i, "");
    if (!/^[\d.]+$/.test(latest) || latest.localeCompare(have, undefined, { numeric: true }) <= 0) return;

    const box = document.createElement("div");
    box.style.cssText = "position:fixed;inset:0;z-index:300;background:#000a;display:grid;place-items:center;direction:rtl;font-family:Vazirmatn,Tahoma,sans-serif";
    const card = document.createElement("div");
    card.style.cssText = "width:min(680px,88vw);max-height:86vh;overflow:hidden;background:#173a9e;color:#fff;border:2px solid #fff6;border-radius:22px;padding:22px 30px;text-align:center";
    const add = (tag, text, css) => { const e = document.createElement(tag); e.textContent = text; e.style.cssText = css; card.append(e); return e; };
    add("h2", "بەکارهێنەری بەڕێز", "margin:0 0 8px;color:#ffe04a");
    add("p", "وەشانی نوێ " + latest + " بەردەستە", "margin:0 0 10px;font-size:20px");
    const info = add("div", r.body || "", "white-space:pre-line;text-align:right;font-size:17px;max-height:40vh;overflow:hidden;margin-bottom:14px");
    const row = add("div", "", "display:flex;gap:14px");
    let pick = 0, step = 0;
    const btns = ["نوێکردنەوە", "دواتر"].map((t, i) => {
      const b = document.createElement("button");
      b.textContent = t;
      b.style.cssText = "flex:1;padding:12px;border-radius:14px;font:700 19px inherit;cursor:pointer";
      b.onclick = (e) => { e.stopPropagation(); pick = i; choose(); };
      row.append(b);
      return b;
    });
    const paint = () => btns.forEach((b, i) => { b.style.background = i == pick ? "#ffe04a" : "#ffffff22"; b.style.color = i == pick ? "#111" : "#fff"; b.style.border = i == pick ? "3px solid #fff" : "3px solid transparent"; });
    const stop = (e) => { e.preventDefault(); e.stopImmediatePropagation(); };
    const onDown = (e) => {
      stop(e);
      if (/^Arrow(Left|Right)$/.test(e.key) && !step) { pick = 1 - pick; paint(); }
      else if (e.key == "Enter" && !e.repeat) armed = true;
      else if (/^(Escape|Backspace|GoBack)$/.test(e.key)) close();
    };
    const onUp = (e) => { stop(e); if (e.key == "Enter" && armed) { armed = false; choose(); } };
    let armed = false;
    function close() { removeEventListener("keydown", onDown, true); removeEventListener("keyup", onUp, true); box.remove(); }
    function choose() {
      if (step || pick == 1) return close();
      step = 1;
      info.textContent = "١. لە تیڤی ئەپی Downloader بکەرەوە.\n٢. کۆدی DIDAR HD بنووسە و Go دابگرە.\n٣. Install دابگرە. مەیسڕەوە، ڕاستەوخۆ نوێ دەبێتەوە.";
      btns[0].textContent = "باشە";
      btns[1].style.display = "none";
    }
    box.append(card);
    document.body.append(box);
    paint();
    addEventListener("keydown", onDown, true);
    addEventListener("keyup", onUp, true);
  } catch (e) {}
}, 5000);
// restart a live channel when the picture has stopped receiving data
(() => {
  if (!window.Native || !Native.rx) return;
  let last = -1, key = "", idle = 0, tries = 0;
  setInterval(() => {
    const c = ch[cur], rx = +Native.rx();
    const live = c && c.url && !/\/movie\/|\/series\/|\.(mp4|mkv|avi)(\?|$)/i.test(c.url) && (view == "info" || view == "full") && document.documentElement.classList.contains("nv");
    if (!live || rx < 0 || c.url != key) { key = c ? c.url : ""; last = rx; idle = 0; tries = 0; return; }
    const got = rx - last; last = rx;
    if (got > 30000) { idle = 0; if (got > 200000) tries = 0; return; }
    idle += 5;
    if (idle >= 20 && tries < 3) { idle = 0; tries++; toast("دووبارە پەیوەست دەبێتەوە…"); tune(cur); }
  }, 5000);
})();
