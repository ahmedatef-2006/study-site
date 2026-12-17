/* ===== لوحة الإدارة — أداة تعديل محلية فقط =====
   مفيش Token، مفيش نشر مباشر، مفيش أي بيانات سرية.
   الشغل هنا بيحفظ مسودة على المتصفح، وبعدين بتنزّل data.js وترفعه بنفسك على GitHub. */
(function(){
  const DRAFT_KEY='adminDraft';
  const LEGACY=['ghToken']; // مفاتيح قديمة كانت بتخزن توكن — بنمسحها لو موجودة
  LEGACY.forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});

  let MODEL=null, dirty=false;

  const clone=o=>JSON.parse(JSON.stringify(o));
  function base(){return {SITE:clone(SITE),SUBJECTS:clone(SUBJECTS),DEADLINES:clone(DEADLINES)}}
  function load(){
    const d=store.get(DRAFT_KEY,null);
    MODEL=d&&d.SUBJECTS?d:base();
    dirty=!!d;
  }
  function saveDraft(){
    store.set(DRAFT_KEY,MODEL); dirty=true; toast('اتحفظت مسودة على المتصفح ده');
  }
  function toast(msg,kind){
    let t=document.querySelector('.toast');
    if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}
    t.textContent=msg; t.dataset.kind=kind||'ok'; t.classList.add('show');
    clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),3200);
  }

  /* ---------- تحقق ---------- */
  const DATE_RE=/^\d{4}-\d{2}-\d{2}$/;
  function validDate(s){
    if(!DATE_RE.test(s||'')) return false;
    const [y,m,d]=s.split('-').map(Number);
    const dt=new Date(Date.UTC(y,m-1,d));
    return dt.getUTCFullYear()===y&&dt.getUTCMonth()===m-1&&dt.getUTCDate()===d;
  }
  const FILE_RE=/^files\/[A-Za-z0-9._\-\/%\u0600-\u06FF]+\.(pdf|docx|pptx|csv|xlsx|png|jpg)$/i;
  function validPath(p){
    if(!FILE_RE.test(p||'')) return false;
    return !/(^|\/)\.\.(\/|$)/.test(p);
  }
  function mark(el,ok){
    if(!el) return;
    el.style.borderColor=ok?'':'var(--bad)';
    el.setAttribute('aria-invalid',ok?'false':'true');
  }

  /* ---------- بناء الصفحة ---------- */
  function draw(){
    drawLectures(); drawDeadlines(); drawStatus();
  }
  function drawStatus(){
    const el=document.getElementById('draftState'); if(!el) return;
    el.textContent=dirty?'فيه مسودة محفوظة على المتصفح ده — الموقع الحي لسه مااتغيرش.':'مفيش مسودة — البيانات المعروضة هي المنشورة حاليًا.';
  }
  function field(label,value,oninput,opts){
    const wrap=document.createElement('div'); wrap.className='field';
    const lb=document.createElement('label'); lb.textContent=label;
    const id='f'+(++field._i); lb.setAttribute('for',id);
    const inp=document.createElement('input'); inp.id=id; inp.value=value==null?'':String(value);
    if(opts&&opts.placeholder) inp.placeholder=opts.placeholder;
    if(opts&&opts.inputmode) inp.inputMode=opts.inputmode;
    inp.addEventListener('input',()=>{oninput(inp.value,inp)});
    wrap.append(lb,inp); return wrap;
  }
  field._i=0;

  function drawLectures(){
    const box=document.getElementById('lectures'); if(!box) return;
    box.textContent='';
    MODEL.SUBJECTS.forEach((s,si)=>{
      const panel=document.createElement('div'); panel.className='panel'; panel.style.marginBottom='12px';
      const h=document.createElement('h3'); h.style.color=s.accent||'var(--brand)';
      h.textContent=s.name+' ';
      const small=document.createElement('small'); small.style.color='var(--muted)'; small.textContent=s.code||'';
      h.append(small);
      const hint=document.createElement('div'); hint.className='hint'; hint.style.marginBottom='10px';
      hint.textContent=s.lectures.length+' ملف';
      panel.append(h,hint);

      s.lectures.forEach((l,li)=>{
        const row=document.createElement('div'); row.className='row'; row.style.marginBottom='8px';
        row.append(field('العنوان',l.title,v=>{MODEL.SUBJECTS[si].lectures[li].title=v;},{}));
        const pf=field('مسار الملف',l.file,(v,inp)=>{MODEL.SUBJECTS[si].lectures[li].file=v;mark(inp,validPath(v));},{placeholder:'files/subject/file.pdf'});
        mark(pf.querySelector('input'),validPath(l.file));
        row.append(pf);
        const del=document.createElement('button'); del.className='chip'; del.type='button'; del.textContent='حذف';
        del.addEventListener('click',()=>{
          if(!confirm('تحذف المحاضرة "'+l.title+'" من القائمة؟ (الملف نفسه مش هيتحذف من المستودع)')) return;
          MODEL.SUBJECTS[si].lectures.splice(li,1); drawLectures();
        });
        row.append(del);
        panel.append(row);
      });

      const add=document.createElement('button'); add.className='btn btn-ghost'; add.type='button'; add.textContent='+ أضف محاضرة';
      add.addEventListener('click',()=>{
        const n=String(MODEL.SUBJECTS[si].lectures.length+1).padStart(2,'0');
        MODEL.SUBJECTS[si].lectures.push({n:n,title:'محاضرة جديدة',file:'files/'+s.id+'/new.pdf',meta:'محاضرة · PDF'});
        drawLectures();
      });
      panel.append(add);
      box.append(panel);
    });
  }

  const TYPES=[['exam','امتحان'],['quiz','كويز'],['due','تسليم'],['disc','مناقشة']];
  function drawDeadlines(){
    const box=document.getElementById('deadlines'); if(!box) return;
    box.textContent='';
    MODEL.DEADLINES.forEach((d,i)=>{
      const row=document.createElement('div'); row.className='row'; row.style.marginBottom='8px';

      const df=field('التاريخ',d.date,(v,inp)=>{MODEL.DEADLINES[i].date=v;mark(inp,validDate(v));},{placeholder:'2026-12-20',inputmode:'numeric'});
      mark(df.querySelector('input'),validDate(d.date)); row.append(df);

      const tf=document.createElement('div'); tf.className='field';
      const tl=document.createElement('label'); tl.textContent='الوقت (اختياري)';
      const ti=document.createElement('input'); ti.value=d.time||''; ti.placeholder='09:00'; ti.inputMode='numeric';
      ti.addEventListener('input',()=>{MODEL.DEADLINES[i].time=ti.value});
      tf.append(tl,ti); row.append(tf);

      const sf=document.createElement('div'); sf.className='field';
      const sl=document.createElement('label'); sl.textContent='النوع';
      const sel=document.createElement('select');
      TYPES.forEach(([v,label])=>{const o=document.createElement('option');o.value=v;o.textContent=label;if(d.type===v)o.selected=true;sel.append(o)});
      sel.addEventListener('change',()=>{MODEL.DEADLINES[i].type=sel.value});
      sf.append(sl,sel); row.append(sf);

      const subf=document.createElement('div'); subf.className='field';
      const subl=document.createElement('label'); subl.textContent='المادة';
      const subsel=document.createElement('select');
      MODEL.SUBJECTS.forEach(s=>{const o=document.createElement('option');o.value=s.id;o.textContent=s.name;if(d.subject===s.id)o.selected=true;subsel.append(o)});
      subsel.addEventListener('change',()=>{MODEL.DEADLINES[i].subject=subsel.value});
      subf.append(subl,subsel); row.append(subf);
      box.append(row);

      box.append(field('العنوان',d.title,v=>{MODEL.DEADLINES[i].title=v},{}));
      box.append(field('تفاصيل',d.note||'',v=>{MODEL.DEADLINES[i].note=v},{}));
      box.append(field('المصدر / الإعلان',d.source||'',v=>{MODEL.DEADLINES[i].source=v},{placeholder:'إعلان الكلاس روم 13 ديسمبر + جروب الدفعة'}));
      box.append(field('آخر تحديث للمعلومة',d.updated||UPDATED,(v,inp)=>{MODEL.DEADLINES[i].updated=v;mark(inp,validDate(v))},{placeholder:'2026-12-17',inputmode:'numeric'}));

      const del=document.createElement('button'); del.className='chip'; del.type='button'; del.textContent='حذف الموعد';
      del.addEventListener('click',()=>{
        if(!confirm('تحذف الموعد "'+d.title+'" نهائيًا من المسودة؟')) return;
        MODEL.DEADLINES.splice(i,1); drawDeadlines();
      });
      box.append(del);
      const hr=document.createElement('hr'); hr.style.cssText='border-color:var(--line);margin:14px 0'; box.append(hr);
    });
    const add=document.createElement('button'); add.className='btn btn-ghost'; add.type='button'; add.textContent='+ أضف موعد';
    add.addEventListener('click',()=>{
      MODEL.DEADLINES.push({date:'',time:'',type:'due',subject:MODEL.SUBJECTS[0].id,title:'',note:'',source:'',updated:UPDATED});
      drawDeadlines();
    });
    box.append(add);
  }

  /* ---------- التحقق الكامل قبل التنزيل ---------- */
  function validateAll(){
    const errs=[];
    MODEL.DEADLINES.forEach((d,i)=>{
      if(!validDate(d.date)) errs.push('الموعد رقم '+(i+1)+' ('+(d.title||'بدون عنوان')+'): التاريخ لازم يكون YYYY-MM-DD وحقيقي.');
      if(!d.title||!d.title.trim()) errs.push('الموعد رقم '+(i+1)+': العنوان فاضي.');
      if(d.time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(d.time)) errs.push('الموعد رقم '+(i+1)+': الوقت لازم يكون HH:MM (24 ساعة).');
      if(!MODEL.SUBJECTS.some(s=>s.id===d.subject)) errs.push('الموعد رقم '+(i+1)+': المادة مش موجودة.');
    });
    MODEL.SUBJECTS.forEach(s=>s.lectures.forEach(l=>{
      if(!validPath(l.file)) errs.push(s.name+' — "'+l.title+'": مسار الملف لازم يبدأ بـ files/ وينتهي بامتداد معروف، ومن غير ..');
      if(!l.title||!l.title.trim()) errs.push(s.name+': محاضرة بدون عنوان.');
    }));
    return errs;
  }

  function serialize(){
    const J=o=>JSON.stringify(o,null,1);
    return '/* ===== بيانات المنصة — آخر تعديل من لوحة الإدارة ===== */\n'
      +'const SITE = '+J(MODEL.SITE)+';\n\n'
      +'const SUBJECTS = '+J(MODEL.SUBJECTS)+';\n\n'
      +'/* مواعيد الأسبوع — من جروب الدفعة على واتساب وإعلانات الكلاس روم */\n'
      +'const UPDATED = '+JSON.stringify(MODEL.SITE.updated||UPDATED)+';\n\n'
      +'const DEADLINES = '+J(MODEL.DEADLINES)+';\n\n'
      +'/* ملفات المراجعة السريعة */\n'
      +'const REVIEW = '+J(typeof REVIEW!=='undefined'?REVIEW:[])+';\n';
  }

  function download(){
    const errs=validateAll();
    if(errs.length){
      const box=document.getElementById('errors');
      box.hidden=false; box.textContent='';
      const b=document.createElement('b'); b.textContent='فيه '+errs.length+' مشكلة لازم تتصلح قبل التنزيل:'; box.append(b);
      const ul=document.createElement('ul'); errs.forEach(e=>{const li=document.createElement('li');li.textContent=e;ul.append(li)}); box.append(ul);
      box.scrollIntoView({behavior:'smooth',block:'center'});
      toast('التنزيل اتوقف — صحّح الأخطاء الأول','bad');
      return;
    }
    document.getElementById('errors').hidden=true;
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([serialize()],{type:'text/javascript;charset=utf-8'}));
    a.download='data.js'; a.click();
    toast('data.js نزل — ارفعه على GitHub بالخطوات اللي تحت');
  }

  document.addEventListener('DOMContentLoaded',()=>{
    themeInit(); load(); draw();
    document.getElementById('saveBtn').addEventListener('click',saveDraft);
    document.getElementById('dlBtn').addEventListener('click',download);
    document.getElementById('resetBtn').addEventListener('click',()=>{
      if(!confirm('ترجّع البيانات المنشورة وتمسح المسودة المحلية؟ التعديلات اللي عملتها هنا هتضيع.')) return;
      try{localStorage.removeItem(DRAFT_KEY)}catch(e){}
      location.reload();
    });
    const clear=document.getElementById('clearProgressBtn');
    if(clear) clear.addEventListener('click',()=>{
      if(!confirm('تمسح كل سجل التقدم على المتصفح ده (المقروء + الأسئلة الغلط)؟ مش هينفع نرجّعه.')) return;
      if(typeof PROG!=='undefined') PROG.clear();
      else ['progressV2','progress','read','check','weak','best'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});
      toast('سجل التقدم اتمسح');
    });
  });
})();
