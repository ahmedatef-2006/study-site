/* ===== المنطق المشترك ===== */
const ICONS = {
  code:'<path d="M8 6 3 12l5 6M16 6l5 6-5 6"/>',
  database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  sigma:'<path d="M18 4H6l6 8-6 8h12"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18"/>',
  chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/>'
};
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={
  get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
function themeInit(){
  const t=store.get('theme',null)||'dark';
  document.documentElement.dataset.theme=t;
  const b=$('#themeBtn'); if(b) b.onclick=()=>{
    const n=document.documentElement.dataset.theme==='dark'?'light':'dark';
    document.documentElement.dataset.theme=n; store.set('theme',n);
  };
}
function progress(){return store.get('progress',{})}
function markDone(sub,lec){const p=progress();(p[sub]=p[sub]||{})[lec]=1;store.set('progress',p)}
function subjById(id){return SUBJECTS.find(s=>s.id===id)}
function fmtDate(iso){const d=new Date(iso+'T00:00:00');return d.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'})}
function daysTo(iso){const d=new Date(iso+'T00:00:00');const t=new Date();t.setHours(0,0,0,0);return Math.round((d-t)/864e5)}

function masteredMap(){return store.get('check',{})}
function lessonHas(sid,n){return !!(typeof LESSONS!=='undefined'&&LESSONS[sid+':'+n]&&LESSONS[sid+':'+n].concepts&&LESSONS[sid+':'+n].concepts.length&&!LESSONS[sid+':'+n].needs_input)}
function quizHas(sid,n){return !!((QUIZZES[sid]||{})[n])}
function statusOf(sid,n){const L=lessonHas(sid,n),Q=quizHas(sid,n);return Q?'شرح + أسئلة':L?'فيه شرح':'ملف فقط'}
function counts(){
  let files=0,expl=0,q=0;
  SUBJECTS.forEach(s=>{s.lectures.forEach(l=>{files++;if(lessonHas(s.id,l.n))expl++;});});
  for(const k in QUIZZES) for(const l in QUIZZES[k]) q+=QUIZZES[k][l].length;
  const read=store.get('read',{}),mastered=masteredMap();
  let readN=0,mastN=0;
  SUBJECTS.forEach(s=>{readN+=Object.keys(read[s.id]||{}).length;mastN+=Object.keys(mastered[s.id]||{}).length;});
  return {files,expl,q,readN,mastN};
}
function subjectCard(s){
  const n=s.lectures.length, qs=Object.values(QUIZZES[s.id]||{}).length;
  const done=Object.keys(store.get('read',{})[s.id]||{}).length;
  const mast=Object.keys(masteredMap()[s.id]||{}).length;
  return `<a class="subject-card" href="pages/${s.id}.html" style="--accent:${s.accent}">
    <div class="top"><div class="icon"><svg viewBox="0 0 24 24">${ICONS[s.icon]||ICONS.code}</svg></div>
    <span class="code">${s.code}</span></div>
    <div><h3>${s.name}</h3><p>${s.blurb}</p></div>
    <div class="foot"><span>${n} ملف · ${qs} اختبار</span><span class="go">${mast?`✓ ${mast} متقنة`:(done?`${done}/${n} اتفتحت`:'افتح ←')}</span></div>
  </a>`;
}
function renderHome(){
  const box=$('#subjectCards'); if(!box)return;
  box.innerHTML=SUBJECTS.map(subjectCard).join('');
  const c=counts();
  const st=$('#stats');
  if(st) st.innerHTML=[['#',c.files,'ملف ومحاضرة'],['#',c.expl,'محاضرة فيها شرح'],['#',c.q,'سؤال اختبار'],
      ['#',c.mastN+'/'+c.files,'محاضرة متقنة']]
    .map(([_,v,l])=>`<div class="stat"><b>${v}</b><span>${l}</span></div>`).join('');
  renderNext($('#next'));
}
function renderNext(el){
  if(!el)return;
  const up=DEADLINES.filter(d=>daysTo(d.date)>=0).sort((a,b)=>a.date.localeCompare(b.date))[0];
  if(!up){el.innerHTML='';return}
  const s=subjById(up.subject), d=daysTo(up.date);
  el.innerHTML=`<div class="note" style="border-color:${s?s.accent:'var(--brand)'}">
    <b>أقرب موعد:</b> ${up.title} — ${fmtDate(up.date)}${d===0?' (النهارده)':' ('+d+' يوم)'}
    <a href="pages/exams.html" style="color:var(--brand);font-weight:800"> كل المواعيد ←</a></div>`;
}
function renderSubject(){
  const root=$('#subject'); if(!root)return;
  const s=subjById(root.dataset.subject); if(!s)return;
  document.title=`${s.name} — ${SITE.name}`;
  document.documentElement.style.setProperty('--accent',s.accent);
  const done=store.get('read',{})[s.id]||{}, mast=masteredMap()[s.id]||{};
  const items=s.lectures.map(l=>{
    const hasQ=quizHas(s.id,l.n), hasL=lessonHas(s.id,l.n);
    return `<div class="lecture" data-search="${(l.title+' '+s.name+' '+l.n).toLowerCase()}">
      <div class="num">${l.n}</div>
      <div class="body"><b><a href="lesson.html?s=${s.id}&l=${l.n}">${l.title}</a></b>
        <span>${l.meta} · <span class="st st-${hasQ?'q':hasL?'l':'f'}">${statusOf(s.id,l.n)}</span>${mast[l.n]?' · <span class="done">متقنة ✓</span>':done[l.n]?' · <span class="seen">اتفتحت</span>':''}</span></div>
      <div class="acts">
        ${hasL?`<a class="chip" href="lesson.html?s=${s.id}&l=${l.n}">الشرح</a>`:''}
        <a class="chip" href="../${l.file}" target="_blank" rel="noopener">الملف</a>
        ${hasQ?`<a class="chip quiz" href="quiz.html?s=${s.id}&l=${l.n}">اختبر نفسك</a>`:''}
      </div></div>`}).join('');
  const extra=(s.extra||[]).map(e=>`<div class="lecture"><div class="num">·</div>
      <div class="body"><b>${e.title}</b><span>${e.meta}</span></div>
      <div class="acts"><a class="chip" href="../${e.file}" target="_blank" rel="noopener">افتح</a></div></div>`).join('');
  root.innerHTML=`
    <div class="subject-hero" style="--accent:${s.accent}">
      <div class="icon" style="width:56px;height:56px;border-radius:18px;display:grid;place-items:center;margin-bottom:14px;background:color-mix(in srgb,${s.accent} 20%,transparent);border:1px solid color-mix(in srgb,${s.accent} 40%,transparent)"><svg viewBox="0 0 24 24" style="width:28px;height:28px;stroke:${s.accent};fill:none;stroke-width:1.7">${ICONS[s.icon]||''}</svg></div>
      <div class="code">${s.code}</div><h1>${s.name}</h1><p>${s.blurb}</p>
      <div class="pills"><span class="pill">${s.en}</span><span class="pill">${s.lectures.length} ملف</span>
      <span class="pill">${s.lectures.filter(l=>lessonHas(s.id,l.n)).length} فيها شرح</span>
      <span class="pill">${Object.keys(QUIZZES[s.id]||{}).length} اختبار</span></div>
    </div>
    <section><div class="sec-head"><h2>المحاضرات والملفات</h2>
      <p>اضغط "اختبر نفسك" بعد كل محاضرة</p></div>
      <div class="searchbar"><span>🔎</span><input id="q" placeholder="دوّر على محاضرة…"></div>
      <div class="lectures" id="lecList">${items}${extra?'<div class="sec-head" style="margin-top:26px"><h2 style="font-size:19px">ملفات إضافية</h2></div>'+extra:''}</div>
    </section>`;
  const q=$('#q'); if(q) q.oninput=()=>{const v=q.value.trim().toLowerCase();
    $$('#lecList .lecture').forEach(el=>{el.style.display=(!v||(el.dataset.search||'').includes(v))?'':'none'})};
}
function renderExams(){
  const box=$('#timeline'); if(!box)return;
  const groups={};
  DEADLINES.forEach(d=>{(groups[d.date]=groups[d.date]||[]).push(d)});
  box.innerHTML=Object.keys(groups).sort().map(date=>{
    const items=groups[date].map(d=>{
      const s=subjById(d.subject);
      return `<div class="item" style="--accent:${s?s.accent:'#888'}"><span class="dot"></span>
        <div style="flex:1"><b>${d.title}</b><span>${s?s.name:''}${d.time?' · '+d.time:''} — ${d.note}${(d.lectures&&s)?' · <span style="color:var(--muted-2)">راجع: '+d.lectures.map(n=>'م'+n).join(' · ')+'</span>':''}${d.source?' · <span style="color:var(--muted-2)">المصدر: '+d.source+(d.updated?' ('+d.updated+')':'')+'</span>':''}</span></div>
        <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
        <span class="tag ${d.type}">${{exam:'امتحان',quiz:'كويز',due:'تسليم',disc:'مناقشة'}[d.type]||d.type}</span>
        ${s?`<a class="chip" style="font-size:11.5px;padding:5px 10px" href="${s.id}.html">ملفات المراجعة</a>`:''}</div></div>`}).join('');
    const dd=daysTo(date);
    return `<div class="day-group"><div class="day-head"><b>${fmtDate(date)}</b>
      <span class="cd">${dd===0?'النهارده':dd===1?'بكرة':dd>0?'بعد '+dd+' يوم':'عدّى'}</span></div>${items}</div>`}).join('');
  const btn=$('#icsBtn'); if(btn) btn.onclick=downloadICS;
  const st=$('#stamp');
  if(st) st.innerHTML=`آخر تحديث للمواعيد: <b>${typeof UPDATED!=='undefined'?UPDATED:'—'}</b> · المصدر مكتوب تحت كل موعد.`;
}
function downloadICS(){
  const pad=n=>String(n).padStart(2,'0');
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//batch-hub//AR','CALSCALE:GREGORIAN'];
  DEADLINES.forEach((d,i)=>{
    const [y,m,dd]=d.date.split('-').map(Number);
    const [hh,mm]=d.time?d.time.split(':').map(Number):[9,0];
    const st=`${y}${pad(m)}${pad(dd)}T${pad(hh)}${pad(mm)}00`;
    const en=`${y}${pad(m)}${pad(dd)}T${pad(hh+1)}${pad(mm)}00`;
    lines.push('BEGIN:VEVENT',`UID:batch-${i}-${d.date}@hub`,`DTSTART:${st}`,`DTEND:${en}`,
      `SUMMARY:${d.title}`, `DESCRIPTION:${((d.note||'')+(d.lectures?' — محاضرات: '+d.lectures.join(', '):'')+(d.source?' — المصدر: '+d.source:'')).replace(/\n/g,' ')}`,
      'BEGIN:VALARM','TRIGGER:-PT12H','ACTION:DISPLAY','DESCRIPTION:تذكير','END:VALARM','END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  const blob=new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='mawaid-elde3a.ics'; a.click();
}

function renderNow(){
  const el=$('#now'); if(!el) return;
  const read=store.get('read',{}), check=store.get('check',{});
  const up=DEADLINES.filter(d=>daysTo(d.date)>=0).sort((a,b)=>a.date.localeCompare(b.date));
  const near=up[0];
  let html='';
  if(near){
    const s=subjById(near.subject);
    if(s){
      const todo=s.lectures.filter(l=>!((check[s.id]||{})[l.n])).slice(0,3);
      html+=`<div class="card" style="background:var(--card);border:1px solid var(--line);border-radius:var(--r-md);padding:18px;margin-bottom:14px">
        <b style="font-size:15px">أقرب موعد: ${near.title} — ${fmtDate(near.date)}</b>
        <p style="color:var(--muted);font-size:13.5px;margin:6px 0 12px">${todo.length?'اقتراح مذاكرة مرتبط بالموعد ده — محاضرات لسه مااتقنتش:':'كل محاضرات المادة دي متقنة — راجع الملخصات قبل الموعد.'}</p>
        <div class="lectures">${todo.map(l=>`<div class="lecture" style="--accent:${s.accent}">
          <div class="num">${l.n}</div><div class="body"><b><a href="pages/lesson.html?s=${s.id}&l=${l.n}">${l.title}</a></b><span>${s.name}</span></div>
          <div class="acts"><a class="chip" href="pages/lesson.html?s=${s.id}&l=${l.n}">اشرحها</a></div></div>`).join('')}</div></div>`;
    }
  }
  const weak=store.get('weak',[]);
  if(weak.length) html+=`<div class="note">عندك ${weak.length} سؤال غلط محفوظ — <a href="pages/review.html" style="color:var(--brand);font-weight:800">راجع نقاط ضعفك ←</a></div>`;
  el.innerHTML=html;
}
function renderSearch(){
  const inp=$('#searchInput'); if(!inp) return;
  const box=$('#searchResults');
  const items=[];
  SUBJECTS.forEach(s=>s.lectures.forEach(l=>{
    const L=(typeof LESSONS!=='undefined')?LESSONS[s.id+':'+l.n]:null;
    const terms=(L&&L.terms?L.terms.map(t=>t[0]+' '+t[1]).join(' '):'');
    items.push({t:l.title,s:s.name,href:`pages/lesson.html?s=${s.id}&l=${l.n}`,hay:(l.title+' '+s.name+' '+s.en+' '+(s.keywords||'')+' '+l.n+' '+terms).toLowerCase()});
  }));
  inp.oninput=()=>{
    const v=inp.value.trim().toLowerCase();
    if(!v){box.innerHTML='';return}
    const hits=items.filter(i=>i.hay.includes(v)).slice(0,8);
    box.innerHTML=hits.length?hits.map(h=>`<a class="lecture" href="${h.href}"><div class="num">↗</div>
      <div class="body"><b>${h.t}</b><span>${h.s}</span></div></a>`).join('')
      :'<div class="note">مفيش نتايج — جرّب كلمة تانية أو بالإنجليزي.</div>';
  };
}

function renderReview(){
  const el=$('#review'); if(!el)return;
  el.innerHTML=REVIEW.map(r=>`<div class="lecture"><div class="num">★</div>
    <div class="body"><b>${r.title}</b><span>${r.sub} · ${r.meta}</span></div>
    <div class="acts"><a class="chip" href="${r.file}" target="_blank" rel="noopener">افتح</a></div></div>`).join('');
}
function exportProgress(){
  const data={exported_at:new Date().toISOString(),note:'سجل التقدم من منصة الدفعة — محفوظ محليًا فقط',
    read:store.get('read',{}),check:store.get('check',{}),best:store.get('best',{}),weak:store.get('weak',[])};
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,1)],{type:'application/json'}));
  a.download='taqadom.json'; a.click();
}
function importProgress(file,cb){
  const r=new FileReader();
  r.onload=()=>{
    try{
      const d=JSON.parse(r.result);
      if(!d||typeof d!=='object'||(!d.read&&!d.check&&!d.weak)) throw new Error('الملف مش ملف تقدم صالح');
      if(d.read) store.set('read',d.read);
      if(d.check) store.set('check',d.check);
      if(d.best) store.set('best',d.best);
      if(d.weak) store.set('weak',d.weak);
      cb(true,'اتستورد التقدم');
    }catch(e){cb(false,e.message||'الملف مش صالح')}
  };
  r.readAsText(file);
}
document.addEventListener('DOMContentLoaded',()=>{themeInit();renderHome();renderSubject();renderExams();renderReview();renderNow();renderSearch()});
