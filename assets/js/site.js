/* ===== site.js — الهيكل المشترك: التنقل + فهرس المحتوى الموحد + حالة الطالب =====
   كل الصفحات بتقرا من هنا: أعداد الدروس والاختبارات والأسئلة، حالات المحتوى،
   وحالة الطالب الحقيقية (قرأ / اختبر / محتاج مراجعة). مفيش أرقام مكتوبة بإيدنا. */
(function () {
  'use strict';

  /* ================= التخزين ================= */
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ================= التنقل ================= */
  var NAV = [
    { id: 'home', label: 'الرئيسية', href: 'index.html' },
    { id: 'subjects', label: 'المواد', href: 'index.html#subjects' },
    { id: 'plan', label: 'خطة المذاكرة', href: 'pages/plan.html' },
    { id: 'exams', label: 'الامتحانات', href: 'pages/exams.html' },
    { id: 'review', label: 'مراجعة أخطائي', href: 'pages/review.html' }
  ];
  /* الأدوات التانية مش في الشريط — بتوصل من مكانها (الرئيسية/المادة/الامتحانات)،
     وبتظهر في قائمة الموبايل عشان متبقاش مدفونة. */
  var NAV_MORE = [
    { id: 'recent', label: 'آخر الإضافات', href: 'pages/recent.html' },
    { id: 'lasthour', label: 'ملخص آخر ساعة', href: 'pages/last-hour.html' },
    { id: 'lasten', label: 'مراجعة الإنجليزي', href: 'pages/last-lecture-en.html' }
  ];

  var IN_PAGES = location.pathname.indexOf('/pages/') > -1;
  var FILE = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  function hrefOf(h) {
    if (h.indexOf('index.html') === 0) {
      var hash = h.split('#')[1];
      var u = IN_PAGES ? '../index.html' : 'index.html';
      return hash ? u + '#' + hash : u;
    }
    return IN_PAGES ? h.replace(/^pages\//, '') : h;
  }
  function currentId() {
    if (FILE === 'index.html' || FILE === '') return 'home';
    if (FILE === 'plan.html') return 'plan';
    if (FILE === 'exams.html') return 'exams';
    if (FILE === 'review.html') return 'review';
    if (FILE === 'recent.html') return 'recent';
    if (FILE === 'last-hour.html') return 'lasthour';
    if (FILE === 'last-lecture-en.html') return 'lasten';
    return 'subjects';
  }
  function linkHTML(it, cls) {
    var active = currentId() === it.id;
    return '<a href="' + hrefOf(it.href) + '"' + (active ? ' class="active" aria-current="page"' : '') + '>' + it.label + '</a>';
  }

  function renderNav() {
    var head = document.querySelector('[data-head]');
    if (!head) return;
    head.innerHTML =
      '<a class="brand" href="' + hrefOf('index.html') + '"><span class="mark">د</span>' +
      '<span>منصة الدفعة<small>AI &amp; Data · NCTU</small></span></a>' +
      '<nav class="head-nav" id="headNav" aria-label="التنقل الرئيسي">' + NAV.map(function (i) { return linkHTML(i); }).join('') + '</nav>' +
      '<div class="head-actions">' +
      '<a class="icon-btn" href="' + hrefOf('pages/login.html') + '" title="الدخول والإعدادات" aria-label="الدخول والإعدادات">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/></svg></a>' +
      '<button class="icon-btn" id="themeBtn" type="button" title="تبديل الوضع" aria-label="تبديل الوضع الليلي">◐</button>' +
      '<button class="icon-btn nav-burger" id="navBurger" type="button" aria-expanded="false" aria-controls="navDrawer" aria-label="فتح القائمة">☰</button>' +
      '</div>';

    var drawer = document.getElementById('navDrawer');
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.id = 'navDrawer';
      drawer.className = 'nav-drawer';
      drawer.hidden = true;
      drawer.innerHTML = '<div class="nd-inner" role="dialog" aria-label="القائمة">' +
        '<div class="nd-top"><b>القائمة</b><button class="icon-btn" id="navClose" type="button" aria-label="اقفل القائمة">✕</button></div>' +
        '<nav class="nd-links">' + NAV.map(function (i) { return linkHTML(i); }).join('') + '</nav>' +
        '<div class="nd-sep">أدوات</div>' +
        '<nav class="nd-links">' + NAV_MORE.map(function (i) { return linkHTML(i); }).join('') +
        '<a href="' + hrefOf('pages/login.html') + '">الدخول والإعدادات</a></nav></div>';
      document.body.appendChild(drawer);
    }
    var burger = document.getElementById('navBurger');
    var close = document.getElementById('navClose');
    function setOpen(open) {
      drawer.hidden = !open;
      document.body.classList.toggle('nav-open', open);
      if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && close) close.focus();
      if (!open && burger) burger.focus();
    }
    if (burger) burger.onclick = function () { setOpen(drawer.hidden); };
    if (close) close.onclick = function () { setOpen(false); };
    drawer.addEventListener('click', function (e) { if (e.target === drawer) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !drawer.hidden) setOpen(false); });
  }

  /* ================= أدوات عامة ================= */
  var TZ = '+02:00';
  function subjects() { return (typeof SUBJECTS !== 'undefined') ? SUBJECTS : []; }
  function quizzes() { return (typeof QUIZZES !== 'undefined') ? QUIZZES : {}; }
  function lessons() { return (typeof LESSONS !== 'undefined') ? LESSONS : {}; }
  function deadlines() { return (typeof DEADLINES !== 'undefined') ? DEADLINES : []; }
  function subjById(id) { return subjects().filter(function (s) { return s.id === id; })[0] || null; }
  function examStart(d) { return new Date(d.date + 'T' + (d.time || '09:00') + ':00' + TZ); }
  function examEnd(d) { return new Date(d.date + 'T' + (d.end || d.time || '10:00') + ':00' + TZ); }
  function daysTo(iso) { var d = new Date(iso + 'T00:00:00'), t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((d - t) / 864e5); }
  function fmtDate(iso) { var d = new Date(iso + 'T00:00:00'); return d.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' }); }
  function fmtTime(d) { return d.end ? d.time + ' – ' + d.end : (d.time || ''); }
  function examFor(subjectId) {
    var list = deadlines().filter(function (d) { return d.type === 'exam' && d.subject === subjectId; });
    return list[0] || null;
  }
  function nextExam() {
    var now = Date.now();
    return deadlines().filter(function (d) { return examStart(d).getTime() > now; })
      .sort(function (a, b) { return examStart(a) - examStart(b); })[0] || null;
  }
  function humanLeft(ms) {
    if (ms <= 0) return 'بدأ';
    var s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    if (d > 0) return 'بعد ' + d + ' يوم و ' + h + ' ساعة';
    if (h > 0) return 'بعد ' + h + ' ساعة و ' + m + ' دقيقة';
    return 'بعد ' + m + ' دقيقة';
  }

  /* ================= فهرس المحتوى الموحد ================= */
  var KINDS = [
    ['توتوريال', 'tutorial'], ['سكشن', 'section'], ['لاب', 'lab'], ['تمارين', 'sheet'],
    ['ملخص', 'summary'], ['مراجعة', 'summary'], ['كويز', 'quiz'], ['امتحان', 'mock'],
    ['تسليم', 'assignment'], ['داتا سيت', 'dataset'], ['مرجع', 'reference'],
    ['كتاب', 'book'], ['تدريب', 'drill'], ['محاضرة', 'lecture']
  ];
  var KIND_LABEL = {
    lecture: 'محاضرة', tutorial: 'توتوريال', section: 'سكشن', lab: 'لاب', sheet: 'ورقة عمل',
    summary: 'ملخص', quiz: 'كويز', mock: 'امتحان تجريبي', assignment: 'تسليم',
    dataset: 'داتا سيت', reference: 'مرجع', book: 'كتاب المادة', drill: 'تدريب'
  };
  var KIND_MIN = { lecture: 20, tutorial: 15, section: 15, lab: 25, sheet: 10, summary: 12, drill: 10, quiz: 8, mock: 30, assignment: 20, dataset: 10, reference: 8, book: 20 };
  var CORE_KINDS = { lecture: 1, tutorial: 1 };

  function kindOf(meta) {
    var m = String(meta || '');
    for (var i = 0; i < KINDS.length; i++) if (m.indexOf(KINDS[i][0]) > -1) return KINDS[i][1];
    return 'lecture';
  }
  function pagesOf(str) {
    var m = String(str || '').match(/(\d+)\s*(?:[–\-]\s*(\d+))?/);
    if (!m) return null;
    var a = +m[1], b = m[2] ? +m[2] : a;
    return Math.max(a, b);
  }
  function lessonFor(sid, n) {
    var L = lessons()[sid + ':' + n];
    if (!L || L.needs_input || !(L.concepts || []).length) return null;
    return L;
  }
  function quizFor(sid, n) { var b = (quizzes()[sid] || {})[n]; return (b && b.length) ? b : null; }
  function minutesFor(item) {
    var base = KIND_MIN[item.kind] || 15;
    var pages = pagesOf(item.pages);
    if (pages) base = Math.max(base, Math.round(pages * 0.6));
    if (item.quiz) base += Math.min(15, Math.round(item.quiz * 0.8));
    return Math.min(60, Math.max(5, Math.round(base / 5) * 5));
  }
  function fileUrl(sid, file) {
    if (/^https?:/i.test(file)) return file;
    return (IN_PAGES ? '../' : '') + file;
  }
  function lessonHref(sid, n) { return (IN_PAGES ? '' : 'pages/') + 'lesson.html?s=' + sid + '&l=' + n; }
  function quizHref(sid, n) { return (IN_PAGES ? '' : 'pages/') + 'quiz.html?s=' + sid + '&l=' + n; }
  function subjectHref(sid) { return (IN_PAGES ? '' : 'pages/') + sid + '.html'; }
  function examHref(sid) { return (IN_PAGES ? '' : 'pages/') + 'exam.html?s=' + sid; }

  /* صفحات ليلة الامتحان الجاهزة (بتتضاف هنا لما الصفحة تتنشر) */
  var NIGHT = { data: 'pages/data-exam.html' };

  var _cache = null;
  function build() {
    if (_cache) return _cache;
    var out = { subjects: [], totals: { files: 0, lectures: 0, lessons: 0, quizzes: 0, questions: 0, written: 0, explainedLectures: 0, minutes: 0 } };
    subjects().forEach(function (s) {
      var qz = quizzes()[s.id] || {};
      var items = [], lec = 0, les = 0, lesCore = 0, qcount = 0, written = 0, mins = 0, files = 0;
      s.lectures.forEach(function (l) {
        var L = lessonFor(s.id, l.n);
        var Q = quizFor(s.id, l.n);
        var item = {
          sid: s.id, n: l.n, title: l.title, file: l.file, meta: l.meta || '',
          kind: l.kind || kindOf(l.meta),
          pages: (L && L.source && L.source.pages) || '',
          guide: l.guide || null,
          lesson: !!L, quiz: Q ? Q.length : 0,
          reviewed: (L && L.reviewed) || '',
          summary: (L && L.summary_ar) || ''
        };
        item.core = !!CORE_KINDS[item.kind];
        item.state = item.lesson && item.quiz ? 'full' : (item.lesson || item.quiz ? 'partial' : 'file-only');
        item.minutes = minutesFor(item);
        items.push(item);
        files++; mins += item.minutes;
        if (item.core) lec++;
        if (L) { les++; out.totals.explainedLectures++; if (item.core) lesCore++; }
        if (Q) { qcount += Q.length; Q.forEach(function (q) { if (q.t === 'short') written++; }); }
      });
      (s.extra || []).forEach(function (e) {
        var item = {
          sid: s.id, n: '', title: e.title, file: e.file, meta: e.meta || '',
          kind: kindOf(e.meta), core: false, lesson: false, quiz: 0, state: 'file',
          pages: '', minutes: minutesFor({ kind: kindOf(e.meta) })
        };
        items.push(item); files++; mins += item.minutes;
      });
      var exam = examFor(s.id);
      var mockAvailable = Object.keys(qz).length > 0;
      var sub = {
        id: s.id, name: s.name, en: s.en, code: s.code, accent: s.accent, icon: s.icon,
        blurb: s.blurb, keywords: s.keywords || '', exam: exam, items: items,
        lectures: items.filter(function (i) { return i.core; }),
        files: items.filter(function (i) { return !i.core; }),
        quizLectures: Object.keys(qz).filter(function (k) { return qz[k] && qz[k].length; }).length,
        mock: mockAvailable ? { questions: Object.keys(qz).reduce(function (a, k) { return a + (qz[k] || []).length; }, 0) } : null,
        night: NIGHT[s.id] || null,
        extras: {
          lastHour: s.id === 'english' || s.id === 'programming',
          lastLecture: s.id === 'english',
          nightBefore: !!NIGHT[s.id],
          guide: items.filter(function (i) { return i.guide; }).length > 0 || s.id === 'programming' || s.id === 'it'
        },
        totals: { files: files, lectures: lec, lessons: les, lessonsCore: lesCore, questions: qcount, written: written, minutes: mins }
      };
      sub.totals.quizzes = sub.quizLectures;
      out.subjects.push(sub);
      out.totals.files += files; out.totals.lectures += lec; out.totals.lessons += les;
      out.totals.questions += qcount; out.totals.written += written; out.totals.minutes += mins;
    });
    _cache = out;
    return out;
  }

  /* آخر الإضافات — مشتق من تواريخ مراجعة الشرح الفعلية، مش مكتوب بإيدنا */
  function updates(limit) {
    var rows = [];
    build().subjects.forEach(function (s) {
      var dates = s.lectures.map(function (l) { return l.reviewed; }).filter(Boolean).sort();
      var last = dates[dates.length - 1] || '';
      if (!last) return;
      rows.push({
        sid: s.id, name: s.name, accent: s.accent, date: last,
        lessons: s.totals.lessons, quizzes: s.totals.quizzes, questions: s.totals.questions,
        href: subjectHref(s.id)
      });
    });
    rows.sort(function (a, b) { return b.date.localeCompare(a.date); });
    return limit ? rows.slice(0, limit) : rows;
  }

  /* ================= حالة الطالب ================= */
  function progressMap() { return LS.get('progress', {}) || {}; }
  function readMap() { return LS.get('read', {}) || {}; }
  function checkMap() { return LS.get('check', {}) || {}; }
  function revMap() { return LS.get('rev', {}) || {}; }

  function quizResult(sid, n) {
    var v = (progressMap()[sid] || {})[n];
    if (!v) return null;
    if (typeof v === 'object') return { done: true, score: v.score, total: v.total, at: v.at || 0 };
    return { done: true, score: null, total: null, at: 0 };
  }
  function readAt(sid, n) { return (readMap()[sid] || {})[n] || 0; }
  function reviewCount(sid, n) {
    var rv = revMap(), c = 0;
    for (var k in rv) {
      if (k.indexOf(sid + '|' + n + '|') === 0 && (rv[k].right || 0) < 2) c++;
    }
    return c;
  }
  function stateOf(sid, n) {
    var q = quizResult(sid, n), r = readAt(sid, n), rev = reviewCount(sid, n), chk = (checkMap()[sid + ':' + n]) || 0;
    if (rev) return { key: 'review', label: 'يحتاج مراجعة (' + rev + ')', cls: 'st-review', read: !!r, quiz: !!q, check: !!chk };
    if (q) return { key: 'quizzed', label: q.total ? 'حل الاختبار · ' + Math.round(q.score / q.total * 100) + '%' : 'حل الاختبار ✓', cls: 'st-quiz', read: !!r, quiz: true, check: !!chk };
    if (r || chk) return { key: 'read', label: 'أنهى الشرح', cls: 'st-read', read: true, quiz: false, check: !!chk };
    return { key: 'new', label: 'لم يبدأ', cls: 'st-new', read: false, quiz: false, check: false };
  }
  function subjectProgress(sid) {
    var s = build().subjects.filter(function (x) { return x.id === sid; })[0];
    if (!s) return { read: 0, quiz: 0, total: 0, pct: 0 };
    var read = 0, quiz = 0;
    s.lectures.forEach(function (l) { var st = stateOf(sid, l.n); if (st.read) read++; if (st.quiz) quiz++; });
    return { read: read, quiz: quiz, total: s.lectures.length, pct: s.lectures.length ? Math.round(quiz / s.lectures.length * 100) : 0 };
  }
  function lastActivity() {
    var best = null;
    var prog = progressMap(), read = readMap();
    Object.keys(read).forEach(function (sid) {
      Object.keys(read[sid] || {}).forEach(function (n) {
        var at = read[sid][n] || 0;
        if (at && (!best || at > best.at)) best = { sid: sid, n: n, at: at, kind: 'read' };
      });
    });
    Object.keys(prog).forEach(function (sid) {
      Object.keys(prog[sid] || {}).forEach(function (n) {
        var v = prog[sid][n], at = (v && v.at) || 0;
        if (at && (!best || at > best.at)) best = { sid: sid, n: n, at: at, kind: 'quiz', score: v.score, total: v.total };
      });
    });
    return best;
  }
  function nextLecture(sid) {
    var s = build().subjects.filter(function (x) { return x.id === sid; })[0];
    if (!s) return null;
    var pending = s.lectures.filter(function (l) { return !stateOf(sid, l.n).quiz; });
    return (pending[0] || s.lectures[0] || null);
  }
  function reviewStats() {
    var rv = revMap(), pending = [], bySub = {};
    Object.keys(rv).forEach(function (k) {
      var x = rv[k];
      if (!x || (x.right || 0) >= 2) return;
      pending.push(x);
      bySub[x.s] = (bySub[x.s] || 0) + 1;
    });
    var arr = Object.keys(bySub).map(function (id) {
      var s = subjById(id);
      return { id: id, name: s ? s.name : id, accent: s ? s.accent : '#6E8BFF', count: bySub[id] };
    }).sort(function (a, b) { return b.count - a.count; });
    return { pending: pending.length, bySubject: arr };
  }

  /* مهام النهاردة: أقرب امتحان + اللي لسه ماتذاكرش + الأخطاء */
  function todayTasks(limit) {
    var tasks = [], next = nextExam();
    var rev = reviewStats();
    if (rev.pending) {
      tasks.push({
        id: 'review|wrong', kind: 'review', accent: '#FFB020',
        title: 'راجع ' + (rev.pending === 1 ? 'سؤال واحد' : rev.pending === 2 ? 'سؤالين' : rev.pending + ' أسئلة') + ' غلطت فيهم',
        sub: 'مراجعة الأخطاء — كل سؤال لازم تجاوبه صح مرتين',
        minutes: Math.min(30, 10 + rev.pending * 2),
        href: (IN_PAGES ? '' : 'pages/') + 'review.html', cta: 'ابدأ المراجعة'
      });
    }
    if (next) {
      var s = build().subjects.filter(function (x) { return x.id === next.subject; })[0];
      if (s) {
        var days = Math.max(0, daysTo(next.date));
        var quota = days <= 2 ? 3 : days <= 5 ? 2 : 1;
        s.lectures.filter(function (l) { return !stateOf(s.id, l.n).quiz; }).slice(0, quota).forEach(function (l) {
          tasks.push({
            id: s.id + '|' + l.n, kind: 'lecture', accent: s.accent,
            title: KIND_LABEL[l.kind] + ' ' + l.n + ': ' + l.title,
            sub: s.name + ' · فاضل ' + days + ' يوم على الامتحان · ≈' + l.minutes + ' دقيقة',
            minutes: l.minutes,
            href: l.lesson ? lessonHref(s.id, l.n) : fileUrl(s.id, l.file),
            quizHref: l.quiz ? quizHref(s.id, l.n) : null,
            cta: l.lesson ? 'افتح الشرح' : 'افتح الملف'
          });
        });
        if (days <= 3 && s.mock) {
          tasks.push({
            id: 'mock|' + s.id, kind: 'mock', accent: s.accent,
            title: 'امتحان تجريبي — ' + s.name,
            sub: s.mock.questions + ' سؤال من بنك المادة · إعدادات تدريبية',
            minutes: 40, href: examHref(s.id), cta: 'ابدأ الامتحان'
          });
        }
      }
    }
    if (!tasks.length) {
      build().subjects.slice(0, 3).forEach(function (s) {
        var l = nextLecture(s.id);
        if (!l) return;
        tasks.push({
          id: s.id + '|' + l.n, kind: 'lecture', accent: s.accent,
          title: KIND_LABEL[l.kind] + ' ' + l.n + ': ' + l.title, sub: s.name + ' · ابدأ من هنا · ≈' + l.minutes + ' دقيقة',
          minutes: l.minutes, href: l.lesson ? lessonHref(s.id, l.n) : fileUrl(s.id, l.file),
          quizHref: l.quiz ? quizHref(s.id, l.n) : null, cta: 'ابدأ'
        });
      });
    }
    return limit ? tasks.slice(0, limit) : tasks;
  }

  /* تسجيل نشاط الطالب — مصدر واحد لكل الصفحات */
  function markQuiz(sid, n, score, total) {
    var p = progressMap(); p[sid] = p[sid] || {};
    p[sid][n] = { score: score, total: total, at: Date.now() };
    LS.set('progress', p);
    markRead(sid, n);
  }
  function markRead(sid, n) {
    var r = readMap(); r[sid] = r[sid] || {};
    if (!r[sid][n]) r[sid][n] = Date.now();
    LS.set('read', r);
  }
  function markCheck(sid, n) {
    var c = checkMap(); c[sid + ':' + n] = 1; LS.set('check', c);
  }

  window.HUB = {
    LS: LS, NAV: NAV, NAV_MORE: NAV_MORE, renderNav: renderNav, currentId: currentId,
    href: hrefOf, inPages: IN_PAGES,
    subjById: subjById, examFor: examFor, nextExam: nextExam, examStart: examStart, examEnd: examEnd,
    daysTo: daysTo, fmtDate: fmtDate, fmtTime: fmtTime, humanLeft: humanLeft,
    build: build, updates: updates,
    subjectHref: subjectHref, lessonHref: lessonHref, quizHref: quizHref, examHref: examHref, fileUrl: fileUrl,
    KIND_LABEL: KIND_LABEL,
    study: {
      stateOf: stateOf, quizResult: quizResult, readAt: readAt, reviewCount: reviewCount,
      subjectProgress: subjectProgress, lastActivity: lastActivity, nextLecture: nextLecture,
      reviewStats: reviewStats, todayTasks: todayTasks, markQuiz: markQuiz, markRead: markRead, markCheck: markCheck
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderNav);
  else renderNav();
})();
