//v:10.28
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
;(function(){
var run=function(){
if(S.d5ls===undefined){S.d5ls=S.ls||0;save()}
var css=document.createElement("style");
css.textContent=`
#tv.d5 #dtool{display:none!important}
#tv.d5 #list{left:14px!important;right:auto!important;top:10px!important;bottom:10px!important;width:440px!important;background:#161b26ee!important;border:2px solid #ffffff40!important;border-radius:28px!important;clip-path:none!important;-webkit-mask:none!important;mask:none!important;padding:10px 14px!important;color:#fff!important;box-sizing:border-box}
#tv.d5 #list [data-cat]{width:auto!important;max-width:110px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;background:none!important;color:#fff!important;font-size:14px;border:0!important;direction:ltr}
#tv.d5 #list .cbar{display:flex!important;gap:6px;margin:6px 0!important}
#tv.d5 #list .cbar button{flex:1;background:#ffffff14!important;border:1px solid #ffffff55!important;border-radius:14px!important;color:#fff!important;padding:6px 2px!important;font-weight:700;box-shadow:none!important}
#tv.d5 #list .cbar button:before{content:"";display:inline-block;width:14px;height:10px;border-radius:3px;margin:0 5px;background:#ff5468}
#tv.d5 #list .cbar .cG:before{background:#4ade80}#tv.d5 #list .cbar .cY:before{background:#ffe033}#tv.d5 #list .cbar .cB:before{background:#38bdf8}
#tv.d5 #list .cbar button.foc{outline:3px solid #fff}
#tv.d5 #list input{background:#0c1840!important;border:2px solid #ffe033!important;border-radius:99px!important;color:#fff!important}
#tv.d5 #list .items{scrollbar-color:#ffe033 #ffffff33}
#tv.d5 #list .items .it{background:#ffffff12!important;border:1px solid #ffffff45!important;border-radius:20px!important;color:#fff!important;margin:3px 0!important;clip-path:none!important;width:100%!important;display:flex;align-items:center;direction:ltr}
#tv.d5 #list .items .it.on:not(.mv){border:3px solid #fff!important;background:#ffffff30!important;box-shadow:0 5px 0 -1px #ff3df2,8px 5px 0 -1px #ffe033,16px 5px 0 -3px #35e0ff!important}
#tv.d5 #list .d5q{margin-left:auto;font:700 12px sans-serif;background:#ffffff2e;border-radius:9px;padding:3px 10px;color:#ffe033}
#tv.d5 #list .d5q.HD,#tv.d5 #list .d5q.SD{color:#7dd3fc}
#tv.d5 #sq>*:not(.d5f){display:none!important}
.d5f{display:flex;gap:12px;align-items:center;direction:ltr;width:100%}
.d5b{flex:1}.d5r{display:flex;gap:8px;align-items:center;font:700 14px sans-serif;margin:5px 0}
.d5r i{flex:1;height:9px;border-radius:9px;background:#ffffff44;overflow:hidden}.d5r u{display:block;height:100%}
.d5r span{width:38px;text-align:right}
.d5t{border-left:1px solid #ffffff66;padding-left:12px;text-align:center;white-space:nowrap}.d5t b{font-size:24px;display:block}
.d5t small{color:#ffe033;font-size:13px;direction:rtl;display:block}
#tv.d5 #info{visibility:hidden!important}
#d5i{position:absolute;left:14px;right:14px;bottom:10px;z-index:6;background:#0b0f1aee;border:2px solid #ffffff55;border-top-color:#c084fc;border-radius:22px;padding:10px 20px;color:#fff;direction:ltr;font-family:Vazirmatn,sans-serif}
#d5i .top{display:flex;gap:16px;align-items:center}
#d5i .lg{width:80px;text-align:center}#d5i .lg img{max-width:80px;max-height:56px}
#d5i .mid{flex:1;min-width:0}#d5i h2{margin:0;font-size:24px;white-space:nowrap}#d5i sup{font-size:.55em}
#d5i .pl{font-size:13px;border:1px solid #fff8;border-radius:8px;padding:1px 8px;margin-left:8px;vertical-align:middle}
#d5i .bd{display:flex;gap:5px;margin-top:5px}#d5i .bd s{text-decoration:none;font-size:11px;border:1px solid #fff6;border-radius:6px;padding:1px 6px;opacity:.55}
#d5i .bd s.y{opacity:1;background:#4ade80;color:#000}
#d5i .side{width:250px}#d5i .lo{text-align:center;font-weight:800}#d5i .lo em{font-style:normal;color:#ff9f0a}
#d5i .lo i{display:block;width:44px;height:44px;margin:auto;border-radius:12px 22px 22px 12px;background:linear-gradient(135deg,#ff9f0a,#e62e00);font:800 28px/44px sans-serif}
#d5i .epg2{display:flex;justify-content:center;gap:18px;font-size:14px;margin:4px 0;direction:rtl}
#d5i .bt{display:flex;gap:10px;align-items:center;border-top:1px solid #ffffff33;padding-top:6px;direction:rtl;font-size:13px}
#d5i button{background:none;border:0;color:#fff;font:700 13px Vazirmatn,sans-serif;cursor:pointer}
#d5i button i{display:inline-block;width:18px;height:12px;border-radius:3px;margin-left:5px;background:var(--c)}
#d5i .pv{border:2px solid #ffe033;border-radius:99px;padding:1px 14px;margin-right:auto}
`;
document.head.appendChild(css);
var box=document.createElement("div");box.id="d5i";$("tv").appendChild(box);
var days=["یەکشەممە","دووشەممە","سێشەممە","چوارشەممە","پێنجشەممە","هەینی","شەممە"];
var clk=function(){var d=new Date();return (d.getHours()%12||12)+":"+String(d.getMinutes()).padStart(2,"0")};
var wxT=function(){try{return sky(wx.d.current.weather_code)+" "+Math.round(wx.d.current.temperature_2m)+"°"}catch(e){return ""}};
var sig=function(){return [Math.round(+wifi()||0),Math.round(+sigQ||0)]};
var bars=function(){var v=sig();return '<div class="d5r"><b>S</b><i><u style="width:'+v[0]+'%;background:#ffe033"></u></i><span>'+v[0]+'%</span></div><div class="d5r"><b>Q</b><i><u style="width:'+v[1]+'%;background:#4ade80"></u></i><span>'+v[1]+'%</span></div>'};
var ql=function(c){return (c&&((S.q&&S.q[c.url])||(typeof nameQual=="function"&&nameQual(c.name))))||""};
var lastHtml="";
var codec=function(c){var t="";try{t=badges(c)}catch(e){}return ["H.264","H.265","AAC","5.1"].map(function(k){var on=t.indexOf('class="y">'+k+'<')>=0||(k==="5.1"&&/5\.1/.test(c.name));return '<s class="'+(on?"y":"")+'">'+k+'</s>'}).join("")};
var paintInfo=function(on){
 var c=ch[cur];box.style.display=on&&view==="info"&&c?"":"none";if(box.style.display==="none")return;
 var q=ql(c),d=new Date(),pv=prev!=null&&ch[prev];
 var h='<div class="top"><div class="lg">'+(c.logo||c.l?'<img src="'+esc(c.logo||c.l)+'" alt="'+esc(c.name.slice(0,3))+'" style="color:#fff;font-weight:700" onerror="this.replaceWith(this.alt)">':'<b>'+esc(c.name.slice(0,3))+'</b>')+'</div><div class="mid"><h2>'+esc(c.name)+' <sup>'+q+'</sup><span class="pl">'+esc(c.c||"")+'</span> '+(S.fav.includes(c.n)?"♥":"")+'</h2><div class="bd">'+["SD","HD","FHD","4K"].map(function(k){return'<s class="'+(k===q?"y":"")+'">'+k+'</s>'}).join("")+codec(c)+'</div></div><div class="side"><div style="text-align:center">'+wxT()+' &nbsp;<b style="font-size:24px">'+clk()+'</b> &nbsp;<span dir="rtl">'+days[d.getDay()]+" "+d.getDate()+"/"+(d.getMonth()+1)+'</span></div>'+bars()+'</div><div class="lo"><i>D</i>DIDAR <em>HD</em></div></div>'+
 '<div class="bt">'+[["R","پۆلەکان","#ff5468"],["G","دڵخواز","#4ade80"],["Y","ڕووکار","#ffe033"],["M","ڕێکخستن","#38bdf8"]].map(function(b){return'<button data-k="'+b[0]+'" style="--c:'+b[2]+'"><i></i>'+b[1]+'</button>'}).join("")+(pv?'<span class="pv">↺ '+esc(pv.name)+'</span>':'<span class="pv"></span>')+'<span>OK لیست</span><span>◀▶ دەنگ</span><span>MENU</span></div>';
 if(h!==lastHtml){lastHtml=h;box.innerHTML=h;box.querySelectorAll("[data-k]").forEach(function(b){b.onclick=function(e){e.stopPropagation();key(b.dataset.k)}})}
};
var foot=function(){var f=document.querySelector("#sq .d5f"),sq=$("sq");if(!sq)return;if(!f){f=document.createElement("div");f.className="d5f";sq.appendChild(f)}
 var d=new Date();f.innerHTML='<div class="d5b">'+bars()+'</div><div class="d5t"><b>'+clk()+" "+wxT().split(" ")[0]+'</b><small>'+days[d.getDay()]+" "+d.getDate()+"/"+(d.getMonth()+1)+'</small></div>'};
var d0=draw;
draw=function(){
 d0();var on=(S.ls||0)===S.d5ls;$("tv").classList.toggle("d5",on);paintInfo(on);
 if(!on||view!=="list")return;
 var q=$("q"),cb=document.querySelector("#list .cbar");if(q&&cb)q.before(cb);
 document.querySelectorAll("#list [data-cat]").forEach(function(b){var s=+b.dataset.cat,n=cats[(cat+s+cats.length)%cats.length];b.textContent=s<0?"‹ "+n:n+" ›"});
 var l=shown();document.querySelectorAll("#list .items .it[data-i]").forEach(function(r){var s=r.querySelector("sup"),x=l[+r.dataset.i],v=ql(x)||"HD";if(!x||r.querySelector(".d5q"))return;var e=document.createElement("span");e.className="d5q "+v;e.textContent=v;r.appendChild(e);if(s)s.textContent=v});
 foot();
};
setInterval(function(){var on=$("tv").classList.contains("d5");paintInfo(on);if(on&&view==="list")foot()},1000);
draw();
};
if(document.readyState==="complete") run(); else addEventListener("load",run);
})();
;(function(){
var run=function(){
var css=document.createElement("style");
css.textContent="#tune{position:absolute;inset:0;z-index:7;display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:radial-gradient(circle,#1d2270,#0a0b33 70%);color:#fff;font-family:Vazirmatn,sans-serif;direction:ltr}#tune .w{position:relative;width:170px;height:170px;display:grid;place-items:center}#tune .g{position:absolute;inset:0;border-radius:50%;background:conic-gradient(#3b82f6,#e5e7eb,#ef4444,#ff9f0a,#3b82f6);-webkit-mask:radial-gradient(closest-side,#0000 88%,#000 90%);filter:drop-shadow(0 0 8px #60a5fa);animation:tspin .9s linear infinite}#tune img{width:100px;height:100px;object-fit:contain}#tune .n{font-size:30px}#tune .n sup{font-size:.55em}#tune .t{font-size:17px;letter-spacing:6px}@keyframes tspin{to{transform:rotate(360deg)}}";
document.head.appendChild(css);
var box=document.createElement("div");box.id="tune";$("tv").appendChild(box);
var timer,hide=function(){clearInterval(timer);box.style.display="none"};
var old=tune;
tune=function(n){
 var changed=ch[n]&&n!==cur;
 old(n);
 if(!changed||view==="off")return;
 var c=ch[cur],im=document.querySelector("#brand img, .logo img, #splash img"),q=(S.q&&S.q[c.url])||"",start=Date.now();
 box.innerHTML='<div class="w"><div class="g"></div>'+(im?'<img src="'+im.src+'">':'<b style="font-size:70px">D</b>')+'</div><div class="n">'+String(c.n).padStart(3,"0")+"&nbsp; "+esc(c.name)+" <sup>"+q+'</sup></div><div class="t">TUNING…</div>';
 box.style.display="flex";clearInterval(timer);
 timer=setInterval(function(){
  var t=Date.now()-start,v=$("vid"),on=!!String(vsize)||(v&&!v.paused&&v.readyState>2);
  if(view==="off"||view==="pin"||(t>700&&on)||t>2500)hide();
 },100);
};
};
if(document.readyState==="complete") run(); else addEventListener("load",run);
})();
;(function(){
var run=function(){
var css=document.createElement("style");
// سوور، سەوز، زەرد، شین: لە چەپەوە بۆ ڕاست، وەک ڕیمۆت
css.textContent="#tv .cbar,#d5i .bt{direction:ltr!important}#d5i .bt button{direction:rtl}#d5i .pv{margin-right:0;margin-left:auto}";
document.head.appendChild(css);
var k0=key;
key=function(k){
 if(view==="list"&&(k==="Left"||k==="Right")){
  var b=[].slice.call(document.querySelectorAll("#list .cbar button"));
  var f=b.findIndex(function(x){return x.classList.contains("foc")});
  if(f>=0){
   var v=b.slice().sort(function(x,y){return x.getBoundingClientRect().left-y.getBoundingClientRect().left});
   var to=b.indexOf(v[(v.indexOf(b[f])+(k==="Left"?-1:1)+v.length)%v.length]);
   // چەند جار دەجووڵێت تا دەگاتە دوگمەی مەبەست، بەبێ گوێدانە ئاراستەی ناوەوە
   for(var i=0;i<b.length&&!b[to].classList.contains("foc");i++)k0("Right");
   return;
  }
 }
 return k0(k);
};
draw();
};
if(document.readyState==="complete") run(); else addEventListener("load",run);
})();
;(function(){
var run=function(){
var seen="";
// کوالێتی هەر کە ڤیدیۆکە قەبارەی خۆی ڕادەگەیەنێت، یەکسەر دەردەکەوێت
setInterval(function(){
 var c=ch[cur],s,w=0,h=0;try{s=videoSize();w=s[0];h=s[1]}catch(e){}
 if(!c||!c.url||!h){seen="";return}
 var k=c.url+w+"x"+h;if(k===seen)return;seen=k;
 var q=w>=3800||h>=2000?"4K":w>=1900||h>=1000?"FHD":w>=1200||h>=700?"HD":"SD";
 (S.q||(S.q={}))[c.url]=q;save();
 if(view==="info"||view==="list")draw();
 var t=document.querySelector("#tune .n sup");if(t)t.textContent=q;
},100);
};
if(document.readyState==="complete") run(); else addEventListener("load",run);
})();
;(function(){
var run=function(){
var css=document.createElement("style");
// کەناڵی لێدراو: زێڕی، ناوی زەرد و هێڵێک لە لای چەپ (جیایە لە نیشانەی ڕیمۆت)
css.textContent="#tv #list .items .it.now{background:linear-gradient(90deg,#ffd60a66,#ffd60a22)!important;color:#ffe44d!important;box-shadow:inset 7px 0 0 #ffd60a!important}#tv #list .items .it.now>span{color:#ffe44d!important}#tv #list .items .it.now.on:not(.mv){border:3px solid #fff!important}";
document.head.appendChild(css);
var d0=draw;
draw=function(){
 d0();
 if(view!=="list")return;
 var l=shown();
 document.querySelectorAll("#list .items .it[data-i]").forEach(function(r){r.classList.toggle("now",l[+r.dataset.i]===ch[cur])});
};
draw();
};
if(document.readyState==="complete") run(); else addEventListener("load",run);
})();
;(function(){
var run=function(){
var P="#tv#tv.d5 #list",css=document.createElement("style");
var mag="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffe033' stroke-width='3'%3E%3Ccircle cx='10' cy='10' r='6'/%3E%3Cpath d='M15 15l6 6'/%3E%3C/svg%3E\")";
css.textContent=`
${P}{top:4px!important;bottom:4px!important;left:14px!important;width:430px!important;padding:8px 14px!important;background:#171b24!important;border:2px solid #ffffff55!important;border-radius:30px!important;backdrop-filter:none!important;display:flex;flex-direction:column}
${P} :has(> [data-cat]){direction:ltr!important;display:flex;align-items:center;gap:6px;margin:0 0 4px!important;background:none!important;border:0!important}
${P} [data-cat]{flex:0 0 92px;max-width:92px;font:400 14px Vazirmatn,sans-serif!important;padding:0!important;height:auto!important;box-shadow:none!important}
${P} :has(> [data-cat]) > b{flex:1;min-width:0;display:flex!important;direction:ltr!important;justify-content:center;align-items:center;gap:8px;font-size:21px!important;white-space:nowrap;overflow:hidden;color:#fff!important}
${P} :has(> [data-cat]) > b > *:not(.tag){display:none!important}
${P} .tag{background:#ffffff38!important;border:0!important;border-radius:12px!important;font-size:14px!important;padding:2px 12px!important;color:#fff!important}
${P} .cbar{direction:ltr!important;gap:8px;margin:2px 0 6px!important;padding:0!important}
${P} .cbar button{height:32px;font:700 13px Vazirmatn,sans-serif!important;border-radius:14px!important;background:#ffffff12!important;white-space:nowrap}
${P} .cbar button:before{width:17px;height:12px;vertical-align:-1px}
${P} input{border:2px solid #ffe033!important;height:34px!important;flex:none;margin:0 0 6px!important;direction:rtl;text-align:right;font-size:15px!important;padding:0 16px 0 42px!important;background:#0c1840 ${mag} 14px center/18px no-repeat!important}
${P} .items{flex:1;min-height:0;max-height:none!important;overflow-y:auto;direction:ltr;padding:0 6px 0 0!important}
${P} .items::-webkit-scrollbar{width:4px}${P} .items::-webkit-scrollbar-thumb{background:#ffe033;border-radius:4px}${P} .items::-webkit-scrollbar-track{background:#ffffff33}
${P} .items .it{height:49px;min-height:49px;flex:none;margin:0 0 4px!important;padding:0 10px!important;gap:10px;border:1.5px solid #ffffff4d!important;border-radius:18px!important;background:#ffffff14!important;box-shadow:none!important;transform:none!important;color:#fff!important}
${P} .items .it>span:first-child{flex:0 0 30px;text-align:center;font-size:17px;color:inherit!important}
${P} .items .it .chl{flex:0 0 48px;width:48px!important;height:32px!important;background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:0!important}
${P} .items .it .chl svg{display:none!important}
${P} .items .it .chl img{width:100%!important;height:100%!important;object-fit:contain;border-radius:0!important;box-shadow:none!important;background:none!important;padding:0!important;border:0!important}
${P} .items .it>span[dir]{flex:1;min-width:0;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:18px!important;color:inherit!important}
${P} .items .it>span[dir] sup{display:inline-block!important;font:700 11px sans-serif!important;vertical-align:top;margin-left:3px;color:inherit!important;background:none!important}
${P} .items .it>span:empty{display:none}
${P} .items .it.on:not(.mv){border:2.5px solid #fff!important;background:linear-gradient(90deg,#ff3df2,#ffe033,#35e0ff) bottom/80% 3px no-repeat,#ffffff30!important}
${P} .items .it.now{color:#ffe44d!important;background:linear-gradient(#ffe033,#ffe033) left center/4px 60% no-repeat,#ffd60a38!important;box-shadow:none!important}
${P} .items .it.now.on:not(.mv){background:linear-gradient(90deg,#ff3df2,#ffe033,#35e0ff) bottom/80% 3px no-repeat,#ffd60a38!important}
${P} #sq{flex:none;margin:4px 0 0!important;padding:0!important;background:none!important;border:0!important}
`;
document.head.appendChild(css);
var d0=draw;
draw=function(){
 d0();
 if(view!=="list"||!$("tv").classList.contains("d5"))return;
 var names={R:"Category",G:"Favorite",Y:"Edit",M:"Settings"};
 if(!document.querySelector('#list .cbar [data-key="Up"]'))
  document.querySelectorAll("#list .cbar button").forEach(function(b){if(names[b.dataset.key])b.textContent=names[b.dataset.key]});
 var l=shown();
 document.querySelectorAll("#list .items .it[data-i]").forEach(function(r){
  var c=l[+r.dataset.i],n=r.querySelector("span[dir]");if(!c||!n)return;
  // نیشانەی سەر ناوەکە تەنها لە ناوی کەناڵەکە خۆیەوە دێت
  var m=/^(.*?)[\s_-]+(SD|HD|FHD|UHD|4K)$/i.exec(c.name);
  n.textContent=m?m[1]:c.name;
  if(m){var s=document.createElement("sup");s.textContent=m[2].toUpperCase();n.appendChild(s)}
 });
 var on=document.querySelector("#list .items .it.on");if(on)on.scrollIntoView({block:"nearest"});
};
draw();
};
if(document.readyState==="complete") run(); else addEventListener("load",run);
})();

// 5.3: keep the S/Q and clock panel on screen, and remove the LED line on the selected row
(() => {
  const css = document.createElement("style");
  css.textContent = "#tv #list#list#list .items .it.it.it.on:not(.mv){background:#ffffff30!important}";
  document.head.appendChild(css);
  let last = null;
  new MutationObserver(() => {
    const sq = document.getElementById("sq");
    if (!sq || !document.getElementById("tv").classList.contains("d5")) return;
    const f = sq.querySelector(".d5f");
    if (f) last = f;
    else if (last) sq.appendChild(last);
  }).observe(document.getElementById("list"), { childList: true, subtree: true });
})();

// 5.4: no LED effects of any kind on the channel list
(() => {
  const css = document.createElement("style");
  const L = "#tv #list#list#list";
  css.textContent = L + " .it.it.it::before," + L + " .it.it.it::after{content:none!important;display:none!important}" +
    L + " .it.it.it{animation:none!important;border-image:none!important;background-image:none!important;box-shadow:none!important}" +
    L + "{animation:none!important;border-image:none!important;box-shadow:none!important}" +
    L + "::before," + L + "::after{content:none!important;display:none!important}";
  document.head.appendChild(css);
})();

// 5.5: OK keeps the list open until OK is pressed again; calmer tuning screen with the strip on top
(() => {
  const run = () => {
    const css = document.createElement("style");
    css.textContent = "#tv #tune{background:radial-gradient(circle at 50% 35%,#2b1350,#07040f 68%)!important;justify-content:flex-start!important;padding-top:13vh;box-sizing:border-box}" +
      "#tv #tune .g{background:conic-gradient(#ff3d8b,#a855f7,#3b82f6,#0000 85%,#ff3d8b)!important;filter:drop-shadow(0 0 8px #a855f7)!important}" +
      "#tv #tune .w{width:120px;height:120px}#tv #tune .w img{width:66px;height:66px}" +
      "#tv #info,#tv #list{z-index:9!important}" +
      "#tv #info#info#info:not(.hide),#tv #info#info#info:not(.hide) *{visibility:visible!important}";
    document.head.appendChild(css);
    const k5 = key;
    key = function (k) {
      if (k === "OK" && view === "list" && !document.querySelector("#list .cbar .foc")) {
        const c = shown()[sel];
        if (c) {
          if (c === ch[cur]) { view = "full"; draw(); return; }
          const at = sel;
          k5(k);
          if (view === "info" || view === "full") { view = "list"; sel = at; draw(); }
          return;
        }
      }
      return k5(k);
    };
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 5.6: tuning screen in navy with a moving silver, blue and orange ring
(() => {
  const css = document.createElement("style");
  const T = "#tv #tune#tune";
  css.textContent =
    T + "{background:radial-gradient(circle at 50% 38%,#222a78,#0b0d3a 70%)!important}" +
    T + " .w{width:170px;height:170px}" +
    T + " .g{background:conic-gradient(#eef2ff,#ff3b2f 70deg,#ffb020 125deg,#8d97b5 185deg,#2f7bff 260deg,#bfe0ff 300deg,#eef2ff)!important;" +
      "-webkit-mask:radial-gradient(closest-side,#0000 85%,#000 87%,#000 98%,#0000)!important;" +
      "filter:drop-shadow(-5px 4px 9px #2f7bff) drop-shadow(5px -4px 9px #ff7a1a)!important;animation:tspin 1.3s linear infinite!important}" +
    T + " .w img{width:100px;height:100px;animation:up-beat 1.3s ease-in-out infinite}" +
    T + " .t{animation:up-blink 1.3s ease-in-out infinite}" +
    "@keyframes up-beat{50%{transform:scale(1.08)}}@keyframes up-blink{50%{opacity:.45}}";
  document.head.appendChild(css);
})();

// 5.7: category menu as a small panel next to the channel list
(() => {
  const run = () => {
    const css = document.createElement("style");
    const P = "#tv #dlg#dlg#dlg.ctp";
    css.textContent =
      P + "{left:466px!important;right:auto!important;top:34px!important;bottom:auto!important;width:350px!important;height:auto!important;max-height:none!important;transform:none!important;margin:0!important;padding:12px!important;display:flex!important;flex-direction:column;gap:6px;overflow:hidden!important;direction:ltr;background:#1b1d22f2!important;border:1px solid #ffffff40!important;border-radius:20px!important;box-shadow:0 8px 30px #0009!important;z-index:9!important}" +
      P + " .row{display:flex;justify-content:flex-start;gap:8px;padding:0 2px 8px;border-bottom:1px solid #ffffff25;margin:0;flex:none}" +
      P + " .row b{font:700 20px sans-serif;color:#fff;display:flex;gap:8px;align-items:center}" +
      P + " .row b small{font:700 12px Vazirmatn,sans-serif;color:#ffe033;border:1px solid #fff8;border-radius:9px;padding:1px 8px}" +
      P + " .row i{display:none}" +
      P + " .ctb{height:292px;overflow:hidden;display:flex;flex-direction:column;gap:6px;flex:none}" +
      P + " .ctb .it{flex:none;display:flex!important;direction:ltr;align-items:center;gap:10px;width:100%!important;height:53px!important;min-height:0!important;margin:0!important;padding:0 14px!important;border:0!important;border-radius:14px!important;background:#ffffff10!important;color:#fff!important;box-shadow:none!important;transform:none!important}" +
      P + " .ctb .it>span:nth-child(1){order:3;width:24px;font-size:0;text-align:right}" +
      P + " .ctb .it>span:nth-child(1)::after{content:attr(data-n);font:13px sans-serif;opacity:.5}" +
      P + " .ctb .it>span:nth-child(1) *{display:none}" +
      P + " .ctb .it>span:nth-child(2){order:2;flex:1;min-width:0;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:left;margin:0}" +
      P + " .ctb .it>span:nth-child(3){order:1;min-width:34px;margin:0!important;font:700 13px sans-serif;text-align:center;border:1px solid #ffffff90;border-radius:10px;padding:2px 6px;color:inherit}" +
      P + " .ctb .it.on{background:#ffe445!important;color:#111!important}" +
      P + " .ctb .it.on>span:nth-child(3){border-color:#111a}" +
      P + " .ctf{text-align:center;font:14px sans-serif;color:#fff;opacity:.8;direction:ltr}";
    document.head.appendChild(css);
    const d7 = draw;
    draw = function () {
      d7.apply(this, arguments);
      const box = $("dlg"), on = view === "cats";
      box.classList.toggle("ctp", on);
      if (!on) return;
      $("list").classList.remove("hide");
      const rows = [...box.querySelectorAll(".it[data-i]")];
      const title = box.querySelector(".row b");
      if (title) title.innerHTML = "<small>تیڤی</small>Category";
      if (!rows.length) return;
      const body = document.createElement("div"), foot = document.createElement("div");
      body.className = "ctb";
      foot.className = "ctf";
      rows[0].before(body);
      rows.forEach((r, i) => { r.firstElementChild.dataset.n = i + 1; body.appendChild(r); });
      body.after(foot);
      foot.textContent = (sel + 1) + " / " + rows.length + "   ▲▼";
      body.scrollTop = Math.max(0, sel - 4) * 59;
    };
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 5.8: this look (list, strip and its S/Q bars) is its own entry in "list and strip style"
(() => {
  const run = () => {
    const ID = 90;
    if (S.d5ls !== ID) {
      if ((S.ls || 0) === (S.d5ls === undefined ? (S.ls || 0) : S.d5ls)) S.ls = ID;
      S.d5ls = ID;
      save();
    }
    const old = views.lstyle;
    views.lstyle = () => {
      const icon = '<i style="display:block;width:44px;height:28px;border-radius:7px;background:linear-gradient(#ffe033,#ffe033) 6px 9px/32px 4px no-repeat,linear-gradient(#4ade80,#4ade80) 6px 17px/32px 4px no-repeat,#161b26"></i>';
      const mine = item(icon, "DIDAR (زەرد و سەوز S/Q)", S.ls === ID ? "✓" : "", () => { S.ls = ID; save(); skin(); go("info"); });
      return old().replace("</div>", "</div>" + mine);
    };
    skin();
    draw();
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();
// 5.8: the same yellow S and green Q on the channel strip
(() => {
  const css = document.createElement("style");
  const a = "#tv.d5 #info#info ";
  css.textContent = a + "[data-sq] i{box-shadow:none!important}" + a + "[data-sq='S'] i{background:#ffe033!important}" + a + "[data-sq='Q'] i{background:#4ade80!important}";
  document.head.appendChild(css);
})();
// 5.9: new versions install by themselves and announce it nicely
(() => {
  const URL_ = "https://raw.githubusercontent.com/didarrauf2027-alt/Didar-HD/main/update.js";
  const ver = (c) => (/^\/\/v:([\w.]+)/.exec(c || "") || [])[1] || "";
  let running = "";
  try { running = localStorage.upjs || ""; } catch (e) {}
  const card = (title, text) => {
    const box = document.createElement("div");
    box.style.cssText = "position:fixed;left:50%;top:6vh;transform:translateX(-50%);z-index:99999;display:flex;gap:14px;align-items:center;direction:rtl;padding:14px 24px;border-radius:20px;background:linear-gradient(135deg,#222a78,#0b0d3a);border:2px solid #ffe445;box-shadow:0 10px 34px #000b;color:#fff;font-family:Vazirmatn,sans-serif;animation:up-in .5s ease-out;white-space:nowrap";
    box.innerHTML = '<span style="font-size:34px">✨</span><div><b style="display:block;font-size:20px;color:#ffe445"></b><span class="upt" style="font-size:15px"></span></div>';
    box.querySelector("b").textContent = title;
    box.querySelector(".upt").textContent = text;
    const css = document.createElement("style");
    css.textContent = "@keyframes up-in{from{opacity:0;margin-top:-30px}}";
    box.append(css);
    document.body.append(box);
    setTimeout(() => box.remove(), 6000);
  };
  let busy = false;
  const check = async () => {
    if (busy || !running) return;
    try {
      const c = String(await net(URL_ + "?t=" + Date.now()));
      if (!ver(c) || c === running || ver(c).localeCompare(ver(running), undefined, { numeric: true }) < 0 || (view !== "full" && view !== "info")) return; // never go back to an older version
      busy = true;
      localStorage.upjs = c;
            setTimeout(() => location.reload(), 4000);
    } catch (e) {}
  };
  setTimeout(check, 12000);
  setInterval(check, 120000);
  try {
    const now = ver(running);
    if (now && localStorage.upshown !== now) {
      localStorage.upshown = now;
      setTimeout(() => card("نوێکردنەوە تەواو بوو ✓", "ئێستا وەشانی " + now + " کار دەکات"), 4500);
    }
  } catch (e) {}
})();
// 6.0: compact tuning badge (not full screen), pink-violet-blue ring around the app logo
(() => {
  const css = document.createElement("style");
  const T = "#tv #tune#tune#tune";
  css.textContent =
    T + "{background:radial-gradient(circle 210px at 50% 40%,#3a1668cc,#14082e66 55%,#0000 100%)!important;justify-content:flex-start!important;padding-top:24vh;gap:9px}" +
    T + " .w{width:112px;height:112px}" +
    T + " .g{background:conic-gradient(#ff3d8b,#c23dff 90deg,#5b5bff 170deg,#35e0ff 230deg,#ffffff 260deg,#ff3d8b)!important;" +
      "-webkit-mask:radial-gradient(closest-side,#0000 85%,#000 87%,#000 98%,#0000)!important;" +
      "filter:drop-shadow(0 0 7px #c23dff) drop-shadow(0 0 16px #ff3d8b88)!important;animation:tspin 1s linear infinite!important}" +
    T + " .w img{width:64px;height:64px;filter:drop-shadow(0 0 9px #a855f7)}" +
    T + " .n{font-size:23px;text-shadow:0 2px 8px #000}" +
    T + " .t{font-size:12px;letter-spacing:5px;text-shadow:0 2px 8px #000}";
  document.head.appendChild(css);
})();
// 6.1: on the strip, show the unfilled part of S/Q clearly in every bar style
(() => {
  const css = document.createElement("style");
  const A = "#tv #info#info#info [data-sq] ";
  css.textContent =
    A + ".sb>span{gap:2px!important}" +
    A + ".sb i[style*='opacity:0.25']," + A + ".sb i[style*='opacity: 0.25']{background:#4a5068!important;opacity:1!important;box-shadow:none!important}" +
    A + ".sb i{border-radius:1px!important}" +
    A + ".ln{background:#4a5068!important}";
  document.head.appendChild(css);
})();

// 6.2: ڕەنگە شاهانەکان + لابردنی ستایلە کۆنەکان (40-53)
(() => {
  // [ناو، پاشبنەما، ڕیزەکان، ڕەنگی سەرەکی]
  const R = [
    ["شاهانە: مۆر و زێڕ", "#241040", "#3d1d6e", "#e8c15a"],
    ["شاهانە: شینی مەلەکی", "#0a1747", "#142a75", "#f0c75e"],
    ["شاهانە: زمروود", "#052e24", "#0b4a3a", "#e6c36a"],
    ["شاهانە: یاقووتی سوور", "#38070f", "#5e0f1d", "#f2c66d"],
    ["شاهانە: ڕەش و زێڕ", "#0a0908", "#1d1a14", "#d4af37"],
    ["شاهانە: ڕۆز گۆڵد", "#2a1620", "#472534", "#f0b7a4"],
    ["شاهانە: زیوی پلاتین", "#171b22", "#2a313d", "#dfe6f0"]
  ];
  const css = document.createElement("style");
  css.textContent = R.map(([, bg, row, a], i) => {
    const t = '#tv#tv.d5[data-roy="' + (i + 1) + '"] ', L = t + "#list#list#list ", I = t + "#info#info#info";
    return t + "#list#list#list{background:linear-gradient(165deg," + row + "," + bg + " 45%)!important;border:2px solid " + a + "!important}" +
      I + "{background:linear-gradient(120deg," + bg + "," + row + " 55%," + bg + ")!important;border:2px solid " + a + "!important}" +
      L + ".items .it{background:" + row + "!important;border:1px solid " + a + "66!important}" +
      L + ".items .it.on:not(.mv){background:linear-gradient(90deg," + a + "55," + row + ")!important;border:3px solid " + a + "!important;box-shadow:0 0 14px " + a + "88!important}" +
      L + "input{background:" + bg + "!important;border-color:" + a + "!important}" +
      L + ".cbar button{border-color:" + a + "99!important}" +
      L + ".items{scrollbar-color:" + a + " #ffffff22}" +
      L + "[data-sq='S'] i," + I + " [data-sq='S'] i{background:" + a + "!important}";
  }).join("");
  document.head.appendChild(css);
  const run = () => {
    for (let i = LS.length - 1; i >= 0; i--) if (LS[i] >= 40 && LS[i] <= 53) LS.splice(i, 1);
    if (S.ls >= 40 && S.ls <= 53) { S.ls = 90; save(); }
    const apply = () => { $("tv").dataset.roy = S.roy || 0; };
    const old = views.lstyle;
    views.lstyle = () => {
      const first = items.length;
      let h = old();
      const mine = items[first];
      if (mine) items[first] = () => { S.roy = 0; apply(); mine(); };
      if (S.roy && S.ls === 90) h = h.replace("✓", "");
      return h + R.map(([name, bg, row, a], i) => item(
        '<i style="display:block;width:44px;height:28px;border-radius:7px;background:linear-gradient(' + row + ' 62%,' + a + ' 62% 80%,' + bg + ' 80%)"></i>',
        name, S.ls === 90 && S.roy === i + 1 ? "✓" : "",
        () => { S.ls = 90; S.roy = i + 1; save(); apply(); skin(); go("info"); })).join("");
    };
    apply(); skin(); draw();
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

(()=>{const c=document.createElement("style");c.textContent="#tv.d5 #list .d5q.FHD{color:#ffe033}#tv.d5 #list .d5q.HD{color:#7dd3fc}#tv.d5 #list .d5q.SD{color:#cbd5e1}#tv.d5 #list .d5q.\\34 K{color:#ff8ad8}#tv.d5 #list .d5q.؟{color:#ffffff80}";document.head.appendChild(c)})();


// 6.6: گەڕانی کەناڵ بە کۆنترۆڵ: لە کەناڵی یەکەم ▲ بچۆ سەر گەڕان، OK کیبۆرد دەکاتەوە
(() => {
  const run = () => {
    let on = false;
    const mark = () => {
      const q = $("q");
      if (!q) return;
      q.style.setProperty("outline", on ? "4px solid #fff" : "none", "important");
      q.style.setProperty("box-shadow", on ? "0 0 16px #ffe033" : "none", "important");
    };
    const openKb = () => {
      const q = $("q");
      if (!q) return;
      if (window.oskOpen) {
        window.oskOpen(q);
        // ناوی کەناڵەکان زۆربەیان ئینگلیزین
        const en = [...document.querySelectorAll("#osk button")].find((b) => b.textContent === "English");
        if (en) en.click();
      } else { q.focus(); if (window.Native) Native.kb(); }
    };
    const k6 = key;
    key = function (k) {
      if (view !== "list" || document.getElementById("osk")) { on = false; return k6(k); }
      const bar = !!document.querySelector("#list .cbar button.foc");
      if (on) {
        if (k === "OK") { on = false; mark(); return openKb(); }
        if (k === "Down" || k === "Back") { on = false; return mark(); }
        if (k === "Up") { on = false; mark(); return k6(k); }
        if (k === "Left" || k === "Right") return;
        on = false;
      } else if (k === "Up" && sel === 0 && !bar) { on = true; return mark(); }
      else if (k === "Down" && bar) { k6(k); on = true; return mark(); }
      return k6(k);
    };
    const d6 = draw;
    draw = function () { d6.apply(this, arguments); mark(); };
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 6.7: ڕەنگی لیست و شریت وەک یەک و بنەڕەت + دەنگ تەنها بە دەنگی تیڤی
(() => {
  const c = document.createElement("style");
  c.textContent =
    "#tv#tv.d5:not([data-roy]) #info#info#info,#tv#tv.d5[data-roy='0'] #info#info#info{background:#161b26!important;border:2px solid #ffffff40!important}" +
    "#tv#tv.d5 #info#info#info:after{content:'';position:absolute;left:20px;right:20px;top:0;height:4px;border-radius:4px;pointer-events:none;background:linear-gradient(90deg,#ff3df2,#ffe033,#35e0ff)}";
  document.head.appendChild(c);
  const run = () => {
    if (!S.def67) { S.def67 = 1; S.ls = 90; S.roy = 0; }
    $("tv").dataset.roy = S.roy || 0;
    // دەنگی ناو ئەپ هەمیشە تەواوە؛ دوگمەی دەنگی ڕیمۆتی تیڤی کۆنترۆڵی دەکات
    S.vol = 100;
    window.volBar = window.volBar || vol;
    // ئەگەر APK پشتگیری دەنگی تیڤی بکات، ◀ ▶ دەنگی تیڤی دەگۆڕن
    window.__tvvol = (p) => {
      S.vol = p; volBar(0);
      S.vol = 100; $("vid").volume = 1;
      if (window.Native) Native.volume(100);
      save();
    };
    vol = function (d) { if (window.Native && Native.tvVolume) __tvvol(Native.tvVolume(d > 0 ? 1 : -1)); };
    $("vid").volume = 1;
    if (window.Native) Native.volume(100);
    save(); skin(); draw();
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 6.9: ستایلی هەڵبژێردراو دەمێنێتەوە تا خۆت دەیگۆڕیت (بنەڕەت: DIDAR زەرد و سەوز S/Q)
(() => {
  const run = () => {
    // APKـەکە لە کاتی کردنەوەدا ستایلی 90 دەگۆڕێت، بۆیە لێرە دەیگەڕێنینەوە
    if (S.myls === undefined) { S.myls = 90; S.myroy = 0; }
    S.ls = S.myls; S.roy = S.myroy || 0;
    $("tv").dataset.roy = S.roy;
    save(); skin();
    const d9 = draw;
    draw = function () {
      d9.apply(this, arguments);
      if (S.ls !== S.myls || (S.roy || 0) !== S.myroy) { S.myls = S.ls; S.myroy = S.roy || 0; save(); }
    };
    draw();
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 7.0: S/Q ی ناو لیست وەک هی شریت (خانە خانە، زەرد و سەوز، جووڵاو) + شریت دوای داخستنی لیست
(() => {
  const run = () => {
    const css = document.createElement("style");
    const R = "#tv#tv #list#list .d5r ";
    css.textContent =
      R + "i{height:12px!important;border-radius:0!important;background:#ffffff30!important;overflow:hidden;" +
      "-webkit-mask:repeating-linear-gradient(90deg,#000 0 11px,#0000 11px 14px);mask:repeating-linear-gradient(90deg,#000 0 11px,#0000 11px 14px)}" +
      R + "u{border-radius:0!important;transition:width .8s ease}" +
      R + "span{font-weight:700;min-width:42px;text-align:right}";
    document.head.appendChild(css);
    let last = [sigS, sigQ];
    const paint = () => {
      document.querySelectorAll("#list .d5r").forEach((r, i) => {
        const v = Math.round(last[i % 2]);
        r.querySelector("u").style.width = v + "%";
        r.querySelector("span").textContent = v + "%";
      });
    };
    setInterval(() => {
      if (view !== "list") return;
      last = [wifi(), sigQ];
      paint();
    }, 1000);
    let was = view;
    const d10 = draw;
    draw = function () {
      const closed = was === "list" && view === "full";
      was = view;
      d10.apply(this, arguments);
      if (view === "list") { last = [wifi(), sigQ]; paint(); }
      if (closed) go("info");
    };
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 7.1: ستایل و ڕەنگی S و Q بە دەستی خۆت (لە لیست و شریت)
(() => {
  const COL = [["زەرد","#ffe033"],["سەوز","#4ade80"],["شین","#38bdf8"],["سوور","#f43f5e"],["مۆر","#c084fc"],["پرتەقاڵی","#fb923c"],["پەمەیی","#f472b6"],["سپی","#ffffff"],["فیرۆزەیی","#2dd4bf"],["زێڕی","#ffd700"],["نیلی","#6366f1"],["لیمۆیی","#a3e635"],["ئاسمانی","#7dd3fc"],["ئاگرین","linear-gradient(90deg,#ffe033,#ff7a1a,#ff2d2d)"],["دەریا","linear-gradient(90deg,#35e0ff,#2f7bff,#7c3aed)"],["پەلکەزێڕینە","linear-gradient(90deg,#f43f5e,#fb923c,#ffe033,#4ade80,#38bdf8,#c084fc)"]];
  const SH = ["خانە خانە","هێڵی لووس","خاڵ خاڵ","باریک","ئەستووری درەوشاوە","دەزووی ورد","سیگناڵ (بەرزبوونەوە)","هێڵی لار","ئەڵماس","چوارگۆشە","نیۆن","شووشەیی"];
  const mask = (m) => "-webkit-mask:" + m + "!important;mask:" + m + "!important;";
  const run = () => {
    if (S.sqS === undefined) { S.sqS = 0; S.sqQ = 1; S.sqSh = 0; save(); }
    if (!(S.sqSh < SH.length)) { S.sqSh = 0; save(); }
    const css = document.createElement("style");
    const T = "#tv#tv#tv#tv#tv ", I = " .d5r i";
    const sh = (n, body) => T.trim() + "[data-sqsh='" + n + "']" + I + "{" + body + "}";
    css.textContent =
      T + ".d5r{display:flex;gap:8px;align-items:center;direction:ltr;font:700 14px sans-serif;margin:4px 0;min-width:220px}" +
      T + ".d5r i{flex:1;display:block;height:12px!important;border-radius:0!important;background:#ffffff30!important;overflow:hidden;box-shadow:none!important}" +
      T + ".d5r u{display:block;height:100%;transition:width .8s ease}" +
      T + ".d5r span{min-width:42px;text-align:right}" +
      T + ".d5r[data-k='S'] u{background:var(--sqS)!important}" +
      T + ".d5r[data-k='Q'] u{background:var(--sqQ)!important}" +
      sh(0, mask("repeating-linear-gradient(90deg,#000 0 11px,#0000 11px 14px)")) +
      sh(1, mask("none") + "border-radius:12px!important") +
      sh(2, mask("radial-gradient(circle 5px,#000 95%,#0000) 0 50%/13px 100%")) +
      sh(3, mask("none") + "height:5px!important;border-radius:5px!important") +
      sh(4, mask("none") + "height:15px!important;border-radius:15px!important") +
      T.trim() + "[data-sqsh='4'] .d5r u{box-shadow:inset 0 5px 4px #ffffff99,inset 0 -4px 4px #0006}" +
      sh(5, mask("repeating-linear-gradient(90deg,#000 0 3px,#0000 3px 5px)") + "height:16px!important") +
      sh(6, mask("repeating-linear-gradient(90deg,#000 0 6px,#0000 6px 9px)") + "height:18px!important;clip-path:polygon(0 70%,100% 0,100% 100%,0 100%)") +
      sh(7, mask("repeating-linear-gradient(120deg,#000 0 7px,#0000 7px 11px)") + "height:13px!important") +
      sh(8, mask("linear-gradient(45deg,#0000 25%,#000 25% 75%,#0000 75%) 0 0/12px 12px") + "height:12px!important") +
      sh(9, mask("repeating-linear-gradient(90deg,#000 0 12px,#0000 12px 16px)") + "height:12px!important") +
      sh(10, mask("none") + "height:8px!important;border-radius:8px!important;overflow:visible;background:#ffffff1f!important") +
      T.trim() + "[data-sqsh='10'] .d5r u{border-radius:8px!important;filter:drop-shadow(0 0 4px #ffffffcc) drop-shadow(0 0 8px #ffffff66)}" +
      sh(11, mask("none") + "height:14px!important;border-radius:14px!important;border:1px solid #ffffff80") +
      T.trim() + "[data-sqsh='11'] .d5r u{border-radius:14px!important;opacity:.85;box-shadow:inset 0 6px 3px #ffffffb0}";
    document.head.appendChild(css);
    const apply = () => {
      const t = $("tv");
      t.style.setProperty("--sqS", COL[S.sqS][1]);
      t.style.setProperty("--sqQ", COL[S.sqQ][1]);
      t.dataset.sqsh = S.sqSh;
    };
    const row = (k, v) => '<div class="d5r" data-k="' + k + '"><b>' + k + '</b><i><u style="width:' + v + '%"></u></i><span>' + v + '%</span></div>';
    const vals = () => ({ S: Math.round(+wifi() || 0), Q: Math.round(+sigQ || 0) });
    const paint = () => {
      const v = vals();
      document.querySelectorAll("#info [data-sq]").forEach((e) => { if (!e.querySelector(".d5r")) e.innerHTML = row(e.dataset.sq, v[e.dataset.sq]); });
      document.querySelectorAll("#list .lsq").forEach((e) => { if (!e.querySelector(".d5r")) e.innerHTML = row("S", v.S) + row("Q", v.Q); });
      document.querySelectorAll("#list .d5r, #info .d5r, #d5i .d5r").forEach((r) => {
        const k = r.dataset.k || r.querySelector("b").textContent.trim();
        r.dataset.k = k;
        r.querySelector("u").style.width = v[k] + "%";
        r.querySelector("span").textContent = v[k] + "%";
      });
    };
    const change = (key, len) => { S[key] = (S[key] + 1) % len; save(); apply(); draw(); };
    views.sqx = () => head("ستایل و ڕەنگی S و Q") +
      '<div style="padding:6px 14px">' + row("S", 90) + row("Q", 70) + "</div>" +
      item("▦", "شێواز", SH[S.sqSh], () => change("sqSh", SH.length)) +
      item('<i style="display:inline-block;width:18px;height:18px;border-radius:5px;background:' + COL[S.sqS][1] + '"></i>', "ڕەنگی S", COL[S.sqS][0], () => change("sqS", COL.length)) +
      item('<i style="display:inline-block;width:18px;height:18px;border-radius:5px;background:' + COL[S.sqQ][1] + '"></i>', "ڕەنگی Q", COL[S.sqQ][0], () => change("sqQ", COL.length)) +
      item("↩", "گەڕانەوە", "", () => back());
    views.bstyle = views.sqx;
    const set = views.set;
    views.set = () => {
      let h = set();
      const m = /data-i="(\d+)"><span>📊<\/span><span>ستایلی S و Q<\/span>/.exec(h);
      if (!m) return h + item("🎨", "ستایل و ڕەنگی S و Q", "›", () => go("sqx"));
      items[+m[1]] = () => go("sqx");
      return h.replace("<span>📊</span><span>ستایلی S و Q</span>", "<span>🎨</span><span>ستایل و ڕەنگی S و Q</span>");
    };
    const d11 = draw;
    draw = function () {
      d11.apply(this, arguments);
      if (view === "list" || view === "info") paint();
    };
    setInterval(() => { if (view === "list" || view === "info") paint(); }, 1000);
    const watch = new MutationObserver(() => {
      const bare = [...document.querySelectorAll("#info [data-sq], #list .lsq")].some((e) => !e.querySelector(".d5r"));
      if (bare || document.querySelector("#list .d5r:not([data-k]), #info .d5r:not([data-k]), #d5i .d5r:not([data-k])")) { paint(); watch.takeRecords(); }
    });
    watch.observe($("tv"), { childList: true, subtree: true });
    apply(); draw();
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();


// 7.5: ◀ ▶ دەنگ. ئەگەر APK دەنگی تیڤی نەزانێت، دەنگی ناو ئەپ کەم و زیاد دەکات
(() => {
  const run = () => {
    const bar = window.volBar;
    if (!window.Native || Native.tvVolume || !bar) return;
    vol = function (d) { if (!Number.isFinite(S.vol)) S.vol = 100; bar(d); };
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 7.7: DIDAR VOD takes the same background as the channel list
(() => {
  const P = ["background-color", "background-image"];
  const css = document.createElement("style");
  css.textContent = "#dlg.mfull .vc .it{background-color:#0006!important}";
  document.head.appendChild(css);
  const paint = () => {
    const l = $("list"), d = $("dlg");
    if (!l || !d) return;
    if (d.classList.contains("mfull")) {
      const s = getComputedStyle(l);
      P.forEach((p) => d.style.setProperty(p, s.getPropertyValue(p), "important"));
      d.dataset.lbg = "1";
    } else if (d.dataset.lbg) {
      P.forEach((p) => d.style.removeProperty(p));
      delete d.dataset.lbg;
    }
  };
  const run = () => {
    const d0 = draw;
    draw = function () { const r = d0.apply(this, arguments); paint(); return r; };
    paint();
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 7.8: Didar VOD - search first, keyboard opens at once, current section marked
(() => {
  const css = document.createElement("style");
  css.textContent = "#dlg.mfull .vs .it.vsel:not(.on){background:#ffd60a33!important;box-shadow:inset 0 0 0 2px #ffd60a!important;color:#ffd60a!important;font-weight:700}";
  document.head.appendChild(css);
  let searching = false;
  const fix = () => {
    const d = $("dlg"), side = d && d.querySelector(".vs");
    if (!side || !d.classList.contains("mfull")) { searching = false; return; }
    const list = [...side.querySelectorAll("[data-i]")];
    const find = (t) => list.find((b) => b.textContent.includes(t));
    const home = find("سەرەکی"), find1 = find("گەڕان");
    if (home && find1) side.insertBefore(find1, home);
    list.forEach((b) => b.classList.toggle("vsel", b.textContent.includes("●")));
    const q = $("mq");
    if (!q) { searching = false; return; }
    d.querySelectorAll(".vc > button[data-i]").forEach((b) => b.remove());
    if (searching) return;
    searching = true;
    setTimeout(() => {
      const i = $("mq"), k = document.getElementById("osk");
      if (i && window.oskOpen && !(k && k.getClientRects().length)) window.oskOpen(i);
    }, 50);
  };
  const run = () => {
    const d0 = draw;
    draw = function () { const r = d0.apply(this, arguments); fix(); return r; };
    fix();
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 7.9: film page silent, Kurdish description, matching colours, one Back to films
(() => {
  const run = () => {
    let lastLive = vod(ch[cur] || {}) ? -1 : cur, stopped = false;
    const stop = () => {
      try { if (window.Native && Native.stopPlay) Native.stopPlay(); } catch (e) {}
      $("vid").pause();
      stopped = true;
    };
    // same background as the channel list on the player strip and the loading screen
    const paint = () => {
      const l = $("list");
      if (!l) return;
      const c = getComputedStyle(l);
      ["pl", "ld"].forEach((id) => {
        const e = $(id);
        if (!e) return;
        const bg = c.backgroundColor, img = c.backgroundImage;
        // the loading screen covers the video, so it must not be see-through
        e.style.setProperty("background-color", id == "ld" ? bg.replace(/^rgba\((.+),[^,]+\)$/, "rgb($1)") : bg, "important");
        e.style.setProperty("background-image", img, "important");
      });
    };
    // Kurdish (Sorani) translation of the film description and genre
    const cache = {};
    const translate = async (text) => {
      if (cache[text]) return cache[text];
      const u = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ckb&dt=t&q=" + encodeURIComponent(text);
      const raw = typeof net == "function" ? await net(u) : await (await fetch(u)).text();
      return (cache[text] = JSON.parse(raw)[0].map((x) => x[0]).join(""));
    };
    const kurdish = (e) => {
      const t = e.textContent.trim();
      if (e.dataset.tr || !/[A-Za-z]{3}/.test(t)) return;
      e.dataset.tr = "1";
      translate(t).then((r) => { e.textContent = r; e.dir = "rtl"; }).catch(() => {});
    };
    let box = null;
    new MutationObserver(() => {
      const m = document.getElementById("mdet");
      if (!m) { box = null; return; }
      if (m !== box) { box = m; stop(); }
      m.querySelectorAll("p, .tags em").forEach(kurdish);
    }).observe(document.body, { childList: true, subtree: true });
    const d0 = draw;
    draw = function () {
      const r = d0.apply(this, arguments);
      paint();
      if (ch[cur] && !vod(ch[cur])) lastLive = cur;
      // leaving the film section: start the live channel again
      if (stopped && (view == "full" || view == "info")) setTimeout(() => {
        if (!stopped || (view != "full" && view != "info")) return;
        stopped = false;
        if (ch[cur] && !vod(ch[cur])) tune(cur);
      }, 0);
      return r;
    };
    // one Back while a film plays returns to the film section
    const b0 = back;
    back = function () {
      if (!document.getElementById("mdet") && ch[cur] && vod(ch[cur]) && ["full", "info", "off"].includes(view)) {
        stop();
        $("ld").style.display = "none";
        $("pl").style.display = "none";
        if (lastLive >= 0) cur = lastLive;
        past.length = 0;
        go("movies");
        return true;
      }
      return b0.apply(this, arguments);
    };
    paint();
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 8.0: Kurdish calendar date next to the weather
(() => {
  const M = ["خاکەلێوە","گوڵان","جۆزەردان","پووشپەڕ","گەلاوێژ","خەرمانان","ڕەزبەر","گەڵاڕێزان","سەرماوەز","بەفرانبار","ڕێبەندان","ڕەشەمێ"];
  const kdate = (now) => {
    try {
      const p = new Intl.DateTimeFormat("en-US-u-ca-persian", { year: "numeric", month: "numeric", day: "numeric" }).formatToParts(now);
      const g = (t) => parseInt(p.find((x) => x.type == t).value, 10);
      const y = g("year"), m = g("month"), d = g("day");
      if (y > 1300 && y < 1600) return { d, m: M[m - 1], y: y + 1321 };
    } catch (e) {}
    let y = now.getFullYear();
    const today = Date.UTC(y, now.getMonth(), now.getDate());
    if (today < Date.UTC(y, 2, 21)) y--;
    const n = Math.round((today - Date.UTC(y, 2, 21)) / 864e5);
    const m = n < 186 ? Math.floor(n / 31) : 6 + Math.floor((n - 186) / 30);
    return { d: (n < 186 ? n % 31 : (n - 186) % 30) + 1, m: M[Math.min(m, 11)], y: y + 700 };
  };
  const css = document.createElement("style");
  css.textContent = ".kdate{position:absolute;right:100%;top:50%;transform:translateY(-50%);margin-right:10px;white-space:nowrap;text-align:center;direction:rtl;line-height:1.35;pointer-events:none}.kdate b{display:block;font-size:17px!important;color:#ffd60a}.kdate small{display:block;font-size:13px!important}";
  document.head.appendChild(css);
  const add = () => {
    const k = kdate(new Date());
    const html = "<b>" + k.m + "</b>";
    document.querySelectorAll("#info *, #sq *, #d5i *").forEach((e) => {
      if (e.childElementCount || e.closest(".kdate")) return;
      const t = e.textContent.trim();
      if (t.length > 9 || !/\d°$/.test(t)) return;
      const host = e.parentElement;
      let x = host.querySelector(":scope > .kdate");
      if (!x) {
        x = document.createElement("div");
        x.className = "kdate";
        if (getComputedStyle(host).position == "static") host.style.position = "relative";
        host.appendChild(x);
      }
      if (x.dataset.v != html) { x.dataset.v = html; x.innerHTML = html; }
    });
  };
  const run = () => {
    new MutationObserver(add).observe($("tv"), { childList: true, subtree: true });
    add();
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 8.1: the year next to the day and month
(() => {
  const css = document.createElement("style");
  css.textContent = ".gyear{display:inline-block;direction:ltr;margin:0 6px;padding:0 8px;border-radius:10px;background:linear-gradient(#ffe58a,#d39b12);color:#111!important;font:800 .9em/1.5 sans-serif;vertical-align:middle;text-shadow:none}";
  document.head.appendChild(css);
  const add = () => {
    const y = String(new Date().getFullYear());
    document.querySelectorAll("#info *, #sq *, #d5i *, #dtool").forEach((e) => {
      if (e.childElementCount || e.classList.contains("gyear")) return;
      if (!/شەممە|هەینی/.test(e.textContent) || !/\d{1,2}\/\d{1,2}/.test(e.textContent)) return;
      const b = document.createElement("span");
      b.className = "gyear";
      const d = e.textContent.match(/\d{1,2}\/\d{1,2}/)[0];
      b.textContent = d + "/" + y;
      e.replaceChildren(e.textContent.replace(d, "").trim() + " ", b);
    });
  };
  const run = () => {
    new MutationObserver(add).observe($("tv"), { childList: true, subtree: true });
    add();
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 8.4: one frame only on the channel strip (no second border or line on top of it)
(() => {
  const css = document.createElement("style");
  const I = "#tv#tv#tv #info#info#info#info";
  css.textContent =
    I + "{border:2px solid transparent!important;border-radius:24px!important;box-shadow:none!important;outline:0!important;border-image:none!important}" +
    I + "::before{content:none!important;display:none!important}" +
    // moving LED light around the edge
    I + "::after{content:''!important;display:block!important;position:absolute!important;inset:-2px!important;width:auto!important;height:auto!important;padding:3px!important;border-radius:24px!important;pointer-events:none;background:linear-gradient(90deg,#ff004c,#ff9d00,#ffee00,#22ff66,#00e5ff,#3b6bff,#c23dff,#ff004c) 0 0/200% 100%!important;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:ledrun 2.5s linear infinite}" +
    "@keyframes ledrun{to{background-position:200% 0}}" +
    I + ">div{box-shadow:none!important;outline:0!important;border-left:0!important;border-right:0!important}" +
    I + ">div:first-child{border-top:0!important}" +
    I + ">div:first-child::before{content:none!important}";
  const add = () => document.head.appendChild(css);
  if (document.readyState === "complete") add(); else addEventListener("load", add);
})();

// 8.5: VOD opens on the main page, no TV keyboard in search, round hold indicator
(() => {
  const css = document.createElement("style");
  css.textContent =
    "#dlg .vsearch{display:none!important}" +
    "#tv #vodhold{width:84px;height:84px;padding:0!important;border:0!important;border-radius:50%!important;font-size:0!important;line-height:84px;background:conic-gradient(#ffc91f var(--p,0%),#ffffff33 0)!important}" +
    "#tv #vodhold::before{content:'';position:absolute;inset:6px;border-radius:50%;background:#000d}" +
    "#tv #vodhold::after{content:'\\1F3AC';position:absolute;inset:0;font-size:32px}" +
    "#tv #vodhold u{display:none!important}";
  document.head.appendChild(css);
  // the app's own keyboard only: a read-only field never opens the TV keyboard
  const quiet = () => ["q", "mq"].forEach((id) => {
    const i = document.getElementById(id);
    if (i && !i.readOnly) { i.readOnly = true; i.setAttribute("inputmode", "none"); }
  });
  const run = () => {
    new MutationObserver(quiet).observe(document.body, { childList: true, subtree: true });
    quiet();
    const box = $("vodhold"), bar = box && box.querySelector("i");
    if (bar) new MutationObserver(() => box.style.setProperty("--p", bar.style.width || "0%"))
      .observe(bar, { attributes: true, attributeFilter: ["style"] });
    let wasFilms = false;
    const d0 = draw;
    draw = function () {
      const r = d0.apply(this, arguments);
      quiet();
      const films = view == "movies" || view == "mcat";
      const entered = films && !wasFilms;
      wasFilms = films;
      // coming in from outside never starts on the search page
      if (entered && $("mq")) setTimeout(() => {
        const home = [...document.querySelectorAll("#dlg .vs [data-i]")].find((b) => b.textContent.includes("سەرەکی"));
        if (home) home.click();
      }, 0);
      return r;
    };
    // Up on the first row of posters stays there instead of jumping to search
    const k0 = key;
    key = function (k) {
      if (k == "Up" && (view == "movies" || view == "mcat") && !$("mq") && !document.getElementById("osk")) {
        const on = document.querySelector("#dlg .vc [data-i].on");
        const top = document.querySelector("#dlg .vc .vr");
        if (on && top && top.contains(on) && on.offsetTop == top.querySelector("[data-i]").offsetTop) return;
      }
      return k0.apply(this, arguments);
    };
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 8.6: in film search, OK on a highlighted film opens it instead of the keyboard
(() => {
  const run = () => {
    const k0 = key;
    key = function (k) {
      const films = view == "movies" || view == "mcat", i = document.getElementById("mq");
      const osk = document.getElementById("osk");
      if (films && i && !(osk && osk.getClientRects().length) && ["OK", "Up", "Down", "Left", "Right"].includes(k)) {
        const on = document.querySelector("#dlg [data-i].on");
        if (on) {
          // the hidden text field must not keep the focus while a film is chosen
          i.blur();
          if (k == "OK") { sel = +on.dataset.i; on.click(); return; }
        }
      }
      return k0.apply(this, arguments);
    };
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 8.7: faster film-search typing - letters appear at once, results follow after a short pause
(() => {
  const css = document.createElement("style");
  css.textContent = "#osk{contain:layout paint;background:#07080c!important}#osk button{transition:none!important}#osk button.on{box-shadow:none!important;outline:3px solid #fff}";
  document.head.appendChild(css);
  const run = () => {
    let timer = 0;
    const slow = () => {
      const i = document.getElementById("mq");
      if (!i || !i.oninput || i.oninput.slowed) return;
      const search = i.oninput;
      // shorter than the 300 ms wait after the done key, so the last letter is never lost
      const later = (e) => { clearTimeout(timer); timer = setTimeout(() => { if (i.isConnected) search.call(i, e); }, 220); };
      later.slowed = true;
      i.oninput = later;
    };
    const d0 = draw;
    draw = function () { const r = d0.apply(this, arguments); slow(); return r; };
    slow();
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 8.9: the second strip drawn behind the channel strip is hidden
(() => {
  const run = () => {
    const info = $("info");
    const sync = () => {
      const d = document.getElementById("d5i");
      if (!d) return;
      const want = info.classList.contains("hide") || getComputedStyle(info).display == "none" ? "" : "hidden";
      if (d.style.visibility != want) d.style.visibility = want;
    };
    new MutationObserver(sync).observe($("tv"), { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    sync();
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 9.0: smaller hold circle with the Didar logo and its name underneath
(() => {
  const css = document.createElement("style");
  css.textContent =
    "#tv#tv #vodhold{width:60px;height:60px;line-height:60px;overflow:visible;bottom:40px}" +
    "#tv#tv #vodhold::before{inset:4px;background:#000}" +
    "#tv#tv #vodhold::after{content:''!important;position:absolute;inset:12px;background:var(--d) center/contain no-repeat}" +
    "#vodhold .vname{position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:6px;white-space:nowrap;direction:ltr;font:800 14px/1.3 sans-serif;color:#fff;text-shadow:0 1px 4px #000,0 0 8px #000}";
  document.head.appendChild(css);
  const run = () => {
    const box = $("vodhold");
    if (!box || box.querySelector(".vname")) return;
    const n = document.createElement("span");
    n.className = "vname";
    n.textContent = "DIDAR VOD🎥";
    box.appendChild(n);
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 9.1: the films section is silent and always opens on the main page, never on search
(() => {
  const run = () => {
    const isFilms = (v) => v === "movies" || v === "mcat";
    const g0 = go;
    go = function (a) {
      const entering = isFilms(a) && !isFilms(view);
      const r = g0.apply(this, arguments);
      if (entering && $("mq")) {
        const k = document.getElementById("osk");
        if (k) k.remove();
        const home = [...document.querySelectorAll("#dlg .vs [data-i]")].find((b) => b.textContent.includes("سەرەکی"));
        if (home) home.click();
      }
      return r;
    };
    let cut = false;
    const d0 = draw;
    draw = function () {
      const r = d0.apply(this, arguments);
      const c = ch[cur];
      if (isFilms(view)) {
        if (!cut && c && !vod(c)) {
          cut = true;
          stop();
          if (window.Native) Native.stopPlay();
        }
      } else if (cut && view !== "off" && view !== "pin") {
        cut = false;
        // a film that was picked starts by itself; only the live channel needs restarting
        if (c && !vod(c)) {
          const g = gen;
          setTimeout(() => { if (g === gen && !isFilms(view)) start(c); }, 0);
        }
      }
      return r;
    };
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 9.4: no LED line around the channel strip + modern colours (dark surface, one accent)
(() => {
  // [name, surface, accent, second accent, text on accent, roy number]
  const C = [
    ["مۆدێرن: ڕەشی تەواو", "#050506", "#f4f4f5", "#d4d4d8", "#09090b", 8],
    ["مۆدێرن: شینی شەو", "#0b1222", "#3b82f6", "#2563eb", "#fff", 9],
    ["مۆدێرن: شووشەیی", "#0f172a", "#ffffffeb", "#ffffffc7", "#0f172a", 10],
    ["مۆدێرن: ڕەساسی گرافیت", "#1e1f23", "#a1a1aa", "#71717a", "#fff", 11],
    ["مۆدێرن: مۆر", "#13101f", "#8b5cf6", "#6366f1", "#fff", 12],
    ["مۆدێرن: زمروود", "#0a1513", "#10b981", "#0d9488", "#fff", 13],
    ["مۆدێرن: ڕۆز", "#180e13", "#f43f5e", "#db2777", "#fff", 14],
    ["مۆدێرن: شینی ئاسمانی", "#0a141a", "#06b6d4", "#0284c7", "#fff", 15],
    ["مۆدێرن: پرتەقاڵی DIDAR", "#15110e", "#ff8a1f", "#f4511e", "#fff", 16],
    ["مۆدێرن: ئۆرۆرا", "#0e1020", "#7c3aed", "#06b6d4", "#fff", 17]
  ];
  const surface = (bg, a, b, n, deg) => n === 10
    ? "linear-gradient(" + deg + "deg,#ffffff30,#0f172a8c 38%,#0f172ab3)"
    : "radial-gradient(120% 90% at 0% 0%," + a.slice(0, 7) + "24,#0000 60%),radial-gradient(90% 80% at 100% 100%," + b.slice(0, 7) + "1c,#0000 60%)," + bg;
  const css = document.createElement("style");
  const S4 = "#tv#tv#tv #info#info#info#info";
  css.textContent =
    S4 + "::after," + S4 + "::before{content:none!important;display:none!important}" +
    C.map(([, bg, a, b, ink, n]) => {
      const t = '#tv#tv#tv.d5[data-roy="' + n + '"] ', L = t + "#list#list#list ", on = L + ".items .it.on:not(.mv)";
      const line = n === 10 ? "#ffffff59" : "#ffffff17";
      return t + "#list#list#list{background:" + surface(bg, a, b, n, 165) + "!important;border:1px solid " + line + "!important}" +
        t + "#info#info#info#info{background:" + surface(bg, a, b, n, 180) + "!important;border:1px solid " + line + "!important}" +
        t + "#info#info#info#info .dn b{background:linear-gradient(135deg," + a + "," + b + ")!important;color:" + ink + "!important}" +
        L + ".items .it{background:#ffffff0a!important;border:1px solid transparent!important}" +
        on + "{background:linear-gradient(100deg," + a + "," + b + ")!important;border-color:transparent!important;box-shadow:none!important}" +
        on + "," + on + " *:not(img){color:" + ink + "!important}" +
        L + "input{background:#ffffff0f!important;border:1px solid #ffffff1f!important}" +
        L + ".cbar button{background:#ffffff0f!important;border:1px solid #ffffff1a!important}" +
        L + ".items{scrollbar-color:" + a + " #ffffff14}";
    }).join("");
  const run = () => {
    // added last, so it wins over the older looks
    document.head.appendChild(css);
    const old = views.lstyle;
    views.lstyle = () => {
      let h = old();
      if (C.some((c) => c[5] === S.roy) && S.ls === 90) h = h.replace("✓", "");
      return h + C.map(([name, bg, a, b, , n]) => item(
        '<i style="display:block;width:44px;height:28px;border-radius:7px;border:1px solid #ffffff55;background:linear-gradient(120deg,' + bg + " 55%," + a + " 55%," + b + ')"></i>',
        name, S.ls === 90 && S.roy === n ? "✓" : "",
        () => { S.ls = 90; S.roy = n; save(); $("tv").dataset.roy = n; skin(); go("info"); })).join("");
    };
    draw();
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 9.8: full hold circle, a loading screen (logo, colour ring) on the way to the films, Back twice to leave a film
(() => {
  const css = document.createElement("style");
  css.textContent =
    "#vodwait{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;color:#fff;background:radial-gradient(circle at 50% 42%,#2a1258,#07050f 70%)}" +
    "#vodwait .r{position:relative;width:170px;height:170px;display:grid;place-items:center}" +
    "#vodwait .r i{position:absolute;inset:0;border-radius:50%;background:conic-gradient(#ff3d8b,#c23dff 90deg,#5b5bff 170deg,#35e0ff 230deg,#fff 260deg,#ff3d8b);" +
      "-webkit-mask:radial-gradient(closest-side,#0000 85%,#000 87%,#000 98%,#0000);mask:radial-gradient(closest-side,#0000 85%,#000 87%,#000 98%,#0000);animation:vodspin 1s linear infinite!important}" +
    "#vodwait img{width:96px;height:96px;object-fit:contain}" +
    "#vodwait b{direction:ltr;font:800 36px sans-serif}" +
    "#vodwait span{direction:rtl;font:400 20px Vazirmatn,sans-serif;opacity:.85}" +
    "@keyframes vodspin{to{transform:rotate(360deg)}}";
  document.head.appendChild(css);
  const run = () => {
    const box = $("vodhold");
    if (!box) return;
    let hidAt = 0, opening = false, askedAt = 0, leftAt = 0, noteTimer = 0;
    const films = (v) => v === "movies" || v === "mcat";
    const ring0 = ring;
    ring = function (on) {
      if (!on && box.style.display === "block") hidAt = Date.now();
      return ring0.apply(this, arguments);
    };
    const down0 = okDown;
    okDown = function () { if (!opening) return down0.apply(this, arguments); };
    // wait until the screen has really been painted
    const painted = (fn, ms) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(fn, ms || 0)));
    const loading = () => {
      const w = document.createElement("div");
      w.id = "vodwait";
      const logo = document.querySelector("#brand img, .logo img, #dsp img, #splash img");
      w.innerHTML = '<div class="r"><i></i>' + (logo ? '<img alt="" src="' + logo.src + '">' : "") + "</div><b>DIDAR VOD🎥</b><span>کەمێک چاوەڕوان بە...</span>";
      document.body.appendChild(w);
      return w;
    };
    const g0 = go;
    go = function (a) {
      if (opening || a !== "movies" || films(view)) return g0.apply(this, arguments);
      opening = true;
      // OK was held to the end: show the full circle for a moment first
      const held = Date.now() - hidAt < 100;
      hidAt = 0;
      const self = this, args = arguments;
      const open = () => {
        box.style.display = "none";
        const w = loading();
        painted(() => {
          try { g0.apply(self, args); }
          finally { painted(() => { w.remove(); opening = false; }); }
        });
      };
      if (!held) return open();
      box.style.display = "block";
      box.style.setProperty("--p", "100%");
      const bar = box.querySelector("i");
      if (bar) bar.style.width = "100%";
      painted(open, 180);
    };
    // a film that is playing: the first Back only asks, the second one goes to the films
    const watching = () => !document.getElementById("mdet") && ch[cur] && vod(ch[cur]) && ["full", "info", "off"].includes(view);
    const b0 = back;
    back = function () {
      // one press can arrive twice (remote key and device Back): ignore the echo
      const now = Date.now();
      if (opening || now - leftAt < 600) return true;
      if (!watching()) return b0.apply(this, arguments);
      const t = $("toast");
      if (askedAt && now - askedAt < 600) return true;
      if (now - askedAt > 4000) {
        askedAt = now;
        t.textContent = "بۆ دەرچوون و گەڕانەوە بۆ فیلمەکان، جارێکی تر Back دابگرە";
        t.classList.remove("hide");
        clearTimeout(noteTimer);
        noteTimer = setTimeout(() => t.classList.add("hide"), 4000);
        return true;
      }
      askedAt = 0;
      leftAt = now;
      t.classList.add("hide");
      return b0.apply(this, arguments);
    };
    const k0 = key;
    key = function (k) {
      if (opening) return;
      if (k === "Back" && watching() && !document.getElementById("osk")) return back();
      return k0.apply(this, arguments);
    };
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 9.6: an LED line on the top edge of the channel strip only, in the colours of the tuning ring
(() => {
  const css = document.createElement("style");
  const A = "#tv#tv#tv#tv #info#info#info#info::after";
  css.textContent =
    A + "{content:''!important;display:block!important;position:absolute!important;left:22px!important;right:22px!important;top:-2px!important;bottom:auto!important;" +
    "width:auto!important;height:4px!important;padding:0!important;margin:0!important;border:0!important;border-radius:4px!important;pointer-events:none;z-index:5;" +
    "-webkit-mask:none!important;mask:none!important;" +
    "background:linear-gradient(90deg,#ff3d8b,#c23dff,#5b5bff,#35e0ff,#ffffff,#ff3d8b) 0 0/50% 100%!important;" +
    "box-shadow:0 0 8px #c23dff,0 0 16px #ff3d8b88!important;animation:didarled 3s linear infinite!important}" +
    "@keyframes didarled{from{background-position:0 0}to{background-position:200% 0}}";
  const add = () => document.head.appendChild(css);
  if (document.readyState === "complete") add(); else addEventListener("load", add);
})();

// 9.7: film section order - Kurdish first, then drama and animation, then the rest
(() => {
  const rank = (t) => (/kurd|کورد|بادین|badin|سۆران|سورانی/i.test(t) ? 0 : /drama|دراما/i.test(t) ? 1 : /anim|ئەنیم/i.test(t) ? 2 : 3);
  // stable: the playlist order is kept inside each group
  const sorted = (list, name) => list.map((x, i) => [rank(name(x)), i, x]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((y) => y[2]);
  const arrange = () => {
    const d = $("dlg");
    if (!d || (view !== "movies" && view !== "mcat")) return;
    // side menu: the first items (search, main, favourites) stay where they are
    const side = d.querySelector(".vs");
    if (side) {
      const cats = [...side.querySelectorAll(":scope > [data-i]")].filter((b) => !/سەرەکی|گەڕان|دڵخواز/.test(b.textContent));
      sorted(cats, (b) => (b.children[1] || b).textContent).forEach((b) => side.appendChild(b));
    }
    // main page: move the category rows, "continue watching" and "new" stay on top
    const page = d.querySelector(".vc");
    if (page) {
      const rows = [...page.querySelectorAll(":scope > h4")]
        .filter((h) => /فیلم\)\s*$/.test(h.textContent) && h.nextElementSibling && h.nextElementSibling.classList.contains("vr"))
        .map((h) => [h, h.nextElementSibling]);
      sorted(rows, (r) => r[0].textContent).forEach((r) => page.append(r[0], r[1]));
    }
  };
  const run = () => {
    const d0 = draw;
    draw = function () { const r = d0.apply(this, arguments); arrange(); return r; };
    arrange();
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 9.9: long section names in the film menu get their own space and never overlap
(() => {
  const css = document.createElement("style");
  const I = "#dlg#dlg.mfull .vs .it";
  css.textContent =
    "#dlg#dlg.mfull .vs{width:210px!important}" +
    I + "{height:auto!important;min-height:40px!important;flex:0 0 auto!important;align-items:center!important;justify-content:space-between!important;" +
      "gap:8px!important;margin:4px 0!important;padding:7px 10px!important;border-radius:14px!important;box-sizing:border-box!important;overflow:hidden!important;transform:none!important}" +
    I + ">span{margin:0!important;line-height:1.45!important}" +
    I + ">span:nth-child(2){flex:1 1 auto!important;min-width:0!important;font-size:14px!important;font-weight:700!important;text-align:right!important;white-space:normal!important;overflow-wrap:anywhere}" +
    I + ">span:nth-child(3){flex:0 0 auto!important;font-size:12px!important;font-weight:400!important;opacity:.75;white-space:nowrap}";
  const add = () => document.head.appendChild(css);
  if (document.readyState === "complete") add(); else addEventListener("load", add);
})();

// 10.1: the films page only lays out and paints the rows that are on screen
(() => {
  const css = document.createElement("style");
  css.textContent = "#dlg.mfull .vc .vr{content-visibility:auto;contain-intrinsic-size:auto 230px}";
  const add = () => document.head.appendChild(css);
  if (document.readyState === "complete") add(); else addEventListener("load", add);
})();

// 10.2: glass channel strip and volume box (the channel list is not touched)
(() => {
  const css = document.createElement("style");
  const G = "background:linear-gradient(135deg,rgba(255,255,255,.20),rgba(255,255,255,.06) 45%,rgba(15,23,42,.45))!important;" +
    "border:1px solid rgba(255,255,255,.35)!important;" +
    "box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 12px 32px rgba(0,0,0,.35)!important;" +
    "-webkit-backdrop-filter:blur(18px) saturate(160%)!important;backdrop-filter:blur(18px) saturate(160%)!important";
  css.textContent =
    "#tv#tv#tv#tv#tv #info#info#info#info#info{" + G + "}" +
    ".glassvol.glassvol.glassvol{" + G + ";border-radius:22px!important}";
  const run = () => {
    document.head.appendChild(css);
    // the elements the volume function changes are the volume box: mark the outermost one
    const wrap = (bar) => function () {
      const seen = new MutationObserver(() => {});
      seen.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
      const r = bar.apply(this, arguments);
      seen.takeRecords().forEach((m) => {
        let e = m.target.nodeType === 1 ? m.target : m.target.parentElement, box = null;
        for (; e && e !== document.body && e.id !== "tv"; e = e.parentElement) {
          const p = getComputedStyle(e).position;
          if (p === "absolute" || p === "fixed") box = e;
        }
        if (box && box.id !== "mvol" && !box.closest("#info,#list,#dlg") && box.offsetWidth < innerWidth * 0.8) box.classList.add("glassvol");
      });
      seen.disconnect();
      return r;
    };
    // both ways into the volume box: the remote arrows and the TV volume report
    if (window.volBar) window.volBar = wrap(window.volBar);
    if (window.vol) window.vol = wrap(window.vol);
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// theme colour on the glass channel strip
(() => {
  // theme number: [surface, accent, second accent]
  const C = {
    8: ["#050506", "#f4f4f5", "#d4d4d8"], 9: ["#0b1222", "#3b82f6", "#2563eb"],
    10: ["#0f172a", "#ffffff", "#cbd5e1"], 11: ["#1e1f23", "#a1a1aa", "#71717a"],
    12: ["#13101f", "#8b5cf6", "#6366f1"], 13: ["#0a1513", "#10b981", "#0d9488"],
    14: ["#180e13", "#f43f5e", "#db2777"], 15: ["#0a141a", "#06b6d4", "#0284c7"],
    16: ["#15110e", "#ff8a1f", "#f4511e"], 17: ["#0e1020", "#7c3aed", "#06b6d4"]
  };
  const css = document.createElement("style");
  css.textContent = Object.entries(C).map(([n, [bg, a, b]]) => {
    const t = '#tv#tv#tv#tv#tv.d5[data-roy="' + n + '"] ';
    return t + "#info#info#info#info#info{background:linear-gradient(135deg," + a + "59," + bg + "73 45%," + b + "4d)!important}";
  }).join("");

  const run = () => {
    document.head.appendChild(css);
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// modern volume styles: they replace all the old ones, each has its own colour
(() => {
  // [name, class, first colour, second colour]
  const V = [
    ["سەتەلایتی شین", "s0", "#38bdf8", "#1d4ed8"],
    ["سەتەلایتی زەرد", "s1", "#fde047", "#ca8a04"],
    ["پلەی سەوز", "s2", "#4ade80", "#15803d"],
    ["شووشەی ڕەش", "s3", "#374151", "#000000"],
    ["سیگناڵی HD", "s4", "#22c55e", "#ef4444"],
    ["نیۆنی ئاسمانی", "s5", "#22d3ee", "#0e7490"],
    ["لاری پرتەقاڵی", "s6", "#fb923c", "#c2410c"],
    ["خاڵی مۆر", "s7", "#c084fc", "#6d28d9"],
    ["دوو ھێڵی زێڕین", "s8", "#fcd34d", "#b45309"],
    ["کەپسوولی پەمەیی", "s9", "#f472b6", "#be185d"],
    ["ئەڵماسی سەھۆڵی", "s10", "#a5f3fc", "#0284c7"],
    ["سینەمایی سوور", "s11", "#f87171", "#991b1b"],
    ["زیوی کلاسیک", "s12", "#f8fafc", "#64748b"],
    ["پەلکەزێڕینە", "s13", "#8b5cf6", "#0ea5e9"],
    ["ئەڵقەی شین", "s14", "#22d3ee", "#2563eb"],
    ["نیوە بازنەی زێڕین", "s15", "#fde047", "#f59e0b"],
    ["ئەڵقەی پارچە پارچە", "s16", "#4ade80", "#15803d"],
    ["دوو ئەڵقە", "s17", "#f472b6", "#8b5cf6"],
    ["کاتژمێری خێرایی", "s18", "#fb923c", "#dc2626"],
    ["ستوونی سەتەلایت", "s19", "#a5b4fc", "#4338ca"]
  ];
  const css = document.createElement("style");
  // satellite receiver look: a wide glass bar low on the screen
  const cut = (w, gap, deg) => "-webkit-mask:repeating-linear-gradient(" + deg + "deg,#000 0 " + w + "px,#0000 " + w + "px " + gap + "px);mask:repeating-linear-gradient(" + deg + "deg,#000 0 " + w + "px,#0000 " + w + "px " + gap + "px)";
  css.textContent =
    ".glassvol.glassvol.glassvol{display:none!important}" +
    "#mvol{position:fixed;left:50%;bottom:8%;transform:translateX(-50%);z-index:99998;display:none;direction:ltr;box-sizing:border-box;width:560px;max-width:88vw;" +
    "align-items:center;gap:16px;padding:14px 22px;border-radius:18px;color:#fff;font:700 26px sans-serif;border:1px solid #ffffff4d;" +
    "background:linear-gradient(180deg,#ffffff2b,#0f172acc 45%,#020617d9);box-shadow:inset 0 1px 0 #ffffff66,0 10px 28px #0008;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}" +
    "#mvol svg{width:30px;height:30px;flex:none;fill:none;stroke:var(--a);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}" +
    "#mvol b{min-width:48px;text-align:right}" +
    "#mvol i{flex:1;position:relative;height:16px;background:#ffffff26}" +
    "#mvol i:after{content:'';position:absolute;left:0;top:0;bottom:0;width:var(--p);background:linear-gradient(90deg,var(--b),var(--a))}" +
    // 1 blue blocks
    "#mvol.s0{border-bottom:3px solid var(--a)}#mvol.s0 i{height:22px;" + cut(9, 13, 90) + "}" +
    // 2 yellow receiver: coloured speaker tab
    "#mvol.s1{border-radius:8px;padding:0 22px 0 0;height:62px}#mvol.s1 svg{width:66px;height:100%;padding:15px;box-sizing:border-box;background:var(--a);stroke:#111;border-radius:7px 0 0 7px}" +
    "#mvol.s1 i{height:10px}#mvol.s1 b{color:var(--a)}" +
    // 3 rising steps
    "#mvol.s2 i{height:40px;clip-path:polygon(0 75%,100% 0,100% 100%,0 100%);" + cut(7, 12, 90) + "}" +
    // 4 black glass pill with knob
    "#mvol.s3{border-radius:99px;background:linear-gradient(180deg,#4b5563b3,#000000e6)}#mvol.s3 svg{stroke:#fff}#mvol.s3 i{height:6px;border-radius:9px}" +
    "#mvol.s3 i:after{background:#fff;border-radius:9px}#mvol.s3 i:before,#mvol.s5 i:before{content:'';position:absolute;z-index:1;left:var(--p);top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:#fff}" +
    // 5 signal meter: green to red
    "#mvol.s4 svg{stroke:#fff}#mvol.s4 i{height:26px;" + cut(14, 18, 90) + "}#mvol.s4 i:after{width:100%;background:linear-gradient(90deg,#22c55e 55%,#facc15 75%,#ef4444);clip-path:inset(0 calc(100% - var(--p)) 0 0)}" +
    // 6 thin neon line
    "#mvol.s5{border-color:var(--a)}#mvol.s5 i{height:4px}#mvol.s5 i:after{box-shadow:0 0 12px 3px var(--a)}#mvol.s5 i:before{box-shadow:0 0 14px 5px var(--a)}" +
    // 7 slanted blocks
    "#mvol.s6{border-radius:6px;border-left:6px solid var(--a)}#mvol.s6 i{height:26px;" + cut(9, 14, 115) + "}" +
    // 8 dots
    "#mvol.s7 i{height:20px;-webkit-mask:radial-gradient(circle 7px,#000 90%,#0000) 0 0/20px 20px;mask:radial-gradient(circle 7px,#000 90%,#0000) 0 0/20px 20px}" +
    // 9 two thin gold lines
    "#mvol.s8{border-top:3px solid var(--a);border-bottom:3px solid var(--a);border-radius:10px}#mvol.s8 i{height:18px;" + cut(5, 13, 0).replace(/repeating[^;]+/g, "linear-gradient(#000 0 5px,#0000 5px 13px,#000 13px)") + "}" +
    // 10 thick pink capsule
    "#mvol.s9{border-radius:99px}#mvol.s9 i{height:30px;border-radius:99px;overflow:hidden}#mvol.s9 i:after{border-radius:99px}" +
    // 11 ice diamonds
    "#mvol.s10 i{height:20px;-webkit-mask:conic-gradient(from 45deg,#000 0 0) 0 0/22px 20px;mask:none;background:#ffffff26;clip-path:inset(0)}#mvol.s10 i,#mvol.s10 i:after{-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='20'%3E%3Cpath d='M11 0l9 10-9 10-9-10z'/%3E%3C/svg%3E\") 0 0/22px 20px;mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='20'%3E%3Cpath d='M11 0l9 10-9 10-9-10z'/%3E%3C/svg%3E\") 0 0/22px 20px}" +
    // 12 cinema red
    "#mvol.s11{border-radius:4px;border-bottom:5px solid var(--a);background:linear-gradient(180deg,#7f1d1d99,#000000e6)}#mvol.s11 svg{stroke:#fff}#mvol.s11 i{height:12px}" +
    // 13 classic silver blocks
    "#mvol.s12 svg{stroke:#fff}#mvol.s12 i{height:28px;border-radius:3px;" + cut(22, 27, 90) + "}#mvol.s12 i:after{background:linear-gradient(180deg,#fff,var(--b))}" +
    // 14 rainbow
    "#mvol.s13 i{height:14px;border-radius:9px;overflow:hidden}#mvol.s13 i:after{width:100%;background:linear-gradient(90deg,#8b5cf6,#0ea5e9,#22c55e,#facc15,#ef4444);clip-path:inset(0 calc(100% - var(--p)) 0 0)}";
  // rings, half circles, gauge and tower
  const all = (names, rest) => names.map((n) => "#mvol.s" + n + rest).join(",");
  const hole = "-webkit-mask:radial-gradient(closest-side,#0000 76%,#000 78%);mask:radial-gradient(closest-side,#0000 76%,#000 78%)";
  const half = "background:conic-gradient(from 270deg,var(--a),var(--b) calc(var(--n)*.5%),#ffffff26 calc(var(--n)*.5%),#ffffff26 50%,#0000 50%)";
  css.textContent +=
    all([14, 16, 17], "") + "{width:200px;height:200px;border-radius:50%;padding:0}" +
    all([15, 18], "") + "{width:240px;height:160px;border-radius:120px 120px 20px 20px;padding:0}" +
    all([14, 15, 16, 17, 18], " i") + "{position:absolute;flex:none;width:170px;height:170px;left:14px;top:14px;border-radius:50%;background:conic-gradient(var(--a),var(--b) var(--p),#ffffff26 var(--p))}" +
    all([15, 18], " i") + "{left:34px;" + half + "}" +
    all([14, 15, 16], " i") + "{" + hole + "}" +
    all([14, 15, 16, 17, 18], " i:after") + "{display:none}" +
    all([14, 15, 16, 17, 18], " b") + "{position:absolute;left:0;right:0;text-align:center;font-size:38px}" +
    all([14, 16, 17], " b") + "{top:66px}" + all([14, 16, 17], " svg") + "{position:absolute;left:85px;top:122px}" +
    "#mvol.s15 b{top:76px}#mvol.s15 svg,#mvol.s18 svg{position:absolute;left:105px;bottom:12px}#mvol.s18 b{top:92px;font-size:28px}" +
    "#mvol.s16 i:after{display:block;width:100%;background:repeating-conic-gradient(#0000 0 8deg,#0b1222 8deg 12deg)}" +
    "#mvol.s17 i{" + hole.replace(/76%/g, "84%").replace(/78%/g, "86%") + "}" +
    "#mvol.s17:before{content:'';position:absolute;left:36px;top:36px;width:126px;height:126px;border-radius:50%;background:conic-gradient(var(--b),var(--a) var(--p),#ffffff1f var(--p));" + hole + "}" +
    "#mvol.s18:after{content:'';position:absolute;left:117px;top:34px;width:6px;height:65px;border-radius:6px;background:#fff;box-shadow:0 0 10px var(--a);transform-origin:50% 100%;transform:rotate(calc(var(--n)*1.8deg - 90deg))}" +
    "#mvol#mvol.s17 b{top:62px}#mvol#mvol.s17 svg{top:112px}#mvol#mvol.s18{height:184px}#mvol#mvol.s18 b{top:108px}#mvol#mvol.s18 svg{bottom:8px}" +
    "#mvol.s19{width:96px;height:310px;flex-direction:column;padding:16px;border-radius:24px}#mvol.s19 i{width:44px;height:200px;flex:1;-webkit-mask:repeating-linear-gradient(0deg,#000 0 12px,#0000 12px 17px);mask:repeating-linear-gradient(0deg,#000 0 12px,#0000 12px 17px)}" +
    "#mvol.s19 i:after{top:auto;right:0;width:auto;height:var(--p);background:linear-gradient(0deg,var(--b),var(--a))}#mvol.s19 b{text-align:center}";
  let box, timer, shows = 0;
  const show = (value) => {
    const n = Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
    const v = V[S.vsty] || V[0];
    shows++;
    box.className = v[1];
    box.style.setProperty("--a", v[2]);
    box.style.setProperty("--b", v[3]);
    box.style.setProperty("--p", n + "%");
    box.style.setProperty("--n", n);
    box.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9H3z"/><path d="' + (n ? "M15.5 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12" : "M16 9l6 6M22 9l-6 6") + '"/></svg><i></i><b>' + n + "</b>";
    box.style.display = "flex";
    clearTimeout(timer);
    timer = setTimeout(() => (box.style.display = "none"), 2500);
  };
  const menu = () => head("ستایلی دەنگ") + V.map(([name, , a, b], i) => item(
    '<i style="display:block;width:44px;height:28px;border-radius:7px;border:1px solid #ffffff55;background:linear-gradient(120deg,' + a + "," + b + ')"></i>',
    name, (S.vsty || 0) === i ? "✓" : "",
    () => { S.vsty = i; save(); draw(); show(60); })).join("") + item("↩", "گەڕانەوە", "", () => back());
  const run = () => {
    document.head.appendChild(css);
    box = document.createElement("div");
    box.id = "mvol";
    document.body.appendChild(box);
    const bar = window.volBar, v0 = window.vol;
    if (bar) window.volBar = function () { const r = bar.apply(this, arguments); show(S.vol); return r; };
    // in TV mode volBar already showed the real level; do not overwrite it
    if (v0) window.vol = function () { const k = shows; const r = v0.apply(this, arguments); if (k === shows) show(S.vol); return r; };
    // the old style menu lives in the dialog: swap it for the new one every time it appears
    const d0 = draw;
    draw = function () {
      const r = d0.apply(this, arguments);
      const t = (($("dlg") || {}).textContent || "") + $("tv").textContent;
      if (t.includes("هێڵی خەت خەت") && t.includes("کەپسوول")) {
        views[view] = menu;
        draw();
      }
      return r;
    };
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();

// 10.13: the nine channel strip styles work again, on the same glass strip; the plain glass look is the default
(() => {
  const X = "#tv#tv#tv#tv#tv#tv #info#info#info#info#info#info";
  // the colour shown for each of the nine older styles, then more satellite receiver colours
  const OLD = ["#ff8a00", "#94a3b8", "#475569", "#a21caf", "#f1f5f9", "#10b981", "#e8b93a", "#6366f1", "#38bdf8"];
  const LIST = BARS.map(([name], i) => [name, OLD[i]]).concat([
    ["سەتەلایت: شینی تۆخ", "#1d4ed8"], ["سەتەلایت: ئاسمانی", "#06b6d4"], ["سەتەلایت: سوور", "#e11d2e"],
    ["سەتەلایت: سەوز", "#22c55e"], ["سەتەلایت: زەرد", "#facc15"], ["سەتەلایت: پرتەقاڵی", "#f4511e"],
    ["سەتەلایت: مۆر", "#7c3aed"], ["سەتەلایت: پەمەیی", "#ec4899"], ["سەتەلایت: فیرۆزەیی", "#14b8a6"],
    ["سەتەلایت: ئەرخەوانی", "#9f1239"], ["سەتەلایت: قاوەیی", "#a16207"], ["سەتەلایت: لیمۆیی", "#84cc16"], ["شووشەی ڕەش", "#000000"],
    ["شینی شاهانە", "#2f46d8"], ["شینی دەریایی", "#0369a1"], ["شینی کاڵ", "#60a5fa"], ["نیلی", "#4338ca"], ["وەنەوشەیی", "#9333ea"], ["مۆری کاڵ", "#a78bfa"], ["پەمەیی تۆخ", "#be185d"], ["پەمەیی کاڵ", "#fb7185"], ["ماجێنتا", "#d946ef"], ["سووری تۆخ", "#991b1b"], ["مەرجانی", "#ff6b5a"], ["نارنجی", "#f97316"], ["هەنگوینی", "#f59e0b"], ["زێڕی", "#c9a227"], ["برۆنزی", "#b45309"], ["قاوەیی تۆخ", "#6b4423"], ["زەیتوونی", "#6b7a1f"], ["سەوزی تۆخ", "#166534"], ["زمروود", "#059669"], ["نەعنایی", "#34d399"], ["شینی مەیلەو سەوز", "#0f766e"], ["زیوی", "#aab4c2"], ["ڕەساسی", "#6b7280"], ["پۆڵایی", "#475a75"]
  ]);
  const css = document.createElement("style");
  // glass: see-through and shiny on top, the same colour getting deeper towards the bottom
  const deep = (c, f) => "#" + [1, 3, 5].map((k) => Math.round(parseInt(c.slice(k, k + 2), 16) * f).toString(16).padStart(2, "0")).join("");
  const look = (c) => "linear-gradient(180deg,#ffffff2e,#ffffff00 30%),linear-gradient(180deg," +
    c + "73," + deep(c, 0.75) + "cc 55%," + deep(c, 0.45) + "f2)";
  const toBlack = (c) => "linear-gradient(180deg,#ffffff2e,#ffffff00 30%),linear-gradient(180deg," +
    c + "99," + deep(c, 0.55) + "d9 45%,#000000f2 90%)";
  css.textContent = LIST.map(([, c], i) => X + '[data-gl="' + i + '"]{background:' + (i < BARS.length ? look(c) : toBlack(c)) +
    "!important;border:2px solid " + (c === "#000000" ? "#ffffff59" : c) + "!important}").join("");
  const apply = () => {
    const e = $("info");
    if (S.gl >= 0) e.dataset.gl = S.gl; else delete e.dataset.gl;
  };
  const pick = (i) => () => { S.gl = i; save(); apply(); go("info"); };
  const icon = (a, b) => '<i style="display:block;width:64px;height:24px;border-radius:7px;background:' + a + ";border:3px solid " + b + '"></i>';
  const menu = () => head("ستایلی شریتی کەناڵ") +
    item(icon("#94a3b855", "#ffffff"), "بنەڕەت (شووشەیی)", S.gl >= 0 ? "" : "✓", pick(-1)) +
    LIST.map(([name, c], i) => item(icon("linear-gradient(180deg," + c + "," + (i < BARS.length ? deep(c, 0.45) : "#000 85%") + ")", c === "#000000" ? "#ffffff59" : c), name, S.gl === i ? "✓" : "", pick(i))).join("") +
    item("↩", "گەڕانەوە", "", () => back());
  const run = () => {
    document.head.appendChild(css);
    views.bars = views.bgs = views.bgstyle = menu;
    apply();
    const d0 = draw;
    draw = function () { const r = d0.apply(this, arguments); apply(); return r; };
  };
  if (document.readyState === "complete") run(); else addEventListener("load", run);
})();
;

// 10.18: tuning بێ ڕەنگی مۆر، لە ناوەڕاستی شاشە
(() => {
  const T = "#tv".repeat(20) + " #tune";
  const c = document.createElement("style");
  c.textContent = T + "{background:#000!important;justify-content:center!important;padding:0 0 60px!important}" +
    T + "::before," + T + "::after," + T + " .w::before," + T + " .w::after{display:none!important;content:none!important;background:none!important}" +
    T + " .w," + T + " .w img{box-shadow:none!important;filter:none!important}";
  const keep = () => { if (document.body && document.body.lastElementChild !== c) document.body.appendChild(c); };
  keep();
  setInterval(keep, 1000);
})();
;
// 10.19: گۆڕینی کەناڵ (▲ ▼ و CH+ CH-) تەنها لە ناو هەمان پۆل دەمێنێتەوە
(() => {
  const install = () => {
    zap = function (d) {
      const cat = (ch[cur] || {}).c;
      let n = cur;
      do { n = (n + d + ch.length) % ch.length; } while ((ch[n].c !== cat || vod(ch[n]) || hid(ch[n])) && n != cur);
      if (n == cur) return;
      const fast = Date.now() - zlast < 400;
      zlast = Date.now();
      clearTimeout(zt);
      if (!fast || isLocked(ch[n])) return play(n);
      keepSurface = nativeUrl(ch[n].url);
      stop();
      keepSurface = false;
      prev = cur;
      cur = n;
      go("info");
      zt = setTimeout(() => play(cur), 300);
    };
    addEventListener("keydown", (e) => {
      if ((e.key !== "ChannelUp" && e.key !== "ChannelDown") || out) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      zap(e.key === "ChannelUp" ? 1 : -1);
    }, true);
  };
  if (document.readyState === "complete") install(); else addEventListener("load", install);
})();
;
// 10.20: ٩ کەناڵ لە لیستدا دەردەکەون لەبری ٦
(() => {
  const L = "#tv".repeat(20) + " #list.ls90 .items .it";
  const c = document.createElement("style");
  c.textContent = L + "{height:calc(11.111% - 3px)!important;min-height:0!important;flex:0 0 calc(11.111% - 3px)!important;margin-top:0!important;margin-bottom:3px!important;padding-top:0!important;padding-bottom:0!important;box-sizing:border-box!important;border-radius:16px!important}" +
    L + " .chl{height:28px!important;flex-basis:48px!important;align-self:center!important;position:relative!important;top:0!important;margin-top:0!important;margin-bottom:0!important}" + L + " .chl img{height:100%!important;max-height:28px!important;width:100%!important;object-fit:contain!important}";
  const add = () => document.body.appendChild(c);
  if (document.readyState === "complete") add(); else addEventListener("load", add);
})();
;
// 10.21: لە «هەموو کەناڵەکان» ژمارەکان بەدوای یەکدا دەچن (١ تا کۆتا)، لە هەر پۆلێکەوە ناگەڕێنەوە ١
(() => {
  const install = () => {
    const d0 = draw;
    draw = function () {
      const r = d0.apply(this, arguments);
      const q = $("q");
      if (view === "list" && String(cats[cat]).includes("هەموو") && !(q && q.value))
        document.querySelectorAll("#list .items .it[data-i]").forEach((it) => {
          const n = it.querySelector(":scope > span:first-child");
          if (n) n.textContent = +it.dataset.i + 1;
        });
      return r;
    };
    draw();
  };
  if (document.readyState === "complete") install(); else addEventListener("load", install);
})();
;
// 10.23: خشتەی Edit (جوڵاندن، دڵخواز، قوفڵ...) هەمان ڕەنگی لیستی کەناڵەکان وەردەگرێت
(() => {
  const install = () => {
    const css = document.createElement("style");
    const D = "#dlg#dlg#dlg#dlg";
    css.textContent =
      D + " .dl-box{background:var(--dl-bg)!important;border-color:var(--dl-line)!important;border-radius:var(--dl-rad)!important}" +
      D + " .dl-head{background:transparent!important}" +
      D + " .dl-row:not(.on):not(.foc):not(.vsel){background:var(--dl-row)!important;border:1px solid var(--dl-rowline)!important;color:#fff!important}";
    document.head.appendChild(css);
    const painted = (s) => s.backgroundImage !== "none" || !/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor);
    const root = document.documentElement.style;
    // ڕەنگەکان ڕاستەوخۆ لە لیستی کەناڵەکان دەخوێنرێنەوە، بۆیە لەگەڵ هەموو ڕووکارێک دەگۆڕێن
    const learn = () => {
      const l = $("list");
      if (view !== "list" || !l) return;
      const panel = [l, ...l.children].find((e) => painted(getComputedStyle(e)));
      const row = l.querySelector(".items .it:not(.on):not(.now)");
      if (panel) {
        const s = getComputedStyle(panel);
        root.setProperty("--dl-bg", s.background);
        root.setProperty("--dl-line", s.borderTopColor);
        root.setProperty("--dl-rad", s.borderTopLeftRadius);
      }
      if (row) {
        const s = getComputedStyle(row);
        root.setProperty("--dl-row", s.background);
        root.setProperty("--dl-rowline", s.borderTopColor);
      }
    };
    const dlg = $("dlg");
    const paint = () => {
      if (!dlg || !/Move Mode|Reset Order|دەستکاری کەناڵ/.test(dlg.textContent)) {
        if (dlg) dlg.querySelectorAll(".dl-box,.dl-head,.dl-row").forEach((e) => e.classList.remove("dl-box", "dl-head", "dl-row"));
        return;
      }
      [dlg, ...dlg.querySelectorAll("*")].forEach((e) => {
        if (/dl-(box|head|row)/.test(e.className) || e.matches(".on,.foc,.vsel") || !painted(getComputedStyle(e))) return;
        if (e.matches(".it,button,[data-i]")) e.classList.add("dl-row");
        else if (e.offsetHeight > 160 && e.offsetWidth < innerWidth * 0.9) e.classList.add("dl-box");
        else if (e.offsetHeight > 8 && e.offsetHeight <= 160) e.classList.add("dl-head");
      });
    };
    const d0 = draw;
    draw = function () { const r = d0.apply(this, arguments); learn(); paint(); return r; };
    if (dlg) new MutationObserver(paint).observe(dlg, { childList: true, subtree: true });
    draw();
  };
  if (document.readyState === "complete") install(); else addEventListener("load", install);
})();
;
// 10.24: ٨ کەناڵ، هێڵی S و Q ی درێژ، ڕۆژ و بەروار و ساڵ لە جێی بانگی بەیانی
(() => {
  const install = () => {
    const T = "#tv".repeat(25), R = T + " #list.ls90 .items .it", css = document.createElement("style");
    css.textContent =
      R + "{height:calc(12.5% - 3px)!important;flex:0 0 calc(12.5% - 3px)!important;min-height:0!important}" +
      T + " .d5r i{flex:1!important;height:14px!important;border:0!important;border-radius:14px!important;background:#ffffff44!important;-webkit-mask:none!important;mask:none!important;overflow:hidden!important}" +
      T + " .d5r u{display:block!important;height:100%!important;border-radius:14px!important;-webkit-mask:none!important;mask:none!important;box-shadow:none!important}" +
      T + " .d5r:first-of-type u{background:#ffe033!important}" +
      T + " .d5r:last-of-type u{background:#4ade80!important}" +
      ".ddate{display:block;direction:rtl;text-align:center;color:#ffe033;font:700 14px Vazirmatn,sans-serif;white-space:nowrap}.ddate span{margin:0 4px}";
    document.body.appendChild(css);
    const days = ["یەکشەممە", "دووشەممە", "سێشەممە", "چوارشەممە", "پێنجشەممە", "هەینی", "شەممە"];
    const bang = /(بەیانی|خۆرهەڵات|نیوەڕۆ|عەسر|ئێوارە|مەغریب|شێوان|خەوتنان|عیشا)/;
    const hit = (e) => bang.test(e.textContent) && /\d{1,2}:\d{2}/.test(e.textContent);
    const fix = () => {
      const tv = $("tv");
      if (!tv) return;
      const d = new Date();
      const html = '<span class="ddate"><span>' + days[d.getDay()] + '</span><span dir="ltr">' + d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear() + "</span></span>";
      tv.querySelectorAll("*").forEach((e) => {
        if (!e.closest("#dlg,.items") && hit(e) && ![...e.children].some(hit)) e.innerHTML = html;
      });
    };
    new MutationObserver(fix).observe($("tv"), { childList: true, characterData: true, subtree: true });
    fix();
  };
  if (document.readyState === "complete") install(); else addEventListener("load", install);
})();

;
// 10.25: S و Q درێژتر (پانی تەواو)؛ لە Edit دا OK لەسەر کەناڵ خشتەی هەڵبژاردن دەکاتەوە
(() => {
  const install = () => {
    const T = "#tv".repeat(26), css = document.createElement("style");
    css.textContent =
      T + " .d5f{flex-direction:column!important;gap:2px!important;align-items:stretch!important}" +
      T + " .d5b{width:100%!important;flex:none!important}" +
      T + " .d5r{margin:3px 0!important}" +
      T + " .d5t{border:0!important;padding:0!important;display:flex!important;justify-content:center;align-items:center;gap:14px}" +
      T + " .d5t b{font-size:20px!important;display:inline!important}" +
      T + " .d5t small{display:inline!important}" +
      "#emenu{position:absolute;z-index:100000;top:50%;left:50%;transform:translate(-50%,-50%);width:360px;max-width:90vw;padding:14px;direction:rtl;color:#fff;background:var(--dl-bg,#1b2544);border:2px solid var(--dl-line,#ffffff66);border-radius:22px}" +
      "#emenu h3{margin:0 0 10px;text-align:center;font-size:18px;color:#ffe033}" +
      "#emenu div{padding:10px 14px;margin-top:6px;border-radius:14px;background:var(--dl-row,#ffffff18);border:1px solid var(--dl-rowline,#ffffff44);font-size:17px}" +
      "#emenu div.on{background:#ffe445;color:#111}";
    document.body.appendChild(css);
    let box = null, at = 0, items = [];
    const k0 = key;
    const close = () => { if (box) box.remove(); box = null; };
    const paint = () => box.querySelectorAll("div").forEach((e, i) => e.classList.toggle("on", i === at));
    const open = (c) => {
      const fav = () => S.fav.includes(c.n);
      items = [
        ["⇅  جوڵاندن", () => {
          const b = document.querySelector("#list .cbar button");
          if (b) b.classList.add("foc");
          k0("OK");
          if (b) b.classList.remove("foc");
        }],
        [fav() ? "★  لابردن لە دڵخوازەکان" : "★  زیادکردن بۆ دڵخوازەکان", () => {
          if (fav()) S.fav.splice(S.fav.indexOf(c.n), 1); else S.fav.push(c.n);
          save(); draw();
        }],
        ["✔  تەواو (دەرچوون لە Edit)", () => k0("Y")],
      ];
      at = 0;
      box = document.createElement("section");
      box.id = "emenu";
      const h = document.createElement("h3");
      h.textContent = c.name;
      box.append(h);
      items.forEach((it) => { const d = document.createElement("div"); d.textContent = it[0]; box.append(d); });
      $("tv").append(box);
      paint();
    };
    key = function (k) {
      if (box && view !== "list") close();
      if (box) {
        if (k === "Up" || k === "Down") { at = (at + (k === "Up" ? -1 : 1) + items.length) % items.length; paint(); }
        else if (k === "OK") { const run = items[at][1]; close(); run(); }
        else if (k === "Back") close();
        return;
      }
      if (k === "OK" && view === "list" && document.querySelector('#list .cbar [data-key="Up"]') &&
          !document.querySelector("#list .items .it.mv, #list .cbar .foc")) {
        const c = shown()[sel];
        if (c) return open(c);
      }
      return k0.apply(this, arguments);
    };
  };
  if (document.readyState === "complete") install(); else addEventListener("load", install);
})();

;
// 10.26: شێوازی نوێی TUNING و No Signal بە لۆگۆی خۆمان
(() => {
  const install = () => {
    const T = "#tv".repeat(30) + " #tune", css = document.createElement("style");
    css.textContent =
      T + "{background:radial-gradient(circle at 50% 45%,#3a2478,#16103c 45%,#0a0822 80%)!important}" +
      T + " .w{width:120px!important;height:120px!important}" +
      T + " .g{background:conic-gradient(#ff2fa8,#c23dff,#ffffff,#38bdf8,#ffffff55,#ff2fa8)!important;filter:drop-shadow(0 0 10px #c23dff) drop-shadow(0 0 22px #ff2fa877)!important}" +
      T + " .w img{width:68px!important;height:68px!important;border-radius:16px}" +
      "#nosig{position:absolute;inset:0;z-index:4;display:none;place-items:center;direction:rtl;color:#fff;font-family:Vazirmatn,sans-serif;background:radial-gradient(circle,#2a1f8f,#0b0830 75%)}" +
      "#nosig .card{width:min(620px,82vw);padding:26px 24px;text-align:center;border-radius:26px;background:linear-gradient(100deg,#c84be0,#2f6bf0 50%,#4f9df5);box-shadow:0 14px 34px #ff2fd088}" +
      "#nosig img,#nosig .dl{width:72px;height:72px;border-radius:18px;object-fit:contain;margin:auto;display:block;font:800 44px/72px sans-serif;background:#ffffff33}" +
      "#nosig h1{margin:10px 0 6px;font:800 40px sans-serif;direction:ltr}#nosig p{margin:0 0 14px;font-size:17px}" +
      "#nosig .chip{display:inline-block;padding:7px 18px;border-radius:14px;background:#1b4fd0;font-size:15px}";
    document.body.appendChild(css);
    const box = document.createElement("div");
    box.id = "nosig";
    $("tv").appendChild(box);
    const WAIT = 4, RETRY = 16;
    let url = "", since = Date.now(), tried = Date.now();
    const playing = () => {
      let h = 0;
      try { h = videoSize()[1]; } catch (e) {}
      const v = $("vid");
      return h > 0 || !!String(vsize) || !!(v && !v.paused && v.readyState > 2);
    };
    setInterval(() => {
      const c = ch[cur], now = Date.now();
      if (!c || !c.url) { box.style.display = "none"; return; }
      if (c.url !== url) { url = c.url; since = tried = now; box.style.display = "none"; }
      if ((view !== "full" && view !== "info") || vod(c) || /radio|ڕادیۆ/i.test(c.name + " " + c.c) || playing()) {
        since = tried = now;
        box.style.display = "none";
        return;
      }
      if (now - since < WAIT * 1000) return;
      let left = RETRY - Math.floor((now - tried) / 1000);
      if (left <= 0) { tried = now; left = RETRY; play(cur); }
      if (box.style.display === "none") {
        const im = document.querySelector("#brand img, .logo img, #splash img");
        box.innerHTML = '<div class="card">' + (im ? '<img src="' + esc(im.src) + '">' : '<b class="dl">D</b>') +
          '<h1>No Signal</h1><p>بینەری بەڕێز ئەم کەناڵە لە ئێستادا کار ناکات، ئێمە سەرقاڵی چاککردنەوەین</p><div class="chip"></div></div>';
        box.style.display = "grid";
      }
      box.querySelector(".chip").textContent = String(c.n).padStart(3, "0") + "  " + c.name + "  •  ⟳ هەوڵدانەوە لە " + left + " چرکە";
    }, 500);
  };
  if (document.readyState === "complete") install(); else addEventListener("load", install);
})();
