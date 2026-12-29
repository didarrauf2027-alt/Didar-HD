//v:4.4
// ئاگادارکردنەوەی وەشانی نوێ
(() => {
  if (!window.Native) return;
  // وەشانی دامەزراو: 4.4 لە شاشەی QR نووسراوە، 4.3 دوگمەی VLC ی هەیە
  const mark = /DIDAR HD (\d+\.\d+)/.exec(String((typeof views == "object" && views.phone) || ""));
  const have = mark ? mark[1] : Native.vlc ? "4.3" : "4.0";
  setTimeout(async () => {
    try {
      const r = JSON.parse(await net("https://api.github.com/repos/didarrauf2027-alt/Didar1/releases/latest"));
      const latest = String(r.tag_name || "").replace(/^v/i, "");
      if (!/^[\d.]+$/.test(latest) || latest.localeCompare(have, undefined, { numeric: true }) <= 0) return;

      const box = document.createElement("div");
      box.style.cssText = "position:fixed;inset:0;z-index:100000;background:#000c;display:grid;place-items:center;direction:rtl;color:#fff";
      const card = document.createElement("div");
      card.style.cssText = "width:min(680px,88vw);max-height:90vh;overflow:hidden;background:#173a9e;border:2px solid #fff6;border-radius:22px;padding:22px 30px;text-align:center";
      const add = (tag, text, css) => { const e = document.createElement(tag); e.textContent = text; e.style.cssText = css; card.append(e); return e; };
      add("h2", "بەکارهێنەری بەڕێز", "margin:0 0 8px;color:#ffe04a");
      add("p", "وەشانی نوێ " + latest + " بەردەستە", "margin:0 0 10px;font-size:20px");
      const info = add("div", r.body || "", "white-space:pre-line;text-align:right;font-size:17px;max-height:40vh;overflow:hidden;margin-bottom:14px");
      const row = add("div", "", "display:flex;gap:14px");
      let pick = 0, step = 0, armed = false;
      const btns = ["نوێکردنەوە", "دواتر"].map((t, i) => {
        const b = document.createElement("button");
        b.textContent = t;
        b.style.cssText = "flex:1;padding:12px;border-radius:14px;font-size:19px;font-weight:700";
        b.onclick = (e) => { e.stopPropagation(); pick = i; choose(); };
        row.append(b);
        return b;
      });
      const paint = () => btns.forEach((b, i) => { b.style.background = i == pick ? "#ffe04a" : "#ffffff22"; b.style.color = i == pick ? "#111" : "#fff"; b.style.border = i == pick ? "3px solid #fff" : "3px solid transparent"; });
      const eat = (e) => { e.preventDefault(); e.stopImmediatePropagation(); };
      const down = (e) => {
        eat(e);
        if (/^Arrow(Left|Right)$/.test(e.key) && !step) { pick = 1 - pick; paint(); }
        else if (e.key == "Enter" && !e.repeat) armed = true;
        else if (/^(Escape|Backspace|GoBack)$/.test(e.key)) close();
      };
      const up = (e) => { eat(e); if (e.key == "Enter" && armed) { armed = false; choose(); } };
      function close() { removeEventListener("keydown", down, true); removeEventListener("keyup", up, true); box.remove(); }
      function choose() {
        if (step || pick == 1) return close();
        step = 1;
        info.textContent = "١. لە تیڤی ئەپی Downloader بکەرەوە.\n٢. کۆدی DIDAR HD بنووسە و Go دابگرە.\n٣. Install دابگرە.\n٤. ئەگەر دانەمەزرا، سەرەتا ئەپە کۆنەکە بسڕەوە و دووبارە هەوڵ بدە.";
        btns[0].textContent = "باشە";
        btns[1].style.display = "none";
      }
      box.append(card);
      document.body.append(box);
      paint();
      addEventListener("keydown", down, true);
      addEventListener("keyup", up, true);
    } catch (e) {}
  }, 8000);
})();
