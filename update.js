//v:4.5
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
;
(function(){
var apply=function(){
  // قوفڵی منداڵان + بیرهێنانەوەی دوا کەناڵ و پۆل
  var last=null; try{last=JSON.parse(localStorage.dlast||"null")}catch(e){}
  var old=tune;
  tune=function(n){ old(n); unlocked=false;
    try{localStorage.dlast=JSON.stringify({u:ch[cur].url,n:ch[cur].name,c:cats[cat]})}catch(e){} };
  if(last){ var tries=0, t=setInterval(function(){
    var i=ch.findIndex(function(c){return c.url===last.u&&c.name===last.n});
    if(i>=0){ clearInterval(t); var k=cats.indexOf(last.c); if(k>=0)cat=k; if(!isLocked(ch[i]))tune(i); }
    else if(++tries>40) clearInterval(t);
  },250); }

  var css=document.createElement("style");
  css.textContent=
   "#list .it sup{font:700 .6em sans-serif;vertical-align:super;background:none!important;border:0!important;padding:0 0 0 2px!important;color:inherit!important}"+
   "#list .it sup:empty{display:none}"+
   "#list .qb i:not(.y),#info .qb i:not(.y){display:none!important}"+
   "#tv .noq .qb i,#tv .noq .qb .res{display:none!important}"+
   "#list .lsq,#list .lsq>div{width:100%;box-sizing:border-box}"+
   "#list .lsq .sb>span:nth-of-type(1){flex:1}#list .lsq .sb>span:nth-of-type(1)>i{flex:1;width:auto!important}"+
   "#list .lsq .nq:not(.nq37) i{flex:1;width:auto}"+
   "#list .cbar{flex:none;margin:4px 0}#list .cbar button.foc{outline:4px solid #fff;transform:scale(1.08)}"+
   "#dtool{position:absolute;top:8px;left:50%;transform:translateX(-50%);z-index:8;background:#000a;color:#fff;border-radius:20px;padding:4px 14px;font-size:14px;white-space:nowrap}";
  document.head.appendChild(css);
  var tool=document.createElement("div"); tool.id="dtool"; $("tv").appendChild(tool);
  var days=["یەکشەممە","دووشەممە","سێشەممە","چوارشەممە","پێنجشەممە","هەینی","شەممە"];
  var clockTool=function(){
    var d=new Date(), w="";
    try{ if(wx&&wx.d) w=" · 🌡 "+Math.round(wx.d.current.temperature_2m)+"°" }catch(e){}
    tool.textContent=days[d.getDay()]+" "+d.getDate()+"/"+(d.getMonth()+1)+" · "+(d.getHours()%12||12)+":"+String(d.getMinutes()).padStart(2,"0")+w;
    tool.style.display=(view==="list"||view==="info")?"":"none";
  };
  setInterval(clockTool,1000);
  var wxGet=function(){ try{loadWx()}catch(e){} }; wxGet(); setInterval(wxGet,1800000);

  var bar=-1;
  var real=function(c){ return (c&&S.q&&S.q[c.url])||"" };
  var paint=function(){
    var b=document.querySelectorAll("#list .cbar button");
    b.forEach(function(x,i){x.classList.toggle("foc",i===bar)});
  };
  var d0=draw;
  draw=function(){
    d0(); clockTool();
    if(view!=="list"&&view!=="info"){bar=-1;return}
    var box=$(view); box.classList.toggle("noq",!real(ch[cur]));
    if(view!=="list"){bar=-1;return}
    var l=shown();
    box.querySelectorAll(".items .it[data-i]").forEach(function(r){
      var s=r.querySelector("sup"), c=l[+r.dataset.i]; if(s)s.textContent=real(c);
    });
    var q=$("q"), cb=box.querySelector(".cbar"); if(q&&cb)q.after(cb);
    paint();
  };
  var k0=key;
  key=function(k){
    if(view==="list"){
      var b=document.querySelectorAll("#list .cbar button");
      var editing=document.querySelector('#list .cbar [data-key="Up"]');
      if(bar>=0){
        if(k==="Left"||k==="Right"){ bar=(bar+(k==="Left"?1:-1)+b.length)%b.length; return paint() }
        if(k==="OK"){ var x=b[bar].dataset.key; bar=-1; return k0(x) }
        if(k==="Down"||k==="Back"){ bar=-1; return paint() }
        if(k==="Up") return;
        bar=-1;
      } else if(k==="Up"&&sel===0&&!editing&&b.length){ bar=0; return paint() }
    }
    return k0(k);
  };
  draw();
};
if(document.readyState==="complete") apply(); else addEventListener("load",apply);
})();
