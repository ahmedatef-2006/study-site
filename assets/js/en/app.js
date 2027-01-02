/* ===== قسم الإنجليزي — منطق الصفحة ===== */
(function(){
  var KEY = { attempt:'en.exam.attempt', last:'en.exam.last', rev:'en.rev', path:'en.path' };
  function get(k,d){ try{ var v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } }
  function set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
  function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function badge(s){
    if(s==='official') return '<span class="badge official">مؤكد من المحاضرة</span>';
    if(s==='need') return '<span class="badge need">مستني المصدر</span>';
    return '<span class="badge practice">تدريب أصلي</span>';
  }

  /* ---------- ترتيب عرض الخيارات ----------
     ترتيب ثابت لكل سؤال (نفس الترتيب كل مرة عشان المحاولة المحفوظة تفضل صح)،
     لكن مش دايماً الإجابة الأولانية. الإجابة بتفضل مربوطة بنص الخيار مش بموضعه. */
  function orderOf(q, salt){
    var keys = (q.o || []).map(function(_, k){ return k; });
    var src = String(q.q || '') + '|' + (salt || '');
    var h = 2166136261;
    for (var j = 0; j < src.length; j++) { h ^= src.charCodeAt(j); h = Math.imul(h, 16777619) >>> 0; }
    function rnd(){ h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return h / 4294967296; }
    for (var k = keys.length - 1; k > 0; k--) { var r = Math.floor(rnd() * (k + 1)), t = keys[k]; keys[k] = keys[r]; keys[r] = t; }
    return keys;
  }
  function ordOf(q, salt){
    var tag = String(salt || '');
    if (!q._ord || q._ordTag !== tag) { q._ord = orderOf(q, tag); q._ordTag = tag; }
    return q._ord;
  }
  /* حرف الخيار في العرض (A/B/C/D) لخيار معرّفه k */
  function letter(q, k, salt){
    var i = ordOf(q, salt).indexOf(k);
    return i < 0 ? '?' : 'ABCD'[i];
  }

  function whyList(key, q){
    var arr = (window.EN.why||{})[key];
    if(!arr) return '';
    var h = '<div class="why-bad"><b>ليه كل اختيار كده:</b><ul style="margin:6px 18px 0 0;padding:0">';
    arr.forEach(function(txt,k){
      if(!txt) return;
      h += '<li>'+ (txt.charAt(0)==='✓' ? '<span style="color:var(--en-ok)">'+esc(txt)+'</span>' : esc(txt)) +'</li>';
    });
    return h+'</ul></div>';
  }
  function reveal(qEl, key){
    if(qEl.dataset.done) return; qEl.dataset.done='1';
    var opts = qEl.querySelectorAll('.opt');
    var a = +opts[0].getAttribute('data-a');
    var clicked = qEl._clicked;
    var aBtn = [].filter.call(opts, function(o){ return +o.getAttribute('data-k') === a; })[0];
    opts.forEach(function(o){
      var k = +o.getAttribute('data-k');
      if(k===a) o.classList.add('right'); else if(k===clicked) o.classList.add('wrong');
    });
    var ex = qEl.querySelector('.explain'); if(!ex) return;
    ex.hidden = false;
    var q = qEl._q || {};
    ex.innerHTML = isoQ('<b>'+(clicked===a?'صح ✓':'الإجابة الصح: '+esc((aBtn?aBtn.textContent:'').trim()))+'</b><br>'+esc(q.w||'')+
      whyList(key, q)) +
      (q.skill?'<div class="mini" style="margin-top:6px">المهارة: '+esc(q.skill)+' · <a href="#enDict">قاموس الكلمات</a></div>':'');
  }

  function L(t){ return '<span dir="ltr" class="en">'+t+'</span>'; }

  /* عزل أي نص إنجليزي محصور بين «» جوه جملة عربي */
  function isoQ(html){
    return String(html).replace(/«([^»]{1,160})»/g, function(m,p){
      return /[A-Za-z]/.test(p) ? '<span class="isoq">«'+p+'»</span>' : m;
    });
  }

  /* ---------- النطق ---------- */
  var voiceOn = ('speechSynthesis' in window);
  function say(word, rate){
    if(!voiceOn) return;
    try{
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(word);
      u.lang='en-US'; u.rate = rate || 0.9;
      var vs = speechSynthesis.getVoices()||[];
      var v = vs.filter(function(x){return /^en/i.test(x.lang);})[0];
      if(v) u.voice=v;
      speechSynthesis.speak(u);
    }catch(e){}
  }
  function slugOf(w){
    return String(w).toLowerCase().replace(/\([^)]*\)/g,' ').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
  }
  var AUD = null;
  function playAudio(slug, kind, word, rate){
    try{
      if(!AUD){ AUD = new Audio(); AUD.preload='none'; }
      AUD.pause(); AUD.currentTime = 0; AUD.onerror = null;
      AUD.src = '../files/audio/' + slug + '-' + kind + '.mp3';
      AUD.onerror = function(){ say(word, rate); };
      var pr = AUD.play();
      if(pr && pr.catch) pr.catch(function(){ say(word, rate); });
    }catch(e){ say(word, rate); }
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.spk[data-slug]');
    if(!b) return;
    playAudio(b.getAttribute('data-slug'), b.getAttribute('data-kind')||'normal',
              b.getAttribute('data-w')||'', +b.getAttribute('data-rate')||1);
  });

  /* ---------- بناء الأقسام ---------- */
  function renderMeta(){
    var m = EN.meta, h='';
    h += '<div class="card" id="enSummary"><h2>١) ملخص الحصة وحالة النسخة</h2>';
    h += '<p>دي حصة مراجعة مش شرح جديد: مراجعة تمرين الكتابة، وبعدها تدريب على نمط الفاينل. الصفحة دي بتجمع كل حاجة في مكان واحد، وكل عنصر معلّم بمصدره.</p>';
    h += '<table><tbody>';
    h += '<tr><th>حالة النسخة</th><td><span class="dt">'+esc(m.version)+'</span> '+badge('official')+' ' + badge('practice') + ' ' + badge('need') + '</td></tr>';
    h += '<tr><th>الامتحان (الموعد الرسمي)</th><td><b class="dt">'+esc(m.examDate)+'</b> — '+(m.dateNote||'')+'</td></tr>';
    m.format.forEach(function(f){ h += '<tr><th>'+esc(f.k)+'</th><td>'+esc(f.v)+'</td></tr>'; });
    h += '</tbody></table></div>';

    h += '<div class="card" id="enVideos"><h2>٢) الفيديوهات والتوقيتات</h2><ul>';
    m.videos.forEach(function(v){ h += '<li>'+esc(v.t)+' — '+L(esc(v.len))+' — <a href="'+esc(v.u)+'" target="_blank" rel="noopener">فتح على الدرايف</a></li>'; });
    h += '</ul><p class="note">جدول التوقيتات جاهز للتفريغ: أول ما يتفرّغ الفيديو (أو أحمد يبعت التوقيتات) بتتضاف هنا برقم الدقيقة، وكل نقطة بتاخد '+badge('official')+' مع التوقيت.</p>';
    h += '<table><thead><tr><th>الدقيقة</th><th>النقطة</th><th>المصدر</th></tr></thead><tbody>';
    h += '<tr><td>—</td><td>مراجعة تمرين الكتابة</td><td>'+badge('need')+'</td></tr>';
    h += '<tr><td>—</td><td>نمط أسئلة القراءة والصح/غلط</td><td>'+badge('need')+'</td></tr>';
    h += '<tr><td>—</td><td>تصحيح الحوار (Supervisor / Trainee)</td><td>'+badge('need')+'</td></tr>';
    h += '</tbody></table></div>';

    h += '<div class="card" id="enFormat"><h2>٣) شكل الفاينل وتوزيع الدرجات</h2>';
    h += '<p><b>المؤكد من المحاضرة</b></p><table><thead><tr><th>الجزء</th><th>الدرجة</th><th>التفاصيل</th></tr></thead><tbody>';
    m.parts.forEach(function(p){ h += '<tr><td>'+esc(p.name)+'</td><td>'+p.marks+'</td><td>'+esc(p.detail)+'</td></tr>'; });
    h += '<tr><th>الإجمالي</th><th>'+m.total+'</th><td></td></tr></tbody></table>';
    h += '<p class="note"><b>إعدادات محاكاة (مش من المحاضرة):</b> ٦٠ سؤالًا و٦٠ دقيقة في المحاكاة إعدادات تدريبية من عندنا — <b>ما لم يؤكدها المصدر الرسمي</b>، فمتحسبهمش كتوزيع الامتحان. المدة الحقيقية مش متأكدين منها، فخليها ٦٠ دقيقة كتمرين ضغط وقت، أو اقفل المؤقت.</p>';
    h += '<p class="mini">توزيع الدرجات المؤكد من الحصة: ٤٠ درجة للمحاضرات (٢٠ قراءة + ٢٠ صح/غلط) + ٢٠ درجة للسكشن = ٦٠ درجة.</p></div>';

    h += '<div class="card" id="enPoints"><h2>٤) أهم ١٠ نقاط</h2><ol>';
    EN.points.forEach(function(p){ h += '<li><b>'+esc(p.t)+'</b> — '+esc(p.d)+' '+badge(p.s)+'</li>'; });
    h += '</ol></div>';
    return h;
  }

  function renderDialogue(){
    var h = '<div class="card" id="enDialogue"><h2>٥) تصحيح حوار Supervisor و Trainee</h2>';
    h += '<p class="note">كل بند فيه: الجملة الأصلية، المصححة، السبب بالمصري، القاعدة بالإنجليزي، مثال إضافي، وسؤال تفاعلي مشابه. '+
         'الجمل الأصلية هنا <b>نسخ تدريبية</b> على نفس نقاط الخطأ المؤكدة في الحصة ('+badge('practice')+')، لأن نص الحوار الأصلي مش متاح في المصدر '+badge('need')+' — أول ما يوصل نص التسجيل بنستبدل النسخ بالنص الفعلي وبتتحول لـ '+badge('official')+'.</p>';
    EN.dialogue.forEach(function(d,i){
      h += '<div class="fix" data-id="'+d.id+'">';
      h += '<div class="qh"><span class="qn">'+(i+1)+'</span><div><b>'+esc(d.skill)+'</b> '+badge(d.source)+'</div></div>';
      h += '<div class="orig"><span class="lbl">الجملة الأصلية</span>'+L(esc(d.orig))+'</div>';
      h += '<div class="corr"><span class="lbl">المصححة</span>'+L(esc(d.corr))+' <button class="say" data-w="'+esc(d.corr.replace(/^[^:]*:\s*/,''))+'">🔊</button></div>';
      h += '<p><b>السبب:</b> '+esc(d.reason)+'</p>';
      h += '<p class="rule"><b>القاعدة:</b> '+d.rule+'</p>';
      h += '<p class="mini">مثال إضافي: '+L(esc(d.example))+'</p>';
      var q = d.drill;
      h += '<div class="q"><div class="qh"><span class="qn">?</span><div>'+L(esc(q.q))+'</div></div><div class="opts">';
      ordOf(q, d.id).forEach(function(k,pos){ h += '<button class="opt" data-a="'+q.a+'" data-k="'+k+'"><span class="k">'+'ABCD'[pos]+'</span><span>'+L(esc(q.o[k]))+'</span></button>'; });
      h += '</div><div class="explain" hidden></div></div></div>';
    });
    h += '</div>';
    return h;
  }

  /* ---------- قائمة انتظار المصادر: إيه الناقص وإيه المتاح بدله دلوقتي ---------- */
  function renderQueue(){
    var rows = [
      { t: 'نص حوار Supervisor / Trainee الأصلي', need: 'التسجيل أو نص الحوار من المحاضرة',
        now: '١٠ جمل تدريبية على نفس نقاط الخطأ المؤكدة في الحصة، كل واحدة بسبب وقاعدة ومثال وسؤال' },
      { t: 'توقيتات الفيديوهات (الدقيقة لكل نقطة)', need: 'تفريغ الفيديوهين أو توقيتات من أحمد',
        now: 'الفيديوهان مرفوعان بأطوالهم: الجزء الأول ٣٧:٤٠ والجزء التاني ٤٢:٠٢، وجدول التوقيتات جاهز للتفريغ' },
      { t: 'عدد أسئلة ومدة امتحان الإنجليزي الرسمي', need: 'ورقة الامتحان أو تأكيد رسمي',
        now: 'محاكاة تدريبية ٦٠ سؤالًا / ٦٠ دقيقة — إعدادات تدريبية مش توزيع رسمي' }
    ];
    var h = '<div class="card" id="enQueue"><h2>قائمة انتظار المصادر</h2>';
    h += '<p class="note">كل حاجة هنا ناقصة مصدرها الأصلي. مبنخترعش محتوى — بنسجّل المتاح دلوقتي، وأول ما المصدر يوصل بتتحول لـ '+badge('official')+'.</p>';
    h += '<table><thead><tr><th>الحاجة</th><th>المصدر المطلوب</th><th>المتاح حاليًا</th><th>الحالة</th></tr></thead><tbody>';
    rows.forEach(function(r){
      h += '<tr><td><b>'+esc(r.t)+'</b></td><td>'+esc(r.need)+'</td><td>'+esc(r.now)+'</td><td>'+badge('need')+'</td></tr>';
    });
    h += '</tbody></table></div>';
    return h;
  }

  function renderDict(){
    var h = '<div class="card" id="enDict"><h2>٦) قاموس الكلمات والنطق</h2>';
    h += '<p class="note">اضغط 🔊 لسماع الكلمة. النطق مكتوب بـ IPA، والجزء اللي عليه النبر بحروف كابيتال في عمود «النبر».</p>';
    h += '<table><thead><tr><th>الكلمة</th><th>IPA</th><th>المعنى</th><th>النبر</th><th>مثال</th><th>المصدر</th></tr></thead><tbody>';
    EN.dict.forEach(function(d){
      var sl = slugOf(d.w), yg = encodeURIComponent(String(d.w).toLowerCase());
      h += '<tr><td><b>'+L(esc(d.w))+'</b>'+
           '<div class="say-row">'+
             '<button class="spk" type="button" data-slug="'+sl+'" data-kind="slow" data-w="'+esc(d.w)+'" data-rate="0.6">🔊 نطق بطيء</button>'+
             '<button class="spk" type="button" data-slug="'+sl+'" data-kind="normal" data-w="'+esc(d.w)+'" data-rate="1">🔈 نطق عادي</button>'+
             '<a class="yg" target="_blank" rel="noopener" href="https://youglish.com/pronounce/'+yg+'/english">YouGlish</a>'+
           '</div></td>'+
           '<td class="ipa">'+esc(d.ipa)+'</td><td>'+esc(d.ar)+'</td>'+
           '<td class="ipa">'+esc(d.say||'')+'</td><td>'+L(esc(d.ex))+'</td><td>'+badge(d.s)+'</td></tr>';
    });
    h += '</tbody></table></div>';
    return h;
  }

  /* ---------- القراءة ---------- */
  function passageHTML(p, hl){
    var out = '<h4>'+L(esc(p.title))+'</h4>';
    p.paras.forEach(function(par){
      var t = esc(par).replace(/\[\[p:([^\]]+)\]\]/g, function(_,w){ return '<span class="tgt pron" data-w="'+w+'">'+w+'</span>'; })
                     .replace(/\[\[([^\]]+)\]\]/g, function(_,w){ return '<span class="tgt" data-w="'+w+'">'+w+'</span>'; });
      if(hl){
        t = t.replace(new RegExp('data-w="'+hl.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'"','g'), 'data-w="'+hl+'" data-on="1"');
      }
      out += '<p dir="ltr">'+t+'</p>';
    });
    return out;
  }

  function renderReading(){
    var h = '<div class="card" id="enReading"><h2>٧) تدريب القراءة المتكامل</h2>';
    h += '<p class="note">٦ قطع أصلية بمستوى Technical English. القطعة بتفضل ظاهرة جنب الأسئلة (على الموبايل: زر «القطعة» بيفتحها فوق). لما تختار سؤال، الكلمة أو الضمير المطلوب بيتظلل في القطعة.</p>';
    h += '<div id="readingWrap"></div></div>';
    return h;
  }

  function mountReading(){
    var wrap = document.getElementById('readingWrap');
    if(!wrap) return;
    var h='';
    EN.reading.forEach(function(p,pi){
      h += '<div class="reading" data-p="'+pi+'" style="margin:18px 0 26px">';
      h += '<div class="passage" id="passage-'+pi+'">'+passageHTML(p)+'</div>';
      h += '<div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px">'+
           '<b>'+esc(p.title_ar||'')+'</b><span class="skill">'+esc(p.skill||'Reading')+'</span>'+badge(p.source||'practice')+
           '<button class="chip ptoggle" data-p="'+pi+'">القطعة</button></div>';
      p.qs.forEach(function(q,qi){
        h += '<div class="q" data-qi="'+qi+'" data-hl="'+esc(q.hl||'')+'"><div class="qh"><span class="qn">'+(qi+1)+'</span><div><div>'+L(esc(q.q))+'</div><span class="skill">'+esc(q.type)+'</span></div></div><div class="opts">';
        ordOf(q, (p.id||('r'+pi))+':'+qi).forEach(function(k,pos){ h += '<button class="opt" data-a="'+q.a+'" data-k="'+k+'"><span class="k">'+'ABCD'[pos]+'</span><span>'+L(esc(q.o[k]))+'</span></button>'; });
        h += '</div><div class="explain" hidden>'+esc(q.w)+'</div></div>';
      });
      h += '</div></div>';
    });
    wrap.innerHTML = h;

    wrap.addEventListener('click', function(e){
      var b = e.target.closest('.opt'); if(!b) return;
      var q = b.closest('.q'); if(q.dataset.done) return;
      var pi = +q.closest('.reading').getAttribute('data-p');
      var key = (EN.reading[pi].id||('r'+(pi+1))) + ':' + q.getAttribute('data-qi');
      q._clicked = +b.getAttribute('data-k'); q._q = EN.reading[pi].qs[+q.getAttribute('data-qi')];
      reveal(q, key);
      var qq = q._q || {};
      if (q._clicked !== qq.a) {
        addError({
          id: 'read:' + q.getAttribute('data-hl') + ':' + q.querySelector('.qh').textContent.slice(0, 30),
          skill: qq.skill || 'Reading',
          q: qq.q || q.querySelector('.qh').textContent,
          correct: (qq.o && qq.o[qq.a]) || '',
          w: qq.w || ''
        });
      }
      // highlight
      var hl = q.getAttribute('data-hl'); if(hl){
        var p = q.closest('.reading').querySelector('.passage');
        p.querySelectorAll('.tgt').forEach(function(s){ s.classList.toggle('on', s.getAttribute('data-w')===hl); });
      }
    });
    wrap.addEventListener('click', function(e){
      var t = e.target.closest('.ptoggle'); if(!t) return;
      document.getElementById('passage-'+t.getAttribute('data-p')).classList.toggle('open');
    });
  }

  /* ---------- محاكاة الفاينل ---------- */
  var ex = { items:[], ans:{}, flag:{}, i:0, started:false, timer:null, left:0 };

  function pickExam(){
    var mcq = (EN.examBank||[]).filter(function(x){return x.type==='mcq';});
    var tf  = (EN.examBank||[]).filter(function(x){return x.type==='tf';});
    function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t;} return a; }
    var n1 = Math.min(EN.examConfig.mcq, mcq.length), n2 = Math.min(EN.examConfig.tf, tf.length);
    var items = shuffle(mcq).slice(0,n1).concat(shuffle(tf).slice(0,n2));
    return shuffle(items);
  }

  function renderExam(){
    var h = '<div class="card" id="enExam"><h2>٨) محاكاة الفاينل</h2>';
    h += '<p class="note">شكل الامتحان: اختيار من متعدد A/B/C/D + صح/غلط باختيارات. ورقة إجابة منفصلة، تقدر تقفز لأي سؤال وتغيّر إجابتك وتعلّم سؤال للمراجعة. المحاولة بتتحفظ أوتوماتيك، والتفسيرات بتظهر <b>بعد التسليم بس</b>.</p>';
    h += '<div class="exam-bar"><span>الأسئلة: <b id="exCount">0</b></span><span>مجاب: <b id="exDone">0</b></span>'+
         '<span>المؤقت: <b class="timer" id="exTimer">—</b></span>'+
         '<label class="mini"><input type="checkbox" id="exTimerOn"> مؤقت <b>اختياري</b> ('+EN.examConfig.minutes+' دقيقة — إعداد محاكاة مش من المحاضرة)</label>'+
         '<button class="chip" id="exStart">ابدأ / كمّل</button><button class="chip" id="exReset">محاولة جديدة</button>'+
         '<button class="chip" id="exSubmit" disabled>سلّم</button>'+
         '<a class="chip" href="review.html">مراجعة الأخطاء</a></div>';
    h += '<div id="exBody"><p class="note">اضغط «ابدأ / كمّل» عشان تولّد ورقة الامتحان.</p></div>';
    h += '<div id="exSheet"></div><div id="exResult"></div></div>';
    return h;
  }

  function exSave(){ set(KEY.attempt, {items:ex.items, ans:ex.ans, flag:ex.flag, i:ex.i, left:ex.left, started:ex.started}); }
  function exLoad(){
    var a = get(KEY.attempt, null);
    if(a && a.items && a.items.length){ ex.items=a.items; ex.ans=a.ans||{}; ex.flag=a.flag||{}; ex.i=a.i||0; ex.left=a.left||0; ex.started=a.started!==false; return true; }
    return false;
  }
  function exDraw(){
    var body = document.getElementById('exBody');
    if(!ex.items.length){ body.innerHTML='<p class="note">مفيش محاولة محفوظة.</p>'; return; }
    var q = ex.items[ex.i];
    var html = '<div class="q"><div class="qh"><span class="qn">'+(ex.i+1)+'</span><div><div>'+L(esc(q.q))+'</div>'+
      '<span class="skill">'+esc(q.skill||'Reading')+'</span> <span class="tag">'+esc(q.type==='tf'?'True / False':'MCQ')+'</span></div></div><div class="opts">';
    ordOf(q, 'exam').forEach(function(k,pos){
      var sel = ex.ans[ex.i]===k ? ' right':'';
      html += '<button class="opt'+sel+'" data-k="'+k+'"><span class="k">'+'ABCD'[pos]+'</span><span>'+L(esc(q.o[k]))+'</span></button>';
    });
    html += '</div><div class="q-foot" style="display:flex;gap:8px;justify-content:space-between;margin-top:10px">'+
      '<button class="chip" id="exPrev"'+(ex.i===0?' disabled':'')+'>السابق</button>'+
      '<button class="chip" id="exFlag">'+(ex.flag[ex.i]?'إلغاء التعليم':'علّم للمراجعة')+'</button>'+
      '<button class="chip" id="exNext"'+(ex.i===ex.items.length-1?' disabled':'')+'>التالي</button></div></div>';
    body.innerHTML = html;
    body.querySelectorAll('.opt').forEach(function(b){
      b.onclick = function(){ ex.ans[ex.i]=+b.getAttribute('data-k'); exSave(); exDraw(); exSheet(); };
    });
    var p=document.getElementById('exPrev'); if(p) p.onclick=function(){ ex.i=Math.max(0,ex.i-1); exSave(); exDraw(); exSheet(); };
    var n=document.getElementById('exNext'); if(n) n.onclick=function(){ ex.i=Math.min(ex.items.length-1,ex.i+1); exSave(); exDraw(); exSheet(); };
    var f=document.getElementById('exFlag'); if(f) f.onclick=function(){ ex.flag[ex.i]=!ex.flag[ex.i]; exSave(); exDraw(); exSheet(); };
    document.getElementById('exCount').textContent = ex.items.length;
    document.getElementById('exDone').textContent = Object.keys(ex.ans).length;
  }
  function exSheet(){
    var s = document.getElementById('exSheet'); if(!s) return;
    var h = '<div class="card"><h3>ورقة الإجابة</h3><div class="sheet">';
    ex.items.forEach(function(q,i){
      var cls = 'bub' + (ex.ans[i]!==undefined?' done':'') + (ex.flag[i]?' flag':'') + (i===ex.i?' cur':'');
      h += '<button class="'+cls+'" data-i="'+i+'">'+(i+1)+'<br>'+(ex.ans[i]===undefined?'—':letter(q, ex.ans[i], 'exam'))+'</button>';
    });
    h += '</div><p class="mini">أخضر = مجاب · برتقالي = متعلّم للمراجعة.</p></div>';
    s.innerHTML = h;
    s.querySelectorAll('.bub').forEach(function(b){ b.onclick=function(){ ex.i=+b.getAttribute('data-i'); exDraw(); exSheet(); document.getElementById('enExam').scrollIntoView({behavior:'smooth',block:'start'}); }; });
  }
  function startTimer(){
    if(ex.timer) clearInterval(ex.timer);
    var on = document.getElementById('exTimerOn').checked;
    var el = document.getElementById('exTimer');
    if(!on){ el.textContent='—'; el.classList.remove('low'); return; }
    if(!ex.left) ex.left = EN.examConfig.minutes*60;
    function tick(){
      if(ex.left<=0){ clearInterval(ex.timer); submit(); return; }
      ex.left--;
      var m=Math.floor(ex.left/60), s=ex.left%60;
      el.textContent = (m<10?'0':'')+m+':'+(s<10?'0':'')+s;
      el.classList.toggle('low', ex.left<=300);
      if(ex.left%10===0) exSave();
    }
    tick(); ex.timer=setInterval(tick,1000);
  }
  function submit(){
    if(!ex.items.length) return;
    var right=0, bySkill={};
    ex.items.forEach(function(q,i){
      var ok = ex.ans[i]===q.a;
      var sk = q.skill||'Reading';
      bySkill[sk] = bySkill[sk]||{r:0,t:0}; bySkill[sk].t++;
      if(ok){ right++; bySkill[sk].r++; }
      else addError({ id:'exam:'+q.q.slice(0,40), skill:sk, q:q.q, correct:q.o[q.a], w:q.w });
    });
    set(KEY.last, {right:right, total:ex.items.length, at:Date.now(), bySkill:bySkill});
    var pct = Math.round(right/ex.items.length*100);
    var h = '<div class="card"><h3>النتيجة: '+right+' من '+ex.items.length+' ('+pct+'%)</h3><div class="res">';
    Object.keys(bySkill).forEach(function(k){
      var v=bySkill[k];
      h += '<div>'+esc(k)+'<b>'+Math.round(v.r/v.t*100)+'%</b>'+v.r+' / '+v.t+'</div>';
    });
    h += '</div><p class="note">التفسيرات الكاملة تحت كل سؤال في ورقة المراجعة. أي سؤال غلطت فيه اتسجل في «اللي غلطت فيه» وهيرجعلك لحد ما تجاوبه صح مرتين.</p></div>';
    h += '<div class="card"><h3>مراجعة الأسئلة</h3>';
    ex.items.forEach(function(q,i){
      var ok = ex.ans[i]===q.a;
      h += '<div class="q"><div class="qh"><span class="qn">'+(i+1)+'</span><div>'+L(esc(q.q))+'</div></div>'+
        '<p class="mini">إجابتك: <b>'+(ex.ans[i]===undefined?'مفيش':letter(q, ex.ans[i], 'exam'))+'</b> · الصح: <b>'+letter(q, q.a, 'exam')+'</b> '+(ok?'✓':'✗')+'</p>'+
        '<div class="explain">'+esc(q.w)+'</div></div>';
    });
    h += '</div>';
    document.getElementById('exResult').innerHTML = h;
    document.getElementById('exSubmit').disabled = true;
  }

  /* ---------- الأخطاء (متوافق مع review.html) ---------- */
  function addError(item){
    var rev = get(KEY.rev, {});
    var k = item.id;
    var cur = rev[k] || { id:k, skill:item.skill, q:item.q, correct:item.correct, w:item.w, right:0, t:Date.now() };
    cur.right = 0; cur.t = Date.now();
    rev[k] = cur;
    set(KEY.rev, rev);
  }

  /* ---------- مسار المذاكرة ---------- */
  function renderPath(){
    var st = get(KEY.path, {});
    var h = '<div class="card" id="enPath"><h2>٩) مسار مذاكرة ٤ مستويات</h2><div class="path">';
    EN.path.forEach(function(p,i){
      var v = st[p.id]||0;
      h += '<div class="lvl"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">'+
        '<b>'+esc(p.t)+'</b><span class="mini">'+v+'%</span></div>'+
        '<p class="note" style="margin:4px 0">'+esc(p.d)+'</p>'+
        '<div class="bar"><i style="width:'+v+'%"></i></div>'+
        '<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">'+
        '<a class="chip" href="#'+p.target+'">افتح المستوى</a>'+
        '<button class="chip" data-mark="'+p.id+'">علّم كمذاكر</button></div></div>';
    });
    h += '</div><p class="note">«درّبني على أضعف مهارة» بيختار المستوى اللي عليه أقل نسبة من محاولاتك.</p>'+
         '<button class="chip" id="weakBtn">درّبني على أضعف مهارة</button></div>';
    return h;
  }
  function mountPath(){
    var st = get(KEY.path, {});
    document.querySelectorAll('[data-mark]').forEach(function(b){
      b.onclick=function(){ st[b.getAttribute('data-mark')]=Math.min(100,(st[b.getAttribute('data-mark')]||0)+25); set(KEY.path, st); rerenderPath(); };
    });
    var w=document.getElementById('weakBtn');
    if(w) w.onclick=function(){
      var last = get(KEY.last,null);
      var worst = EN.path[0];
      if(last && last.bySkill){
        var min=101;
        Object.keys(last.bySkill).forEach(function(k){ var v=last.bySkill[k]; var pct=v.r/v.t*100; if(pct<min){min=pct; worst=EN.path.filter(function(p){return p.skill===k;})[0]||worst; } });
      }
      location.hash = '#'+worst.target;
      document.getElementById(worst.target).scrollIntoView({behavior:'smooth'});
    };
  }
  function rerenderPath(){
    var box=document.getElementById('enPath'); if(!box) return;
    var p=box.parentNode, tmp=document.createElement('div'); tmp.innerHTML=renderPath(); p.replaceChild(tmp.firstChild,p); mountPath();
  }

  /* ---------- ١٥ سؤال (من مستند المراجعة) ---------- */
  function renderQ15(){
    var h = '<div class="card" id="enQ15"><h2>١٠) ١٥ سؤال على نمط الفاينل</h2>';
    h += '<p class="note">وضع تعلّم: كل اختيار بيقولك ليه صح أو ليه غلط، والمهارة، ورابط يرجعك للقاموس لو الكلمة وقفتك.</p><div id="q15"></div></div>';
    return h;
  }
  function mountQ15(){
    var box=document.getElementById('q15'); if(!box) return;
    var h='';
    (EN.q15||[]).forEach(function(q,i){
      h += '<div class="q"><div class="qh"><span class="qn">'+(i+1)+'</span><div><div>'+L(esc(q.q))+'</div><span class="skill">'+esc(q.skill)+'</span> '+badge(q.source)+'</div></div><div class="opts">';
      ordOf(q, 'q15:'+i).forEach(function(k,pos){ h += '<button class="opt" data-a="'+q.a+'" data-k="'+k+'"><span class="k">'+'ABCD'[pos]+'</span><span>'+L(esc(q.o[k]))+'</span></button>'; });
      h += '</div><div class="explain" hidden></div></div>';
    });
    box.innerHTML=h;
    box.querySelectorAll('.q').forEach(function(qEl,qi){
      var q=EN.q15[qi];
      qEl.querySelectorAll('.opt').forEach(function(b){
        b.onclick=function(){
          if(qEl.dataset.done) return;
          var k=+b.getAttribute('data-k');
          qEl._clicked=k; qEl._q=q;
          reveal(qEl, 'q15:'+qi);
          if(k!==q.a) addError({id:'q15:'+qi, skill:q.skill, q:q.q, correct:q.o[q.a], w:q.w});
        };
      });
    });
  }

  /* ---------- التجميع ---------- */
  function boot(){
    var root=document.getElementById('enx');
    if(!root || !window.EN) return;
    root.innerHTML = renderMeta()+renderDialogue()+renderQueue()+renderDict()+renderReading()+renderExam()+renderPath()+renderQ15();
    mountReading(); mountPath(); mountQ15();
    document.querySelectorAll('.fix').forEach(function(fix){
      var id = fix.getAttribute('data-id');
      fix.querySelectorAll('.opt').forEach(function(b){
        b.onclick = function(){
          var qEl = b.closest('.q'); qEl._clicked = +b.getAttribute('data-k'); qEl._q = null;
          reveal(qEl, id);
        };
      });
    });

    // أحداث المحاكاة
    document.getElementById('exStart').onclick=function(){
      if(!ex.items.length){ ex.items = pickExam(); ex.ans={}; ex.flag={}; ex.i=0; ex.left=0; ex.started=true; }
      exDraw(); exSheet(); startTimer(); document.getElementById('exSubmit').disabled=false;
    };
    document.getElementById('exReset').onclick=function(){
      if(ex.timer) clearInterval(ex.timer);
      ex.items=pickExam(); ex.ans={}; ex.flag={}; ex.i=0; ex.left=0; ex.started=true;
      set(KEY.attempt,{items:ex.items,ans:{},flag:{},i:0,left:0,started:true});
      document.getElementById('exResult').innerHTML='';
      document.getElementById('exSubmit').disabled=false;
      exDraw(); exSheet(); startTimer();
    };
    document.getElementById('exSubmit').onclick=function(){
      if(!confirm('تسليم الامتحان؟ التفسيرات هتظهر بعد التسليم.')) return;
      if(ex.timer) clearInterval(ex.timer);
      submit();
    };
    if(exLoad()){ document.getElementById('exStart').click(); }

    // فهرس لاصق
    var nav = document.getElementById('enNav');
    if(nav){
      var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
      var secs = links.map(function(a){ return document.querySelector(a.getAttribute('href')); });
      window.addEventListener('scroll', function(){
        var y = window.scrollY+140, idx=0;
        secs.forEach(function(s,i){ if(s && s.offsetTop<=y) idx=i; });
        links.forEach(function(a,i){ a.classList.toggle('on', i===idx); });
      }, {passive:true});
    }
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
