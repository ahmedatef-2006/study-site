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
function markDone(sub,lec){const p=progress();(p[sub]=p[sub]||{})[lec]=1;store.set('progress',p);try{const r=store.get('read',{});(r[sub]=r[sub]||{})[lec]=Date.now();store.set('read',r)}catch(e){}}
function subjById(id){return SUBJECTS.find(s=>s.id===id)}
function fmtDate(iso){const d=new Date(iso+'T00:00:00');return d.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'})}
function daysTo(iso){const d=new Date(iso+'T00:00:00');const t=new Date();t.setHours(0,0,0,0);return Math.round((d-t)/864e5)}
/* ===== الفاينلز ===== */
const TZ="+02:00";
function examStart(d){return new Date(d.date+'T'+(d.time||'09:00')+':00'+TZ)}
function examEnd(d){return new Date(d.date+'T'+(d.end||d.time||'10:00')+':00'+TZ)}
function upcomingExams(){const n=Date.now();return DEADLINES.filter(d=>examStart(d).getTime()>n).sort((a,b)=>examStart(a)-examStart(b))}
function fmtTime(d){return d.end?d.time+' – '+d.end:(d.time||'')}
function cdParts(ms){ms=Math.max(0,ms);const s=Math.floor(ms/1000);return {d:Math.floor(s/86400),h:Math.floor(s%86400/3600),m:Math.floor(s%3600/60),s:s%60}}
function clockHTML(ms){const p=cdParts(ms);
  return [['يوم',p.d],['ساعة',p.h],['دقيقة',p.m],['ثانية',p.s]]
    .map(([l,v])=>`<span class="cd-unit"><b>${String(v).padStart(2,'0')}</b><i>${l}</i></span>`).join('')}
function pageBase(){return location.pathname.indexOf('/pages/')>-1?'':'pages/'}

function subjectCard(s){
  const n=s.lectures.length, qs=Object.values(QUIZZES[s.id]||{}).length;
  const p=progress()[s.id]||{}, done=Object.keys(p).length;
  return `<a class="subject-card" href="pages/${s.id}.html" style="--accent:${s.accent}">
    <div class="top"><div class="icon"><svg viewBox="0 0 24 24">${ICONS[s.icon]||ICONS.code}</svg></div>
    <span class="code">${s.code}</span></div>
    <div><h3>${s.name}</h3><p>${s.blurb}</p></div>
    <div class="foot"><span>${n} ملف · ${qs} اختبار</span><span class="go">${done?`✓ ${done}/${n}`:'افتح ←'}</span></div>
  </a>`;
}
function renderHome(){
  const box=$('#subjectCards'); if(!box)return;
  box.innerHTML=SUBJECTS.map(subjectCard).join('');
  const lec=SUBJECTS.reduce((a,s)=>a+s.lectures.length,0);
  let q=0; for(const k in QUIZZES) for(const l in QUIZZES[k]) q+=QUIZZES[k][l].length;
  const st=$('#stats');
  const finals=upcomingExams().length;
  if(st) st.innerHTML=[['#',SUBJECTS.length,'مواد'],['#',lec,'ملف ومحاضرة'],['#',q,'سؤال اختبار'],['#',finals,'امتحان فاينل جاي']]
    .map(([_,v,l])=>`<div class="stat"><b>${v}</b><span>${l}</span></div>`).join('');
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
  const done=progress()[s.id]||{};
  const items=s.lectures.map(l=>{
    const hasQ=(QUIZZES[s.id]||{})[l.n];
    const hasL=!!(typeof LESSONS!=='undefined'&&LESSONS[s.id+':'+l.n]);
    return `<div class="lecture" data-search="${(l.title+' '+s.name+' '+l.n).toLowerCase()}">
      <div class="num">${l.n}</div>
      <div class="body"><b><a href="lesson.html?s=${s.id}&l=${l.n}">${l.title}</a></b><span>${l.meta}${done[l.n]?' · <span class="done">تم الاختبار ✓</span>':''}</span></div>
      <div class="acts">
        ${hasL?`<a class="chip" href="lesson.html?s=${s.id}&l=${l.n}">الشرح</a>`:''}
        <a class="chip" href="../${l.file}" target="_blank" rel="noopener">الملف</a>
        ${hasQ?`<a class="chip quiz" href="quiz.html?s=${s.id}&l=${l.n}">اختبر نفسك</a>`:''}
      </div></div>`}).join('');
  const extra=(s.extra||[]).map(e=>`<div class="lecture"><div class="num">·</div>
      <div class="body"><b>${e.title}</b><span>${e.meta}</span></div>
      <div class="acts"><a class="chip" href="${/^https?:/i.test(e.file)?e.file:'../'+e.file}" target="_blank" rel="noopener">افتح</a></div></div>`).join('');
  root.innerHTML=`
    <div class="subject-hero" style="--accent:${s.accent}">
      <div class="icon" style="width:56px;height:56px;border-radius:18px;display:grid;place-items:center;margin-bottom:14px;background:color-mix(in srgb,${s.accent} 20%,transparent);border:1px solid color-mix(in srgb,${s.accent} 40%,transparent)"><svg viewBox="0 0 24 24" style="width:28px;height:28px;stroke:${s.accent};fill:none;stroke-width:1.7">${ICONS[s.icon]||''}</svg></div>
      <div class="code">${s.code}</div><h1>${s.name}</h1><p>${s.blurb}</p>
      <div class="pills"><span class="pill">${s.en}</span><span class="pill">${s.lectures.length} ملف</span>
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
  const LABEL={exam:'فاينل',quiz:'كويز',due:'تسليم',disc:'مناقشة'};
  const groups={};
  DEADLINES.forEach(d=>{(groups[d.date]=groups[d.date]||[]).push(d)});
  box.innerHTML=Object.keys(groups).sort().map(date=>{
    const items=groups[date].map(d=>{
      const s=subjById(d.subject);
      const when=[fmtTime(d),d.room?'قاعة '+d.room:''].filter(Boolean).join(' · ');
      return `<div class="item" style="--accent:${s?s.accent:'#888'}"><span class="dot"></span>
        <div style="flex:1"><b>${d.title}</b><span>${s?s.name:''}${when?' · '+when:''}${d.note?' — '+d.note:''}</span></div>
        <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
        <span class="tag ${d.type}">${LABEL[d.type]||d.type}</span>
        ${s?`<a class="chip" style="font-size:11.5px;padding:5px 10px" href="${s.id}.html">ملفات المراجعة</a>`:''}</div></div>`}).join('');
    const dd=daysTo(date), over=examEnd(groups[date][0]).getTime()<Date.now();
    return `<div class="day-group"><div class="day-head"><b>${fmtDate(date)}</b>
      <span class="cd">${over?'عدّى':dd===0?'النهارده':dd===1?'بكرة':'بعد '+dd+' يوم'}</span></div>${items}</div>`}).join('');
  const btn=$('#icsBtn'); if(btn) btn.onclick=downloadICS;
  const st=$('#stamp');
  if(st) st.innerHTML=`آخر تحديث للمواعيد: <b>${typeof UPDATED!=='undefined'?UPDATED:'—'}</b> · المصدر مكتوب تحت كل موعد.`;
}

/* ===== العداد التنازلي + جدول الفاينلز ===== */
function finalCard(d){
  const s=subjById(d.subject)||{name:'',accent:'var(--brand)',id:d.subject};
  const until=examStart(d).toISOString();
  return `<div class="final" style="--accent:${s.accent}">
    <div class="final-top"><span class="final-sub">${s.name||d.title}</span><span class="tag exam">فاينل</span></div>
    <h3>${d.title}</h3>
    <div class="final-rows">
      <div class="final-row"><span class="k">اليوم</span><span class="v">${fmtDate(d.date)}</span></div>
      <div class="final-row"><span class="k">الوقت</span><span class="v">${fmtTime(d)}</span></div>
      <div class="final-row"><span class="k">القاعة</span><span class="v">${d.room||'—'}</span></div>
    </div>
    <div class="final-foot"><span class="mini" data-until="${until}">—</span>
      <a class="chip" href="${pageBase()}${s.id}.html">المراجعة ←</a></div>
  </div>`;
}
function renderCountdown(){
  const box=$('#countdown'); if(!box) return;
  const list=upcomingExams(), nx=list[0];
  if(!nx){ box.innerHTML='<div class="note">خلصت الفاينلز كلها — بالتوفيق في النتيجة.</div>'; return }
  const s=subjById(nx.subject)||{name:'',accent:'var(--brand)',code:''};
  box.innerHTML=`<div class="cd" id="cd" style="--accent:${s.accent}">
    <button class="cd-card" id="cdToggle" aria-expanded="false" aria-controls="cdPanel" type="button">
      <div class="cd-top"><span class="cd-eyebrow">⏳ الفاينل الجاي</span><span class="cd-code">${s.code||''}</span></div>
      <h2 class="cd-title">${nx.title}</h2>
      <p class="cd-when">${fmtDate(nx.date)} · ${fmtTime(nx)}${nx.room?' · قاعة '+nx.room:''}</p>
      <div class="cd-clock" id="cdClock">${clockHTML(examStart(nx)-Date.now())}</div>
      <div class="cd-cta"><span id="cdCta">دوس تشوف جدول الفاينلز كامل</span><span class="cd-caret">▾</span></div>
    </button>
    <div class="cd-panel" id="cdPanel">
      <div class="final-grid">${list.map(finalCard).join('')}</div>
      <p class="cd-foot">${list.length} امتحان فاينل · المواعيد من جدول الدفعة · القاعات زي ما هي مكتوبة</p>
    </div>
  </div>`;
  const cd=$('#cd'), tg=$('#cdToggle');
  tg.onclick=()=>{const open=cd.classList.toggle('open');tg.setAttribute('aria-expanded',open?'true':'false');$('#cdCta').textContent=open?'اقفل الجدول':'دوس تشوف جدول الفاينلز كامل'};
  const tick=()=>{
    const el=$('#cdClock'); if(!el) return;
    const left=examStart(nx)-Date.now();
    if(left<=0){renderCountdown();return}
    el.innerHTML=clockHTML(left);
    $$('.mini').forEach(m=>{const t=new Date(m.dataset.until)-Date.now();
      if(t<=0){m.textContent='جاي';return}
      const p=cdParts(t);
      m.textContent=p.d>0?`بعد ${p.d} يوم و ${p.h} ساعة`:`بعد ${p.h} ساعة و ${p.m} دقيقة`});
  };
  tick(); clearInterval(window.__cdTimer); window.__cdTimer=setInterval(tick,1000);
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
      `SUMMARY:${d.title}`, `DESCRIPTION:${(d.note||'').replace(/\n/g,' ')}`,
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
        <p style="color:var(--muted);font-size:13.5px;margin:6px 0 12px">${todo.length?'ابدأ من المحاضرات اللي لسه مااختبرتش فيها:':'كل محاضرات المادة دي اتخطت في الاختبارات — راجع الملخصات قبل الموعد.'}</p>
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
  SUBJECTS.forEach(s=>{
    const L0=(typeof LESSONS!=='undefined')?LESSONS:null;
    s.lectures.forEach(l=>{
      const L=L0?L0[s.id+':'+l.n]:null;
      const terms=(L&&L.terms?L.terms.map(t=>Array.isArray(t)?t[0]+' '+t[1]:((t.w||'')+' '+(t.ar||''))).join(' '):'');
      items.push({t:l.title,s:s.name,href:`pages/lesson.html?s=${s.id}&l=${l.n}`,hay:(l.title+' '+s.name+' '+s.en+' '+(s.keywords||'')+' '+l.n+' '+terms).toLowerCase()});
    });
    (s.extra||[]).forEach(e=>{
      items.push({t:e.title,s:s.name+' · ملف',href:'pages/'+s.id+'.html',hay:(e.title+' '+s.name+' '+(s.keywords||'')).toLowerCase()});
    });
  });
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
document.addEventListener('DOMContentLoaded',()=>{themeInit();renderHome();renderSubject();renderExams();renderReview();renderNow();renderSearch();renderCountdown()});

