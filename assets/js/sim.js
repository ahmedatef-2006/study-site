/* ===== محاكاة الفاينل — محرّك واحد لكل المواد =====
   SIM.mount({...}) بيبني التجربة كاملة: شاشة قبل البدء · تنقل بين الأسئلة ·
   شبكة أرقام · علامة مراجعة · مؤقت · حفظ واستعادة المحاولة · تسليم ·
   نتيجة وتحليل حسب المحاضرة والموضوع · تدريب على موضوع · مراجعة الأخطاء · إعادة بمجموعة مختلفة.
   مفيش تفسير قبل التسليم. */
(function () {
  'use strict';
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* نصوص المحتوى بتعدّي من richText بتاع app.js لو موجود (بيسيب <code> و<sup> وبقية القائمة المسموحة) */
  function rich(t) { return (window.richText || esc)(t); }
  function fmt(t) { t = Math.max(0, t); var m = Math.floor(t / 60), s = t % 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var r = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[r]; a[r] = t; } return a; }

  /* ---------- بناء الأسئلة من بنك المادة ---------- */
  function bankOf(sid) {
    var Q = (typeof QUIZZES !== 'undefined') ? (QUIZZES[sid] || {}) : {};
    var out = [];
    Object.keys(Q).sort().forEach(function (l) {
      (Q[l] || []).forEach(function (q, i) {
        if (!q || !q.q || !Array.isArray(q.o) || q.o.length < 2 || typeof q.a !== 'number') return;
        if (q.t === 'short') return;
        if (q.o.some(function (o) { return !String(o == null ? '' : o).trim(); })) return;
        out.push({ sid: sid, lid: l, idx: i, q: q.q, o: q.o.slice(), a: q.a, w: q.w || '', topic: q.topic || '' });
      });
    });
    return out;
  }
  function qkey(q) { return q.lid + '|' + q.idx; }
  function pickQuestions(sid, n, opt) {
    opt = opt || {};
    var bank = bankOf(sid);
    if (opt.topic) bank = bank.filter(function (q) { return (q.topic || 'عام') === opt.topic; });
    var exKeys = {};
    if (opt.exclude && opt.exclude.length) {
      opt.exclude.forEach(function (k) { exKeys[k] = 1; });
      /* بنقدّم اللي مش في المحاولة السابقة، والباقي بيكمّل لو مش كفاية */
      var freshQ = bank.filter(function (q) { return !exKeys[qkey(q)]; });
      var restQ = bank.filter(function (q) { return exKeys[qkey(q)]; });
      bank = shuffle(freshQ).concat(shuffle(restQ));
    }
    if (!bank.length) return [];
    var byLec = {};
    bank.forEach(function (q) { (byLec[q.lid] = byLec[q.lid] || []).push(q); });
    var lecs = Object.keys(byLec).sort();
    lecs.forEach(function (l) {
      byLec[l] = shuffle(byLec[l]);
      /* الأسئلة اللي مش في المحاولة السابقة بتتاخد الأول (0 = جديد، 1 = كان في المحاولة) */
      byLec[l].sort(function (a, b) { return (exKeys[qkey(a)] ? 1 : 0) - (exKeys[qkey(b)] ? 1 : 0); });
    });
    var out = [], guard = 0;
    while (out.length < n && guard < 500) {
      var added = false;
      for (var i = 0; i < lecs.length && out.length < n; i++) {
        var pool = byLec[lecs[i]];
        if (pool && pool.length) { out.push(pool.shift()); added = true; }
      }
      if (!added) break;
      guard++;
    }
    return shuffle(out).slice(0, n);
  }

  function fromPool(pool, n, exclude) {
    var ex = {};
    (exclude || []).forEach(function (k) { ex[k] = 1; });
    /* بنقدّم اللي مش في المحاولة السابقة، وبنكمّل من الباقي لو مش كفاية */
    var fresh = pool.filter(function (q) { return !ex[qkey(q)]; });
    var rest = pool.filter(function (q) { return ex[qkey(q)]; });
    var use = shuffle(fresh).slice(0, n);
    if (use.length < n) use = use.concat(shuffle(rest).slice(0, n - use.length));
    return shuffle(use);
  }

  /* ---------- الحالة ---------- */
  var cfg = null, st = null, clock = null, box = null, host = null, lastKeys = [];

  function save() { if (cfg && st) LS.set(cfg.storageKey, st); }
  function deadlineLeft() { return Math.round((st.deadline - Date.now()) / 1000); }
  function answeredCount() { var n = 0; for (var k in st.ans) if (st.ans[k] != null) n++; return n; }
  function flaggedCount() { var n = 0; for (var k in st.flags) if (st.flags[k]) n++; return n; }

  /* ---------- شاشة قبل البدء ---------- */
  function intro() {
    var saved = LS.get(cfg.storageKey, null);
    var canResume = saved && !saved.submitted && saved.q && saved.q.length && saved.deadline > Date.now();
    var mins = Math.round((saved && saved.deadline ? Math.max(0, (saved.deadline - Date.now()) / 60000) : cfg.minutes));
    var rows = [
      ['عدد الأسئلة', cfg.count + ' سؤال اختيار من متعدد'],
      ['المدة', cfg.minutes + ' دقيقة' + (canResume ? ' (فاضل ' + mins + ' دقيقة في محاولتك المحفوظة)' : '')],
      ['توزيع الدرجات', cfg.distribution || 'مش معلن رسميًا — كل سؤال بدرجة متساوية في المحاكاة']
    ];
    host.innerHTML =
      '<div class="sim-intro">' +
        '<div class="code" style="color:' + cfg.accent + '">' + esc(cfg.name) + (cfg.code ? ' · ' + esc(cfg.code) : '') + '</div>' +
        '<h1>محاكاة الفاينل</h1>' +
        '<div class="sim-facts">' + rows.map(function (r) {
          return '<div class="sim-fact"><span>' + r[0] + '</span><b>' + esc(r[1]) + '</b></div>';
        }).join('') + '</div>' +
        '<div class="note">إعدادات المحاكاة تدريبية: الأسئلة من بنك المادة، والتصحيح تلقائي للاختيار من متعدد. ' +
          (cfg.distribution ? 'توزيع الدرجات مكتوب من معلومات الحصة المتاحة.' : 'توزيع الدرجات الرسمي مش مؤكد.') +
          ' مش هتشوف التفسير غير بعد التسليم.</div>' +
        '<div class="hero-actions" style="margin-top:16px">' +
          (canResume ? '<button class="btn btn-primary" id="simResume">استكمال المحاولة</button>' : '') +
          '<button class="btn ' + (canResume ? 'btn-ghost' : 'btn-primary') + '" id="simStart">' + (canResume ? 'ابدأ محاولة جديدة' : 'ابدأ الامتحان') + '</button>' +
          '<a class="btn btn-ghost" href="' + cfg.backHref + '">رجوع للمادة</a>' +
        '</div>' +
      '</div>';
    if (canResume) $('#simResume').onclick = function () { st = saved; drawExam(); };
    $('#simStart').onclick = function () {
      var qs = (cfg.questions && cfg.questions.length) ? fromPool(cfg.questions, cfg.count, lastKeys) : pickQuestions(cfg.sid, cfg.count, { exclude: lastKeys });
      if (!qs.length) { host.innerHTML = '<div class="panel"><h3>مفيش أسئلة للمادة دي</h3><p class="hint">بنك الأسئلة لسه مش جاهز.</p></div>'; return; }
      st = { v: 1, sid: cfg.sid, q: qs, ans: {}, flags: {}, cur: 0, startedAt: Date.now(), deadline: Date.now() + cfg.minutes * 60000, submitted: false };
      save(); drawExam();
    };
  }

  /* ---------- شاشة الامتحان ---------- */
  function drawExam() {
    if (!st || st.submitted) { return st && st.submitted ? results() : intro(); }
    var left = deadlineLeft();
    if (left <= 0) return submit(true);
    var q = st.q[st.cur], i = st.cur, n = st.q.length;
    var answered = answeredCount(), flagged = flaggedCount();
    host.innerHTML =
      '<div class="sim-bar">' +
        '<div class="sim-timer" id="simTimer">⏱ ' + fmt(left) + '</div>' +
        '<div class="sim-prog"><i style="width:' + Math.round(answered / n * 100) + '%"></i></div>' +
        '<div class="sim-count">مجاب ' + answered + ' من ' + n + (flagged ? ' · معلّم ' + flagged : '') + '</div>' +
        '<button class="chip" id="simGridBtn" aria-expanded="false">شبكة الأسئلة</button>' +
      '</div>' +
      '<div class="sim-grid" id="simGrid" hidden></div>' +
      '<div class="q-card sim-q" style="--accent:' + cfg.accent + '">' +
        '<div class="q-meta">سؤال ' + (i + 1) + ' من ' + n + ' · المحاضرة ' + q.lid + (lecTitle(q.lid) ? ' — ' + esc(lecTitle(q.lid)) : '') + '</div>' +
        '<h2>' + rich(q.q) + '</h2>' +
        '<div class="opts" id="simOpts">' + orderOf(q).map(function (oi, pos) {
          var sel = st.ans[i] === oi;
          return '<button class="opt' + (sel ? ' chosen' : '') + '" data-k="' + oi + '" aria-pressed="' + (sel ? 'true' : 'false') + '">' +
            '<span class="k">' + 'أبجد'[pos] + '</span><span>' + esc(q.o[oi]) + '</span></button>';
        }).join('') + '</div>' +
        '<div class="q-foot sim-foot">' +
          '<div class="sim-nav">' +
            '<button class="btn btn-ghost" id="simPrev"' + (i === 0 ? ' disabled' : '') + '>السابق</button>' +
            '<button class="btn btn-primary" id="simNext"' + (i === n - 1 ? ' disabled' : '') + '>التالي</button>' +
          '</div>' +
          '<div class="sim-nav">' +
            '<button class="chip' + (st.flags[i] ? ' on' : '') + '" id="simFlag">' + (st.flags[i] ? '★ معلّم للمراجعة' : '☆ علّم للمراجعة') + '</button>' +
            '<button class="btn btn-primary" id="simFinish">تسليم الامتحان</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    drawGrid();
    $('#simOpts').addEventListener('click', function (e) {
      var b = e.target.closest('.opt'); if (!b) return;
      st.ans[st.cur] = +b.dataset.k; save(); drawExam();
    });
    $('#simPrev').onclick = function () { if (st.cur > 0) { st.cur--; save(); drawExam(); } };
    $('#simNext').onclick = function () { if (st.cur < st.q.length - 1) { st.cur++; save(); drawExam(); } };
    $('#simFlag').onclick = function () { st.flags[st.cur] = !st.flags[st.cur]; save(); drawExam(); };
    $('#simFinish').onclick = confirmSubmit;
    $('#simGridBtn').onclick = function () {
      var g = $('#simGrid'); g.hidden = !g.hidden;
      this.setAttribute('aria-expanded', g.hidden ? 'false' : 'true');
    };
    tickTimer();
  }
  function orderOf(q) {
    /* ترتيب ثابت لكل سؤال جوه المحاولة: بنحسبه من نص السؤال */
    var a = q.o.map(function (_, k) { return k; });
    var s = 2166136261, src = String(q.q) + '|' + q.idx;
    for (var j = 0; j < src.length; j++) { s ^= src.charCodeAt(j); s = Math.imul(s, 16777619) >>> 0; }
    function rnd() { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }
    for (var k = a.length - 1; k > 0; k--) { var r = Math.floor(rnd() * (k + 1)), t = a[k]; a[k] = a[r]; a[r] = t; }
    return a;
  }
  function drawGrid() {
    var g = $('#simGrid'); if (!g) return;
    g.innerHTML = st.q.map(function (_, i) {
      var cls = 'sg-num' + (i === st.cur ? ' cur' : '') + (st.ans[i] != null ? ' ans' : '') + (st.flags[i] ? ' flag' : '');
      return '<button class="' + cls + '" data-i="' + i + '">' + (i + 1) + '</button>';
    }).join('');
    g.querySelectorAll('.sg-num').forEach(function (b) {
      b.onclick = function () { st.cur = +b.dataset.i; save(); drawExam(); };
    });
  }
  function tickTimer() {
    if (clock) clearInterval(clock);
    clock = setInterval(function () {
      var el = $('#simTimer'); if (!el) { clearInterval(clock); return; }
      var left = deadlineLeft();
      el.textContent = '⏱ ' + fmt(left);
      el.className = 'sim-timer' + (left <= 60 ? ' danger' : left <= 300 ? ' warn' : '');
      if (left <= 0) { clearInterval(clock); submit(true); }
    }, 1000);
  }
  function lecTitle(n) {
    try {
      var s = (typeof SUBJECTS !== 'undefined') ? SUBJECTS.find(function (x) { return x.id === cfg.sid; }) : null;
      var l = s && s.lectures.find(function (x) { return x.n === n; });
      return l ? l.title : '';
    } catch (e) { return ''; }
  }

  /* ---------- قبل التسليم ---------- */
  function confirmSubmit() {
    var n = st.q.length, answered = answeredCount(), flagged = flaggedCount();
    var flaggedList = Object.keys(st.flags).filter(function (k) { return st.flags[k]; }).map(function (k) { return +k + 1; });
    var unanswered = [];
    for (var i = 0; i < n; i++) if (st.ans[i] == null) unanswered.push(i + 1);
    host.innerHTML =
      '<div class="panel sim-confirm">' +
        '<h3>متأكد من التسليم؟</h3>' +
        '<div class="sim-facts">' +
          '<div class="sim-fact"><span>مجاب</span><b>' + answered + ' من ' + n + '</b></div>' +
          '<div class="sim-fact"><span>متبقي</span><b>' + (n - answered) + '</b></div>' +
          '<div class="sim-fact"><span>معلّم للمراجعة</span><b>' + flagged + '</b></div>' +
        '</div>' +
        (unanswered.length ? '<div class="note">أسئلة من غير إجابة: ' + unanswered.slice(0, 20).join('، ') + (unanswered.length > 20 ? '…' : '') + '</div>' : '') +
        (flaggedList.length ? '<div class="note">أسئلة علّمتها: ' + flaggedList.join('، ') + '</div>' : '') +
        '<p class="hint">بعد التسليم هتشوف الدرجة والتفسير والتحليل، ومش هتقدر تغيّر إجاباتك.</p>' +
        '<div class="hero-actions">' +
          '<button class="btn btn-primary" id="simDoSubmit">أيوه، سلّم</button>' +
          '<button class="btn btn-ghost" id="simBackExam">رجوع للأسئلة</button>' +
        '</div>' +
      '</div>';
    $('#simDoSubmit').onclick = function () { submit(false); };
    $('#simBackExam').onclick = function () { drawExam(); };
  }

  /* ---------- التسليم والنتيجة ---------- */
  function submit(byTime) {
    if (clock) clearInterval(clock);
    var n = st.q.length, right = 0, byLec = {}, byTopic = {};
    st.q.forEach(function (q, i) {
      var ok = st.ans[i] === q.a;
      if (ok) right++;
      var L = byLec[q.lid] = byLec[q.lid] || { right: 0, total: 0 };
      L.total++; if (ok) L.right++;
      var tp = q.topic || 'عام';
      var T = byTopic[tp] = byTopic[tp] || { right: 0, total: 0 };
      T.total++; if (ok) T.right++;
      if (!ok && st.ans[i] != null) recordWrong(q);   /* بنسجّل الغلط اللي الطالب جاوبه، مش السؤال اللي سيبه فاضي */
    });
    st.submitted = true;
    st.score = right;
    st.total = n;
    st.byTime = !!byTime;
    st.usedSec = Math.min(cfg.minutes * 60, Math.round((Date.now() - st.startedAt) / 1000));
    st.byLec = byLec; st.byTopic = byTopic;
    save();
    try {
      var log = LS.get('simlog', []) || [];
      log.push({ sid: cfg.sid, score: right, total: n, at: Date.now(), sec: st.usedSec });
      if (log.length > 60) log = log.slice(-60);
      LS.set('simlog', log);
    } catch (e) {}
    results();
  }
  function recordWrong(q) {
    try {
      var rv = LS.get('rev', {}) || {};
      var k = q.sid + '|' + q.lid + '|' + q.idx;
      var cur = rv[k] || { s: q.sid, l: q.lid, i: q.idx, right: 0 };
      cur.right = 0; cur.t = Date.now(); rv[k] = cur; LS.set('rev', rv);
    } catch (e) {}
  }
  function results() {
    var n = st.total, right = st.score, pct = Math.round(right / n * 100);
    var wrong = [];
    st.q.forEach(function (q, i) { if (st.ans[i] !== q.a) wrong.push(i); });
    var lecs = Object.keys(st.byLec).sort();
    var topics = Object.keys(st.byTopic).sort();
    /* أضعف محاضرة → لينك «راجع الشرح» */
    var worstLec = lecs.slice().sort(function (a, b) {
      var da = st.byLec[a], db = st.byLec[b];
      return (da.right / da.total) - (db.right / db.total);
    })[0];
    var reviewHref = 'lesson.html?s=' + cfg.sid + '&l=' + (worstLec || (st.q[0] && st.q[0].lid) || '');
    var hasTopics = topics.some(function (t) { return t !== 'عام'; });
    var rowsHTML = st.q.map(function (q, i) {
      var mine = st.ans[i], ok = mine === q.a;
      var state = mine == null ? '<span class="cstate cs-file">مش مجاب</span>' : ok ? '<span class="cstate cs-full">صح</span>' : '<span class="cstate cs-exp">غلط</span>';
      return '<div class="res-row' + (ok ? ' ok' : ' bad') + '">' +
        '<div class="res-head"><b>' + (i + 1) + '. ' + esc(q.q) + '</b>' + state + '</div>' +
        '<div class="res-ans">إجابتك: <b>' + (mine == null ? '—' : rich(q.o[mine])) + '</b>' +
          (ok ? '' : ' · الصح: <b>' + rich(q.o[q.a]) + '</b>') + '</div>' +
        (q.w ? '<div class="res-exp">' + rich(q.w) + '</div>' : '') +
        '<div class="res-links">' +
          '<a class="chip" href="lesson.html?s=' + q.sid + '&l=' + q.lid + '">راجع المحاضرة ' + q.lid + '</a>' +
          '<a class="chip" href="quiz.html?s=' + q.sid + '&l=' + q.lid + '">اختبر المحاضرة</a>' +
        '</div></div>';
    }).join('');
    host.innerHTML =
      '<div class="exam-sum sim-sum">' +
        '<div class="big"><span dir="ltr">' + right + ' / ' + n + '</span></div>' +
        '<p style="color:var(--muted);margin:10px 0 6px">' + (st.byTime ? 'الوقت خلص. ' : '') +
          (pct >= 80 ? 'جاهز للفاينل.' : pct >= 50 ? 'محتاج مراجعة سريعة.' : 'راجع المحاضرات تاني قبل الفاينل.') + '</p>' +
        '<p style="color:var(--muted);margin:0;font-size:13px"><span dir="ltr">' + pct + '%</span> · الوقت المستخدم <span dir="ltr">' + fmt(st.usedSec) + '</span> من <span dir="ltr">' + fmt(cfg.minutes * 60) + '</span></p>' +
        '<div class="hero-actions" style="justify-content:center;margin-top:16px">' +
          '<button class="btn btn-primary" id="simAgain">إعادة بمجموعة مختلفة</button>' +
          '<a class="btn btn-ghost" href="' + reviewHref + '">راجع الشرح</a>' +
          '<a class="btn btn-ghost" href="review.html">راجع أخطائك</a>' +
          '<a class="btn btn-ghost" href="' + cfg.backHref + '">رجوع للمادة</a>' +
        '</div>' +
      '</div>' +
      '<div class="sim-analysis">' +
        '<div class="panel"><h3>التحليل حسب المحاضرة</h3><div class="an-list">' +
          lecs.map(function (L) {
            var d = st.byLec[L], p = Math.round(d.right / d.total * 100);
            return '<a class="an-row" href="lesson.html?s=' + cfg.sid + '&l=' + L + '"><span>المحاضرة ' + L + (lecTitle(L) ? ' — ' + esc(lecTitle(L)) : '') + '</span>' +
              '<span class="an-bar"><i style="width:' + p + '%"></i></span><b dir="ltr">' + d.right + '/' + d.total + '</b></a>';
          }).join('') + '</div></div>' +
        '<div class="panel"><h3>التحليل حسب الموضوع</h3>' +
          (hasTopics ? '<div class="an-list">' +
            topics.map(function (tp) {
              var d = st.byTopic[tp], p = Math.round(d.right / d.total * 100);
              return '<div class="an-row"><span>' + esc(tp) + '</span><span class="an-bar"><i style="width:' + p + '%"></i></span><b dir="ltr">' + d.right + '/' + d.total + '</b>' +
                (tp === 'عام' ? '' : '<button class="chip an-practice" data-topic="' + esc(tp) + '">تدرّب على الموضوع</button>') + '</div>';
            }).join('') + '</div>'
            : '<p class="hint">بنك المادة دي مفيهوش تصنيف موضوعات، فالتحليل متاح حسب المحاضرة بس.</p>') +
        '</div>' +
      '</div>' +
      '<div class="sec-head" style="margin-top:18px"><div><h2>مراجعة كل سؤال</h2><p>' + wrong.length + ' سؤال محتاج مراجعة من ' + n + '</p></div></div>' +
      '<div class="res-list">' + rowsHTML + '</div>';
    lastKeys = st.q.map(qkey);
    $('#simAgain').onclick = function () { LS.del(cfg.storageKey); intro(); };
    Array.prototype.forEach.call(host.querySelectorAll('.an-practice'), function (b) {
      b.onclick = function () { practiceTopic(b.getAttribute('data-topic')); };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- تدريب مخصص على موضوع ---------- */
  function practiceTopic(tp) {
    var qs;
    if (cfg.questions && cfg.questions.length) {
      var pool = cfg.questions.filter(function (q) { return (q.topic || 'عام') === tp; });
      qs = fromPool(pool, cfg.count, lastKeys);
    } else {
      qs = pickQuestions(cfg.sid, cfg.count, { topic: tp, exclude: lastKeys });
      if (!qs.length) qs = pickQuestions(cfg.sid, cfg.count, { topic: tp });
    }
    if (!qs.length) return;
    lastKeys = st && st.q ? st.q.map(qkey) : [];
    st = { v: 1, sid: cfg.sid, q: qs, ans: {}, flags: {}, cur: 0, startedAt: Date.now(), deadline: Date.now() + cfg.minutes * 60000, submitted: false, topic: tp };
    save(); drawExam();
  }

  /* ---------- التشغيل ---------- */
  function mount(c) {
    cfg = c;
    cfg.storageKey = c.storageKey || ('sim:' + c.sid);
    cfg.count = Math.max(1, c.count || 30);
    if (c.questions && c.questions.length) cfg.questions = c.questions;
    cfg.minutes = Math.max(1, c.minutes || 45);
    host = document.getElementById(c.hostId || 'quiz');
    if (!host) return;
    var saved = LS.get(cfg.storageKey, null);
    if (saved && saved.submitted && saved.q && saved.q.length) {
      st = saved; results();
    } else if (saved && !saved.submitted && saved.q && saved.q.length) {
      st = saved;
      if (deadlineLeft() <= 0) { submit(true); } else { drawExam(); }
    } else {
      intro();
    }
  }

  window.SIM = { mount: mount, pickQuestions: pickQuestions, bankSize: function (sid) { return bankOf(sid).length; } };
})();
