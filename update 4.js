//v:2.4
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
      if(last[1]-log[n-9][1]<20000)q*=.2;            // ٨ چرکە داتا نەهاتووە
      else if(usual>0)q*=Math.min(1,Math.max(.3,now/(usual*.8)));
    }
    q-=15*errs.filter(e=>Date.now()-e<60000).length;
    return Math.max(1,Math.round(q));
  };
},0);
