/* ===== محرّك الاختبارات ===== */
(function(){
  const R=window.richText||(x=>String(x==null?'':x));
  const p=new URLSearchParams(location.search);
  const sid=p.get('s'), lid=p.get('l');
  const s=SUBJECTS.find(x=>x.id===sid);
  const lec=s&&s.lectures.find(l=>l.n===lid);
  const bank=(QUIZZES[sid]||{})[lid]||[];
  const shell=document.getElementById('quiz');
  if(!s||!bank.length){shell.innerHTML='<div class="panel"><h3>الاختبار مش موجود</h3><p class="hint">ارجع لصفحة المادة واختار محاضرة فيها اختبار.</p><a class="btn btn-ghost" href="exams.html">المواعيد</a></div>';return}
  let i=0, score=0, answered=false;
  document.title=`اختبار ${lec.title} — ${SITE.name}`;
  document.documentElement.style.setProperty('--accent',s.accent);
  const head=document.getElementById('qhead');
  head.innerHTML=`<div class="code" style="color:${s.accent};font-weight:800;font-size:12.5px">${s.name} · المحاضرة ${lec.n}</div>
    <h1 style="margin:6px 0 4px;font-size:clamp(22px,3.4vw,30px)">${lec.title}</h1>
    <p style="color:var(--muted);margin:0;font-size:14px">${bank.length} أسئلة · اختيار من متعدد</p>`;
  function draw(){
    answered=false;
    const q=bank[i];
    const order=q.t==='short'?[]:q.o.map((_,k)=>k).sort(()=>Math.random()-0.5);
    shell.innerHTML=`<div class="q-progress"><i style="width:${(i/bank.length)*100}%"></i></div>
      <div class="q-card">
        <div class="q-meta">سؤال ${i+1} من ${bank.length}</div>
        <h2>${R(q.q)}</h2>
        ${q.t==='short'?`<div class="field"><label>اكتب إجابتك</label><input id="shortIn" autocomplete="off" placeholder="إجابتك…"></div>
          <button class="btn btn-primary" id="shortGo">شوف إجابتك</button>`
        :`<div class="opts">${order.map((oi,pos)=>`<button class="opt" data-k="${oi}"><span class="k">${'أبجد'[pos]}</span><span>${R(q.o[oi])}</span></button>`).join('')}</div>`}
        <div class="explain" id="ex"></div>
        <div class="q-foot"><span style="color:var(--muted);font-size:13px">النتيجة: ${score}</span>
          <button class="btn btn-primary hidden" id="next">${i===bank.length-1?'النتيجة':'التالي'}</button></div>
      </div>`;
    shell.querySelectorAll('.opt').forEach(b=>b.onclick=()=>pick(+b.dataset.k));
    const go=document.getElementById('shortGo');
    if(go) go.onclick=()=>{
      if(answered)return; answered=true;
      const v=document.getElementById('shortIn').value||'';
      const ok=window.answerMatch?window.answerMatch(v,q.answers||[]):(q.answers||[]).some(a=>String(v).trim().toLowerCase()===String(a).trim().toLowerCase());
      const ex=document.getElementById('ex'); ex.style.display='block';
      ex.innerHTML=`<b>${ok?'صح ✓':'مش صح'}</b><br>الإجابة الصح: ${R((q.answers||[]).join(' / '))}<br>${R(q.w||'')}`;
      if(ok) score++; else { const w=store.get('weak',[]); if(!w.some(x=>x.q===q.q&&x.s===sid&&x.l===lid)){w.push({s:sid,l:lid,q:q.q,correct:(q.answers||[])[0]});store.set('weak',w);}
        const rv=store.get('rev',{}); const rk=sid+'|'+lid+'|'+i; const cur=rv[rk]||{s:sid,l:lid,i:i,right:0}; cur.right=0; cur.t=Date.now(); rv[rk]=cur; store.set('rev',rv); }
      shell.querySelector('.q-foot span').textContent='النتيجة: '+score;
      document.getElementById('next').classList.remove('hidden');
    };
    document.getElementById('next').onclick=()=>{i++; i<bank.length?draw():done()};
  }
  function pick(k){
    if(answered)return; answered=true;
    const q=bank[i], opts=shell.querySelectorAll('.opt');
    const byK=idx=>Array.prototype.find.call(opts,b=>+b.dataset.k===idx);
    byK(q.a).classList.add('correct');
    if(k!==q.a){ byK(k).classList.add('wrong');
      const w=store.get('weak',[]);
      if(!w.some(x=>x.q===q.q&&x.s===sid&&x.l===lid)){ w.push({s:sid,l:lid,q:q.q,correct:q.o[q.a]}); if(w.length>80) w.shift(); store.set('weak',w); }
      const rv=store.get('rev',{}); const rk=sid+'|'+lid+'|'+i; const cur=rv[rk]||{s:sid,l:lid,i:i,right:0}; cur.right=0; cur.t=Date.now(); rv[rk]=cur; store.set('rev',rv);
    } else score++;
    const ex=document.getElementById('ex');
    ex.style.display='block'; ex.innerHTML=`<b>${k===q.a?'صح ✓':'الإجابة الصح: '+R(q.o[q.a])}</b><br>${R(q.w||'')}`;
    shell.querySelector('.q-foot span').textContent='النتيجة: '+score;
    document.getElementById('next').classList.remove('hidden');
  }
  function done(){
    if(window.HUB) HUB.study.markQuiz(sid,lid,score,bank.length);
    else markDone(sid,lid);
    const pct=Math.round(score/bank.length*100);
    shell.innerHTML=`<div class="q-card score"><div class="big">${pct}%</div>
      <p style="color:var(--muted);margin:4px 0 20px">${score} صح من ${bank.length} — ${pct>=80?'جاهز للمحاضرة دي':pct>=50?'محتاج مراجعة سريعة':'راجع المحاضرة تاني'}</p>
      <div class="hero-actions" style="justify-content:center">
        <button class="btn btn-primary" onclick="location.reload()">أعد المحاولة</button>
        <a class="btn btn-ghost" href="${lec.lesson?HUB.lessonHref(sid,lid):(HUB.fileUrl?HUB.fileUrl(sid,lec.file):sid+'.html')}">راجع الشرح</a>
        <a class="btn btn-ghost" href="review.html">راجع أخطائك</a>
        <a class="btn btn-ghost" href="${sid}.html">رجوع للمادة</a>
      </div></div>`;
  }
  draw();
})();

