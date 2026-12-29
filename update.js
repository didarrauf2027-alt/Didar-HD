//v:2.8
setTimeout(()=>{
  // ١. وەرگێڕانی زانیاریی فیلم بۆ کوردی
  const cache={};
  async function ku(t){
    if(cache[t])return cache[t];
    const r=JSON.parse(await net("https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ckb&dt=t&q="+encodeURIComponent(t)));
    return cache[t]=r[0].map(x=>x[0]).join("");
  }
  const english=t=>(t.match(/[A-Za-z]/g)||[]).length>t.length/2;
  async function tr(el){
    const t=el.textContent.trim();
    if(!english(t))return;
    el.textContent="…";  // ئینگلیزییەکە هەر دەرناکەوێت
    try{const k=await ku(t);el.textContent=k;el.dir="rtl"}
    catch(e){el.textContent=t}
    el.dataset.done=1;
  }
  new MutationObserver(()=>document.querySelectorAll("#mdet p, #mdet .tags em").forEach(el=>{if(!el.dataset.done)tr(el)}))
    .observe(document.body,{childList:true,subtree:true,characterData:true});

  // ٢. وەستاندنی دەنگی کەناڵ لە بەشی فیلمەکان
  let paused=null;
  const draw1=draw;
  draw=function(){
    draw1.apply(this,arguments);
    if(["movies","mcat","mcats"].includes(view)){
      if(paused===null&&ch[cur]&&!vod(ch[cur])){paused=cur;stop();if(window.Native)Native.stopPlay()}
    }else if(paused!==null){
      const p=paused;paused=null;
      if(p===cur&&["info","full","list"].includes(view))start(ch[cur]);
    }
  };
},0);

// ٣. Q ـی ڕاستەقینە: ڕوونی + وەستانی داتا + هەڵەی پەخش
setTimeout(()=>{
  if(!window.Native||!Native.rx)return;
  let log=[],errs=[],who=null;
  const base=qTarget, start1=start;
  start=function(){
    const r=start1.apply(this,arguments),f=window.__vp;
    if(f&&!f.q){window.__vp=(id,ok,w,h)=>{if(!ok&&id==gen)errs.push(Date.now());f(id,ok,w,h)};window.__vp.q=1}
    return r;
  };
  setInterval(()=>{
    const b=+Native.rx(),t=Date.now();
    if(who!==ch[cur]){who=ch[cur];log=[];errs=[]}
    if(b>=0)log.push([t,b]);
    if(log.length>61)log.shift();
  },1000);
  qTarget=function(){
    let q=base();if(!q)return 0;
    const n=log.length,rate=(a,z)=>(z[1]-a[1])/Math.max(1,z[0]-a[0]);
    if(n>15){
      const last=log[n-1],usual=rate(log[0],last),now=rate(log[n-11],last);
      if(usual<50){}                                 // تیڤی داتا ناژمێرێت: سزا مەدە
      else if(last[1]-log[n-9][1]<20000)q*=.2;            // ٨ چرکە داتا نەهاتووە
      else if(usual>0)q*=Math.min(1,Math.max(.3,now/(usual*.8)));
    }
    q-=15*errs.filter(e=>Date.now()-e<60000).length;
    return Math.max(1,Math.round(q));
  };
},0);

// ٤. دوایین کەناڵی هەر پلەیلیستێک
setTimeout(()=>{
  const key=()=>S.pl||0;
  S.lastPl=S.lastPl||{};
  let ready=false;
  const go_last=()=>{
    const i=ch.findIndex(c=>c.url==S.lastPl[key()]);
    if(S.lastPl[key()]&&i>=0&&(i!=cur||view=="off"))tune(i);
    ready=true;
  };
  const draw2=draw;
  draw=function(){
    draw2.apply(this,arguments);
    const c=ch[cur];
    if(ready&&c&&c.url&&!vod(c)&&S.lastPl[key()]!=c.url){S.lastPl[key()]=c.url;save()}
  };
  const open1=plOpen;
  plOpen=async function(id){ready=false;await open1.apply(this,arguments);go_last()};
  setTimeout(go_last,4000);
},0);

// ٥. شاشەی نوێکردنەوە: وەشانی 2.5 نیشان بدە، بەشی گەڕانەوە لاببە
setTimeout(()=>{
  const V="2.8", old=views.upd;
  views.upd=()=>{
    const t=document.createElement("div");
    t.innerHTML=old();
    const back=[...t.querySelectorAll("[data-i]")].find(b=>b.textContent.includes("گەڕانەوە بۆ وەشانی بنەڕەت"));
    if(back){back.remove();items.pop()}
    const b=t.querySelector(".card b");if(b)b.textContent=V;
    const f=t.querySelector(".foot bdi:last-child");if(f)f.textContent="DIDAR HD "+V;
    return t.innerHTML;
  };
},0);

// ٦. ژمارەی ڕوونی لەگەڵ کوالێتی، بۆ نموونە 1080 FHD
setTimeout(()=>{
  const label=()=>{
    const [w,h]=videoSize();if(!h)return "";
    return h>=2000||w>=3800?"2160 4K":h>=1000||w>=1900?"1080 FHD":h>=700||w>=1200?"720 HD":h+" SD";
  };
  const show=()=>{
    const t=label(),n=document.querySelector("#info .dname");if(!t||!n)return;
    let e=[...n.querySelectorAll("em")].find(x=>x.textContent!="♥");
    if(!e){e=document.createElement("em");n.querySelector("span").after(e)}
    if(e.textContent!=t){e.textContent=t;e.dir="ltr"}
  };
  const draw3=draw;
  draw=function(){draw3.apply(this,arguments);show()};
  setInterval(show,500);
},0);

// ٧. بۆ وەستانی کەناڵ: لەبری HLS (m3u8) سەرەتا TS تاقی بکەرەوە؛ ئەگەر نەکرایەوە بگەڕێوە
setTimeout(()=>{
  if(!window.Native)return;
  const noTs={}, start2=start;
  start=function(c,link){
    const u=c&&c.url;
    if(link||!u||noTs[u]||!/\/live\/.*\.m3u8$/i.test(u))return start2.apply(this,arguments);
    c.url=u.replace(/m3u8$/i,"ts");
    try{start2.call(this,c)}finally{c.url=u}
    const f=window.__vp,g=gen;let played=false;
    if(f)window.__vp=(id,ok,w,h)=>{
      if(id==gen&&ok)played=true;
      if(id==g&&id==gen&&!ok&&!played){noTs[u]=1;return start(c)}
      f(id,ok,w,h);
    };
  };
},0);
