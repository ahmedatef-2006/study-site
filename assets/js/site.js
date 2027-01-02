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
    { id: 'mystudy', label: 'مذاكرتي', href: 'pages/my-study.html' },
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
    if (FILE === 'my-study.html') return 'mystudy';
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
      '<a class="brand" href="' + hrefOf('index.html') + '"><span class="mark"><img class="mark-img" src="' + (IN_PAGES ? '../' : '') + 'assets/img/zakarly-mark.svg?v=1' + '" alt="" width="38" height="38" decoding="async"></span>' +
      '<span>ذاكرلي شكراً<small>AI &amp; Data · NCTU</small></span></a>' +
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
    var dayT = function (n) { return ar(n, 'يوم', 'يومين', 'أيام', 'يوم'); };
    var hrT = function (n) { return ar(n, 'ساعة', 'ساعتين', 'ساعات', 'ساعة'); };
    var mnT = function (n) { return ar(n, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة'); };
    if (d > 0) return 'بعد ' + dayT(d) + (h ? ' و ' + hrT(h) : '');
    if (h > 0) return 'بعد ' + hrT(h) + (m ? ' و ' + mnT(m) : '');
    return 'بعد ' + mnT(m);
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
  var CORE_KINDS = { lecture: 1 };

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
  /* مسارات الفهرس بتبدأ بـ pages/ — بتتشال لو إحنا جوه pages/ */
  function relPath(p) { if (!p) return p; return IN_PAGES ? String(p).replace(/^pages\//, '') : String(p); }

  function fileUrl(sid, file) {
    if (/^https?:/i.test(file)) return file;
    return (IN_PAGES ? '../' : '') + file;
  }
  function lessonHref(sid, n) { return (IN_PAGES ? '' : 'pages/') + 'lesson.html?s=' + sid + '&l=' + n; }
  function quizHref(sid, n) { return (IN_PAGES ? '' : 'pages/') + 'quiz.html?s=' + sid + '&l=' + n; }
  function subjectHref(sid) { return (IN_PAGES ? '' : 'pages/') + sid + '.html'; }
  function examHref(sid) { return (IN_PAGES ? '' : 'pages/') + 'exam.html?s=' + sid; }
  /* صفحات المحاكاة المخصصة (إنجليزي/برمجة) وإلا المحاكاة العامة */
  var SIM_PAGE = { english: 'exam-english.html', programming: 'exam-programming.html' };
  function simHref(sid) { return (IN_PAGES ? '' : 'pages/') + (SIM_PAGE[sid] || ('exam.html?s=' + sid)); }

  /* صفحات ليلة الامتحان — الست مواد ليها صفحة منشورة */
  var NIGHT = {
    data: 'pages/data-exam.html', it: 'pages/it-exam.html', math: 'pages/math-exam.html',
    ppcs: 'pages/ppc-exam.html', programming: 'pages/prog-exam.html', english: 'pages/en-exam.html'
  };
  /* آخر ساعة: صفحة مستقلة لكل مادة، واللي ملهاش صفحة آخر ساعة بتروح لصفحة ليلة الامتحان */
  var LASTHOUR = {
    english: 'pages/en-last.html', programming: 'pages/prog-last.html',
    it: 'pages/it-last.html', ppcs: 'pages/ppc-last.html',
    data: 'pages/data-exam.html#clock', math: 'pages/math-exam.html#clock'
  };
  /* محاضرات بدون بنك أسئلة مستقل: بنوصلها بأقرب تدريب فعلي من البنك المرتبط */
  function practiceFallback(sid, n) {
    if (sid === 'english' && /^0?9$|^1[0-5]$/.test(String(n))) return 'pages/en-lessons.html#enL' + String(n).padStart(2, '0');
    if (sid === 'ppcs' && String(n) === '06') return 'pages/ppc-exam.html';
    if (sid === 'data' && String(n) === '06b') return 'pages/quiz.html?s=data&l=06';
    return null;
  }

  function lastHourHref(sid) {
    var pg = LASTHOUR[sid];
    return pg ? (IN_PAGES ? '' : 'pages/') + pg.replace(/^pages\//, '') : null;
  }

  /* أرقام المحاكاة المتخصصة: بتتولد في content-index (نفس قواعد صفحات المحاكاة) */
  function simInfo(sid) {
    var idx = contentIndex();
    return (idx && idx.sim && idx.sim[sid]) ? idx.sim[sid] : null;
  }

  /* صفحات الدليل المتخصص لكل مادة (لو موجودة) */
  var GUIDE_HUB = { programming: 'pages/prog.html', it: 'pages/it-guide.html', data: 'pages/data-guide.html' };
  var PDF_BANK = { it: 'pages/it-bank.html' };
  function contentIndex() { return (typeof window.CONTENT_INDEX !== 'undefined') ? window.CONTENT_INDEX : null; }

  var _cache = null;
  function build() {
    if (_cache) return _cache;
    var idx = contentIndex();
    var out = {
      subjects: [],
      totals: { files: 0, lectures: 0, tutorials: 0, labs: 0, lessons: 0, quizzes: 0, questions: 0, mcq: 0, tf: 0, written: 0, qa: 0, minutes: 0, guideUnits: 0 }
    };
    subjects().forEach(function (s) {
      var qz = quizzes()[s.id] || {};
      var ic = idx && idx.subjects[s.id] ? idx.subjects[s.id] : null;
      var unitOf = {}, guideOf = {};
      if (ic) ic.units.forEach(function (u) { unitOf[u.n] = u.unit; guideOf[u.n] = u.guide; });
      var items = [], lec = 0, les = 0, lesCore = 0, qcount = 0, written = 0, mins = 0, files = 0;
      s.lectures.forEach(function (l) {
        l.practiceHref = l.quiz ? null : practiceFallback(s.id, l.n);
        var L = lessonFor(s.id, l.n);
        var Q = quizFor(s.id, l.n);
        var item = {
          sid: s.id, n: l.n, unit: unitOf[l.n] || null, title: l.title, file: l.file, meta: l.meta || '',
          kind: l.kind || kindOf(l.meta),
          pages: (L && L.source && L.source.pages) || '',
          guide: l.guide || guideOf[l.n] || null,
          lesson: !!L, quiz: Q ? Q.length : 0,
          reviewed: (L && L.reviewed) || '',
          summary: (L && L.summary_ar) || '',
          practiceHref: l.practiceHref || null
        };
        item.core = !!CORE_KINDS[item.kind];
        item.state = (item.lesson || item.guide) && item.quiz ? 'full' : ((item.lesson || item.guide) || item.quiz ? 'partial' : 'file-only');
        item.minutes = minutesFor(item);
        items.push(item);
        files++; mins += item.minutes;
        if (item.core) lec++;
        if (L || item.guide) { les++; if (item.core) lesCore++; }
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
      var c = ic ? ic.counts : null;
      var counts = {
        files: c ? c.files : files,
        lectures: c ? c.lectures : lec,
        tutorials: c ? c.tutorials : 0,
        labs: c ? c.labs : 0,
        sheets: c ? c.sheets : 0,
        summaries: c ? c.summaries : 0,
        explanations: c ? (c.guideUnits || c.explanations) : les,
        lessonPages: c ? c.explanations : les,
        guideUnits: c ? c.guideUnits : 0,
        quizBanks: c ? c.quizBanks : Object.keys(qz).filter(function (k) { return qz[k] && qz[k].length; }).length,
        quizMcq: c ? c.quizMcq : (qcount - written),
        quizWritten: c ? c.quizWritten : written,
        guideMcq: c ? c.guideMcq : 0,
        guideWritten: c ? c.guideWritten : 0,
        pdfBank: c ? c.pdfBank : 0,
        englishBank: c ? (c.englishBank || 0) : 0,
        mcq: c ? c.uniqueMcq : (qcount - written),
        tf: c ? (c.uniqueTf || 0) : 0,
        written: c ? c.uniqueWritten : written,
        qa: c ? (c.uniqueQa || 0) : 0,
        questions: c ? (c.uniqueMcq + (c.uniqueTf || 0) + c.uniqueWritten + (c.uniqueQa || 0)) : qcount
      };
      var sub = {
        id: s.id, name: s.name, en: s.en, code: s.code, accent: s.accent, icon: s.icon,
        blurb: s.blurb, keywords: s.keywords || '', exam: exam, items: items,
        lectures: items.filter(function (i) { return i.core; }),
        files: items.filter(function (i) { return !i.core; }),
        quizLectures: counts.quizBanks,
        guideOnly: ic ? (ic.guideOnly || []) : [],
        guideHub: GUIDE_HUB[s.id] || null,
        pdfBankHref: PDF_BANK[s.id] || null,
        mock: counts.quizBanks ? { questions: counts.quizMcq + counts.quizWritten } : null,
        mockDraw: (simInfo(s.id) || {}).draw || null,
        mockPool: (simInfo(s.id) || {}).pool || null,
        night: NIGHT[s.id] || null,
        lastHour: LASTHOUR[s.id] || null,
        lastHourIsNight: String(LASTHOUR[s.id] || '').split('#')[0] === NIGHT[s.id],
        extras: {
          lastHour: !!LASTHOUR[s.id],
          lastLecture: s.id === 'english',
          nightBefore: !!NIGHT[s.id],
          guide: !!GUIDE_HUB[s.id]
        },
        counts: counts,
        totals: {
          files: counts.files, lectures: counts.lectures, lessons: counts.explanations, lessonsCore: lesCore,
          questions: counts.questions, mcq: counts.mcq, tf: counts.tf, written: counts.written, qa: counts.qa || 0,
          quizMcq: counts.quizMcq, quizWritten: counts.quizWritten, guideMcq: counts.guideMcq, guideWritten: counts.guideWritten,
          quizzes: counts.quizBanks, minutes: mins
        }
      };
      out.subjects.push(sub);
      out.totals.files += counts.files; out.totals.lectures += counts.lectures;
      out.totals.tutorials += counts.tutorials; out.totals.labs += counts.labs;
      out.totals.lessons += counts.explanations; out.totals.questions += counts.questions;
      out.totals.mcq += counts.mcq; out.totals.tf += counts.tf; out.totals.written += counts.written; out.totals.qa += (counts.qa || 0);
      out.totals.guideUnits += counts.guideUnits; out.totals.minutes += mins;
      out.totals.quizzes += counts.quizBanks;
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
    if (r || chk) return { key: 'read', label: 'فتحت الشرح', cls: 'st-read', read: true, quiz: false, check: !!chk };
    return { key: 'new', label: 'لم يبدأ', cls: 'st-new', read: false, quiz: false, check: false };
  }
  function subjectProgress(sid) {
    var s = build().subjects.filter(function (x) { return x.id === sid; })[0];
    if (!s) return { read: 0, quiz: 0, total: 0, pct: 0 };
    var read = 0, quiz = 0;
    s.lectures.forEach(function (l) { var st = stateOf(sid, l.n); if (st.read) read++; if (st.quiz) quiz++; });
    return { read: read, quiz: quiz, total: s.lectures.length, pct: s.lectures.length ? Math.round(quiz / s.lectures.length * 100) : 0 };
  }
  /* عدّادات المادة من المفاتيح الحقيقية (بتشمل ملفات مش محاضرات أساسية زي بنك السكشن) */
  function subjectTotals(sid) {
    var sub = build().subjects.filter(function (x) { return x.id === sid; })[0];
    var read = Object.keys((readMap()[sid] || {})).length;
    var prog = progressMap()[sid] || {};
    var quiz = Object.keys(prog).filter(function (k) { return prog[k] && (typeof prog[k] !== 'object' || prog[k].score != null || prog[k] === true); }).length;
    var total = (sub && (sub.counts.lectures || sub.lectures.length)) || Math.max(read, quiz, 1);
    total = Math.max(total, read, quiz);
    return { opened: read, quiz: quiz, total: total };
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
  /* ---------- صيغ الأعداد العربية ---------- */
  function ar(n, one, two, few, many) {
    n = Math.abs(+n || 0);
    if (n === 1) return one;
    if (n === 2) return two;
    var m = n % 100;
    return n + ' ' + (m >= 3 && m <= 10 ? few : many);
  }
  function lecturesCount(n) { return ar(n, 'محاضرة واحدة', 'محاضرتين', 'محاضرات', 'محاضرة'); }
  function counter(done, total) { return done + ' من ' + lecturesCount(total); }

  /* ---------- الخطوة الجاية: قواعد صريحة بالترتيب (مش أوزان) ----------
     ١) امتحان خلال ٣٦ ساعة → المادة دي بس: أخطاء ← محاكاة ← ليلة الامتحان
     ٢) خلال أسبوع → أخطاؤها ← استكمال ← جديد
     ٣) مفيش ضغط → أخطاء مستحقة ← استكمال ← مادة لسه */
  function dueFor(sid) {
    var rv = revMap(), n = 0;
    Object.keys(rv).forEach(function (k) { var x = rv[k]; if (x && x.s === sid && (x.right || 0) < 2) n++; });
    return n;
  }
  function dueForEnglish() {
    try {
      var rv = JSON.parse(localStorage.getItem('en.rev') || '{}') || {}, n = 0;
      Object.keys(rv).forEach(function (k) { if (rv[k] && (rv[k].right || 0) < 2) n++; });
      return n;
    } catch (e) { return 0; }
  }
  function simDoneFor(sid) {
    try {
      var st = JSON.parse(localStorage.getItem('sim:' + sid) || 'null');
      if (st && st.submitted) return true;
      var log = JSON.parse(localStorage.getItem('simlog') || '[]') || [];
      return log.some(function (x) { return x.sid === sid; });
    } catch (e) { return false; }
  }
  function nextStep() {
    var now = Date.now();
    var subs = build().subjects;
    var list = subs.map(function (s) {
      var ex = s.exam ? examStart(s.exam) : null;
      var pr = subjectProgress(s.id);
      var opened = pr.read, quiz = pr.quiz, total = pr.total;
      /* آخر محاضرة اشتغل عليها الطالب في المادة دي (مش آخر نشاط في الموقع كله) */
      var resume = null, bestAt = 0;
      s.lectures.forEach(function (l) {
        var st = stateOf(s.id, l.n);
        if (!st.read && !st.quiz) return;
        var q = quizResult(s.id, l.n);
        var at = Math.max(readAt(s.id, l.n) || 0, (q && q.at) || 0);
        if (!resume || at > bestAt) { bestAt = at; resume = { n: l.n, title: l.title, guide: l.guide, quiz: l.quiz, kind: l.kind }; }
      });
      return {
        id: s.id, name: s.name, accent: s.accent, subject: s,
        examAt: ex, hours: ex ? (ex - now) / 36e5 : 1e9,
        due: dueFor(s.id) + (s.id === 'english' ? dueForEnglish() : 0),
        opened: opened, quiz: quiz, total: total,
        resume: resume, unopened: Math.max(0, total - opened),
        simDone: simDoneFor(s.id), night: s.night, lastHour: s.lastHour, mock: s.mock
      };
    });
    var future = list.filter(function (x) { return x.hours > 0; }).sort(function (a, b) { return a.hours - b.hours; });
    var u = future[0] || list[0];
    if (!u) return null;
    function lessonHrefFor(x) {
      var lec = x.resume || { n: (nextLecture(x.id) || {}).n || '01' };
      return x.subject.lectures.filter(function (l) { return String(l.n) === String(lec.n); })[0] || lec;
    }
    function step(type, x, why) {
      var out = { type: type, sid: x.id, name: x.name, accent: x.accent, why: why, hours: x.hours, examAt: x.examAt };
      if (type === 'mistakes') {
        out.title = 'راجع أخطاءك في ' + x.name;
        out.sub = ar(x.due, 'سؤال واحد مستني مراجعة', 'سؤالين مستنيين مراجعة', 'أسئلة مستنية مراجعة', 'سؤال مستني مراجعة');
        out.href = (IN_PAGES ? '' : 'pages/') + 'review.html';
        out.cta = 'ابدأ المراجعة';
      } else if (type === 'sim') {
        var info = simInfo(x.id);
        out.title = 'محاكاة الفاينل — اختيارية — ' + x.name;
        out.sub = (info ? info.draw + ' سؤال من ' + info.pool + ' متاح' : 'محاكاة على بنك المادة') + ' · إعدادات تدريبية';
        out.href = simHref(x.id);
        out.cta = 'ابدأ المحاكاة';
      } else if (type === 'examNight') {
        out.title = (x.subject.lastHourIsNight ? 'مراجعة ليلة الامتحان — ' : 'ملخص آخر ساعة — ') + x.name;
        out.sub = 'قراءة سريعة، مفيش محتوى جديد';
        out.href = lastHourHref(x.id) || subjectHref(x.id);
        out.cta = 'افتح الملخص';
      } else if (type === 'resume') {
        var lec = lessonHrefFor(x);
        out.title = 'كمّل ' + x.name + ' — ' + (lec.title || ('محاضرة ' + lec.n));
        out.sub = 'كنت واقف هنا · ' + counter(x.quiz, x.total) + ' حليت اختبارها';
        out.href = relPath(lec.guide) || lessonHref(x.id, lec.n);
        out.cta = 'استكمل';
      } else {
        var nx = nextLecture(x.id) || { n: '01' };
        var lec2 = x.subject.lectures.filter(function (l) { return String(l.n) === String(nx.n); })[0] || { n: nx.n, title: '' };
        out.title = 'ابدأ ' + x.name + ' — ' + (lec2.title || ('محاضرة ' + lec2.n));
        out.sub = 'لسه ما فتحتهاش · ' + lecturesCount(x.total) + ' في المادة';
        out.href = relPath(lec2.guide) || lessonHref(x.id, lec2.n);
        out.cta = 'ابدأ';
      }
      return out;
    }

    if (u.hours <= 36) {
      /* قبل الامتحان: المراجعة الأول، والمحاكاة اختيارية (زرار لوحده في الكارت) */
      var why1 = 'امتحانها قرّب';
      if (u.due) return step('mistakes', u, why1);
      if (u.lastHour) return step('examNight', u, why1);
      if (!u.simDone && u.hours > 3) return step('sim', u, why1);
      return step('examNight', u, why1);
    }
    if (u.hours <= 168) {
      var why2 = 'أقرب امتحان عندك';
      if (u.due) return step('mistakes', u, why2);
      if (u.resume) return step('resume', u, why2);
      return step(u.unopened ? 'lesson' : 'sim', u, why2);
    }
    var d1 = list.filter(function (x) { return x.due; })[0];
    if (d1) return step('mistakes', d1, 'ميعاد مراجعتها جه');
    var r1 = list.filter(function (x) { return x.resume; })[0];
    if (r1) return step('resume', r1, 'كنت واقف هنا');
    var n1 = list.filter(function (x) { return x.unopened; })[0];
    if (n1) return step('lesson', n1, 'لسه ما فتحتهاش');
    return step('sim', u, 'ثبّت اللي ذاكرته');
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

    /* يوم الامتحان: مراجعة قصيرة + أخطاء سابقة، والمحاكاة الطويلة اختيارية */
    var todayExam = deadlines().filter(function (d) { return d.type === 'exam' && daysTo(d.date) === 0 && examEnd(d).getTime() > Date.now(); })[0] || null;
    if (todayExam) {
      next = todayExam;
    }
    if (next && daysTo(next.date) === 0) {
      var sx = build().subjects.filter(function (x) { return x.id === next.subject; })[0];
      if (sx) {
        if (rev.pending) {
          tasks.push({
            id: 'review|wrong', kind: 'review', accent: '#FFB020',
            title: 'راجع أخطاءك قبل الامتحان',
            sub: (rev.pending === 1 ? 'سؤال واحد غلطت فيه' : rev.pending + ' سؤال غلطت فيهم') + ' · ١٥ دقيقة مراجعة هادية',
            minutes: 15, href: (IN_PAGES ? '' : 'pages/') + 'review.html', cta: 'افتح المراجعة'
          });
        }
        tasks.push({
          id: 'lasthour|' + sx.id, kind: 'summary', accent: sx.accent,
          title: (sx.lastHourIsNight ? 'مراجعة ليلة الامتحان — ' : 'ملخص آخر ساعة — ') + sx.name,
          sub: 'قراءة سريعة بس، مفيش محتوى جديد · ٢٠ دقيقة',
          minutes: 20, href: lastHourHref(sx.id), cta: 'افتح الملخص'
        });
        if (sx.mock) {
          var drawn2 = sx.mockDraw || Math.min(30, sx.mock.questions);
          tasks.push({
            id: 'mock|' + sx.id, kind: 'mock', accent: sx.accent, optional: true,
            title: 'محاكاة الفاينل — اختيارية — ' + sx.name,
            sub: drawn2 + ' سؤال من ' + (sx.mockPool || sx.mock.questions) + ' متاح · لو عندك وقت زيادة بس',
            minutes: 25, href: simHref(sx.id), cta: 'ابدأ المحاكاة'
          });
        }
        return limit ? tasks.slice(0, limit) : tasks;
      }
    }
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
            href: relPath(l.guide) || (l.lesson ? lessonHref(s.id, l.n) : fileUrl(s.id, l.file)),
            quizHref: l.quiz ? quizHref(s.id, l.n) : null,
            cta: l.lesson ? 'افتح الشرح' : 'افتح الملف'
          });
        });
        if (days <= 3 && s.mock) {
          var drawn = s.mockDraw || Math.min(30, s.mock.questions);
          tasks.push({
            id: 'mock|' + s.id, kind: 'mock', accent: s.accent,
            title: 'محاكاة الفاينل — ' + s.name,
            sub: drawn + ' سؤال من ' + (s.mockPool || s.mock.questions) + ' متاح للمحاكاة · إعدادات تدريبية',
            minutes: 40, href: simHref(s.id), cta: 'ابدأ المحاكاة'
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
          minutes: l.minutes, href: l.guide || (l.lesson ? lessonHref(s.id, l.n) : fileUrl(s.id, l.file)),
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

  /* فحص الأعداد المعروضة مقابل المحسوبة — بيرجّع {ok, mismatches} */
  function verify() {
    var bad = [];
    var idx = contentIndex();
    var b = build();
    if (!idx) return { ok: false, mismatches: ['content-index.js مش محمّل'] };
    var t = idx.totals;
    if (b.totals.files !== t.files) bad.push('الملفات: معروض ' + b.totals.files + ' · محسوب ' + t.files);
    if (b.totals.questions !== t.questions) bad.push('الأسئلة: معروض ' + b.totals.questions + ' · محسوب ' + t.questions);
    if (b.totals.lessons !== t.explanations) bad.push('الشروحات: معروض ' + b.totals.lessons + ' · محسوب ' + t.explanations);
    if (b.subjects.length !== t.subjects) bad.push('المواد: معروض ' + b.subjects.length + ' · محسوب ' + t.subjects);
    var st = document.getElementById('stats');
    if (st) {
      var txt = st.textContent.replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); });
      [t.subjects, t.files, t.questions, t.explanations].forEach(function (n) {
        if (txt.indexOf(String(n)) === -1) bad.push('الرئيسية: الرقم ' + n + ' مش ظاهر في شريط الأعداد');
      });
    }
    var root = document.getElementById('subject');
    if (root) {
      var sub = b.subjects.filter(function (x) { return x.id === root.dataset.subject; })[0];
      var pills = [].map.call(document.querySelectorAll('.sh-meta .pill'), function (x) { return x.textContent; }).join(' ');
      if (sub) {
        var c = sub.counts;
        if (pills.indexOf(String(c.files)) === -1) bad.push('صفحة المادة: عدد الملفات ' + c.files + ' مش ظاهر');
        if (pills.indexOf(String(sub.totals.questions)) === -1) bad.push('صفحة المادة: عدد الأسئلة ' + sub.totals.questions + ' مش ظاهر');
      }
    }
    return { ok: !bad.length, mismatches: bad };
  }

  window.HUB = {
    verify: verify,
    LS: LS, NAV: NAV, NAV_MORE: NAV_MORE, renderNav: renderNav, currentId: currentId,
    href: hrefOf, inPages: IN_PAGES,
    subjById: subjById, examFor: examFor, nextExam: nextExam, examStart: examStart, examEnd: examEnd,
    daysTo: daysTo, fmtDate: fmtDate, fmtTime: fmtTime, humanLeft: humanLeft,
    ar: ar, lecturesCount: lecturesCount, counter: counter,
    build: build, updates: updates,
    subjectHref: subjectHref, lessonHref: lessonHref, quizHref: quizHref, examHref: examHref, simHref: simHref, fileUrl: fileUrl,
    lastHourHref: lastHourHref,
    KIND_LABEL: KIND_LABEL,
    study: {
      stateOf: stateOf, quizResult: quizResult, readAt: readAt, reviewCount: reviewCount,
      subjectProgress: subjectProgress, lastActivity: lastActivity, nextLecture: nextLecture,
      reviewStats: reviewStats, todayTasks: todayTasks, markQuiz: markQuiz, markRead: markRead, markCheck: markCheck,
      nextStep: nextStep, dueFor: dueFor, dueForEnglish: dueForEnglish, simDoneFor: simDoneFor, subjectTotals: subjectTotals
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderNav);
  else renderNav();
})();
