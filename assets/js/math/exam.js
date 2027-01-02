/* ===== ليلة الامتحان — داتا فندمنتالز ===== */
(function(){
  var root = document.getElementById('exam');
  var K_USED = 'mathExamUsed', K_WRONG = 'mathExamWrong', K_LAST = 'mathExamLast';
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function iso(s){return '<span dir="ltr" style="unicode-bidi:isolate">'+esc(s)+'</span>';}
  function ls(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
  function ss(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}

  var LECS = Object.keys(window.MATH||{}).sort();
  var POOL = [], WRITTEN = [], MINUTES = [];
  LECS.forEach(function(n){
    var L = window.MATH[n];
    (L.mcq||[]).forEach(function(q,i){ POOL.push({id:n+'-'+i, n:n, q:q}); });
    (L.written||[]).forEach(function(w,i){ WRITTEN.push({id:n+'w'+i, n:n, w:w}); });
    MINUTES.push({n:n, title:L.title, items:L.minuteItems||[], minute:L.minute||''});
  });

  function lecLink(n){ return 'math-'+n+'.html'; }
  function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;} return a; }

  function pick(count, avoid){
    var fresh = POOL.filter(function(x){ return avoid.indexOf(x.id)<0; });
    if(fresh.length < count) fresh = POOL.slice();
    return shuffle(fresh).slice(0,count);
  }

  /* ---------- الصفحة الرئيسية ---------- */
  function home(){
    var wrong = ls(K_WRONG,[]);
    var last = ls(K_LAST,null);
    root.innerHTML =
      '<section class="card"><h1>ليلة الامتحان</h1>'+
      '<p class="sub">امتحان عشوائي من '+iso(LECS.length)+' محاضرات، ومؤقّت، ومراجعة غلطاتك، وأسئلة الكتابة، وخلاصة آخر ساعة. عدد أسئلة البنك: '+iso(POOL.length)+' اختيار من متعدد و'+iso(WRITTEN.length)+' سؤال كتابة.</p>'+
      '<div class="tabs">'+
        '<button class="btn" data-go="exam">امتحان شامل · '+iso(20)+' سؤال · '+iso(25)+' دقيقة</button>'+
        '<button class="btn" data-go="wrong">غلطاتي بس · '+iso(wrong.length)+'</button>'+
        '<button class="btn" data-go="written">أسئلة الكتابة</button>'+
        '<button class="btn" data-go="minute">خلاصة آخر ساعة</button>'+
        '<button class="btn" data-go="report">التقرير النهائي</button>'+
      '</div>'+
      (last?'<p class="sub">آخر محاولة: '+iso(last.score+'/'+last.total)+' · '+esc(last.when)+'</p>':'')+
      '</section>';
    root.querySelectorAll('[data-go]').forEach(function(b){
      b.addEventListener('click', function(){ go(b.getAttribute('data-go')); });
    });
  }

  /* ---------- الامتحان ---------- */
  var state = null, timerId = null;
  function go(mode){
    if(mode==='exam') return startExam(false);
    if(mode==='wrong') return startExam(true);
    if(mode==='written') return writtenView();
    if(mode==='minute') return minuteView();
    if(mode==='report') return reportView();
  }

  function startExam(onlyWrong){
    var qs;
    if(onlyWrong){
      var wrongIds = ls(K_WRONG,[]);
      qs = POOL.filter(function(x){ return wrongIds.indexOf(x.id)>=0; });
      if(!qs.length){ root.innerHTML = '<section class="card"><h2>مفيش غلطات محفوظة</h2><p>اعمل امتحان شامل الأول، وبعدها هتلاقي هنا الأسئلة اللي غلطت فيها بس. <a href="#" data-go="home">رجوع</a></p></section>';
        root.querySelector('[data-go]').addEventListener('click',function(e){e.preventDefault();home();}); return; }
      qs = shuffle(qs);
    } else {
      qs = pick(20, ls(K_USED,[]));
    }
    state = { qs:qs, i:0, answers:{}, total:qs.length, started:Date.now(), onlyWrong:onlyWrong };
    if(!onlyWrong){ var used = ls(K_USED,[]); qs.forEach(function(x){ if(used.indexOf(x.id)<0) used.push(x.id); }); ss(K_USED, used); }
    renderQ();
  }

  function renderQ(){
    var s = state, item = s.qs[s.i], q = item.q;
    var opts = q.o.map(function(o,k){
      var sel = s.answers[item.id]===k ? ' style="border-color:var(--acc)"' : '';
      return '<button class="opt" data-k="'+k+'"'+sel+'>'+esc(o)+'</button>';
    }).join('');
    root.innerHTML =
      '<section class="card">'+
      '<div class="qh"><span class="num">'+iso((s.i+1)+'/'+s.total)+'</span>'+
        '<b>المحاضرة '+esc(item.n)+'</b><span class="pg">'+esc(q.p||'')+'</span>'+
        '<span class="pg" id="clock">—</span></div>'+
      '<p class="qtext">'+esc(q.q)+'</p>'+
      '<div class="opts">'+opts+'</div>'+
      '<div class="tabs"><button class="btn" data-act="prev">السابق</button>'+
        '<button class="btn" data-act="next">التالي</button>'+
        '<button class="btn" data-act="finish">خلّص وسلّم</button>'+
        '<button class="btn" data-act="home">رجوع</button></div>'+
      '</section>';
    root.querySelectorAll('.opt').forEach(function(b){
      b.addEventListener('click', function(){
        s.answers[item.id] = parseInt(b.getAttribute('data-k'),10);
        root.querySelectorAll('.opt').forEach(function(x){ x.style.borderColor=''; });
        b.style.borderColor = 'var(--acc)';
      });
    });
    root.querySelectorAll('[data-act]').forEach(function(b){
      b.addEventListener('click', function(){
        var a = b.getAttribute('data-act');
        if(a==='prev' && s.i>0){ s.i--; renderQ(); }
        if(a==='next' && s.i<s.total-1){ s.i++; renderQ(); }
        if(a==='next' && s.i===s.total-1) finish();
        if(a==='finish') finish();
        if(a==='home'){ stopTimer(); home(); }
      });
    });
    startTimer();
  }

  function startTimer(){
    stopTimer();
    if(state.onlyWrong) return;
    var end = state.started + 25*60*1000;
    var first = document.getElementById('clock');
    if(first) first.textContent = '25:00';
    timerId = setInterval(function(){
      var left = Math.max(0, end - Date.now());
      var el = document.getElementById('clock');
      if(el){ var m = Math.floor(left/60000), sec = Math.floor(left%60000/1000);
        el.textContent = m+':'+(sec<10?'0':'')+sec; }
      if(left<=0){ stopTimer(); finish(); }
    }, 1000);
  }
  function stopTimer(){ if(timerId){ clearInterval(timerId); timerId=null; } }

  function finish(){
    stopTimer();
    var s = state, right = 0, perLec = {}, wrongIds = ls(K_WRONG,[]);
    s.qs.forEach(function(item){
      var q = item.q, ok = s.answers[item.id]===q.a;
      perLec[item.n] = perLec[item.n]||{r:0,t:0};
      perLec[item.n].t++;
      if(ok){ right++; perLec[item.n].r++; wrongIds = wrongIds.filter(function(x){return x!==item.id;}); }
      else if(wrongIds.indexOf(item.id)<0){ wrongIds.push(item.id); }
    });
    ss(K_WRONG, wrongIds);
    var res = { score:right, total:s.total, when:new Date().toLocaleString('ar-EG'), perLec:perLec };
    ss(K_LAST, res);
    var rows = Object.keys(perLec).sort().map(function(n){
      var p = perLec[n], pct = Math.round(p.r/p.t*100);
      return '<tr><td><a href="'+lecLink(n)+'">المحاضرة '+esc(n)+'</a></td><td>'+iso(p.r+'/'+p.t)+'</td><td>'+iso(pct+'%')+'</td></tr>';
    }).join('');
    var weak = Object.keys(perLec).filter(function(n){ return perLec[n].r < perLec[n].t; })
      .sort(function(a,b){ return (perLec[a].r/perLec[a].t)-(perLec[b].r/perLec[b].t); });
    root.innerHTML =
      '<section class="card"><h2>النتيجة</h2>'+
      '<p class="qtext">'+iso(right+'/'+s.total)+' — '+iso(Math.round(right/s.total*100)+'%')+'</p>'+
      '<table class="cov2"><thead><tr><th>المحاضرة</th><th>صح</th><th>النسبة</th></tr></thead><tbody>'+rows+'</tbody></table>'+
      (weak.length?'<p>أضعف المحاضرات: '+weak.slice(0,3).map(function(n){return '<a href="'+lecLink(n)+'">'+esc(n)+'</a>';}).join(' · ')+'</p>':'<p>كله صح — جامد.</p>')+
      '<div class="tabs"><button class="btn" data-act="again">امتحان تاني</button>'+
        '<button class="btn" data-act="wrong">غلطاتي بس</button>'+
        '<button class="btn" data-act="home">رجوع</button></div></section>';
    root.querySelectorAll('[data-act]').forEach(function(b){
      b.addEventListener('click',function(){
        var a=b.getAttribute('data-act');
        if(a==='again') startExam(false);
        if(a==='wrong') startExam(true);
        if(a==='home') home();
      });
    });
  }

  function writtenView(){
    var ws = shuffle(WRITTEN).slice(0,5);
    var html = ws.map(function(item){
      return '<details class="q"><summary><b>المحاضرة '+esc(item.n)+'</b> — '+esc(item.w.q)+' <span class="pg">'+esc(item.w.p||'')+'</span></summary>'+
        '<p><b>الإجابة النموذجية:</b> '+esc(item.w.model)+'</p>'+
        '<p><b>لازم يكون فيها:</b></p><ul class="must">'+item.w.must.map(function(m){return '<li>'+esc(m)+'</li>';}).join('')+'</ul></details>';
    }).join('');
    root.innerHTML = '<section class="card"><h2>أسئلة الكتابة</h2><p class="sub">٥ أسئلة عشوائية من كل المحاضرات — حاول تجاوب قبل ما تفتح الإجابة.</p>'+
      '<div class="tabs"><button class="btn" data-act="more">٥ غيرهم</button><button class="btn" data-act="home">رجوع</button></div>'+html+'</section>';
    root.querySelectorAll('[data-act]').forEach(function(b){
      b.addEventListener('click',function(){ if(b.getAttribute('data-act')==='more') writtenView(); else home(); });
    });
  }

  function minuteView(){
    var html = MINUTES.map(function(m){
      return '<div class="concept"><div class="term"><b>المحاضرة '+esc(m.n)+'</b><span class="ar">'+esc(m.title)+'</span>'+
        '<a class="pg" href="'+lecLink(m.n)+'">افتح المحاضرة</a></div>'+
        '<p>'+esc(m.minute)+'</p><ul class="must">'+m.items.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>';
    }).join('');
    root.innerHTML = '<section class="card minute"><h2>خلاصة آخر ساعة</h2><p class="sub">أهم النقاط من كل محاضرة — اقراها قبل الامتحان.</p>'+html+
      '<div class="tabs"><button class="btn" data-act="home">رجوع</button></div></section>';
    root.querySelector('[data-act]').addEventListener('click', home);
  }

  function reportView(){
    var last = ls(K_LAST,null), wrong = ls(K_WRONG,[]);
    var byLec = {};
    wrong.forEach(function(id){ var n=id.split('-')[0]; byLec[n]=(byLec[n]||0)+1; });
    var rows = Object.keys(byLec).sort(function(a,b){return byLec[b]-byLec[a];}).map(function(n){
      return '<tr><td><a href="'+lecLink(n)+'">المحاضرة '+esc(n)+'</a></td><td>'+iso(byLec[n])+'</td></tr>';
    }).join('');
    root.innerHTML = '<section class="card"><h2>التقرير النهائي</h2>'+
      (last?'<p>آخر امتحان: '+iso(last.score+'/'+last.total)+' · '+esc(last.when)+'</p>':'<p>لسه معملتش امتحان.</p>')+
      (wrong.length?'<p class="sub">عدد الأسئلة اللي غلطت فيها والمحفوظة: '+iso(wrong.length)+'</p><table class="cov2"><thead><tr><th>المحاضرة</th><th>عدد الغلطات</th></tr></thead><tbody>'+rows+'</tbody></table>':'<p class="sub">مفيش غلطات محفوظة.</p>')+
      '<p><a class="btn" href="math.html">كل المحاضرات</a></p></section>';
  }

  if (location.hash === '#clock') minuteView(); else home();
})();
