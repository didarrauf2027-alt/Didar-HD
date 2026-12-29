//v:2.1
// web player fallback when the built-in player cannot open a channel
if (!window.__up21) {
  window.__up21 = true;
  const s0 = start;
  start = function (c, link) {
    s0.apply(this, arguments);
    const src = link || (c && c.url) || "", vp = window.__vp, g = gen;
    if (!window.Native || !vp || !/^https?:/i.test(src) || !(window.Hls || window.mpegts)) return;
    let played = false, fails = 0;
    const tries = /\/live\/.*\.m3u8$/i.test(src) ? 2 : 1;
    window.__vp = function (id, ok, w, h) {
      if (id != g || g != gen) return;
      if (ok) played = true;
      else if (!played && ++fails >= tries) {
        const N = window.Native;
        N.stopPlay();
        document.documentElement.classList.remove("nv");
        window.Native = null;
        try { s0(c, src); } finally { window.Native = N; }
        return;
      }
      vp(id, ok, w, h);
    };
  };
  setTimeout(() => toast("نوێکردنەوەی 2.1 کار دەکات ✓"), 4000);
}
