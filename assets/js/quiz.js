/* ===== محرّك الاختبارات ===== */
(function(){
  const p=new URLSearchParams(location.search);
  const sid=p.get('s'), lid=p.get('l');
  const s=SUBJECTS.find(x=>x.id===sid);
  const lec=s&&s.lectures.find(l=>l.n===lid);
  const bank=(QUIZZES[sid]||{})[lid]||[];
  const shell=document.getElementById('quiz');
  if(!s||!bank.length){shell.innerHTML='<div class="panel"><h3>الاختبار مش موجود</h3><p class="hint">ارجع لصفحة المادة واختار محاضرة فيها اختبار.</p><a class="btn btn-ghost" href="exams.html">المواعيد</a></div>';return}
  const key=sid+':'+lid;
  let i=0, score=0, answered=false, order=[];
  document.title=`اختبار ${lec.title} — ${SITE.name}`;
  document.documentElement.style.setProperty('--accent',s.accent);

  const TYPE={mcq:'اختيار من متعدد',tf:'صح وخطأ',short:'إجابة قصيرة',order:'ترتيب خطوات'};
  const types=[...new Set(bank.map(q=>q.t||'mcq'))].map(x=>TYPE[x]||x).join(' · ');
  document.getElementById('qhead').innerHTML=`<div class="code" style="color:${s.accent};font-weight:800;font-size:12.5px">${s.name} · المحاضرة ${lec.n}</div>
    <h1 style="margin:6px 0 4px;font-size:clamp(22px,3.4vw,30px)">${lec.title}</h1>
    <p style="color:var(--muted);margin:0;font-size:14px">${bank.length} أسئلة · ${types}</p>`;

  function srcRef(q){return q.c?`<div class="q-src">${q.c}</div>`:''}
  function explain(ok,q,extra,headline){
    const ex=document.getElementById('ex'); ex.style.display='block';
    const part=`<a href="lesson.html?s=${sid}&l=${lid}${q.c?'#c0':''}">راجع الجزء ده في الشرح ←</a>`;
    const right=headline||(q.o?q.o[q.a]:(q.answers||[]).join(' / '));
    ex.innerHTML=`<b>${ok?'صح ✓':'الإجابة الصح: '+right}</b><br>${q.w||''}<br>${part}${extra||''}`;
  }
  function pushWeak(q,correct){
    const w=store.get('weak',[]);
    if(!w.some(x=>x.q===q.q&&x.s===sid&&x.l===lid)){
      w.push({s:sid,l:lid,q:q.q,correct:correct,page:q.c||'',ts:Date.now()});
      if(w.length>120) w.shift();
      store.set('weak',w);
    }
  }

  function draw(){
    answered=false; order=[];
    const q=bank[i];
    const head=`<div class="q-meta">سؤال ${i+1} من ${bank.length} · ${TYPE[q.t||'mcq']}</div><h2>${q.q}</h2>${srcRef(q)}`;
    let bodyHtml='';
    if(q.t==='short'){
      bodyHtml=`<div class="field"><label for="shortIn">اكتب إجابتك</label><input id="shortIn" autocomplete="off" placeholder="إجابتك…"></div>
        <button class="btn btn-primary" id="shortGo" type="button">تحقق</button>`;
    }else if(q.t==='order'){
      bodyHtml=`<p class="hint" style="margin:0 0 10px">اضغط الخطوات بالترتيب الصح.</p>
        <div class="order-pool" id="pool">${q.items.map((it,k)=>`<button class="opt" type="button" data-k="${k}"><span class="k">+</span><span>${it}</span></button>`).join('')}</div>
        <div class="order-picked" id="picked" aria-live="polite"></div>`;
    }else{
      bodyHtml=`<div class="opts">${q.o.map((o,k)=>`<button class="opt" type="button" data-k="${k}"><span class="k">${'أبجد'[k]}</span><span>${o}</span></button>`).join('')}</div>`;
    }
    shell.innerHTML=`<div class="q-progress"><i style="width:${(i/bank.length)*100}%"></i></div>
      <div class="q-card">${head}${bodyHtml}
        <div class="explain" id="ex" role="status" aria-live="polite"></div>
        <div class="q-foot"><span style="color:var(--muted);font-size:13px">النتيجة: ${score}</span>
          <button class="btn btn-primary hidden" id="next" type="button">${i===bank.length-1?'النتيجة':'التالي'}</button></div>
      </div>`;

    shell.querySelectorAll('.opt').forEach(b=>{
      if(q.t==='order'){
        b.addEventListener('click',()=>{
          if(answered) return;
          if(b.dataset.picked) return;
          b.dataset.picked='1'; b.classList.add('picked');
          order.push(+b.dataset.k);
          const picked=document.getElementById('picked');
          picked.innerHTML=order.map((k,n)=>`<span class="tag">${n+1}. ${q.items[k]}</span>`).join(' ');
          if(order.length===q.items.length) checkOrder(q);
        });
      } else b.addEventListener('click',()=>pick(+b.dataset.k,q));
    });
    const go=document.getElementById('shortGo');
    if(go) go.addEventListener('click',()=>{
      if(answered) return; answered=true;
      const v=(document.getElementById('shortIn').value||'').trim().toLowerCase();
      const ok=(q.answers||[]).some(a=>v.includes(String(a).toLowerCase()));
      if(ok) score++; else pushWeak(q,(q.answers||[])[0]);
      explain(ok,q); finishQ();
    });
    document.getElementById('next').addEventListener('click',()=>{i++; i<bank.length?draw():done()});
  }
  function checkOrder(q){
    answered=true;
    const ok=order.join(',')===q.a.join(',');
    if(ok) score++; else pushWeak(q,q.items[q.a[0]]);
    const picked=document.getElementById('picked');
    picked.innerHTML=order.map((k,n)=>`<span class="tag ${k===q.a[n]?'good':'bad'}">${n+1}. ${q.items[k]}</span>`).join(' ');
    explain(ok,q,'','الترتيب الصح');
    finishQ();
  }
  function pick(k,q){
    if(answered) return; answered=true;
    const opts=shell.querySelectorAll('.opt');
    opts[q.a].classList.add('correct');
    if(k!==q.a){ opts[k].classList.add('wrong'); pushWeak(q,q.o[q.a]); } else score++;
    explain(k===q.a,q); finishQ();
  }
  function finishQ(){
    shell.querySelector('.q-foot span').textContent='النتيجة: '+score;
    document.getElementById('next').classList.remove('hidden');
  }
  function done(){
    markDone(sid,lid);
    const pct=Math.round(score/bank.length*100);
    const best=store.get('best',{});
    const prevBest=best[key]==null?null:best[key];
    if(prevBest==null||pct>prevBest) best[key]=pct;
    store.set('best',best);
    let mastered=store.get('check',{});
    if(pct>=80){ (mastered[sid]=mastered[sid]||{})[lid]=1; store.set('check',mastered); }
    shell.innerHTML=`<div class="q-card score"><div class="big">${pct}%</div>
      <p style="color:var(--muted);margin:4px 0 6px">${score} صح من ${bank.length} — ${pct>=80?'جاهز للمحاضرة دي':pct>=50?'محتاج مراجعة سريعة':'راجع المحاضرة تاني'}</p>
      <p style="color:var(--muted);margin:0 0 20px;font-size:13px">${pct>=80?'اتسجلت كمحاضرة متقنة ✓':'الإتقان بيتسجل لما تجيب 80% أو أكتر'}${prevBest!=null?` · أحسن نتيجة قبل كده: ${prevBest}%`:''}</p>
      <div class="hero-actions" style="justify-content:center">
        <button class="btn btn-primary" type="button" onclick="location.reload()">أعد المحاولة</button>
        <a class="btn btn-ghost" href="lesson.html?s=${sid}&l=${lid}">الشرح</a>
        <a class="btn btn-ghost" href="${sid}.html">رجوع للمادة</a>
      </div></div>`;
  }
  draw();
})();
