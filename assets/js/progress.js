/* ===== سجل التقدم — بنية واحدة (v2) تقراها كل الصفحات =====
   progressV2 = {
     v:2,
     lectures: { "math:07": { opened:ts, check:true, best:87, last:70, attempts:2 } },
     lastOpened: "math:07",
     bookmarks: ["math:07"],
     weak: [ { s:"math", l:"07", q:"…", correct:"…", page:"ص. 3", ts:123 } ]
   }
   الإتقان = check === true && best >= 80
*/
(function(){
  const KEY='progressV2';
  const MASTERY_MIN=80;
  const empty=()=>({v:2,lectures:{},lastOpened:null,bookmarks:[],weak:[]});

  function subjectById(id){return (typeof SUBJECTS!=='undefined')?SUBJECTS.find(s=>s.id===id):null}
  function lectureExists(sid,lid){
    const s=subjectById(sid); if(!s) return false;
    return !!s.lectures.find(l=>l.n===lid);
  }
  function validKey(k){
    if(typeof k!=='string'||k.indexOf(':')<0) return false;
    const p=k.split(':'); if(p.length!==2) return false;
    return lectureExists(p[0],p[1]);
  }
  const isNum=v=>typeof v==='number'&&isFinite(v)&&v>=0&&v<=100;
  const isTs=v=>typeof v==='number'&&isFinite(v)&&v>1e12&&v<1e14;

  function sanitizeEntry(raw){
    if(!raw||typeof raw!=='object'||Array.isArray(raw)) return null;
    const out={};
    if(isTs(raw.opened)) out.opened=raw.opened;
    if(raw.check===true) out.check=true;
    if(isNum(raw.best)) out.best=Math.round(raw.best);
    if(isNum(raw.last)) out.last=Math.round(raw.last);
    if(typeof raw.attempts==='number'&&raw.attempts>=0&&raw.attempts<10000) out.attempts=Math.round(raw.attempts);
    return Object.keys(out).length?out:null;
  }
  function sanitizeWeak(list){
    if(!Array.isArray(list)) return [];
    const out=[];
    for(const w of list){
      if(!w||typeof w!=='object') continue;
      if(!lectureExists(String(w.s||''),String(w.l||''))) continue;
      const q=typeof w.q==='string'?w.q.slice(0,400):'';
      if(!q) continue;
      out.push({s:String(w.s),l:String(w.l),q:q,
        correct:(typeof w.correct==='string'?w.correct.slice(0,200):''),
        page:(typeof w.page==='string'?w.page.slice(0,40):''),
        ts:isTs(w.ts)?w.ts:Date.now()});
      if(out.length>=200) break;
    }
    return out;
  }

  /* يحوّل أي شكل قديم (read/check/best) لبنية v2 */
  function migrateLegacy(){
    const p=empty();
    const read=store.get('read',{})||{}, check=store.get('check',{})||{}, best=store.get('best',{})||{};
    const touch=(sid,lid,fn)=>{const k=sid+':'+lid;if(!validKey(k))return;p.lectures[k]=p.lectures[k]||{};fn(p.lectures[k])};
    if(read&&typeof read==='object') Object.keys(read).forEach(sid=>{
      const row=read[sid]; if(!row||typeof row!=='object') return;
      Object.keys(row).forEach(lid=>touch(sid,lid,e=>{e.opened=isTs(row[lid])?row[lid]:Date.now()}));
    });
    if(check&&typeof check==='object') Object.keys(check).forEach(sid=>{
      const row=check[sid]; if(!row||typeof row!=='object') return;
      Object.keys(row).forEach(lid=>{if(row[lid])touch(sid,lid,e=>{e.check=true})});
    });
    if(best&&typeof best==='object') Object.keys(best).forEach(k=>{
      if(validKey(k)&&isNum(best[k])){p.lectures[k]=p.lectures[k]||{};p.lectures[k].best=Math.round(best[k])}
    });
    p.weak=sanitizeWeak(store.get('weak',[])||[]);
    return p;
  }

  function load(){
    const raw=store.get(KEY,null);
    if(raw&&typeof raw==='object'&&raw.v===2){
      const p=empty();
      if(raw.lectures&&typeof raw.lectures==='object'){
        Object.keys(raw.lectures).slice(0,2000).forEach(k=>{
          if(!validKey(k)) return;
          const e=sanitizeEntry(raw.lectures[k]);
          if(e) p.lectures[k]=e;
        });
      }
      if(validKey(raw.lastOpened)) p.lastOpened=raw.lastOpened;
      if(Array.isArray(raw.bookmarks)) p.bookmarks=raw.bookmarks.filter(validKey).slice(0,200);
      p.weak=sanitizeWeak(raw.weak);
      return p;
    }
    const m=migrateLegacy();
    store.set(KEY,m);
    return m;
  }
  function save(p){store.set(KEY,p);return p}
  function get(key){return load().lectures[key]||{}}
  function update(key,fn){
    if(!validKey(key)) return;
    const p=load(); p.lectures[key]=p.lectures[key]||{}; fn(p.lectures[key]); save(p);
  }

  const api={
    MASTERY_MIN,
    all:load,
    get,
    isMastered(key){const e=get(key);return e.check===true&&(e.best||0)>=MASTERY_MIN},
    markOpened(key){
      update(key,e=>{if(!e.opened)e.opened=Date.now()});
      const p=load(); p.lastOpened=key; save(p);
    },
    markCheck(key){update(key,e=>{e.check=true})},
    recordQuiz(key,pct){
      update(key,e=>{
        e.last=Math.round(pct); e.attempts=(e.attempts||0)+1;
        if(e.best==null||pct>e.best) e.best=Math.round(pct);
      });
    },
    addWeak(item){
      const p=load();
      if(!p.weak.some(w=>w.q===item.q&&w.s===item.s&&w.l===item.l)){
        p.weak.push({s:item.s,l:item.l,q:String(item.q).slice(0,400),
          correct:String(item.correct||'').slice(0,200),page:String(item.page||'').slice(0,40),ts:Date.now()});
        if(p.weak.length>200) p.weak.shift();
        save(p);
      }
    },
    weak(){return load().weak},
    isBookmarked(key){return load().bookmarks.indexOf(key)>=0},
    toggleBookmark(key){
      if(!validKey(key)) return false;
      const p=load(); const i=p.bookmarks.indexOf(key);
      if(i>=0) p.bookmarks.splice(i,1); else p.bookmarks.unshift(key);
      save(p); return i<0;
    },
    bookmarks(){return load().bookmarks},
    lastOpened(){return load().lastOpened},
    stats(){
      const p=load(); const bySub={};
      (typeof SUBJECTS!=='undefined'?SUBJECTS:[]).forEach(s=>{
        const row={files:s.lectures.length,expl:0,quiz:0,opened:0,check:0,mastered:0,best:null};
        s.lectures.forEach(l=>{
          const k=s.id+':'+l.n, e=p.lectures[k]||{};
          const L=(typeof LESSONS!=='undefined')?LESSONS[k]:null;
          if(L&&L.concepts&&L.concepts.length&&!L.needs_input) row.expl++;
          if((typeof QUIZZES!=='undefined')&&(QUIZZES[s.id]||{})[l.n]) row.quiz++;
          if(e.opened) row.opened++;
          if(e.check) row.check++;
          if(e.check===true&&(e.best||0)>=MASTERY_MIN) row.mastered++;
          if(e.best!=null&&(row.best==null||e.best>row.best)) row.best=e.best;
        });
        bySub[s.id]=row;
      });
      return bySub;
    },
    clear(){
      try{localStorage.removeItem(KEY)}catch(e){}
      ['progress','read','check','weak','best'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});
    },
    exportData(){
      const p=load();
      return {app:'mnasat-elde3a',v:2,exported_at:new Date().toISOString(),
        note:'سجل تقدم محلي من منصة الدفعة — الملف بيفضل على جهازك.',
        lectures:p.lectures,lastOpened:p.lastOpened,bookmarks:p.bookmarks,weak:p.weak};
    },
    /* استيراد صارم: لو فيه أي جزء غير صالح، الملف كله بيترفض ومفيش أي حاجة بتتحفظ */
    importData(text){
      let d;
      try{d=JSON.parse(text)}catch(e){return {ok:false,error:'الملف مش JSON صالح.'}}
      if(!d||typeof d!=='object'||Array.isArray(d)) return {ok:false,error:'الملف مش ملف تقدم.'};
      if(d.app&&d.app!=='mnasat-elde3a') return {ok:false,error:'الملف ده مش من منصة الدفعة.'};
      const isLegacy=(d.v!==2)&&(d.read||d.check||d.best);
      if(!isLegacy&&d.v!==2) return {ok:false,error:'إصدار الملف غير معروف.'};
      const p=empty();
      if(isLegacy){
        const conv=migrateLegacyFrom(d);
        return {ok:true,data:conv,converted:true};
      }
      const lec=d.lectures;
      if(!lec||typeof lec!=='object'||Array.isArray(lec)) return {ok:false,error:'الملف مفيهوش سجلات محاضرات.'};
      const keys=Object.keys(lec);
      if(keys.length>2000) return {ok:false,error:'الملف فيه عدد سجلات أكبر من المسموح.'};
      for(const k of keys){
        if(!validKey(k)) return {ok:false,error:'الملف فيه محاضرة مش موجودة في الموقع: '+k};
        const e=sanitizeEntry(lec[k]);
        if(!e) return {ok:false,error:'سجل غير صالح للمحاضرة: '+k};
        p.lectures[k]=e;
      }
      if(d.lastOpened!=null&&!validKey(d.lastOpened)) return {ok:false,error:'آخر محاضرة في الملف غير معروفة.'};
      p.lastOpened=validKey(d.lastOpened)?d.lastOpened:null;
      if(d.bookmarks!=null){
        if(!Array.isArray(d.bookmarks)) return {ok:false,error:'قائمة المحفوظات غير صالحة.'};
        for(const b of d.bookmarks){if(!validKey(b)) return {ok:false,error:'محاضرة محفوظة غير معروفة: '+b}}
        p.bookmarks=d.bookmarks.slice(0,200);
      }
      if(d.weak!=null){
        if(!Array.isArray(d.weak)) return {ok:false,error:'قائمة الأخطاء غير صالحة.'};
        p.weak=sanitizeWeak(d.weak);
      }
      return {ok:true,data:p};
    },
    applyImport(p){save(p);return p}
  };

  function migrateLegacyFrom(d){
    const p=empty();
    const rd=d.read||{}, ck=d.check||{}, bs=d.best||{};
    Object.keys(rd).forEach(sid=>{const row=rd[sid];if(!row||typeof row!=='object')return;
      Object.keys(row).forEach(lid=>{const k=sid+':'+lid;if(validKey(k)){p.lectures[k]=p.lectures[k]||{};p.lectures[k].opened=Date.now()}})});
    Object.keys(ck).forEach(sid=>{const row=ck[sid];if(!row||typeof row!=='object')return;
      Object.keys(row).forEach(lid=>{const k=sid+':'+lid;if(validKey(k)&&row[lid]){p.lectures[k]=p.lectures[k]||{};p.lectures[k].check=true}})});
    Object.keys(bs).forEach(k=>{if(validKey(k)&&isNum(bs[k])){p.lectures[k]=p.lectures[k]||{};p.lectures[k].best=Math.round(bs[k])}});
    p.weak=sanitizeWeak(d.weak||[]);
    return p;
  }

  window.PROG=api;
  window.MASTERY_MIN=MASTERY_MIN;
})();
