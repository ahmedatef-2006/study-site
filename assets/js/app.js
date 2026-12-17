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
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

function themeInit(){
  const t=store.get('theme',null)||'dark';
  document.documentElement.dataset.theme=t;
  const b=$('#themeBtn'); if(b) b.onclick=()=>{
    const n=document.documentElement.dataset.theme==='dark'?'light':'dark';
    document.documentElement.dataset.theme=n; store.set('theme',n);
  };
}
function subjById(id){return SUBJECTS.find(s=>s.id===id)}
function fmtDate(iso){const d=new Date(iso+'T00:00:00');return d.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'})}
function daysTo(iso){const d=new Date(iso+'T00:00:00');const t=new Date();t.setHours(0,0,0,0);return Math.round((d-t)/864e5)}
function lessonHas(sid,n){const L=(typeof LESSONS!=='undefined')?LESSONS[sid+':'+n]:null;return !!(L&&L.concepts&&L.concepts.length&&!L.needs_input)}
function quizHas(sid,n){return !!((QUIZZES[sid]||{})[n])}
function statusOf(sid,n){const L=lessonHas(sid,n),Q=quizHas(sid,n);return Q?'شرح + اختبار':L?'فيه شرح':'ملف فقط'}
function pct(a,b){return b?Math.round(a/b*100):0}
function upcoming(){return DEADLINES.filter(d=>daysTo(d.date)>=0).sort((a,b)=>a.date.localeCompare(b.date))}
function bar(v){return `<span class="bar" aria-hidden="true"><i style="width:${Math.max(0,Math.min(100,v))}%"></i></span>`}

/* ================= الرئيسية ================= */
function subjectCard(s){
  const st=(PROG.stats()[s.id])||{files:s.lectures.length,expl:0,quiz:0,opened:0,mastered:0};
  return `<a class="subject-card" href="pages/${s.id}.html" style="--accent:${s.accent}">
    <div class="top"><div class="icon"><svg viewBox="0 0 24 24">${ICONS[s.icon]||ICONS.code}</svg></div>
    <span class="code">${esc(s.code||'')}</span></div>
    <div class="sc-body"><h3>${esc(s.name)}</h3><p>${esc(s.blurb||'')}</p></div>
    <div class="sc-meta">
      <span title="ملفات">${st.files} ملف</span><span title="فيها شرح">${st.expl} شرح</span><span title="اختبارات">${st.quiz} اختبار</span>
    </div>
    ${bar(pct(st.mastered,st.files))}
    <div class="foot"><span>${st.mastered} من ${st.files} متقنة</span><span class="go">افتح ←</span></div>
  </a>`;
}

function renderHome(){
  const box=$('#subjectCards'); if(!box) return;
  box.innerHTML=SUBJECTS.map(subjectCard).join('');
  const st=PROG.stats();
  const tot=Object.values(st).reduce((a,r)=>({files:a.files+r.files,expl:a.expl+r.expl,quiz:a.quiz+r.quiz,opened:a.opened+r.opened,mastered:a.mastered+r.mastered}),{files:0,expl:0,quiz:0,opened:0,mastered:0});
  let qn=0; for(const k in QUIZZES) for(const l in QUIZZES[k]) qn+=QUIZZES[k][l].length;
  const s=$('#stats');
  if(s) s.innerHTML=[['#',tot.files,'ملف ومحاضرة'],['#',tot.expl,'محاضرة فيها شرح'],['#',qn,'سؤال اختبار'],
      ['#',tot.mastered+'/'+tot.files,'محاضرة متقنة']]
    .map(([_,v,l])=>`<div class="stat"><b>${v}</b><span>${l}</span></div>`).join('');
  renderDash();
  renderBookmarks();
}

function renderDash(){
  const el=$('#now'); if(!el) return;
  const st=PROG.stats(), up=upcoming(), near=up[0];
  const cards=[];
  if(near){
    const s=subjById(near.subject), d=daysTo(near.date);
    cards.push(`<div class="dash-card accent">
      <div class="dc-head"><span class="tag ${near.type}">${{exam:'امتحان',quiz:'كويز',due:'تسليم',disc:'مناقشة'}[near.type]||near.type}</span>
      <span class="dc-when">${d===0?'النهارده':d===1?'بكرة':'بعد '+d+' يوم'}</span></div>
      <b>${esc(near.title)}</b>
      <p>${fmtDate(near.date)}${near.time?' · '+near.time:''}${s?' · '+esc(s.name):''}</p>
      <a class="chip" href="pages/exams.html">كل المواعيد ←</a></div>`);
  }else{
    cards.push(`<div class="dash-card"><b>مفيش مواعيد قادمة مسجلة</b><p>لما يوصل إعلان بموعد، بيتضاف هنا وفي صفحة المواعيد.</p></div>`);
  }

  /* ذاكر الآن */
  const sug=[];
  up.forEach(d=>{
    const s=subjById(d.subject); if(!s) return;
    s.lectures.forEach(l=>{
      const k=s.id+':'+l.n;
      if(!PROG.isMastered(k)&&sug.length<12) sug.push({s,l,d,k});
    });
  });
  if(!sug.length) SUBJECTS.forEach(s=>s.lectures.forEach(l=>{
    const k=s.id+':'+l.n; if(!PROG.isMastered(k)&&sug.length<6) sug.push({s,l,d:null,k});
  }));
  cards.push(`<div class="dash-card wide">
    <div class="dc-head"><b>ذاكر دلوقتي</b><span class="dc-when">${up.length?'مرتّب حسب أقرب موعد':'مفيش مواعيد — أي محاضرة مش متقنة'}</span></div>
    <div class="mini-list">${sug.slice(0,5).map(x=>`
      <a class="mini" href="pages/lesson.html?s=${x.s.id}&l=${x.l.n}">
        <span class="dot" style="background:${x.s.accent}"></span>
        <span class="mt">${esc(x.l.title)}</span>
        <span class="ms">${esc(x.s.name)}${x.d?' · قبل '+esc(x.d.title):''}</span>
        <span class="st st-${quizHas(x.s.id,x.l.n)?'q':lessonHas(x.s.id,x.l.n)?'l':'f'}">${statusOf(x.s.id,x.l.n)}</span>
      </a>`).join('')||'<div class="note">كل المحاضرات متقنة 👌</div>'}</div></div>`);

  /* تقدم المواد */
  cards.push(`<div class="dash-card wide"><div class="dc-head"><b>تقدمك في المواد</b><span class="dc-when">محلي على المتصفح ده</span></div>
    <div class="prog-rows">${SUBJECTS.map(s=>{const r=st[s.id];
      return `<a class="prog-row" href="pages/${s.id}.html"><span class="pr-name">${esc(s.name)}</span>
        ${bar(pct(r.mastered,r.files))}
        <span class="pr-num">${r.mastered}/${r.files}</span></a>`}).join('')}</div></div>`);

  /* آخر محاضرة */
  const last=PROG.lastOpened();
  if(last){
    const s=subjById(last.split(':')[0]), l=s&&s.lectures.find(x=>x.n===last.split(':')[1]);
    if(s&&l) cards.push(`<div class="dash-card">
      <div class="dc-head"><b>آخر محاضرة فتحتها</b></div>
      <a class="mini" href="pages/lesson.html?s=${s.id}&l=${l.n}"><span class="dot" style="background:${s.accent}"></span>
        <span class="mt">${esc(l.title)}</span><span class="ms">${esc(s.name)}</span></a></div>`);
  }
  el.innerHTML=cards.join('');
}

function renderBookmarks(){
  const el=$('#bookmarks'); if(!el) return;
  const list=PROG.bookmarks();
  if(!list.length){el.innerHTML='<div class="note">مفيش محاضرات محفوظة. اضغط «احفظ» جوه أي محاضرة وترجع لها من هنا.</div>';return}
  el.innerHTML=list.slice(0,12).map(k=>{
    const [sid,lid]=k.split(':'); const s=subjById(sid);
    const l=s&&s.lectures.find(x=>x.n===lid); if(!s||!l) return '';
    return `<a class="mini" href="pages/lesson.html?s=${sid}&l=${lid}">
      <span class="dot" style="background:${s.accent}"></span>
      <span class="mt">${esc(l.title)}</span><span class="ms">${esc(s.name)}</span>
      <span class="st st-${quizHas(sid,lid)?'q':lessonHas(sid,lid)?'l':'f'}">${statusOf(sid,lid)}</span></a>`;
  }).join('');
}

/* ================= صفحة المادة ================= */
function renderSubject(){
  const root=$('#subject'); if(!root) return;
  const s=subjById(root.dataset.subject); if(!s) return;
  document.title=`${s.name} — ${SITE.name}`;
  document.documentElement.style.setProperty('--accent',s.accent);
  const r=PROG.stats()[s.id];
  const rows=s.lectures.map(l=>{
    const k=s.id+':'+l.n, e=PROG.get(k);
    const hasQ=quizHas(s.id,l.n), hasL=lessonHas(s.id,l.n);
    const mastered=PROG.isMastered(k);
    const state=mastered?'mastered':hasQ?'quiz':hasL?'lesson':'file';
    return `<div class="lec-row" data-state="${state}" data-search="${esc((l.title+' '+s.name+' '+l.n).toLowerCase())}">
      <span class="lec-n">${esc(l.n)}</span>
      <div class="lec-main">
        <a class="lec-title" href="lesson.html?s=${s.id}&l=${l.n}">${esc(l.title)}</a>
        <div class="lec-sub">${esc(l.meta||'')} · <span class="st st-${hasQ?'q':hasL?'l':'f'}">${statusOf(s.id,l.n)}</span>
          ${e.opened?'· <span class="seen">فتحتها</span>':''}
          ${e.check?'· <span class="ok">سؤال الفهم ✓</span>':''}
          ${e.best!=null?'· <span class="muted">أفضل نتيجة '+e.best+'%</span>':''}
          ${mastered?'· <span class="done">متقنة ✓</span>':''}</div>
      </div>
      <div class="lec-acts">
        <a class="chip" href="lesson.html?s=${s.id}&l=${l.n}">الشرح</a>
        <a class="chip" href="../${esc(l.file)}" target="_blank" rel="noopener">الملف</a>
        ${hasQ?`<a class="chip quiz" href="quiz.html?s=${s.id}&l=${l.n}">اختبر</a>`:''}
      </div></div>`;
  }).join('');
  const extra=(s.extra||[]).map(e=>`<div class="lec-row"><span class="lec-n">·</span>
      <div class="lec-main"><b class="lec-title">${esc(e.title)}</b><div class="lec-sub">${esc(e.meta||'')}</div></div>
      <div class="lec-acts"><a class="chip" href="../${esc(e.file)}" target="_blank" rel="noopener">افتح</a></div></div>`).join('');

  root.innerHTML=`
    <div class="subject-hero" style="--accent:${s.accent}">
      <div class="icon"><svg viewBox="0 0 24 24">${ICONS[s.icon]||''}</svg></div>
      <div class="sh-text"><div class="code">${esc(s.code||'')}</div><h1>${esc(s.name)}</h1><p>${esc(s.blurb||'')}</p></div>
    </div>
    <div class="pills">
      <span class="pill">${esc(s.en||'')}</span><span class="pill">${r.files} ملف</span>
      <span class="pill">${r.expl} فيها شرح</span><span class="pill">${r.quiz} اختبار</span>
      <span class="pill">${r.mastered} متقنة</span>
    </div>
    <div class="toolbar" style="margin:16px 0 6px">
      <div class="seg" role="group" aria-label="فلترة المحاضرات">
        <button type="button" data-f="all" aria-pressed="true">الكل</button>
        <button type="button" data-f="file" aria-pressed="false">ملف فقط</button>
        <button type="button" data-f="lesson" aria-pressed="false">فيه شرح</button>
        <button type="button" data-f="quiz" aria-pressed="false">شرح + اختبار</button>
        <button type="button" data-f="mastered" aria-pressed="false">متقنة</button>
      </div>
      <div class="searchbar" style="flex:1;min-width:220px"><span aria-hidden="true">🔎</span>
        <input id="q" placeholder="فلتر باسم محاضرة…" aria-label="فلتر المحاضرات"></div>
    </div>
    <div class="lectures" id="lecList">${rows}${extra?'<div class="sec-head" style="margin-top:26px"><h2 style="font-size:19px">ملفات إضافية</h2></div>'+extra:''}</div>
    <div class="note" id="empty" hidden>مفيش محاضرات مطابقة للفلتر ده.</div>`;
  bindSubjectFilters();
}

function bindSubjectFilters(){
  const list=$('#lecList'), empty=$('#empty'); if(!list) return;
  let filter='all';
  const apply=()=>{
    const q=($('#q')&&$('#q').value.trim().toLowerCase())||'';
    let shown=0;
    $$('.lec-row',list).forEach(el=>{
      const okF=filter==='all'||el.dataset.state===filter;
      const okQ=!q||(el.dataset.search||'').includes(q);
      const show=okF&&okQ; el.hidden=!show; if(show) shown++;
    });
    if(empty) empty.hidden=shown>0;
  };
  $$('.seg button').forEach(b=>b.onclick=()=>{
    filter=b.dataset.f;
    $$('.seg button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    apply();
  });
  const q=$('#q'); if(q) q.oninput=apply;
  apply();
}

/* ================= المواعيد ================= */
function renderExams(){
  const box=$('#timeline'); if(!box) return;
  const up=upcoming();
  if(!up.length){
    box.innerHTML='<div class="note">مفيش مواعيد قادمة مسجلة. المواعيد اللي عدّت موجودة تحت.</div>';
  }
  const groups={};
  DEADLINES.forEach(d=>{(groups[d.date]=groups[d.date]||[]).push(d)});
  box.innerHTML=Object.keys(groups).sort().map(date=>{
    const items=groups[date].map(d=>{
      const s=subjById(d.subject);
      return `<div class="item" style="--accent:${s?s.accent:'#888'}"><span class="dot"></span>
        <div style="flex:1"><b>${esc(d.title)}</b><span>${s?esc(s.name):''}${d.time?' · '+esc(d.time):''} — ${esc(d.note||'')}
        ${d.lectures&&s?' · <span style="color:var(--muted-2)">راجع: '+d.lectures.map(n=>'م'+esc(n)).join(' · ')+'</span>':''}
        ${d.source?' · <span style="color:var(--muted-2)">المصدر: '+esc(d.source)+(d.updated?' ('+esc(d.updated)+')':'')+'</span>':''}</span></div>
        <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
        <span class="tag ${d.type}">${{exam:'امتحان',quiz:'كويز',due:'تسليم',disc:'مناقشة'}[d.type]||esc(d.type)}</span>
        ${s?`<a class="chip" style="font-size:11.5px;padding:5px 10px" href="${s.id}.html">ملفات المراجعة</a>`:''}</div></div>`}).join('');
    const dd=daysTo(date);
    return `<div class="day-group"><div class="day-head"><b>${fmtDate(date)}</b>
      <span class="cd">${dd===0?'النهارده':dd===1?'بكرة':dd>0?'بعد '+dd+' يوم':'عدّى'}</span></div>${items}</div>`}).join('');
  const btn=$('#icsBtn'); if(btn) btn.onclick=downloadICS;
  const st=$('#stamp');
  if(st) st.innerHTML=`آخر تحديث للمواعيد: <b>${typeof UPDATED!=='undefined'?esc(UPDATED):'—'}</b> · المصدر مكتوب تحت كل موعد، والتقويم مبني على نفس البيانات دي.`;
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
      `SUMMARY:${d.title}`,`DESCRIPTION:${((d.note||'')+(d.lectures?' — محاضرات: '+d.lectures.join(', '):'')+(d.source?' — المصدر: '+d.source:'')).replace(/\n/g,' ')}`,
      'BEGIN:VALARM','TRIGGER:-PT12H','ACTION:DISPLAY','DESCRIPTION:تذكير','END:VALARM','END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  const blob=new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='mawaid-elde3a.ics'; a.click();
}

/* ================= المراجعة السريعة ================= */
function renderReview(){
  const el=$('#review'); if(!el) return;
  el.innerHTML=REVIEW.map(r=>`<div class="lec-row"><span class="lec-n">★</span>
    <div class="lec-main"><b class="lec-title">${esc(r.title)}</b><div class="lec-sub">${esc(r.sub)} · ${esc(r.meta)}</div></div>
    <div class="lec-acts"><a class="chip" href="${esc(r.file)}" target="_blank" rel="noopener">افتح</a></div></div>`).join('');
}

/* ================= بحث ================= */
function searchIndex(){
  const items=[];
  SUBJECTS.forEach(s=>{
    items.push({type:'مادة',title:s.name,sub:(s.en||'')+' · '+s.lectures.length+' ملف',href:`pages/${s.id}.html`,
      hay:(s.name+' '+(s.en||'')+' '+(s.keywords||'')+' '+(s.code||'')).toLowerCase()});
    s.lectures.forEach(l=>{
      const L=(typeof LESSONS!=='undefined')?LESSONS[s.id+':'+l.n]:null;
      const terms=(L&&L.terms?L.terms.map(t=>t[0]+' '+t[1]).join(' '):'');
      const concepts=(L&&L.concepts?L.concepts.map(c=>c.en+' '+c.ar).join(' '):'');
      items.push({type:'محاضرة',title:l.title,sub:s.name+' · '+statusOf(s.id,l.n),
        href:`pages/lesson.html?s=${s.id}&l=${l.n}`,
        hay:(l.title+' '+s.name+' '+(s.en||'')+' '+l.n+' '+terms+' '+concepts).toLowerCase()});
    });
  });
  return items;
}
function renderSearch(){
  const inp=$('#searchInput'); if(!inp) return;
  const box=$('#searchResults'); const items=searchIndex();
  inp.oninput=()=>{
    const v=inp.value.trim().toLowerCase();
    if(!v){box.innerHTML='';return}
    const hits=items.filter(i=>i.hay.includes(v)).slice(0,10);
    box.innerHTML=hits.length?hits.map(h=>`<a class="mini" href="${h.href}">
      <span class="st st-f">${esc(h.type)}</span><span class="mt">${esc(h.title)}</span><span class="ms">${esc(h.sub)}</span></a>`).join('')
      :'<div class="note">مفيش نتايج — جرّب كلمة تانية أو بالإنجليزي.</div>';
  };
}

document.addEventListener('DOMContentLoaded',()=>{
  themeInit(); renderHome(); renderSubject(); renderExams(); renderReview(); renderSearch();
});
