//v:2.2
// opening screen: razor-sharp vector logo
(() => {
  const img = document.querySelector("#splash .art img");
  if (!img) return;
  const box = document.createElement("div");
  box.innerHTML = '<svg viewBox="0 0 240 200" shape-rendering="geometricPrecision" style="width:min(46vmin,420px);height:auto;display:block;margin:auto">' +
    '<defs><linearGradient id="up-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3a0"/><stop offset=".5" stop-color="#ffb300"/><stop offset="1" stop-color="#e53900"/></linearGradient>' +
    '<linearGradient id="up-s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#7f8ea3"/></linearGradient></defs>' +
    '<path fill="url(#up-s)" d="M40 25h60c55 0 88 30 88 75s-33 75-88 75H40zM68 52v96h32c36 0 58-18 58-48s-22-48-58-48z"/>' +
    '<path fill="url(#up-g)" stroke="url(#up-g)" stroke-width="10" stroke-linejoin="round" d="M88 62l122 38-122 38z"/></svg>';
  img.replaceWith(box.firstChild);
  splash();
})();
