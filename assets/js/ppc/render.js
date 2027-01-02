/* ===== عرض صفحة محاضرة PP&C ===== */
(function(){
  var p = new URLSearchParams(location.search);
  var d = document.documentElement;
  var n = p.get('l') || d.getAttribute('ppc-lec') || d.getAttribute('data-lec') || '01';
  var L = (window.PPC || {})[n];
  var root = document.getElementById('ppc');
  if(!L){
    root.innerHTML = '<div class="card">المحاضرة مش موجودة. <a href="ppc.html">رجوع لكل المحاضرات</a></div>';
    return;
  }
  function esc(s){
    return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  /* عزل اتجاهي: الأرقام والنطاقات والفهارس الرقمية بتتقلب في RTL لو ماعزلناهاش */
  function iso(s){ return '<span dir="ltr" style="unicode-bidi:isolate">'+esc(s)+'</span>'; }
  function pgin(x){
    if(!x) return '';
    var t = String(x), m = t.match(/^(\S+)\s+(.+)$/);
    if(m && /^[0-9\u0660-\u0669\u2013\-\u060C,\s]+$/.test(m[2])) return esc(m[1])+' '+iso(m[2]);
    return esc(t);
  }
  function pg(x){ return x ? '<span class="pg">'+pgin(x)+'</span>' : ''; }
  function cell(x){ x = String(x==null?'':x); return /^[A-Za-z0-9]/.test(x) ? '<span dir="ltr" style="unicode-bidi:embed">'+esc(x)+'</span>' : esc(x); }
  /* يلف قطع الكود القصيرة جوه النص العربي باتجاه LTR عشان تتعرض صح */
  function rich(text){
    var t = esc(text);
    t = t.replace(/[A-Za-z_][A-Za-z0-9_]*\s*=\s*\[[^\[\]&<>]{0,90}\]/g, function(m){ return '<code dir="ltr">'+m+'</code>'; });
    t = t.replace(/[A-Za-z_][A-Za-z0-9_.]*\([^()&<>]{0,60}\)/g, function(m){ return '<code dir="ltr">'+m+'</code>'; });
    t = t.replace(/\[[^\[\]&<>]{1,90}\]/g, function(m){ return '<code dir="ltr">'+m+'</code>'; });
    t = t.replace(/'[^'&<>]{1,30}'/g, function(m){ return '<code dir="ltr">'+m+'</code>'; });
    t = t.replace(/<code dir="ltr"><code dir="ltr">/g, '<code dir="ltr">').replace(/<\/code><\/code>/g, '</code>');
    return t;
  }

  /* ---------- الترويسة ---------- */
  function head(){
    var total = (L.mcq||[]).length;
    var levels = {فهم:0,تطبيق:0,صعب:0};
    (L.mcq||[]).forEach(function(q){ levels[q.l] = (levels[q.l]||0)+1; });
    return ''+
    '<div class="hero">'+
      '<div class="sub">PP&C · NCTU · المحاضرة '+esc(L.n)+'</div>'+
      '<h1>'+esc(L.title)+'</h1>'+
      '<p class="sub">'+esc(L.subtitle||'')+'</p>'+
      '<div class="legend">'+
        '<span>المصدر: '+esc((L.file||'').split('/').pop())+'</span>'+
        '<span>صفحات الملف: '+pgin(L.pages||'—')+'</span>'+
        '<span>آخر مراجعة: '+esc(L.reviewed||'—')+'</span>'+
        '<span>'+total+' سؤال اختيار من متعدد</span>'+
        '<span>'+((L.written||[]).length)+' سؤال كتابة</span>'+
        '<span>'+((L.drills||[]).length)+' حل كويز/شيت</span>'+
      '</div>'+
      '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap" class="noprint">'+
        '<a class="btn" href="ppc.html">كل المحاضرات</a>'+
        '<a class="btn" href="../'+esc(L.file)+'" target="_blank" rel="noopener">ملف الدكتور (PDF)</a>'+
        '<button class="btn" id="themeBtn">وضع نهاري/ليلي</button>'+
        '<button class="btn" onclick="window.print()">طباعة</button>'+
      '</div>'+
      '<div class="sub" style="font-size:12.5px;margin-top:10px">رقم الصفحة في كل مكان هنا = صفحة ملف الـ PDF زي ما بتشوفها في العارض (مش رقم السلايد المطبوع تحته).</div>'+
    '</div>'+
    '<nav class="tabs noprint">'+
      '<a href="#coverage">جدول التغطية</a>'+
      '<a href="#concepts">الشرح مفهوم مفهوم</a>'+
      '<a href="#mcq">الأسئلة ('+total+')</a>'+
      '<a href="#written">أسئلة الكتابة</a>'+
      '<a href="#drills">حلول الكويزات والشيتات</a>'+
      '<a href="#minute">خلاصة في دقيقة</a>'+
    '</nav>';
  }

  /* ---------- جدول التغطية ---------- */
  function coverage(){
    if(!L.coverage || !L.coverage.length) return '';
    var rows = L.coverage.map(function(c,i){
      return '<tr>'+
        '<td>'+esc(c.goal)+'</td>'+
        '<td class="pg">'+pgin(c.page||'')+'</td>'+
        '<td>'+(c.to ? '<a href="#c-'+esc(c.to)+'">'+esc(c.concept||'الشرح')+'</a>' : esc(c.concept||'—'))+'</td>'+
        '<td class="pg">'+(c.qs&&c.qs!=='—'?iso(c.qs):'—')+'</td>'+
      '</tr>';
    }).join('');
    return '<section id="coverage" class="card"><h2>١) جدول التغطية</h2>'+
      '<p class="sub">كل هدف/موضوع في ملف الدكتور، وفين شرحه هنا، وفين أسئلته. مفيش هدف مسكون.</p>'+
      '<table class="cov"><thead><tr><th>الهدف / الموضوع في الملف</th><th>الصفحة</th><th>الشرح</th><th>أرقام الأسئلة</th></tr></thead><tbody>'+rows+'</tbody></table>'+
      '</section>';
  }

  /* ---------- الشرح ---------- */
  function figHtml(id){
    var F = (window.PPC_FIGS||{})[id]; if(!F) return '';
    return '<figure class="fig" id="fig-'+esc(id)+'">'+
      '<div class="fig-head"><b>'+esc(F.t||'')+'</b>'+pg(F.p)+'</div>'+
      '<div class="fig-body">'+(F.svg||'')+'</div>'+
      (F.cap?'<figcaption>'+rich(F.cap)+'</figcaption>':'')+
    '</figure>';
  }

  function concepts(){
    if(!L.concepts || !L.concepts.length) return '';
    var body = L.concepts.map(function(c,i){
      var id = c.id || ('c'+(i+1));
      var trace = '';
      if(c.trace && c.trace.length){
        var head = c.trace[0], rows = c.trace.slice(1);
        trace = '<table class="trace"><thead><tr>'+head.map(function(h){return '<th>'+esc(h)+'</th>';}).join('')+'</tr></thead><tbody>'+
          rows.map(function(r){return '<tr>'+r.map(function(x){return '<td>'+cell(x)+'</td>';}).join('')+'</tr>';}).join('')+
          '</tbody></table>';
      }
      return '<div class="concept" id="c-'+esc(id)+'">'+
        '<div class="term"><b>'+esc(c.en)+'</b><span class="ar">'+esc(c.ar||'')+'</span>'+pg(c.page)+'</div>'+
        (c.simple?'<p><span class="lbl">يعني إيه ببساطة:</span>'+rich(c.simple)+'</p>':'')+
        (c.like?'<p><span class="lbl">تشبيه من الحياة:</span>'+rich(c.like)+'</p>':'')+
        (c.code?'<pre dir="ltr"><code>'+esc(c.code)+'</code></pre>':'')+
        (c.out?'<div class="out" dir="ltr">'+esc(c.out)+'</div>':'')+
        trace+
        ((c.figs&&c.figs.length)?c.figs.map(figHtml).join(''):(c.fig?figHtml(c.fig):''))+
        (c.note?'<p class="sub">'+rich(c.note)+'</p>':'')+
        (c.mistake?'<div class="warnbox"><b>الغلطة المشهورة:</b> '+rich(c.mistake)+'</div>':'')+
      '</div>';
    }).join('');
    return '<section id="concepts" class="card"><h2>٢) الشرح — مفهوم مفهوم</h2>'+body+'</section>';
  }

  /* ---------- الأسئلة ---------- */
  /* ترتيب عشوائي ثابت لكل سؤال: نفس السؤال بنفس الترتيب كل مرة، لكن مش دايماً الإجابة الأولانية */
  function order(q,i){
    /* FNV-1a + LCG: الترتيب ثابت لكل سؤال (عشان الإجابات المحفوظة) لكن مش مرتبط بترتيب البيانات */
    var a = q.o.map(function(o,k){ return k; });
    var src = String(q.q||'') + '|' + i, s = 2166136261;
    for(var j=0;j<src.length;j++){ s ^= src.charCodeAt(j); s = Math.imul(s, 16777619) >>> 0; }
    function rnd(){ s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }
    for(var k=a.length-1;k>0;k--){ var r = Math.floor(rnd()*(k+1)), t=a[k]; a[k]=a[r]; a[r]=t; }
    return a;
  }
  function mcq(){
    if(!L.mcq || !L.mcq.length) return '';
    var qs = L.mcq.map(function(q,i){
      var opts = order(q,i).map(function(k,pos){
        return '<button class="opt" math-q="'+i+'" math-k="'+k+'"><span class="k">'+'أبجد'[pos]+'</span><span>'+esc(q.o[k])+'</span></button>';
      }).join('');
      return '<div class="q" id="q'+(i+1)+'">'+
        '<div class="qh"><span class="num">'+(i+1)+'.</span>'+
          '<span class="lvl '+esc(q.l||'فهم')+'">'+esc(q.l||'فهم')+'</span>'+
          '<span class="pg">'+esc(q.p||'')+'</span></div>'+
        '<div>'+rich(q.q)+'</div>'+
        '<div class="opts">'+opts+'</div>'+
        '<div class="exp" id="e'+i+'"></div>'+
      '</div>';
    }).join('');
    return '<section id="mcq" class="card"><h2>٣) أسئلة الاختيار من متعدد ('+L.mcq.length+')</h2>'+
      '<p class="sub">اختار إجابة وهتلاقي التصحيح والتفسير ورقم الصفحة على طول. الأسئلة مقسومة: ثلث فهم، ثلث تطبيق، ثلث صعب.</p>'+
      '<div class="noprint" style="margin:8px 0"><button class="btn" id="revealAll">أظهر كل الإجابات</button></div>'+
      qs+'</section>';
  }

  /* ---------- الكتابة ---------- */
  function written(){
    if(!L.written || !L.written.length) return '';
    var body = L.written.map(function(w,i){
      var must = (w.must||[]).map(function(m){return '<li>'+rich(m)+'</li>';}).join('');
      return '<div class="q">'+
        '<div class="qh"><span class="num">سؤال '+(i+1)+'.</span><span class="pg">'+esc(w.p||'')+'</span></div>'+
        '<div>'+rich(w.q)+'</div>'+
        '<details><summary>الإجابة النموذجية</summary>'+
          (w.code?'<pre><code>'+esc(w.code)+'</code></pre>':'')+
          (w.trace&&w.trace.length?'<table class="trace"><thead><tr>'+w.trace[0].map(function(h){return '<th>'+esc(h)+'</th>';}).join('')+'</tr></thead><tbody>'+w.trace.slice(1).map(function(r){return '<tr>'+r.map(function(x){return '<td>'+cell(x)+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table>':'')+
          (w.out?'<div class="out">'+esc(w.out)+'</div>':'')+
          (w.model?'<p>'+rich(w.model)+'</p>':'')+
        '</details>'+
        (must?'<p style="margin-top:8px"><b>إجابتك لازم يكون فيها:</b></p><ul class="must">'+must+'</ul>':'')+
      '</div>';
    }).join('');
    return '<section id="written" class="card"><h2>٤) أسئلة الكتابة ('+L.written.length+')</h2>'+
      '<p class="sub">كل سؤال بحل نموذجي وقائمة نقاط لازم تظهر في إجابتك — دي اللي المصحح بيدور عليها.</p>'+body+'</section>';
  }

  /* ---------- الحلول ---------- */
  function drills(){
    if(!L.drills || !L.drills.length) return '';
    var body = L.drills.map(function(d,i){
      var steps = (d.steps||[]).map(function(s){return '<li>'+rich(s)+'</li>';}).join('');
      return '<div class="q">'+
        '<div class="qh"><span class="num">'+(i+1)+'.</span><b>'+esc(d.title)+'</b><span class="pg">'+esc(d.src||'')+'</span></div>'+
        (d.task?'<p>'+rich(d.task)+'</p>':'')+
        (steps?'<ol class="must">'+steps+'</ol>':'')+
        (d.code?'<pre><code>'+esc(d.code)+'</code></pre>':'')+
        (d.out?'<div class="out">'+esc(d.out)+'</div>':'')+
        (d.why?'<p class="sub">'+rich(d.why)+'</p>':'')+
      '</div>';
    }).join('');
    return '<section id="drills" class="card"><h2>٥) حل كويزات وشيتات الدكتور</h2>'+
      '<p class="sub">حل خطوة بخطوة، وكل كود هنا متشغّل ومتأكد من ناتجه.</p>'+body+'</section>';
  }

  function minute(){
    if(!L.minute) return '';
    var items = (L.minuteItems||[]).map(function(m){return '<li>'+rich(m)+'</li>';}).join('');
    return '<section id="minute" class="card minute"><h2>٦) خلاصة في دقيقة</h2>'+
      '<p>'+rich(L.minute)+'</p>'+(items?'<ul class="must">'+items+'</ul>':'')+'</section>';
  }

  function nav2(){
    var prev = L.prev, next = L.next;
    var quizBtn = '<a class="btn" style="border-color:var(--acc);font-weight:800" href="quiz.html?s=ppcs&l='+encodeURIComponent(n)+'">اختبر نفسك في المحاضرة ←</a>';
    return '<div class="nav2 noprint">'+
      (prev?'<a class="btn" href="ppc-'+esc(prev)+'.html">→ المحاضرة '+esc(prev)+'</a>':'<span></span>')+
      (next?'<a class="btn" href="ppc-'+esc(next)+'.html">المحاضرة '+esc(next)+' ←</a>':'<span></span>')+
      quizBtn+
    '</div>';
  }

  var docbox = '';
  if(L.docNote){
    var src = Array.isArray(L.docNote) ? L.docNote.join('\n') : String(L.docNote);
    var parts = src.split('\n').map(function(ln){
      ln = ln.trim();
      if(!ln) return '';
      if(ln.slice(0,2)==='@@') return '<div dir="ltr" style="text-align:left;font-family:ui-monospace,monospace;background:var(--code-bg);border-radius:8px;padding:6px 8px;margin:6px 0;overflow-x:auto;white-space:pre">'+esc(ln.slice(2))+'</div>';
      return '<p>'+rich(ln)+'</p>';
    }).join('');
    docbox = '<section class="card"><div class="warnbox"><b>⚠️ اختلاف في ملف الدكتور:</b>'+parts+'</div></section>';
  }
    root.innerHTML = head()+docbox+coverage()+concepts()+mcq()+written()+drills()+minute()+nav2();

  /* ---------- تسجيل التقدم والأخطاء (نفس مفاتيح الموقع: read · rev) ---------- */
  var SID = 'ppcs';
  function lsGet(k, d){ try{ var v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch(e){ return d; } }
  function lsSet(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
  (function markRead(){
    var r = lsGet('read', {}) || {};
    r[SID] = r[SID] || {};
    if(!r[SID][n]) { r[SID][n] = Date.now(); lsSet('read', r); }
  })();
  function recordAnswer(qi, k, q){
    try{
      var key = SID + '|' + n + '|' + qi;
      var rv = lsGet('rev', {}) || {};
      if(k === q.a){
        if(rv[key]){ rv[key].right = (rv[key].right || 0) + 1; rv[key].t = Date.now(); lsSet('rev', rv); }
      } else {
        rv[key] = rv[key] || { s: SID, l: n, i: qi, right: 0, t: Date.now() };
        rv[key].right = 0; rv[key].t = Date.now();
        lsSet('rev', rv);
      }
    }catch(e){}
  }

  /* ---------- التفاعل ---------- */
  var answered = {};
  root.querySelectorAll('.opt').forEach(function(b){
    b.addEventListener('click', function(){
      var qi = +b.getAttribute('math-q'), k = +b.getAttribute('math-k');
      if(answered[qi]) return;
      answered[qi] = 1;
      var q = L.mcq[qi];
      var box = b.closest('.q');
      box.querySelectorAll('.opt').forEach(function(o){
        if(+o.getAttribute('math-k') === q.a) o.classList.add('correct');
        else if(+o.getAttribute('math-k') === k) o.classList.add('wrong');
      });
      recordAnswer(qi, k, q);
      var e = document.getElementById('e'+qi);
      e.className = 'exp on';
      e.innerHTML = '<b>'+(k===q.a?'صح ✓':'الإجابة الصح: '+esc(q.o[q.a]))+'</b><br>'+rich(q.w||'')+
        '<div class="pgr">المرجع: '+esc(q.p||'')+'</div>';
    });
  });
  var ra = document.getElementById('revealAll');
  if(ra) ra.addEventListener('click', function(){
    (L.mcq||[]).forEach(function(q,i){
      var e = document.getElementById('e'+i);
      if(!e) return;
      e.className = 'exp on';
      e.innerHTML = '<b>الإجابة: '+esc(q.o[q.a])+'</b><br>'+rich(q.w||'')+'<div class="pgr">المرجع: '+esc(q.p||'')+'</div>';
      var box = document.getElementById('q'+(i+1));
      box.querySelectorAll('.opt').forEach(function(o){
        if(+o.getAttribute('math-k') === q.a) o.classList.add('correct');
      });
    });
  });
  var tb = document.getElementById('themeBtn');
  if(tb) tb.addEventListener('click', function(){
    var cur = document.documentElement.getAttribute('ppc-theme');
    document.documentElement.setAttribute('ppc-theme', cur==='light'?'dark':'light');
    try{ localStorage.setItem('ppcTheme', document.documentElement.getAttribute('ppc-theme')); }catch(e){}
  });
  try{
    var saved = localStorage.getItem('ppcTheme');
    if(saved) document.documentElement.setAttribute('ppc-theme', saved);
  }catch(e){}
  document.title = L.title + ' — PP&C · NCTU — ذاكرلي شكراً';
})();
