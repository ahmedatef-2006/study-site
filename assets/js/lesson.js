/* ===== صفحة الدرس — الشرح بالعربي/الإنجليزي/الاتنين ===== */
(function(){
  const p=new URLSearchParams(location.search);
  const sid=p.get('s'), lid=p.get('l');
  const s=SUBJECTS.find(x=>x.id===sid);
  const lec=s&&s.lectures.find(l=>l.n===lid);
  const key=sid+':'+lid, L=(typeof LESSONS!=='undefined')?LESSONS[key]:null;
  const EN=(typeof L10N_EN!=='undefined'&&L10N_EN[key])?L10N_EN[key]:null;
  const root=document.getElementById('lesson');
  if(!s||!lec){root.innerHTML='<div class="tpl">الدرس مش موجود. <a href="../index.html">رجوع للمواد</a></div>';return}
  document.documentElement.style.setProperty('--accent',s.accent);
  document.title=`${lec.title} — ${s.name}`;
  const idx=s.lectures.findIndex(l=>l.n===lid);
  const prev=s.lectures[idx-1], next=s.lectures[idx+1];
  let lang=store.get('lang','ar'), focus=store.get('focus',false);
  if(focus) document.body.classList.add('focus');

  const T={
    ar:{summary:'خلاصة المحاضرة',concepts:'الشرح — مفهوم مفهوم',terms:'مصطلحات المحاضرة',check:'اختبر فهمك',
        openFile:'افتح ملف الدكتور',source:'المصدر الأصلي',pages:'الصفحات',reviewed:'آخر مراجعة للشرح',
        legendOrig:'محتوى المنهج الأصلي = الملف',legendSimp:'الشرح المبسط = من إعدادنا',
        example:'مثال',opened:'فتحت المحاضرة',mastered:'أتقنت المحاضرة',notMastered:'لسه مش متقنة',
        needsReview:'يحتاج مراجعة',notTranslated:'النسخة الإنجليزية للجزء ده لسه مش جاهزة — بنعرض النص الأصلي',
        focusOn:'وضع تركيز',focusOff:'خروج من وضع التركيز',prev:'السابق',next:'التالي',
        report:'أبلغ عن خطأ',quiz:'اختبار المحاضرة',whyRight:'صح ✓',whyWrong:'الإجابة الصح:',
        reviewThis:'راجع الجزء ده',readLine:'محاضرة اتفتحت',masterLine:'محاضرة متقنة',
        bestScore:'أحسن نتيجة في اختبار المحاضرة',noScore:'لسه مااختبرتش',fileOnly:'ملف فقط',withLesson:'فيه شرح',withQuiz:'فيه شرح + أسئلة',
        progressNote:'التقدم محفوظ على المتصفح ده فقط.',markMastered:'اعتبرها متقنة',unmarkMastered:'شيل علامة الإتقان',
        summaryEn:'Summary',back:'رجوع'},
    en:{summary:'Lecture summary',concepts:'Explanation, concept by concept',terms:'Key terms',check:'Check your understanding',
        openFile:"Open the doctor's file",source:'Source file',pages:'Pages',reviewed:'Explanation last reviewed',
        legendOrig:"Course content = the file",legendSimp:'Simplified explanation = ours',
        example:'Example',opened:'Opened',mastered:'Mastered',notMastered:'Not mastered yet',
        needsReview:'Needs review',notTranslated:'The English version of this part is not ready yet — showing the original text',
        focusOn:'Focus mode',focusOff:'Exit focus mode',prev:'Previous',next:'Next',
        report:'Report an error',quiz:'Lecture quiz',whyRight:'Correct ✓',whyWrong:'Correct answer:',
        reviewThis:'Review this part',readLine:'lectures opened',masterLine:'lectures mastered',
        bestScore:'Best quiz score',noScore:'Not attempted yet',fileOnly:'File only',withLesson:'Has explanation',withQuiz:'Explanation + quiz',
        progressNote:'Progress is saved in this browser only.',markMastered:'Mark as mastered',unmarkMastered:'Remove mastered mark',
        summaryEn:'Summary',back:'Back'}
  };
  const t=k=>(lang==='en'?T.en:T.ar)[k];

  const read=store.get('read',{})||{}, check=store.get('check',{})||{}, best=store.get('best',{})||{};
  const readCount=Object.keys(read[sid]||{}).length;
  const pct=Math.round(readCount/s.lectures.length*100);
  const isRead=!!(read[sid]||{})[lid];
  const isMastered=!!(check[sid]||{})[lid];
  const bestScore=(best[key]!=null)?best[key]:null;

  /* أدوات العرض */
  const arBlock=html=>`<div dir="rtl" lang="ar">${html}</div>`;
  const enBlock=html=>`<div class="en" dir="ltr" lang="en">${html}</div>`;
  function bilingual(arHtml,enHtml){
    if(lang==='ar') return arBlock(arHtml);
    if(lang==='en') return enHtml?enBlock(enHtml):`<div class="miss-en">${T.en.notTranslated}</div>${arBlock(arHtml)}`;
    return arBlock(arHtml)+(enHtml?enBlock(enHtml):`<div class="miss-en">${T.ar.notTranslated}</div>`);
  }

  function src(){
    const l=L||{};
    const f=(l.source&&l.source.file)?l.source.file:lec.file;
    const pages=(l.source&&l.source.pages)?l.source.pages:'—';
    const name=decodeURIComponent(f.split('/').pop());
    const needReview=!L||L.needs_input||!L.concepts||!L.concepts.length;
    return `<div class="src-card">
      <div><b>${t('source')}: ${name}</b>
        <p class="t">${s.name} · ${lec.n} · ${t('pages')}: ${pages} · ${t('reviewed')}: ${l.reviewed||'—'}</p>
        <div class="legend"><span class="orig">${t('legendOrig')}</span><span class="simp">${t('legendSimp')}</span>
        ${needReview?`<span class="need">${t('needsReview')}</span>`:''}</div>
      </div>
      <a class="chip" href="../${lec.file}" target="_blank" rel="noopener">${t('openFile')}</a>
    </div>`;
  }

  function body(){
    if(!L||L.needs_input||!L.concepts||!L.concepts.length){
      return `<div class="tpl"><b>الشرح هنا محتاج إدخال يدوي.</b><br>
        الملف الأصلي موجود ومفتوح من فوق، لكن النص فيه مش قابل للاستخراج آليًا (سكانر/صور) أو المحتوى لسه مااتراجعش.
        <div class="example">الملف: ${decodeURIComponent(lec.file.split('/').pop())}</div></div>`;
    }
    const concepts=L.concepts.map((c,ci)=>{
      const exEn=EN&&EN.ex?EN.ex[ci]:null;
      const exHtml=c.example?`<div class="example"><b>${t('example')}:</b> ${lang==='en'&&exEn?exEn:c.example}</div>`:'';
      const bodyHtml=bilingual(c.body_ar,c.body_en);
      const termRow=`<div class="term"><b dir="ltr">${c.en}</b><span class="ar">${c.ar}</span>${c.page?`<span class="page">${c.page}</span>`:''}</div>`;
      return `<div class="concept" id="c${ci}">${termRow}<p>${bodyHtml}</p>${exHtml}</div>`;
    }).join('');
    const terms=(L.terms&&L.terms.length)?`<div class="card"><h2>${t('terms')}</h2><div class="terms">
      ${L.terms.map(x=>`<div class="term-row"><b dir="ltr">${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div></div>`:'';
    return `<div class="card"><h2>${t('summary')}</h2><p>${bilingual(L.summary_ar,L.summary_en)}</p>${L.note?`<p class="muted">${L.note}</p>`:''}</div>
      <div class="card"><h2>${t('concepts')}</h2>${concepts}</div>${terms}`;
  }

  function statusChips(){
    const hasL=!!(L&&L.concepts&&L.concepts.length&&!L.needs_input);
    const hasQ=!!((typeof QUIZZES!=='undefined')&&(QUIZZES[sid]||{})[lid]);
    const state=hasQ?t('withQuiz'):hasL?t('withLesson'):t('fileOnly');
    return `<span class="chip">${state}</span>
      <span class="chip ${isRead?'on':''}">${t('opened')}: ${isRead?'✓':'—'}</span>
      <span class="chip ${isMastered?'on':''}">${t('mastered')}: ${isMastered?'✓':'—'}</span>
      <span class="chip">${t('bestScore')}: ${bestScore==null?t('noScore'):bestScore+'%'}</span>`;
  }

  function checkBlock(){
    if(!L||!L.check) return '';
    const c=L.check, useEn=(lang==='en'&&EN&&EN.q&&EN.o);
    const q=useEn?EN.q:c.q, opts=useEn?EN.o:c.o, why=useEn?(EN.w||c.w):c.w;
    const dir=useEn?'ltr':'rtl';
    return `<div class="check" id="chk"><h2>${t('check')} ${isMastered?'· <span style="color:var(--ok);font-size:13px">✓</span>':''}</h2>
      <p style="margin:0 0 12px" dir="${dir}">${q}</p>
      <div class="opts" dir="${dir}">${opts.map((o,k)=>`<button class="opt" type="button" data-k="${k}"><span class="k">${'أبجد'[k]}</span><span>${o}</span></button>`).join('')}</div>
      <div class="explain" id="cex" role="status" aria-live="polite"></div></div>`;
  }

  function render(){
    root.innerHTML=`<div class="lesson-head">
      <div><h1>${lec.title}</h1><div class="sub">${s.name} · ${lec.n} · ${lec.meta}</div>
        <div class="toolbar" style="margin-top:10px">${statusChips()}</div></div>
      <div class="toolbar">
        <div class="seg" role="group" aria-label="لغة الشرح / Explanation language">
          <button type="button" data-l="ar" aria-pressed="${lang==='ar'}">الشرح بالمصري</button>
          <button type="button" data-l="en" aria-pressed="${lang==='en'}">English</button>
          <button type="button" data-l="both" aria-pressed="${lang==='both'}">الاتنين</button>
        </div>
        <button class="chip" type="button" id="focusBtn">${focus?t('focusOff'):t('focusOn')}</button>
      </div></div>
      <div class="progress-line" role="img" aria-label="${t('readLine')} ${readCount}/${s.lectures.length}"><i style="width:${pct}%"></i></div>
      <div class="sub" style="font-size:12.5px;color:var(--muted);margin:-16px 0 14px">${readCount} / ${s.lectures.length} ${t('readLine')} (${pct}%) · ${t('progressNote')}</div>
      ${src()}${body()}${checkBlock()}
      <div class="nav2">
        ${prev?`<a class="chip" href="lesson.html?s=${sid}&l=${prev.n}">→ ${prev.title}</a>`:'<span></span>'}
        ${next?`<a class="chip" href="lesson.html?s=${sid}&l=${next.n}">${next.title} ←</a>`:'<span></span>'}
      </div>
      <div class="card" style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center">
        <div><b style="font-size:14px">فيه غلطة في الشرح؟</b>
          <div class="sub" style="font-size:12.5px;color:var(--muted)">البلاغ بيفتح Issue عامة على GitHub — أي حد يقدر يشوفها، ومحتاجة حساب GitHub. متكتبش فيها بيانات شخصية.</div></div>
        <div class="toolbar">
          <a class="chip" target="_blank" rel="noopener" href="https://github.com/ahmedatef-2006/study-site/issues/new?title=${encodeURIComponent('خطأ في '+s.name+' - المحاضرة '+lec.n)}&body=${encodeURIComponent('الدرس: '+lec.title+'\nالرابط: '+location.href+'\n\nالخطأ: ')}">${t('report')}</a>
          <a class="chip quiz" href="quiz.html?s=${sid}&l=${lid}">${t('quiz')}</a>
        </div>
      </div>`;
    bind();
  }

  function bind(){
    root.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{
      lang=b.dataset.l; store.set('lang',lang); render();
    }));
    const fb=document.getElementById('focusBtn');
    if(fb) fb.addEventListener('click',()=>{
      focus=!focus; store.set('focus',focus);
      document.body.classList.toggle('focus',focus); render();
    });
    const c=L&&L.check; if(!c) return;
    const useEn=(lang==='en'&&EN&&EN.q&&EN.o);
    const opts=useEn?EN.o:c.o, why=useEn?(EN.w||c.w):c.w, ans=c.a;
    root.querySelectorAll('#chk .opt').forEach(b=>b.addEventListener('click',()=>{
      const k=+b.dataset.k, all=root.querySelectorAll('#chk .opt');
      if(root.dataset.answered) return; root.dataset.answered='1';
      all[ans].classList.add('correct');
      if(k!==ans) all[k].classList.add('wrong');
      const ex=document.getElementById('cex'); ex.style.display='block';
      const part=L.concepts&&L.concepts[0]?` <a href="#c0">${t('reviewThis')}</a>`:'';
      ex.innerHTML=`<b>${k===ans?t('whyRight'):t('whyWrong')+' '+opts[ans]}</b><br>${why||''}${part}`;
      if(k===ans){
        const ck=store.get('check',{}); ck[key]=1; store.set('check',ck);
        const old=document.querySelector('.chip.on');
        if(old) old.classList.add('on');
      }
      markRead();
    }));
  }

  function markRead(){
    const r=store.get('read',{}); if(!(r[sid]||{})[lid]){(r[sid]=r[sid]||{})[lid]=Date.now(); store.set('read',r);}
  }
  markRead();
  render();
})();
