//v:2.3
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
