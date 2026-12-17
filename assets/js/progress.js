/* ===== سجل التقدم — بنية واحدة (v2) تقراها كل الصفحات =====
   progressV2 = {
     v:2,
     lectures: { "math:07": { opened:ts, check:true, best:87, last:70, attempts:2 } },
     lastOpened: "math:07",
     bookmarks: ["math:07"],
     weak: [ { s:"math", l:"07", q:"…", correct:"…", page:"ص. 3", ts:123 } ]
   }
   الإتقان = check === true && best >= 80

   ملاحظة مهمة: قراءة السجل المحفوظ متسامحة (بتتجاهل أي جزء تالف عشان الصفحة تفتح)،
   لكن الاستيراد صارم: أي حقل أو عنصر غير صالح بيرفض الملف كله.
*/
(function(){
  const KEY='progressV2';
  /* بيستخدم store من app.js لو موجود، وإلا بيشتغل لوحده على localStorage */
  const st=(typeof store!=='undefined'&&store)?store:{
    get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},
    set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  };
  const MASTERY_MIN=80;
  const LIMITS={lectures:2000,bookmarks:200,weak:200,q:400,correct:200,page:40,attempts:10000,note:300,exportedAt:40};
  const empty=()=>({v:2,lectures:{},lastOpened:null,bookmarks:[],weak:[]});

  const isObj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
  const isNum=v=>typeof v==='number'&&isFinite(v);
  const isInt=v=>isNum(v)&&Math.floor(v)===v;
  const isTs=v=>isInt(v)&&v>1e12&&v<1e14;
  const isPct=v=>isInt(v)&&v>=0&&v<=100;
  const isStr=(v,max)=>typeof v==='string'&&v.length<=max;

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

  /* ---------- تحقق صارم (للاستيراد) ---------- */
  const ERR=(msg)=>({msg});

  function checkKeys(obj,allowed,where,errs){
    Object.keys(obj).forEach(k=>{
      if(allowed.indexOf(k)<0) errs.push(ERR(where+': حقل غير معروف «'+k+'»'));
    });
  }
  function strictEntry(key,raw,errs){
    if(!isObj(raw)){errs.push(ERR('سجل المحاضرة '+key+' لازم يكون كائن.'));return null}
    checkKeys(raw,['opened','check','best','last','attempts'],'سجل '+key,errs);
    const out={};
    if('opened' in raw){ if(isTs(raw.opened)) out.opened=raw.opened; else errs.push(ERR('سجل '+key+': opened لازم يكون وقت صالح.')) }
    if('check' in raw){ if(typeof raw.check==='boolean') out.check=raw.check; else errs.push(ERR('سجل '+key+': check لازم يكون true أو false.')) }
    if('best' in raw){ if(isPct(raw.best)) out.best=raw.best; else errs.push(ERR('سجل '+key+': best لازم يكون رقم صحيح من 0 لـ 100.')) }
    if('last' in raw){ if(isPct(raw.last)) out.last=raw.last; else errs.push(ERR('سجل '+key+': last لازم يكون رقم صحيح من 0 لـ 100.')) }
    if('attempts' in raw){ if(isInt(raw.attempts)&&raw.attempts>=0&&raw.attempts<=LIMITS.attempts) out.attempts=raw.attempts;
      else errs.push(ERR('سجل '+key+': attempts لازم يكون رقم صحيح من 0 لـ '+LIMITS.attempts+'.')) }
    return out;
  }
  function strictWeak(list,errs){
    if(!Array.isArray(list)){errs.push(ERR('weak لازم تكون قائمة.'));return []}
    if(list.length>LIMITS.weak){errs.push(ERR('weak فيها أكتر من '+LIMITS.weak+' عنصر.'));return []}
    return list.map((w,i)=>{
      const at='weak['+i+']';
      if(!isObj(w)){errs.push(ERR(at+' لازم يكون كائن.'));return null}
      checkKeys(w,['s','l','q','correct','page','ts'],at,errs);
      if(typeof w.s!=='string'||!subjectById(w.s)) errs.push(ERR(at+': المادة «'+String(w.s)+'» مش موجودة في الموقع.'));
      if(typeof w.l!=='string'||!lectureExists(String(w.s),w.l)) errs.push(ERR(at+': المحاضرة «'+String(w.l)+'» مش موجودة في المادة.'));
      if(typeof w.q!=='string'||!w.q.trim()) errs.push(ERR(at+': نص السؤال q مطلوب.'));
      else if(w.q.length>LIMITS.q) errs.push(ERR(at+': نص السؤال أطول من '+LIMITS.q+' حرف.'));
      if('correct' in w && !isStr(w.correct,LIMITS.correct)) errs.push(ERR(at+': correct لازم يكون نص قصير.'));
      if('page' in w && !isStr(w.page,LIMITS.page)) errs.push(ERR(at+': page لازم يكون نص قصير.'));
      if('ts' in w && !isTs(w.ts)) errs.push(ERR(at+': ts لازم يكون وقت صالح.'));
      return {s:w.s,l:w.l,q:w.q,correct:w.correct||'',page:w.page||'',ts:isTs(w.ts)?w.ts:null};
    }).filter(Boolean);
  }

  function parseV2(d,errs){
    checkKeys(d,['app','v','exported_at','note','lectures','lastOpened','bookmarks','weak'],'الملف',errs);
    if(d.app!=='mnasat-elde3a') errs.push(ERR('app لازم تكون «mnasat-elde3a».'));
    if(d.v!==2) errs.push(ERR('v لازم تكون 2.'));
    if('exported_at' in d && !isStr(d.exported_at,LIMITS.exportedAt)) errs.push(ERR('exported_at لازم يكون نص قصير.'));
    if('note' in d && !isStr(d.note,LIMITS.note)) errs.push(ERR('note لازم يكون نص قصير.'));
    if(!isObj(d.lectures)){errs.push(ERR('lectures مطلوبة ولازم تكون كائن.'));return null}
    const keys=Object.keys(d.lectures);
    if(keys.length>LIMITS.lectures){errs.push(ERR('lectures فيها أكتر من '+LIMITS.lectures+' سجل.'));return null}
    const p=empty();
    keys.forEach(k=>{
      if(!validKey(k)){errs.push(ERR('lectures: مفتاح «'+k+'» مش مادة/محاضرة موجودة في الموقع.'));return}
      const e=strictEntry(k,d.lectures[k],errs);
      if(e) p.lectures[k]=e;
    });
    if('lastOpened' in d && d.lastOpened!==null){
      if(validKey(d.lastOpened)) p.lastOpened=d.lastOpened;
      else errs.push(ERR('lastOpened لازم تكون محاضرة موجودة أو null.'));
    }
    if('bookmarks' in d){
      if(!Array.isArray(d.bookmarks)) errs.push(ERR('bookmarks لازم تكون قائمة.'));
      else if(d.bookmarks.length>LIMITS.bookmarks) errs.push(ERR('bookmarks فيها أكتر من '+LIMITS.bookmarks+' عنصر.'));
      else d.bookmarks.forEach((b,i)=>{
        if(!validKey(b)) errs.push(ERR('bookmarks['+i+']: «'+String(b)+'» مش محاضرة موجودة.'));
        else if(p.bookmarks.indexOf(b)<0) p.bookmarks.push(b);
      });
    }
    if('weak' in d) p.weak=strictWeak(d.weak,errs);
    return p;
  }

  /* الصيغة القديمة: {read:{sid:{lid:ts}}, check:{sid:{lid:1}}, best:{"sid:lid":pct}, weak:[...]} */
  function parseLegacy(d,errs){
    checkKeys(d,['app','v','exported_at','note','read','check','best','weak'],'الملف القديم',errs);
    if(!isObj(d.read)&&!isObj(d.check)&&!isObj(d.best)){errs.push(ERR('الملف القديم لازم يكون فيه read أو check أو best.'));return null}
    const p=empty();
    const touch=k=>{p.lectures[k]=p.lectures[k]||{};return p.lectures[k]};
    if('read' in d){
      if(!isObj(d.read)) errs.push(ERR('read لازم تكون كائن.'));
      else Object.keys(d.read).forEach(sid=>{
        if(!subjectById(sid)){errs.push(ERR('read: المادة «'+sid+'» مش موجودة.'));return}
        const row=d.read[sid];
        if(!isObj(row)){errs.push(ERR('read["'+sid+'"] لازم تكون كائن.'));return}
        Object.keys(row).forEach(lid=>{
          const k=sid+':'+lid;
          if(!lectureExists(sid,lid)){errs.push(ERR('read: المحاضرة «'+k+'» مش موجودة.'));return}
          if(!isTs(row[lid])){errs.push(ERR('read["'+sid+'"]["'+lid+'"] لازم تكون وقت صالح.'));return}
          touch(k).opened=row[lid];
        });
      });
    }
    if('check' in d){
      if(!isObj(d.check)) errs.push(ERR('check لازم تكون كائن.'));
      else Object.keys(d.check).forEach(sid=>{
        if(!subjectById(sid)){errs.push(ERR('check: المادة «'+sid+'» مش موجودة.'));return}
        const row=d.check[sid];
        if(!isObj(row)){errs.push(ERR('check["'+sid+'"] لازم تكون كائن.'));return}
        Object.keys(row).forEach(lid=>{
          const k=sid+':'+lid;
          if(!lectureExists(sid,lid)){errs.push(ERR('check: المحاضرة «'+k+'» مش موجودة.'));return}
          const v=row[lid];
          if(v!==true&&v!==1){errs.push(ERR('check["'+sid+'"]["'+lid+'"] لازم تكون true أو 1.'));return}
          touch(k).check=true;
        });
      });
    }
    if('best' in d){
      if(!isObj(d.best)) errs.push(ERR('best لازم تكون كائن.'));
      else Object.keys(d.best).forEach(k=>{
        if(!validKey(k)){errs.push(ERR('best: المفتاح «'+k+'» مش محاضرة موجودة.'));return}
        if(!isPct(d.best[k])){errs.push(ERR('best["'+k+'"] لازم تكون رقم صحيح من 0 لـ 100.'));return}
        touch(k).best=d.best[k];
      });
    }
    if('weak' in d) p.weak=strictWeak(d.weak,errs);
    return p;
  }

  /* ---------- قراءة متسامحة للسجل المحفوظ ---------- */
  function sanitizeEntryLoose(raw){
    if(!isObj(raw)) return null;
    const out={};
    if(isTs(raw.opened)) out.opened=raw.opened;
    if(raw.check===true) out.check=true;
    if(isPct(raw.best)) out.best=raw.best;
    if(isPct(raw.last)) out.last=raw.last;
    if(isInt(raw.attempts)&&raw.attempts>=0) out.attempts=raw.attempts;
    return Object.keys(out).length?out:null;
  }
  function sanitizeWeakLoose(list){
    if(!Array.isArray(list)) return [];
    const out=[];
    for(const w of list){
      if(!isObj(w)) continue;
      if(!lectureExists(String(w.s||''),String(w.l||''))) continue;
      const q=typeof w.q==='string'?w.q.slice(0,LIMITS.q):'';
      if(!q) continue;
      out.push({s:String(w.s),l:String(w.l),q:q,
        correct:(typeof w.correct==='string'?w.correct.slice(0,LIMITS.correct):''),
        page:(typeof w.page==='string'?w.page.slice(0,LIMITS.page):''),
        ts:isTs(w.ts)?w.ts:Date.now()});
      if(out.length>=LIMITS.weak) break;
    }
    return out;
  }

  function migrateLegacyLocal(){
    const p=empty();
    const read=st.get('read',{})||{}, check=st.get('check',{})||{}, best=st.get('best',{})||{};
    const touch=(sid,lid,fn)=>{const k=sid+':'+lid;if(!validKey(k))return;p.lectures[k]=p.lectures[k]||{};fn(p.lectures[k])};
    if(isObj(read)) Object.keys(read).forEach(sid=>{
      const row=read[sid]; if(!isObj(row)) return;
      Object.keys(row).forEach(lid=>touch(sid,lid,e=>{e.opened=isTs(row[lid])?row[lid]:Date.now()}));
    });
    if(isObj(check)) Object.keys(check).forEach(sid=>{
      const row=check[sid]; if(!isObj(row)) return;
      Object.keys(row).forEach(lid=>{if(row[lid])touch(sid,lid,e=>{e.check=true})});
    });
    if(isObj(best)) Object.keys(best).forEach(k=>{
      if(validKey(k)&&isPct(best[k])){p.lectures[k]=p.lectures[k]||{};p.lectures[k].best=best[k]}
    });
    p.weak=sanitizeWeakLoose(st.get('weak',[])||[]);
    return p;
  }

  function load(){
    const raw=st.get(KEY,null);
    if(isObj(raw)&&raw.v===2){
      const p=empty();
      if(isObj(raw.lectures)){
        Object.keys(raw.lectures).slice(0,LIMITS.lectures).forEach(k=>{
          if(!validKey(k)) return;
          const e=sanitizeEntryLoose(raw.lectures[k]);
          if(e) p.lectures[k]=e;
        });
      }
      if(validKey(raw.lastOpened)) p.lastOpened=raw.lastOpened;
      if(Array.isArray(raw.bookmarks)) p.bookmarks=raw.bookmarks.filter(validKey).slice(0,LIMITS.bookmarks);
      p.weak=sanitizeWeakLoose(raw.weak);
      return p;
    }
    const m=migrateLegacyLocal();
    st.set(KEY,m);
    return m;
  }
  function save(p){st.set(KEY,p);return p}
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
        p.weak.push({s:item.s,l:item.l,q:String(item.q).slice(0,LIMITS.q),
          correct:String(item.correct||'').slice(0,LIMITS.correct),page:String(item.page||'').slice(0,LIMITS.page),ts:Date.now()});
        if(p.weak.length>LIMITS.weak) p.weak.shift();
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
    /* استيراد صارم وذرّي: تحقق كامل في الذاكرة، ومفيش أي كتابة هنا */
    importData(text){
      let d;
      try{d=JSON.parse(text)}catch(e){return {ok:false,error:'الملف مش JSON صالح.',details:[]}}
      if(!isObj(d)) return {ok:false,error:'الملف مش ملف تقدم (لازم يكون كائن JSON).',details:[]};
      const errs=[];
      let data=null, converted=false;
      if('v' in d && d.v!==2) return {ok:false,error:'إصدار الملف غير معروف: v='+String(d.v),details:[]};
      if(d.v===2){
        data=parseV2(d,errs);
      }else if('read' in d||'check' in d||'best' in d){
        data=parseLegacy(d,errs);
        converted=true;
      }else{
        return {ok:false,error:'الملف مش ملف تقدم: مفيش v=2 ولا حقول الصيغة القديمة.',details:[]};
      }
      if(errs.length||!data){
        const shown=errs.slice(0,6).map(e=>e.msg);
        return {ok:false,error:'الملف اترفض بالكامل — فيه '+errs.length+' مشكلة.',details:shown,
          converted:converted, current:'unchanged'};
      }
      return {ok:true,data:data,converted:converted,
        summary:{lectures:Object.keys(data.lectures).length,bookmarks:data.bookmarks.length,weak:data.weak.length}};
    },
    applyImport(p){save(p);return p}
  };

  window.PROG=api;
  window.MASTERY_MIN=MASTERY_MIN;
})();
