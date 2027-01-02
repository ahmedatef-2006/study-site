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

/* ===== أمان النصوص: أي نص محتوى بيتحط في innerHTML لازم يعدّي من هنا =====
   بنهرّب كل حاجة، وبعدها بنرجّع قائمة مسموحة صريحة من وسوم التنسيق بس (من غير أي attributes). */
const RICH_ALLOWED=/&lt;(\/?)(br|code|b|i|sup|sub|em|strong)&gt;/gi;
window.richText=function(v){
  return String(v==null?'':v)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
    .replace(RICH_ALLOWED,'<$1$2>');
};
/* ===== مطابقة الإجابات القصيرة: تطبيع + مقارنة كاملة (مش substring) ===== */
/* تطبيع واحد للطرفين: NFKC · شيل التشكيل والتطويل · أرقام عربية→لاتينية · توحيد الحروف العربية */
window.normAnswer=function(v){
  var t=String(v==null?'':v);
  if(t.normalize) t=t.normalize('NFKC');
  return t
    .replace(/[\u064B-\u0652\u0640]/g,'')
    .replace(/[\u0660-\u0669]/g,d=>String(d.charCodeAt(0)-0x0660))
    .replace(/[\u06F0-\u06F9]/g,d=>String(d.charCodeAt(0)-0x06F0))
    .replace(/[\u0623\u0625\u0622]/g,'\u0627').replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647')
    .replace(/[\u200E\u200F\u202A-\u202E]/g,'')
    .replace(/\s+/g,' ').trim();
};
/* نوع الإجابة: رقم / كود / نص */
window.answerKind=function(s){
  const t=String(s||'');
  if(/^[+-]?\d+(?:\.\d+)?$/.test(t)) return 'number';
  if(/[(){}\[\]<>=+*\/%^_#:;.,"'!?|&~$-]/.test(t)) return 'code';
  return 'text';
};
/* exact=true: مقارنة حرفية بعد التطبيع (من غير توحيد الحالة ولا تساوي رقمي) */
window.answerMatch=function(input,accepted,exact){
  const raw=window.normAnswer(input);
  const list=(Array.isArray(accepted)?accepted:[accepted]).map(window.normAnswer).filter(Boolean);
  if(!raw) return false;
  const v=exact?raw:raw.toLowerCase();
  return list.some(function(a){
    const A=exact?a:a.toLowerCase();
    if(v===A) return true;                       /* مطابقة كاملة (رقم/كود/نص) */
    if(exact) return false;
    const kind=window.answerKind(A);
    if(kind==='code'){                            /* الكود: نشيل المسافات كلها ونقارن حرفيًا */
      return v.replace(/\s+/g,'')===A.replace(/\s+/g,'');
    }
    if(kind==='number'){                          /* الرقم: تساوي رقمي (5 = 5.0 = 05) */
      return Number(v)===Number(A);
    }
    return false;                                 /* النص: مطابقة كاملة بس — مفيش substring */
  });
};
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
/* توافق للخلف: صفحات قديمة بتنادي markDone */
function progress(){return store.get('progress',{})}
function markDone(sub,lec){
  const p=progress();(p[sub]=p[sub]||{})[lec]=p[sub][lec]||1;store.set('progress',p);
  if(window.HUB) HUB.study.markRead(sub,lec);
}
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
/* جمع عربي صح: ساعة · ساعتين · ٣ ساعات · ١١ ساعة */
function arN(n,one,two,few,many){n=Math.abs(+n||0);if(n===1)return one;if(n===2)return two;const m=n%100;return n+' '+(m>=3&&m<=10?few:many)}
function arUnit(n,u){const S={d:['يوم','يومين','أيام','يوم'],h:['ساعة','ساعتين','ساعات','ساعة'],m:['دقيقة','دقيقتين','دقايق','دقيقة'],s:['ثانية','ثانيتين','ثواني','ثانية']}[u];return arN(n,S[0],S[1],S[2],S[3])}
function pageBase(){return location.pathname.indexOf('/pages/')>-1?'':'pages/'}
/* مسارات الفهرس بتبدأ بـ pages/ — ولو إحنا جوه pages/ لازم تتشال عشان مايبقاش pages/pages/ */
function relHref(p){ if(!p) return p; return location.pathname.indexOf('/pages/')>-1 ? String(p).replace(/^pages\//,'') : String(p); }
const H=()=>window.HUB;

/* ===== الرئيسية ===== */
function homeStats(){
  const t=HUB.build().totals;
  return [
    [HUB.build().subjects.length,'مادة'],
    [t.files,'ملف'],
    [t.questions,'سؤال'],
    [t.lessons,'شرح جاهز']
  ];
}
function renderHeroSubjects(){
  const box=$('#heroSubjects'); if(!box) return;
  box.innerHTML=HUB.build().subjects.map(s=>
    `<a class="hs-chip" href="${HUB.subjectHref(s.id)}" style="--accent:${s.accent}">
       <i aria-hidden="true"></i><span>${s.name}</span><b dir="ltr">${s.totals.questions}</b></a>`).join('');
}
function renderStats(){
  const st=$('#stats'); if(!st) return;
  st.innerHTML=homeStats().map(([v,l])=>`<span class="stat-item"><b>${v}</b>${l}</span>`).join('<i>·</i>');
}
function renderResume(){
  const box=$('#resume'); if(!box) return;
  const now=Date.now();
  /* امتحان شغّال دلوقتي: الكارت بيقوله بدل ما يقترح مراجعة مادة تانية */
  const live=HUB.build().subjects.filter(s=>s.exam)
    .find(s=>HUB.examStart(s.exam)<=now && now<HUB.examEnd(s.exam));
  if(live){
    const lhL=live.lastHour?`<a class="btn btn-ghost" href="${pageBase()}${live.lastHour.replace(/^pages\//,'')}">${live.lastHourIsNight?'مراجعة ليلة الامتحان':'ملخص آخر ساعة'}</a>`:'';
    box.innerHTML=`<div class="resume-card" style="--accent:${live.accent}">
      <div class="rc-head"><span class="rc-eyebrow">امتحان شغّال دلوقتي</span>
        <span class="rc-when">لحد ${live.exam.end||live.exam.time||''}</span></div>
      <span class="rc-sub" style="--accent:${live.accent}">${live.name}</span>
      <h2>${live.name} — الامتحان بدأ ${live.exam.time}</h2>
      <p>فاينل · ${live.exam.time}${live.exam.end?'–'+live.exam.end:''}${live.exam.room?' · قاعة '+live.exam.room:''}</p>
      <div class="rc-actions">
        <a class="btn btn-primary" href="${pageBase()}exams.html">كل المواعيد</a>
        ${lhL}
        <a class="btn btn-ghost" href="${pageBase()}my-study.html">مذاكرتي</a>
      </div>
    </div>`;
    return;
  }
  const step=HUB.study.nextStep();
  const nx=HUB.nextExam();
  const nxSub=nx?HUB.subjById(nx.subject):null;
  /* سطر الامتحان: بيظهر مرة واحدة بس هنا — مفيش تكرار في الصفحة */
  const examRow = nx ? `<div class="rc-exam" style="--accent:${(nxSub&&nxSub.accent)||'var(--brand)'}">
      <span class="tag exam">فاينل</span>
      <b>${nxSub?nxSub.name:nx.title}</b>
      <span class="rc-exam-when" dir="auto">${fmtDate(nx.date)} · ${fmtTime(nx)}${nx.room?' · قاعة '+nx.room:''}</span>
      <span class="rc-exam-left">${HUB.humanLeft(HUB.examStart(nx)-Date.now())}</span>
      <a class="chip" href="${pageBase()}exams.html">كل المواعيد</a>
    </div>` : '';
  if(!step){
    box.innerHTML=`<div class="resume-card new">
      <div class="rc-head"><span class="rc-eyebrow">اعمل إيه دلوقتي</span></div>
      <h2>لسه ما بدأتش</h2>
      <p>اختار مادة من الست تحت، وابدأ من أول محاضرة — كل محاضرة وراها اختبار قصير بيقولك إيه اللي محتاج تراجعه.</p>
      <div class="rc-actions"><a class="btn btn-primary" href="#subjects">ابدأ المذاكرة</a></div>
      ${examRow}</div>`;
    return;
  }
  const h=step.hours;
  const soon = h!=null && h>0 && h<=36;
  /* طريق واضح لملخص آخر ساعة من غير قسم «أذاكر إيه النهاردة» */
  const nxSubB = nx ? HUB.build().subjects.find(s=>s.id===nx.subject) : null;
  const lhNx = nxSubB && nxSubB.lastHour ? nxSubB.lastHour : null;
  const lhNxLabel = nxSubB && nxSubB.lastHourIsNight ? 'مراجعة ليلة الامتحان' : 'ملخص آخر ساعة';
  const simNx = nxSubB ? HUB.simHref(nxSubB.id) : null;
  /* قبل الامتحان: الزرار الأساسي بيروح لمسار مراجعة واضح (الملخص)، والمحاكاة اختيارية */
  const cta = soon ? (h<=6 ? 'مراجعة سريعة قبل الامتحان' : 'ابدأ مراجعة قبل الامتحان') : step.cta;
  const primaryHref = (soon && lhNx) ? pageBase()+lhNx.replace(/^pages\//,'') : step.href;
  const primaryIsLh = lhNx && String(primaryHref).replace(/^pages\//,'')===String(lhNx).replace(/^pages\//,'');
  const spSid = step.sid||step.id||step.subject;
  const sp = spSid ? HUB.study.subjectProgress(spSid) : null;
  const spct = sp ? sp.pct : 0;
  box.innerHTML=`<div class="resume-card" style="--accent:${step.accent}">
    <div class="rc-head"><span class="rc-eyebrow">اعمل إيه دلوقتي</span>
      <span class="rc-when">${step.why}</span></div>
    <span class="rc-sub" style="--accent:${step.accent}">${step.name}</span>
    <h2>${step.title}</h2>
    <p>${step.sub}</p>
    <div class="rc-actions">
      <a class="btn btn-primary" href="${primaryHref}">${cta}</a>
      <a class="btn btn-ghost" href="${pageBase()}my-study.html">مذاكرتي</a>
      ${(lhNx && !primaryIsLh)?`<a class="btn btn-ghost" href="${pageBase()}${lhNx.replace(/^pages\//,'')}">${lhNxLabel}</a>`:''}
      ${(soon && simNx)?`<a class="btn btn-ghost" href="${pageBase()}${simNx.replace(/^pages\//,'')}">محاكاة الفاينل — اختيارية</a>`:''}
    </div>
    <div class="rc-deco" aria-hidden="true">
      <svg viewBox="0 0 160 160" role="presentation" focusable="false">
        <circle cx="80" cy="80" r="56" fill="none" stroke="var(--line-2)" stroke-width="12"/>
        <circle cx="80" cy="80" r="56" fill="none" stroke="var(--accent)" stroke-width="12" stroke-linecap="round"
          stroke-dasharray="352" stroke-dashoffset="${Math.max(0,Math.round(352*(1-spct/100)))}" transform="rotate(-90 80 80)"/>
        <text x="80" y="88" text-anchor="middle" font-size="26" font-weight="800" fill="var(--text)" font-family="sans-serif" dir="ltr">${spct>0?spct+'%':'—'}</text>
      </svg>
      <span class="rc-deco-cap">${spct>0?'تقدمك في المادة':'لسه ما بدأتش'}</span>
      <span class="rc-deco-name">${step.name}</span>
    </div>
    ${examRow}
  </div>`;
}

function timeAgo(ts){
  const m=Math.round((Date.now()-ts)/60000);
  if(m<2) return 'دلوقتي';
  if(m<60) return 'قبل '+arUnit(m,'m');
  const h=Math.round(m/60); if(h<24) return 'قبل '+arUnit(h,'h');
  const d=Math.round(h/24); return d===1?'امبارح':'قبل '+arUnit(d,'d');
}
function renderNextExamHome(){
  const box=$('#next-exam'); if(!box) return;
  const nx=HUB.nextExam();
  if(!nx){ box.innerHTML=`<div class="panel"><h3>مفيش امتحانات جاية</h3><p class="hint">جدول الفاينلز خلص — بالتوفيق في النتيجة.</p><a class="btn btn-ghost" href="${pageBase()}exams.html">جدول الامتحانات</a></div>`; return; }
  const s=HUB.subjById(nx.subject)||{name:nx.title,accent:'#6E8BFF',id:nx.subject};
  const left=HUB.examStart(nx)-Date.now();
  const night=HUB.build().subjects.find(x=>x.id===s.id);
  box.innerHTML=`<div class="next-exam" style="--accent:${s.accent}">
    <div class="ne-main">
      <div class="ne-top"><span class="tag exam">فاينل</span>${String(nx.title).indexOf(String(s.name))>-1?'':`<span class="ne-sub">${s.name}</span>`}</div>
      <h2>${nx.title}</h2>
      <div class="ne-when">${fmtDate(nx.date)} · ${fmtTime(nx)}${nx.room?' · قاعة '+nx.room:''}</div>
    </div>
    <div class="ne-side">
      <span class="ne-left">${HUB.humanLeft(left)}</span>
      <div class="ne-actions">
        <a class="btn btn-primary" href="${HUB.subjectHref(s.id)}">مراجعة المادة</a>
        ${night&&night.night?`<a class="btn btn-ghost" href="${pageBase()}${night.night.replace(/^pages\//,'')}">ليلة الامتحان</a>`:''}
        <a class="btn btn-ghost" href="${pageBase()}exams.html">كل المواعيد</a>
      </div>
    </div></div>`;
}
function renderTodayHome(){
  const box=$('#today'); if(!box) return;
  const tasks=HUB.study.todayTasks(4);
  if(!tasks.length){box.innerHTML='';return}
  box.innerHTML=`<div class="sec-head"><div><h2>أذاكر إيه النهاردة؟</h2>
      <p>${tasks.length} مهام على حسب أقرب امتحان وتقدمك</p></div>
      <a class="chip" href="${pageBase()}plan.html">افتح خطة المذاكرة ←</a></div>
    <div class="task-list">${tasks.map(t=>`<div class="task" style="--accent:${t.accent}">
      <div class="t-ico">${t.kind==='review'?'↺':t.kind==='mock'?'⌛':'▸'}</div>
      <div class="t-body"><b>${t.title}</b><span>${t.sub}</span></div>
      <div class="t-acts"><a class="chip quiz" href="${t.href}">${t.cta}</a></div>
    </div>`).join('')}</div>`;
}
function subjectCard(s){
  const pr=HUB.study.subjectProgress(s.id);
  const ex=s.exam;
  const examLine=ex?`فاينل ${fmtDate(ex.date)}`:'';
  const stateLine=s.totals.lessons<s.totals.lectures
    ? `الشرح: ${s.totals.lessons} من ${s.totals.lectures} محاضرة`
    : `${s.totals.lessons} شرح جاهز`;
  return `<a class="subject-card" href="${HUB.subjectHref(s.id)}" style="--accent:${s.accent}">
    <div class="top"><div class="icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[s.icon]||ICONS.code}</svg></div>
    <span class="code">${s.code}</span>
    <span class="sc-pct" title="تقدمك في المادة" dir="ltr">${pr.pct}%</span></div>
    <div><h3>${s.name}</h3><p>${s.blurb}</p></div>
    <div class="sc-line">${examLine?`<span class="sc-exam">${examLine}</span>`:''}
      <span class="sc-counts">${s.totals.lectures} محاضرة · ${s.totals.questions} سؤال</span></div>
    <div class="bar"><i style="width:${pr.pct}%"></i></div>
    <div class="foot"><span>${stateLine}</span><span class="go">${pr.quiz?`✓ ${pr.quiz}/${pr.total}`:'افتح ←'}</span></div>
  </a>`;
}
/* ===== ظهور هادي للعناصر عند التمرير (بيتحترم prefers-reduced-motion) ===== */
function revealInit(){
  const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets=$$('main > section');
  if(reduce||!('IntersectionObserver' in window)){ targets.forEach(t=>t.classList.add('is-in')); return; }
  targets.forEach((t,i)=>{ t.classList.add('reveal'); t.style.setProperty('--rd',(i*60)+'ms'); });
  const io=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); } });
  },{rootMargin:'0px 0px -8% 0px',threshold:.06});
  targets.forEach(t=>io.observe(t));
  /* شبكة أمان: أي حاجة ما اتكشفتش خلال ١.٢ ثانية تظهر عادي */
  setTimeout(()=>targets.forEach(t=>t.classList.add('is-in')),1200);
}

function renderHome(){
  const box=$('#subjectCards'); if(!box)return;
  box.innerHTML=HUB.build().subjects.map(subjectCard).join('');
  revealInit();
}
function renderErrors(){
  const box=$('#my-errors'); if(!box) return;
  const r=HUB.study.reviewStats();
  if(!r.pending){
    box.innerHTML=`<div class="err-card ok">
      <div><b>مفيش أسئلة غلط مسجلة</b><p>أي سؤال تغلط فيه في اختبار أو امتحان تجريبي بيتسجل هنا لحد ما تجاوبه صح مرتين.</p></div>
      <a class="chip" href="${pageBase()}review.html">صفحة المراجعة</a></div>`;
    return;
  }
  box.innerHTML=`<div class="err-card">
    <div class="ec-main"><b>${r.pending===1?'سؤال واحد محتاج مراجعة':r.pending===2?'سؤالين محتاجين مراجعة':r.pending+' أسئلة محتاجة مراجعة'}</b>
      <p>${r.bySubject.slice(0,3).map(x=>`<span class="ec-sub" style="--accent:${x.accent}">${x.name} ${x.count}</span>`).join(' ')}</p></div>
    <a class="btn btn-primary" href="${pageBase()}review.html">راجع أخطائي</a></div>`;
}
function renderUpdates(){
  const box=$('#updates'); if(!box) return;
  const rows=HUB.updates(4);
  if(!rows.length){box.innerHTML='';return}
  box.innerHTML=`<div class="sec-head"><div><h2>آخر الإضافات</h2><p>اللي اتجهّز في المحتوى — من تواريخ المراجعة الفعلية</p></div>
      <a class="chip" href="${pageBase()}recent.html">عرض الكل ←</a></div>
    <div class="upd-list">${rows.map(r=>`<a class="upd" href="${r.href}" style="--accent:${r.accent}">
      <span class="u-sub">${r.name}</span>
      <span class="u-what">${r.lessons} شرح + ${r.questions} سؤال</span>
      <span class="u-date">${r.date}</span></a>`).join('')}</div>`;
}

/* ===== صفحة المادة ===== */
function stateChip(item){
  if(item.state==='full') return '<span class="cstate cs-full">متاح بالكامل</span>';
  if(item.state==='partial') return item.lesson
    ? '<span class="cstate cs-quiz">الاختبار قيد التجهيز</span>'
    : '<span class="cstate cs-exp">الشرح قيد التجهيز</span>';
  return '<span class="cstate cs-file">الملف الأصلي متاح</span>';
}
function lectureRow(s,item){
  const st=item.core?HUB.study.stateOf(s.id,item.n):null;
  const acts=[];
  if(item.guide) acts.push(`<a class="chip" href="${relHref(item.guide)}">الشرح الكامل</a>`);
  if(item.lesson) acts.push(`<a class="chip" href="${HUB.lessonHref(s.id,item.n)}">${item.guide?'شرح مختصر':'الشرح'}</a>`);
  const fname=String(item.file||'').split('/').pop();
  acts.push(`<a class="chip file-chip" href="${HUB.fileUrl(s.id,item.file)}" target="_blank" rel="noopener" title="${fname}">${fname||'الملف'}</a>`);
  if(item.core || item.practiceHref){
    acts.push(item.quiz
      ? `<a class="chip quiz" href="${HUB.quizHref(s.id,item.n)}">اختبر نفسك</a>`
      : (item.practiceHref
          ? `<a class="chip quiz" href="${pageBase()}${item.practiceHref.replace(/^pages\//,'')}">تدريب من البنك</a>`
          : '<span class="chip is-off" aria-disabled="true">مفيش تدريب مستقل</span>'));
  }
  const GLYPH={tutorial:'ت',lab:'ل',sheet:'و',drill:'ت',summary:'م',reference:'ر',book:'ك',quiz:'س',mock:'خ',assignment:'ت',dataset:'د'};
  const badge=item.unit?String(item.unit).padStart(2,'0'):(GLYPH[item.kind]||(item.n||'·'));
  const unitNote=item.unit&&item.n&&String(item.unit).padStart(2,'0')!==String(item.n)?`<span class="unit-note" title="رقم الوحدة في الدليل">وحدة ${item.unit}</span>`:'';
  return `<div class="lec-row" style="--accent:${s.accent}">
    <div class="num">${badge}</div>
    <div class="lr-body">
      <b>${item.title}</b>
      <div class="lr-meta"><span class="k">${HUB.KIND_LABEL[item.kind]||'ملف'}</span>
        ${unitNote}<span>≈ ${item.minutes} دقيقة</span>${stateChip(item)}</div>
    </div>
    <div class="lr-acts">${st?`<span class="stu ${st.cls}">${st.label}</span>`:''}${acts.join('')}</div></div>`;
}
function mapCells(s){
  const c=s.counts||{};
  const cells=[
    ['محاضرات',c.lectures||0,(s.totals.lessonsCore||0)+' مشروحة'],
    ['توتوريال ولاب',(c.tutorials||0)+(c.labs||0),'ملفات مساندة'],
    ['تمارين وورق عمل',c.sheets||0,'تدريبات'],
    ['ملخصات ومراجعات',c.summaries||0,'قبل الامتحان'],
    ['أسئلة اختيار',s.totals.mcq||0,'في كل البنوك'],
    ['صح / خطأ',s.totals.tf||0,'أسئلة حكم'],
    ['أسئلة كتابة',s.totals.written||0,'بحلول نموذجية'],
    ['سؤال/إجابة',s.totals.qa||0,'بنك سؤال بإجابته'],
    ['صفحات الشرح',c.guideUnits||0,'وحدات كاملة'],
    ['امتحان تجريبي',s.mock?'متاح':'—','إعدادات تدريبية'],
    ['ليلة الامتحان',s.night?'متاح':'قيد التجهيز',''],
    ['آخر ساعة',s.extras.lastHour?(s.lastHourIsNight?'ليلة الامتحان':'متاح'):'قيد التجهيز','']
  ];
  return cells.filter(x=>x[1]!==0&&x[1]!=='0').map(([t,v,sub])=>{
    const off=v==='قيد التجهيز'||v==='—';
    return `<div class="map-cell${off?' off':''}"><b>${v}</b><span>${t}</span>${sub?`<i>${sub}</i>`:''}</div>`;
  }).join('');
}
function renderSubject(){
  const root=$('#subject'); if(!root)return;
  const sid=root.dataset.subject;
  const s=HUB.build().subjects.find(x=>x.id===sid);
  if(!s){root.innerHTML='<div class="panel"><h3>المادة مش موجودة</h3></div>';return}
  document.title=`${s.name} — ${SITE.name}`;
  document.documentElement.style.setProperty('--accent',s.accent);
  const pr=HUB.study.subjectProgress(sid);
  const nx=HUB.study.nextLecture(sid);
  const ex=s.exam;
  const exLine=ex?`${fmtDate(ex.date)} · ${fmtTime(ex)}${ex.room?' · قاعة '+ex.room:''} · ${HUB.humanLeft(HUB.examStart(ex)-Date.now())}`:'مفيش امتحان مسجل';
  const cta=nx?(nx.lesson?HUB.lessonHref(sid,nx.n):HUB.fileUrl(sid,nx.file)):'#lectures';
  const quick=[
    `<a class="btn btn-primary" href="${cta}">${pr.quiz?'استكمال المذاكرة':'ابدأ المذاكرة'}</a>`,
    s.mock?`<a class="btn btn-ghost" href="${HUB.simHref(sid)}">محاكاة الفاينل</a>`:'',
    s.lastHour?`<a class="btn btn-ghost" href="${pageBase()}${s.lastHour.replace(/^pages\//,'')}">${s.lastHourIsNight?'مراجعة ليلة الامتحان':'ملخص آخر ساعة'}</a>`:'',
    s.extras.lastLecture?`<a class="btn btn-ghost" href="${pageBase()}last-lecture-en.html">مراجعة آخر محاضرة</a>`:'',
    s.night?`<a class="btn btn-ghost" href="${pageBase()}${s.night.replace(/^pages\//,'')}">ليلة الامتحان</a>`:'',
    s.guideHub&&s.counts.guideUnits?`<a class="btn btn-ghost" href="${relHref(s.guideHub)}">الشرح الكامل (${s.counts.guideUnits} وحدات)</a>`:'',
    s.pdfBankHref&&s.counts.pdfBank?`<a class="btn btn-ghost" href="${relHref(s.pdfBankHref)}">بنك ملف الدكتور (${s.counts.pdfBank} سؤال)</a>`:''
  ].filter(Boolean).join('');
  root.innerHTML=`
    <div class="subj-head" style="--accent:${s.accent}">
      <div class="sh-main">
        <div class="icon"><svg viewBox="0 0 24 24">${ICONS[s.icon]||''}</svg></div>
        <div>
          <span class="code">${s.code}</span>
          <h1>${s.name}</h1>
          <p>${s.blurb}</p>
        </div>
      </div>
      <div class="sh-meta">
        <span class="pill">${ex?'📅 فاينل: '+exLine:'📅 مفيش امتحان مسجل'}</span>
        <span class="pill">${s.counts.files} ملف · ${s.counts.lectures} محاضرة${s.counts.tutorials?' · '+s.counts.tutorials+' توتوريال':''}${s.counts.labs?' · '+s.counts.labs+' لاب':''}</span>
        <span class="pill">${s.totals.questions} سؤال (${s.totals.mcq} اختيار${s.totals.tf?' · '+s.totals.tf+' صح/خطأ':''}${s.totals.written?' · '+s.totals.written+' كتابة':''}${s.totals.qa?' · '+s.totals.qa+' سؤال/إجابة':''})</span>
        <span class="pill">${pr.quiz} من ${pr.total} اختبار محلول</span>
      </div>
      <div class="sh-actions">${quick}</div>
      <div class="prog-line"><span>تقدمك: ${pr.quiz} من ${pr.total} اختبار محلول</span><b dir="ltr">${pr.pct}%</b></div>
      <div class="bar" role="progressbar" aria-valuenow="${pr.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="تقدمك في المادة"><i style="width:${pr.pct}%"></i></div>
    </div>

    <section>
      <div class="tabs" role="tablist">
        <button class="on" data-tab="lectures" role="tab">المحاضرات (${s.lectures.length})</button>
        <button data-tab="files" role="tab">السكاشن والملفات (${s.files.length})</button>
        <button data-tab="bank" role="tab">بنك الأسئلة (${s.totals.questions})</button>
        <button data-tab="mock" role="tab">الامتحان التجريبي</button>
      </div>
      <div id="tabBody"></div>
    </section>

    <section class="map-sec">
      <div class="sec-head"><div><h2>خريطة المنهج</h2>
        <p>حالة تجهيز المحتوى — مستقلة عن تقدمك أنت</p></div></div>
      <div class="map-grid">${mapCells(s)}</div>
      <div class="legend-states">
        <span class="cstate cs-full">متاح بالكامل</span>
        <span class="cstate cs-file">الملف الأصلي متاح</span>
        <span class="cstate cs-exp">الشرح قيد التجهيز</span>
        <span class="cstate cs-quiz">الاختبار قيد التجهيز</span>
      </div>
    </section>`;

  const bodies={
    lectures:()=>`<div class="lectures">${s.lectures.map(l=>lectureRow(s,l)).join('')}</div>`,
    files:()=>{
      const extra=REVIEW.filter(r=>r.sid===s.id||r.sub===s.name).map(r=>`<div class="lec-row">
        <div class="num">★</div><div class="lr-body"><b>${r.title}</b>
        <div class="lr-meta"><span class="k">ملف مراجعة</span><span>${r.meta}</span></div></div>
        <div class="lr-acts"><a class="chip" href="${r.file}" target="_blank" rel="noopener">افتح</a></div></div>`).join('');
      const gOnly=(s.guideOnly||[]).filter(g=>g.href).map(g=>`<div class="lec-row" style="--accent:${s.accent}">
        <div class="num">${String(g.unit).padStart(2,'0')}</div>
        <div class="lr-body"><b>${g.title}</b>
          <div class="lr-meta"><span class="k">وحدة شرح</span><span>${g.mcq} سؤال</span><span class="cstate cs-full">متاح بالكامل</span></div></div>
        <div class="lr-acts"><a class="chip" href="${relHref(g.href)}">الشرح الكامل</a></div></div>`).join('');
      return `<div class="lectures">${s.files.map(l=>lectureRow(s,l)).join('')}${gOnly}${extra}</div>`;
    },
    bank:()=>{
      const rows=s.lectures.filter(l=>l.quiz).map(l=>{
        const st=HUB.study.stateOf(sid,l.n);
        return `<div class="bank-row"><div><b>${HUB.KIND_LABEL[l.kind]} ${l.n}: ${l.title}</b>
          <span>${l.quiz} سؤال · <span class="stu ${st.cls}">${st.label}</span></span></div>
          <a class="chip quiz" href="${HUB.quizHref(sid,l.n)}">ابدأ</a></div>`;
      }).join('');
      const none=s.lectures.filter(l=>!l.quiz).map(l=>`<div class="bank-row off"><div><b>${HUB.KIND_LABEL[l.kind]} ${l.n}: ${l.title}</b>
          <span>الاختبار قيد التجهيز</span></div><span class="chip is-off">قريب</span></div>`).join('');
      const srcs=[];
      if(s.counts.quizMcq) srcs.push(`${s.counts.quizMcq} سؤال اختيار في بنك الاختبارات (${s.counts.quizBanks} اختبار)`);
      if(s.counts.guideMcq) srcs.push(`${s.counts.guideMcq} سؤال في صفحات الشرح الكامل`);
      if(s.counts.pdfBank) srcs.push(`${s.counts.pdfBank} سؤال في بنك ملف الدكتور`);
      if(s.counts.englishBank) srcs.push(`${s.counts.englishBank} سؤال في بنك قسم الإنجليزي`);
      if(s.totals.tf) srcs.push(`${s.totals.tf} صح/خطأ`);
      if(s.totals.written) srcs.push(`${s.totals.written} سؤال كتابة بحلول نموذجية`);
      if(s.totals.qa) srcs.push(`${s.totals.qa} سؤال/إجابة من بنك المادة`);
      return `<div class="panel"><h3>${s.totals.questions} سؤال مختلف في المادة</h3>
        <p class="hint">${srcs.join(' · ')}. الأسئلة المتكررة بين بنكين بتتحسب مرة واحدة.</p>
        <p class="hint" style="margin-top:-4px">«سؤال كتابة» = سؤال مقالي بحل نموذجي بيتصحح بالمعنى · «سؤال/إجابة» = بنك أسئلة بإجابتها النموذجية. النوعين منفصلين ومش بيتحسبوا مرتين.</p>
        <div class="bank-list">${rows}${none}</div></div>`;
    },
    mock:()=>`<div class="panel"><h3>امتحان تجريبي — ${s.name}</h3>
      <p class="hint">${s.mock?(s.mockDraw?('المحاكاة بتسحب '+s.mockDraw+' سؤال من '+s.mockPool+' سؤال مؤهل للمحاكاة في المادة'):('المحاكاة بتسحب من '+s.mock.questions+' سؤال في بنك المادة'))+('، بمؤقت، والإجابة بتتصحح في الآخر.'):'لسه مفيش أسئلة كفاية لامتحان تجريبي.'}</p>
      <div class="note">إعدادات المحاكاة: أسئلة من بنك المحاضرات، مدة ٤٥ دقيقة، تصحيح تلقائي للاختيار من متعدد.
        توزيع الدرجات الرسمي للمادة مش مؤكد — دي محاكاة تدريبية.</div>
      <div class="hero-actions">${s.mock?`<a class="btn btn-primary" href="${HUB.simHref(sid)}">ابدأ المحاكاة</a>`:''}
      <a class="btn btn-ghost" href="${pageBase()}review.html">راجع أخطائك</a></div>
      <div class="note" style="margin-top:18px">${s.night?`ليلة الامتحان: <b><a href="${pageBase()}${s.night.replace(/^pages\//,'')}" style="color:var(--brand);font-weight:800">افتح صفحة ليلة الامتحان ←</a></b>`:'ليلة الامتحان: <b>قيد التجهيز</b> — هتتضاف كصفحة لكل مادة.'}</div></div>`
  };
  function draw(tab){
    $('#tabBody').innerHTML=(bodies[tab]||bodies.lectures)();
    $$('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
  }
  $$('.tabs button').forEach(b=>b.onclick=()=>draw(b.dataset.tab));
  draw('lectures');
}
/* ===== المواعيد ===== */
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
        ${s?`<a class="chip" style="font-size:11.5px;padding:5px 10px" href="${s.id}.html">مراجعة المادة</a>`:''}</div></div>`}).join('');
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
      m.textContent=p.d>0?`بعد ${arUnit(p.d,'d')} و ${arUnit(p.h,'h')}`:`بعد ${arUnit(p.h,'h')} و ${arUnit(p.m,'m')}`});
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

/* ===== البحث ===== */
function renderSearch(){
  const inp=$('#searchInput'); if(!inp) return;
  const box=$('#searchResults');
  const items=[];
  HUB.build().subjects.forEach(s=>{
    s.items.forEach(it=>{
      const L=(typeof LESSONS!=='undefined')&&it.n?LESSONS[s.id+':'+it.n]:null;
      const terms=L&&L.terms?L.terms.map(t=>Array.isArray(t)?t[0]+' '+(t[1]||''):((t.w||'')+' '+(t.ar||''))).join(' '):'';
      items.push({
        t:it.title, s:s.name+' · '+(HUB.KIND_LABEL[it.kind]||'ملف'), accent:s.accent,
        href:relHref(it.guide)||(it.core&&it.lesson?HUB.lessonHref(s.id,it.n):HUB.fileUrl(s.id,it.file)),
        hay:(it.title+' '+s.name+' '+s.en+' '+s.code+' '+(s.keywords||'')+' '+it.n+' '+terms).toLowerCase()
      });
    });
  });
  inp.oninput=()=>{
    const v=inp.value.trim().toLowerCase();
    if(!v){box.innerHTML='';return}
    const hits=items.filter(i=>i.hay.includes(v)).slice(0,8);
    box.innerHTML=hits.length?hits.map(h=>`<a class="lec-row" href="${h.href}" style="--accent:${h.accent}">
      <div class="num">↗</div><div class="lr-body"><b>${h.t}</b><div class="lr-meta"><span>${h.s}</span></div></div></a>`).join('')
      :`<div class="note">مفيش نتايج لـ«${v}» — جرّب كلمة تانية أو بالإنجليزي.</div>`;
  };
}

document.addEventListener('DOMContentLoaded',()=>{
  themeInit();renderStats();renderHeroSubjects();renderResume();
  renderHome();renderErrors();renderUpdates();renderSubject();renderExams();renderSearch();renderCountdown();
});
