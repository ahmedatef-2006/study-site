/* ===== صفحة الدرس ===== */
(function(){
  const p=new URLSearchParams(location.search);
  const sid=p.get('s'), lid=p.get('l');
  const s=SUBJECTS.find(x=>x.id===sid);
  const lec=s&&s.lectures.find(l=>l.n===lid);
  const key=sid+':'+lid;
  const L=(typeof LESSONS!=='undefined')?LESSONS[key]:null;
  const EN=(typeof L10N_EN!=='undefined'&&L10N_EN[key])?L10N_EN[key]:null;
  const root=document.getElementById('lesson');
  if(!s||!lec){
    root.innerHTML='<div class="empty-state"><b>المحاضرة مش موجودة</b><p>الرابط قديم أو المحاضرة اتشالت من المادة.</p><a class="btn btn-ghost" href="../index.html">رجوع للمواد</a></div>';
    return;
  }
  document.documentElement.style.setProperty('--accent',s.accent);
  document.title=`${lec.title} — ${s.name}`;
  const idx=s.lectures.findIndex(l=>l.n===lid);
  const prev=s.lectures[idx-1], next=s.lectures[idx+1];
  let lang=store.get('lang','ar'), focus=store.get('focus',false);
  if(focus) document.body.classList.add('focus');

  const T={
    ar:{summary:'الخلاصة',concepts:'الشرح',terms:'المصطلحات',check:'اختبر فهمك',openFile:'ملف الدكتور',
        source:'المصدر',pages:'صفحات',reviewed:'آخر مراجعة',orig:'محتوى الملف',simp:'شرحنا',extra:'مثالنا',
        opened:'فتحتها',checkDone:'سؤال الفهم ✓',best:'أفضل نتيجة',mastered:'متقنة',notMastered:'لسه مش متقنة',
        save:'احفظ للمراجعة',saved:'محفوظة ✓',study:'وضع المذاكرة',studyOff:'خروج من وضع المذاكرة',
        index:'فهرس المفاهيم',prev:'السابق',next:'التالي',report:'أبلغ عن خطأ',quiz:'اختبار المحاضرة',
        localOnly:'التقدم محفوظ على المتصفح ده فقط.',notTranslated:'النسخة الإنجليزية للجزء ده لسه مش جاهزة — معروض النص الأصلي',
        needsReview:'يحتاج مراجعة',missing:'الشرح مش موجود لسه',whyRight:'صح ✓',whyWrong:'الإجابة الصح:'},
    en:{summary:'Summary',concepts:'Explanation',terms:'Key terms',check:'Check your understanding',openFile:"Doctor's file",
        source:'Source',pages:'pages',reviewed:'last reviewed',orig:'file content',simp:'our explanation',extra:'our example',
        opened:'Opened',checkDone:'Concept check ✓',best:'Best score',mastered:'Mastered',notMastered:'Not mastered yet',
        save:'Save for later',saved:'Saved ✓',study:'Study mode',studyOff:'Exit study mode',
        index:'Concept index',prev:'Previous',next:'Next',report:'Report an error',quiz:'Lecture quiz',
        localOnly:'Progress is saved in this browser only.',notTranslated:'English for this part is not ready yet — showing the original text',
        needsReview:'Needs review',missing:'No explanation yet',whyRight:'Correct ✓',whyWrong:'Correct answer:'}
  };
  const t=k=>(lang==='en'?T.en:T.ar)[k];

  PROG.markOpened(key);

  function sourceCard(){
    const f=(L&&L.source&&L.source.file)?L.source.file:lec.file;
    const pages=(L&&L.source&&L.source.pages)?L.source.pages:'—';
    const name=decodeURIComponent(f.split('/').pop());
    const needReview=!L||L.needs_input||!L.concepts||!L.concepts.length;
    return `<div class="src-card">
      <div class="src-main"><b>${t('source')}: <span dir="ltr">${esc(name)}</span></b>
        <p class="t">${esc(s.name)} · ${esc(lec.n)} · ${t('pages')}: <span dir="ltr">${esc(pages)}</span> · ${t('reviewed')}: <span dir="ltr">${esc((L&&L.reviewed)||'—')}</span></p>
        <div class="legend"><span class="orig">${t('orig')}</span><span class="simp">${t('simp')}</span>
        ${needReview?`<span class="need">${t('needsReview')}</span>`:''}</div></div>
      <a class="chip" href="../${esc(lec.file)}" target="_blank" rel="noopener">${t('openFile')}</a></div>`;
  }

  function statusLine(){
    const e=PROG.get(key), m=PROG.isMastered(key);
    const bits=[];
    bits.push(`<span class="chip ${e.opened?'on':''}">${t('opened')}: ${e.opened?'✓':'—'}</span>`);
    bits.push(`<span class="chip ${e.check?'on':''}">${t('checkDone')}: ${e.check?'✓':'—'}</span>`);
    bits.push(`<span class="chip">${t('best')}: ${e.best==null?'—':e.best+'%'}</span>`);
    bits.push(`<span class="chip ${m?'on':''}">${m?t('mastered'):t('notMastered')}</span>`);
    return bits.join('');
  }

  function conceptBlocks(){
    if(!L||L.needs_input||!L.concepts||!L.concepts.length){
      return `<div class="card"><div class="empty-state"><b>${t('missing')}</b>
        <p>الملف الأصلي موجود ومفتوح من فوق، لكن النص فيه مش قابل للاستخراج آليًا (سكانر/صور) أو المحتوى لسه مااتراجعش. مفيش محتوى مخترع هنا.</p>
        <a class="chip" href="../${esc(lec.file)}" target="_blank" rel="noopener">${t('openFile')}</a></div></div>`;
    }
    return L.concepts.map((c,ci)=>{
      const exEn=EN&&EN.ex?EN.ex[ci]:null;
      const showAr=lang!=='en', showEn=lang!=='ar';
      const enReady=!!(c.body_en&&c.body_en.trim());
      const exReady=lang==='ar'?true:!!exEn;
      return `<article class="concept" id="c${ci}">
        <header class="c-head"><span class="c-idx">${ci+1}</span>
          <b dir="ltr">${esc(c.en)}</b><span class="c-ar">${esc(c.ar)}</span>
          ${c.page?`<span class="page">${esc(c.page)}</span>`:''}</header>
        ${showEn?`<div class="c-block"><span class="c-label">English</span>
          ${enReady?`<div class="en" dir="ltr" lang="en">${esc(c.body_en)}</div>`:`<div class="miss-en">${t('notTranslated')}</div>`}</div>`:''}
        ${showAr?`<div class="c-block"><span class="c-label">بالمصري</span>
          <p dir="rtl" lang="ar">${esc(c.body_ar)}</p></div>`:''}
        ${c.example?`<div class="example"><span class="c-label">${t('extra')}</span>
          <div dir="${lang==='en'&&exEn?'ltr':'rtl'}">${esc(lang==='en'&&exEn?exEn:c.example)}</div>
          ${lang!=='ar'&&!exEn?`<div class="miss-en">${t('notTranslated')}</div>`:''}</div>`:''}
      </article>`;
    }).join('');
  }

  function toc(){
    if(!L||!L.concepts||!L.concepts.length) return '';
    return `<nav class="toc" aria-label="${t('index')}"><b>${t('index')}</b>
      ${L.concepts.map((c,i)=>`<a href="#c${i}"><span>${i+1}</span>${esc(lang==='en'?c.en:c.ar)}</a>`).join('')}</nav>`;
  }

  function checkBlock(){
    if(!L||!L.check) return '';
    const c=L.check, useEn=(lang==='en'&&EN&&EN.q&&EN.o);
    const q=useEn?EN.q:c.q, opts=useEn?EN.o:c.o, why=useEn?(EN.w||c.w):c.w, dir=useEn?'ltr':'rtl';
    const e=PROG.get(key);
    return `<section class="check" id="chk"><h2>${t('check')} ${e.check?'· <span class="ok">✓</span>':''}</h2>
      <p class="q" dir="${dir}">${esc(q)}</p>
      <div class="opts" dir="${dir}">${opts.map((o,k)=>`<button class="opt" type="button" data-k="${k}"><span class="k">${'أبجد'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>
      <div class="explain" id="cex" role="status" aria-live="polite"></div></section>`;
  }

  function render(){
    root.innerHTML=`
      <div class="lesson-top">
        <div class="lt-text"><h1>${esc(lec.title)}</h1>
          <div class="sub">${esc(s.name)} · ${esc(lec.n)} · ${esc(lec.meta||'')}</div></div>
        <div class="toolbar">
          <div class="seg" role="group" aria-label="لغة الشرح">
            <button type="button" data-l="ar" aria-pressed="${lang==='ar'}">مصري</button>
            <button type="button" data-l="en" aria-pressed="${lang==='en'}">English</button>
            <button type="button" data-l="both" aria-pressed="${lang==='both'}">الاتنين</button>
          </div>
          <button class="chip" type="button" id="bmBtn">${PROG.isBookmarked(key)?t('saved'):t('save')}</button>
          <button class="chip" type="button" id="focusBtn">${focus?t('studyOff'):t('study')}</button>
        </div>
      </div>
      <div class="status-row">${statusLine()}</div>
      ${sourceCard()}
      <div class="lesson-grid">
        <div class="lesson-body">
          <div class="card"><h2>${t('summary')}</h2>
            ${lang!=='en'?`<p dir="rtl">${esc(L?L.summary_ar:'')}</p>`:''}
            ${lang!=='ar'?(L&&L.summary_en?`<p class="en" dir="ltr" lang="en">${esc(L.summary_en)}</p>`:`<div class="miss-en">${t('notTranslated')}</div>`):''}
          </div>
          ${conceptBlocks()}
          ${(L&&L.terms&&L.terms.length)?`<div class="card"><h2>${t('terms')}</h2><div class="terms">
            ${L.terms.map(x=>`<div class="term-row"><b dir="ltr">${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div></div>`:''}
          ${checkBlock()}
        </div>
        <aside class="lesson-side">${toc()}</aside>
      </div>
      <div class="nav2">
        ${prev?`<a class="chip" href="lesson.html?s=${sid}&l=${prev.n}">→ ${esc(prev.title)}</a>`:'<span></span>'}
        ${next?`<a class="chip" href="lesson.html?s=${sid}&l=${next.n}">${esc(next.title)} ←</a>`:'<span></span>'}
      </div>
      <div class="card foot-card">
        <div><b>فيه غلطة في الشرح؟</b>
          <div class="sub">البلاغ بيفتح Issue عامة على GitHub — أي حد يقدر يشوفها، ومحتاجة حساب GitHub. متكتبش فيها بيانات شخصية.</div>
          <div class="sub">${t('localOnly')}</div></div>
        <div class="toolbar">
          <a class="chip" target="_blank" rel="noopener" href="https://github.com/ahmedatef-2006/study-site/issues/new?title=${encodeURIComponent('خطأ في '+s.name+' - المحاضرة '+lec.n)}&body=${encodeURIComponent('الدرس: '+lec.title+'\nالرابط: '+location.href+'\n\nالخطأ: ')}">${t('report')}</a>
          <a class="chip quiz" href="quiz.html?s=${sid}&l=${lid}">${t('quiz')}</a>
        </div>
      </div>`;
    bind();
  }

  function bind(){
    $$('.seg button',root).forEach(b=>b.addEventListener('click',()=>{
      lang=b.dataset.l; store.set('lang',lang); render();
    }));
    const bm=$('#bmBtn');
    if(bm) bm.addEventListener('click',()=>{PROG.toggleBookmark(key); render();});
    const fb=$('#focusBtn');
    if(fb) fb.addEventListener('click',()=>{
      focus=!focus; store.set('focus',focus); document.body.classList.toggle('focus',focus); render();
    });
    const c=L&&L.check; if(!c) return;
    const useEn=(lang==='en'&&EN&&EN.q&&EN.o);
    const opts=useEn?EN.o:c.o, why=useEn?(EN.w||c.w):c.w, ans=c.a;
    $$('#chk .opt',root).forEach(b=>b.addEventListener('click',()=>{
      if(root.dataset.answered) return; root.dataset.answered='1';
      const k=+b.dataset.k, all=$$('#chk .opt',root);
      all[ans].classList.add('correct');
      if(k!==ans) all[k].classList.add('wrong');
      const ex=$('#cex'); ex.style.display='block';
      ex.innerHTML=`<b>${k===ans?t('whyRight'):t('whyWrong')+' '+esc(opts[ans])}</b><br>${esc(why||'')}
        <br><a href="#c0">راجع أول مفهوم ←</a>`;
      if(k===ans) PROG.markCheck(key);
      const row=$('.status-row'); if(row) row.innerHTML=statusLine();
    }));
  }

  render();
})();
