/* ===== صفحة الدرس ===== */
(function(){
  const p=new URLSearchParams(location.search);
  const sid=p.get('s'), lid=p.get('l');
  const s=SUBJECTS.find(x=>x.id===sid);
  const lec=s&&s.lectures.find(l=>l.n===lid);
  const key=sid+':'+lid, L=LESSONS[key];
  const root=document.getElementById('lesson');
  if(!s||!lec){root.innerHTML='<div class="tpl">الدرس مش موجود. <a href="../index.html">رجوع للمواد</a></div>';return}
  document.documentElement.style.setProperty('--accent',s.accent);
  document.title=`${lec.title} — ${s.name} — ذاكرلي شكراً`;
  const idx=s.lectures.findIndex(l=>l.n===lid);
  const prev=s.lectures[idx-1], next=s.lectures[idx+1];
  let lang=store.get('lang','ar'), focus=store.get('focus',false);
  if(focus) document.body.classList.add('focus');

  document.getElementById('crumb').innerHTML=
    `<a href="../index.html">المواد</a> ← <a href="${s.id}.html">${s.name}</a> ← المحاضرة ${lec.n}`;

  const done=store.get('read',{});
  const passed=store.get('check',{});
  const readCount=Object.keys(done[sid]||{}).length;
  const pct=Math.round(readCount/s.lectures.length*100);

  function src(){
    const l=L||{};
    const f=l.source?l.source.file:lec.file;
    const pages=l.source?l.source.pages:'—';
    const name=decodeURIComponent(f.split('/').pop());
    return `<div class="src-card">
      <div><b>المصدر الأصلي: ${name}</b>
        <p class="t">${s.name} · المحاضرة ${lec.n} · الصفحات: ${pages} · آخر مراجعة للشرح: ${l.reviewed||'—'}</p>
        <div class="legend"><span class="orig">محتوى المنهج الأصلي = الملف</span><span class="simp">الشرح المبسط = من إعدادنا</span></div>
      </div>
      <a class="chip" href="../${lec.file}" target="_blank" rel="noopener">افتح ملف الدكتور</a>
    </div>`;
  }
  let AUD=null;
  function slugOf(w){
    return String(w).toLowerCase()
      .replace(/\([^)]*\)/g,' ')
      .replace(/[^a-z0-9]+/g,'-')
      .replace(/^-+|-+$/g,'');
  }
  function playAudio(slug,kind,word,rate){
    try{
      if(!AUD){ AUD=new Audio(); AUD.preload='none'; }
      AUD.pause(); AUD.currentTime=0;
      AUD.onerror=null;
      AUD.src='../files/audio/'+slug+'-'+kind+'.mp3';
      AUD.onerror=function(){ speak(word,rate); };
      var pr=AUD.play();
      if(pr&&pr.catch) pr.catch(function(){ speak(word,rate); });
    }catch(e){ speak(word,rate); }
  }
  function termRow(t){
    const arr=Array.isArray(t);
    const w=arr?t[0]:t.w, ar=arr?(t[1]||''):(t.ar||'');
    const ipa=arr?t[2]:t.ipa, say=arr?t[3]:t.say;
    const u=encodeURIComponent(String(w).toLowerCase());
    const slug=slugOf(w);
    return `<div class="term-row">
      <div class="tr-head"><b>${w}</b><span class="tr-ar">${ar}</span></div>
      ${(ipa||say)?`<div class="tr-say">${ipa?`<span class="ipa">${ipa}</span>`:''}${say?`<span class="say">${say}</span>`:''}</div>`:''}
      <div class="tr-acts">
        <button class="spk" type="button" data-slug="${slug}" data-kind="slow" data-w="${String(w).replace(/"/g,'')}" data-rate="0.6">🔊 نطق بطيء</button>
        <button class="spk" type="button" data-slug="${slug}" data-kind="normal" data-w="${String(w).replace(/"/g,'')}" data-rate="1">🔈 نطق عادي</button>
        <a class="chip mini" target="_blank" rel="noopener" href="https://youglish.com/pronounce/${u}/english">YouGlish</a>
      </div></div>`;
  }
  function speak(w,rate){
    try{
      if(!('speechSynthesis' in window)) return;
      speechSynthesis.cancel();
      const u=new SpeechSynthesisUtterance(w);
      u.lang='en-US'; u.rate=rate||1;
      const vs=speechSynthesis.getVoices()||[];
      const v=vs.find(x=>/^en[-_]US/i.test(x.lang))||vs.find(x=>/^en/i.test(x.lang));
      if(v) u.voice=v;
      speechSynthesis.speak(u);
    }catch(e){}
  }
  function body(){
    if(!L||L.needs_input||!L.concepts.length){
      return `<div class="tpl"><b>الشرح هنا محتاج إدخال بإيدك.</b><br>
        الملف الأصلي موجود ومفتوح من فوق، لكن النص مش بيتقري أوتوماتيك (سكانر/صور) أو المحتوى لسه ماتراجعناش.
        استخدم <a href="admin.html" style="color:var(--brand);font-weight:700">لوحة الإدارة</a> تضيف الشرح، أو قول لنا ونجهزه من الملف.
        <div class="example">الملف: ${decodeURIComponent(lec.file.split('/').pop())}</div></div>`;
    }
    const b=(o)=>lang==='ar'?o.body_ar:(lang==='en'?`<span class="en">${o.body_en}</span>`:`${o.body_ar}<div class="en" style="margin-top:6px">${o.body_en}</div>`);
    const sum=lang==='ar'?L.summary_ar:(lang==='en'?`<span class="en">${L.summary_en}</span>`:`${L.summary_ar}<div class="en" style="margin-top:8px">${L.summary_en}</div>`);
    const concepts=L.concepts.map(c=>`<div class="concept">
      <div class="term"><b>${c.en}</b><span class="ar">${c.ar}</span><span class="page">${c.page||''}</span></div>
      <p>${b(c)}</p>
      ${c.example?`<div class="example"><b>مثال:</b> ${c.example}</div>`:''}
    </div>`).join('');
    const terms=(L.terms&&L.terms.length)?`<div class="card"><h2>مصطلحات المحاضرة</h2><div class="terms">
      ${L.terms.map(termRow).join('')}</div></div>`:'';
    return `<div class="card"><h2>خلاصة المحاضرة</h2><p>${sum}</p>${L.note?`<p class="muted">${L.note}</p>`:''}</div>
      <div class="card"><h2>الشرح — مفهوم مفهوم</h2>${concepts}</div>${terms}`;
  }
  function check(){
    if(!L||!L.check) return '';
    const c=L.check, ok=passed[key];
    const order=c.o.map((_,k)=>k).sort(()=>Math.random()-0.5);
    return `<div class="check" id="chk"><h2>اختبر نفسك ${ok?'· <span style="color:var(--ok);font-size:13px">تم ✓</span>':''}</h2>
      <p style="margin:0 0 12px">${c.q}</p>
      <div class="opts">${order.map((oi,pos)=>`<button class="opt" data-k="${oi}"><span class="k">${'أبجد'[pos]}</span><span>${c.o[oi]}</span></button>`).join('')}</div>
      <div class="explain" id="cex"></div></div>`;
  }
  function render(){
    root.innerHTML=`<div class="lesson-head">
      <div><h1>${lec.title}</h1><div class="sub">${s.name} · المحاضرة ${lec.n} · ${lec.meta}</div></div>
      <div class="toolbar">
        <div class="seg" role="group" aria-label="لغة الشرح">
          <button data-l="ar" aria-pressed="${lang==='ar'}">الشرح بالمصري</button>
          <button data-l="en" aria-pressed="${lang==='en'}">English</button>
          <button data-l="both" aria-pressed="${lang==='both'}">الاتنين</button>
        </div>
        <button class="chip" id="focusBtn">${focus?'اقفل وضع التركيز':'وضع تركيز'}</button>
      </div></div>
      <div class="progress-line"><i style="width:${pct}%"></i></div>
      <div class="sub" style="font-size:12.5px;color:var(--muted);margin:-16px 0 14px">${readCount} من ${s.lectures.length} محاضرة مقروءة في المادة (${pct}%)</div>
      ${src()}${body()}${check()}
      <div class="nav2">
        ${prev?`<a class="chip" href="lesson.html?s=${sid}&l=${prev.n}">→ ${prev.title}</a>`:'<span></span>'}
        ${next?`<a class="chip" href="lesson.html?s=${sid}&l=${next.n}">${next.title} ←</a>`:'<span></span>'}
      </div>
      <div class="card" style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center">
        <div><b style="font-size:14px">فيه غلطة في الشرح؟</b><div class="sub" style="font-size:12.5px;color:var(--muted)">قول لنا وهنراجعها</div></div>
        <div class="toolbar">
          <a class="chip" target="_blank" rel="noopener" href="https://github.com/ahmedatef-2006/study-site/issues/new?title=${encodeURIComponent('خطأ في '+s.name+' - المحاضرة '+lec.n)}&body=${encodeURIComponent('الدرس: '+lec.title+'\nالرابط: '+location.href+'\n\nالخطأ: ')}">بلّغ عن غلطة</a>
          <a class="chip quiz" href="quiz.html?s=${sid}&l=${lid}">اختبر نفسك</a>
        </div>
      </div>`;
    root.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{lang=b.dataset.l;store.set('lang',lang);render();bind()});
    const fb=document.getElementById('focusBtn');
    if(fb) fb.onclick=()=>{focus=!focus;store.set('focus',focus);document.body.classList.toggle('focus',focus);render();bind()};
    bind();
  }
  function bind(){
    delete root.dataset.answered;
    root.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{lang=b.dataset.l;store.set('lang',lang);render()});
    root.querySelectorAll('.spk').forEach(b=>b.onclick=()=>playAudio(b.dataset.slug,b.dataset.kind,b.dataset.w,+b.dataset.rate));
    const fb=document.getElementById('focusBtn');
    if(fb) fb.onclick=()=>{focus=!focus;store.set('focus',focus);document.body.classList.toggle('focus',focus);render()};
    const c=L&&L.check; if(!c) return;
    root.querySelectorAll('#chk .opt').forEach(b=>b.onclick=()=>{
      const k=+b.dataset.k, opts=root.querySelectorAll('#chk .opt');
      const byK=idx=>Array.prototype.find.call(opts,x=>+x.dataset.k===idx);
      if(root.dataset.answered) return; root.dataset.answered='1';
      byK(c.a).classList.add('correct');
      if(k!==c.a) byK(k).classList.add('wrong');
      const ex=document.getElementById('cex'); ex.style.display='block';
      const R=window.richText||(x=>String(x==null?'':x));
      ex.innerHTML=`<b>${k===c.a?'صح ✓':'الإجابة الصح: '+R(c.o[c.a])}</b><br>${R(c.w||'')}`;
      if(k===c.a){ if(window.HUB) HUB.study.markCheck(sid,lid); else {const p=store.get('check',{});p[key]=1;store.set('check',p);} }
      markRead();
    });
    markRead();
  }
  /* فتح الدرس = قراءة بس. الإتقان بيتسجل من الاختبار، مش من فتح الصفحة. */
  function markRead(){
    if(window.HUB){ HUB.study.markRead(sid,lid); return; }
    const r=store.get('read',{});(r[sid]=r[sid]||{})[lid]=Date.now();store.set('read',r);
  }
  render();
})();


