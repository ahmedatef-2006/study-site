#!/usr/bin/env node
/* ===== مولّد فهرس المحتوى =====
   بيقرا ملفات المحتوى الحقيقية (data.js · quizzes.js · lessons.js · بنوك الشرح · بنك ملف IT)
   ويطلع assets/js/content-index.js: كل رقم معروض على الموقع بيتحسب من هنا.
   التشغيل:  node scripts/build-content-index.js
   الفحص:    node scripts/check-content.js   (بيفشل لو الملف قديم أو الأرقام متعارضة) */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(ROOT, p));

/* ---------- تحميل بيانات الموقع في بيئة معزولة ---------- */
function loadSite() {
  const files = ['assets/js/data.js', 'assets/js/quizzes.js', 'assets/js/lessons.js', 'assets/js/it/bank.js'];
  for (const f of fs.readdirSync(path.join(ROOT, 'assets/js/en')).sort()) {
    if (/\.js$/.test(f) && f !== 'app.js') files.push('assets/js/en/' + f);
  }
  for (const dir of ['prog', 'data', 'it', 'math', 'ppc']) {
    for (const f of fs.readdirSync(path.join(ROOT, 'assets/js', dir)).sort()) {
      if (/^lec-.*\.js$/.test(f)) files.push('assets/js/' + dir + '/' + f);
    }
  }
  const src = 'var window = globalThis;\n' + files.map(read).join('\n;\n');
  const ctx = { console };
  vm.createContext(ctx);
  vm.runInNewContext(src + `
    ;globalThis.__SITE = {
      SUBJECTS: SUBJECTS, QUIZZES: QUIZZES, LESSONS: LESSONS, DEADLINES: DEADLINES,
      PROG: window.PROG || {}, DATA: window.DATA || {}, IT: window.IT || {},
      MATH: window.MATH || {}, PPC: window.PPC || {},
      IT_BANK: window.IT_BANK || [], EN: window.EN || {}
    };`, ctx);
  return ctx.__SITE;
}

/* ---------- بنوك JSON مستقلة (بيانات + كود عرض في نفس الملف) ----------
   بعض البنوك الجديدة (زي بنك الرياضة) بتعرّف window.X = { ... } وبعدها كود DOM.
   بنقرا الجزء البياناتي بس بـJSON.parse عشان منشغّلش كود الصفحة في الـvm. */
function loadJsonBank(file, globalName) {
  const src = read(file);
  const re = new RegExp('window\\.' + globalName + '\\s*=\\s*');
  const m = re.exec(src);
  if (!m) return null;
  let i = m.index + m[0].length;
  if (src[i] !== '{') return null;
  let depth = 0, inStr = false, esc = false, end = -1;
  for (let j = i; j < src.length; j++) {
    const ch = src[j];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') { inStr = true; continue; }
    if (ch === '{' || ch === '[') depth++;
    else if (ch === '}' || ch === ']') { depth--; if (depth === 0) { end = j; break; } }
  }
  if (end < 0) return null;
  try { return JSON.parse(src.slice(i, end + 1)); } catch (e) { return null; }
}

/* بنوك إضافية: ملف · المتغير · المادة · النوع · اسم المصدر */
const JSON_BANKS = [
  { file: 'assets/js/math/bank.js', global: 'MATH_BANK', subject: 'math', kind: 'qa', src: 'mathbank' }
];

/* ---------- قرارات الأسئلة المتشابهة (مراجعة سؤالًا بسؤال) ----------
   البصمة بتقارن نص السؤال بس. القايمة دي للأسئلة اللي نصها متطابق لكنها أسئلة مختلفة فعلًا
   (الفرق في العملية الرياضية أو في القطعة أو في الجملة اللي بيتسأل عنها)، فبتتحسب منفصلة.
   أي زوج مش في القايمة بيتحسب مرة واحدة لأنه نفس السؤال بصياغة تانية. */
const KEEP_SEPARATE = {
  'math/09#5|math/09#8': 'جمع مقابل ضرب: (2+3i)+(1−4i) مش (2+3i)(1−4i)',
  'math/guide-07#11|math/guide-07#12': 'Δ₁ مقابل Δ₂ — قيم مختلفة',
  'math/guide-09#8|math/guide-09#9': 'z+z̄ مقابل z−z̄ — ناتج مختلف',
  'math/guide-09#4|math/guide-09#11': 'i² مقابل i³ — ناتج مختلف',
  'math/09#5|math/guide-09#14': '(2+3i)+(1−4i) مقابل (2+3i)(1+4i) — سؤال مختلف',
  'english/exam-bank#20|english/exam-bank#23': 'نفس الصيغة «Choose the correct sentence» لجملتين مختلفتين',
  'english/reading-r2#2|english/reading-r5#2': '«The passage is mainly about» لقطعتين مختلفتين',
  'english/exam-bank#14|english/reading-r5#5': '«most academic» على جمل مختلفة',
  'english/reading-r3#5|english/reading-r6#5': '«nonacademic» على جمل مختلفة'
};

/* ---------- توحيد نص السؤال للمقارنة ---------- */
function norm(t) {
  return String(t == null ? '' : t)
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[^\u0621-\u064A0-9a-zA-Z ]/g, ' ')
    .replace(/\s+/g, ' ').trim().toLowerCase();
}

/* ---------- تصنيف نوع السؤال ---------- */
function typeOf(q) {
  if (!q) return null;
  var t = String(q.t || q.type || '').toLowerCase();
  if (t === 'short') return 'short';
  if (t === 'written') return 'written';
  if (/true|false|tf|صح|غلط/.test(t)) return 'tf';
  if (Array.isArray(q.answers) && !Array.isArray(q.o)) return 'written';
  if (Array.isArray(q.o) && q.o.length === 2) {
    var opts = q.o.map(function (x) { return String(x).trim().toLowerCase(); });
    if (opts.indexOf('true') > -1 && opts.indexOf('false') > -1) return 'tf';
  }
  if (Array.isArray(q.o) && q.o.length > 1) return 'mcq';
  return 'written';
}

/* ---------- خريطة الترقيم الرسمي ----------
   data.js بيرقّم الملفات (وفيهم توتوريال ولاب)، والدليل بيرقّم الوحدات.
   الجدول ده بيوصل الاتنين: مفتاح = n في data.js، القيمة = رقم الوحدة في الدليل. */
const UNIT_MAP = {
  data: { '01': 1, '02': 2, '04': 3, '05': 4, '06': 5, '06b': 6, '07': 7 },
  it: { '01': 1, '02': 2, '05': 5, '06': 6, '07': 8 },
  programming: { '01': 1, '02': 2, '03': 3, '04': 4, '05': 5, '06': 6, '07': 7, '08': 8 },
  /* الرياضة: ملفات الدكتور مرقّمة ١–١١، ووحدات الشرح ١–٩. الربط بالعنوان بس (ملف ٠٢ وملفات
     الأوراق ٠٥/٠٦ مش مربوطة لأن العنوان مش مطابق لوحدة). */
  math: { '01': 1, '03': 3, '04': 4, '07': 7, '08': 8, '09': 9, '10': 5, '11': 6 },
  /* PP&C: ٠٢ و٠٥ عناوينهم مختلفة عن وحدات الشرح، فمش مربوطين */
  ppcs: { '01': 1, '03': 3, '04': 4 }
};
const GUIDE_PREFIX = { data: 'data', it: 'it', programming: 'prog', math: 'math', ppcs: 'ppc' };

const KIND_OF = [
  ['توتوريال', 'tutorial'], ['سكشن', 'section'], ['لاب', 'lab'], ['تمارين', 'sheet'],
  ['ملخص', 'summary'], ['مراجعة', 'summary'], ['كويز', 'quiz'], ['امتحان', 'mock'],
  ['تسليم', 'assignment'], ['داتا سيت', 'dataset'], ['مرجع', 'reference'],
  ['كتاب', 'book'], ['تدريب', 'drill'], ['محاضرة', 'lecture']
];
function kindOf(meta) {
  const m = String(meta || '');
  for (const [ar, en] of KIND_OF) if (m.indexOf(ar) > -1) return en;
  return 'lecture';
}

/* ---------- بناء الفهرس ---------- */
function build() {
  const S = loadSite();
  const guideBanks = { programming: S.PROG, data: S.DATA, it: S.IT, math: S.MATH, ppcs: S.PPC };
  const guideIndex = { programming: S.PROG_INDEX, data: S.DATA_INDEX, it: S.IT_INDEX };
  const out = { subjects: {}, totals: {}, duplicates: [] };
  const seenQ = new Map();
  out.typeConflicts = out.typeConflicts || [];
  out.keptSeparate = out.keptSeparate || [];
  out.duplicatesExact = out.duplicatesExact || [];          // نسخة مطابقة: نفس النص + نفس الإجابة
  const totals = {
    subjects: 0, files: 0, lectures: 0, tutorials: 0, labs: 0, sheets: 0, summaries: 0, other: 0,
    explanations: 0, guideUnits: 0, quizBanks: 0, quizMcq: 0, quizWritten: 0,
    guideMcq: 0, guideWritten: 0, pdfBank: 0, englishBank: 0, mathBank: 0, uniqueMcq: 0, uniqueTf: 0, uniqueWritten: 0, uniqueQa: 0
  };

  /* قاعدة التكرار المعتمدة:
     - بصمة السؤال = نص مطبّع + المادة (subject) — نفس النص في مادتين مختلفتين مش تكرار.
     - كل سؤالين بنفس النص المطبّع في نفس المادة بيتحسبوا مرة واحدة (عشان الطالب مياخدهمش مرتين).
     - duplicates = نفس النص بخيارات أو إجابة مختلفة (١٧ حالة) — دي اللي بتتحسب "مكرر" في التقرير.
     - duplicatesExact = نفس النص + نفس الإجابة + نفس عدد الخيارات (٦ حالات) — نسخة مطابقة. */
  const optSig = (q) => {
    if (!q || !Array.isArray(q.o)) return '';
    const opts = q.o.map((x) => String(x == null ? '' : x).trim().toLowerCase()).sort().join('|');
    const ans = typeof q.a === 'number' && q.o[q.a] != null ? norm(q.o[q.a]) : '';
    return opts + '#' + ans + '#' + (typeof q.a === 'number' ? 'choice' : 'text') + '#' + q.o.length;
  };
  const addQuestion = (subject, where, text, kind, bucket, src, q) => {
    const k = subject + '\u0001' + norm(text);
    if (!norm(text)) return false;
    const sig = optSig(q);
    if (seenQ.has(k)) {
      const prev = seenQ.get(k);
      /* زوج مختلف فعلًا: يتحسب سؤال جديد ويسجّل في keptSeparate بسبب */
      const pairKey = prev.where + '|' + where;
      if (KEEP_SEPARATE[pairKey] || KEEP_SEPARATE[where + '|' + prev.where]) {
        out.keptSeparate = out.keptSeparate || [];
        out.keptSeparate.push({ subject, first: prev.where, again: where, reason: KEEP_SEPARATE[pairKey] || KEEP_SEPARATE[where + '|' + prev.where], text: String(text).slice(0, 90) });
        seenQ.set(k + '\u0002' + where, { where, kind, sig });
        if (bucket) {
          const t2 = kind === 'tf' ? 'tf' : (kind === 'written' || kind === 'short') ? 'written' : kind === 'qa' ? 'qa' : 'mcq';
          if (t2 === 'tf') bucket.uniqueTf++;
          else if (t2 === 'written') bucket.uniqueWritten++;
          else if (t2 === 'qa') bucket.uniqueQa++;
          else bucket.uniqueMcq++;
          if (kind === 'short') bucket.uniqueShort++;
          const bs = bucket.sources[src || 'other'] = bucket.sources[src || 'other'] || { mcq: 0, tf: 0, written: 0, qa: 0 };
          bs[t2]++;
        }
        return true;
      }
      /* نفس السؤال بنوعين مختلفين = عدّ مزدوج محتمل — بنسجّله ونحسبه مرة واحدة بالنوع الأول */
      if (prev.kind !== kind) {
        out.typeConflicts.push({ subject, text: String(text).slice(0, 90), first: prev.where, firstKind: prev.kind, again: where, againKind: kind });
        return false;
      }
      const pa = prev.sig.split('#'), pb = sig.split('#');
      const sameOpts = pa[0] === pb[0], sameAns = pa[1] === pb[1] && pa[1] !== '', sameCount = pa[3] === pb[3];
      const rec = { subject, first: prev.where, again: where, kind, sameOpts, sameAns, sameCount, text: String(text).slice(0, 90) };
      /* duplicates = نفس النص بخيارات/إجابة مختلفة (بيتحسب مرة واحدة)
         duplicatesExact = نفس النص + نفس الإجابة + نفس عدد الخيارات (نسخة مطابقة) */
      if (sameAns && sameCount) out.duplicatesExact.push(rec); else out.duplicates.push(rec);
      return false;
    }
    seenQ.set(k, { where, kind, sig });
    if (bucket) {
      const t = kind === 'tf' ? 'tf' : (kind === 'written' || kind === 'short') ? 'written' : kind === 'qa' ? 'qa' : 'mcq';
      if (t === 'tf') bucket.uniqueTf++;
      else if (t === 'written') bucket.uniqueWritten++;
      else if (t === 'qa') bucket.uniqueQa++;
      else bucket.uniqueMcq++;
      if (kind === 'short') bucket.uniqueShort++;
      const bySrc = bucket.sources[src || 'other'] = bucket.sources[src || 'other'] || { mcq: 0, tf: 0, written: 0, qa: 0 };
      bySrc[t]++;
    }
    return true;
  };

  for (const s of S.SUBJECTS) {
    const sub = { id: s.id, name: s.name, units: [], guideOnly: [], counts: {}, questions: {} };
    const c = {
      files: 0, lectures: 0, tutorials: 0, labs: 0, sheets: 0, summaries: 0, other: 0,
      explanations: 0, guideUnits: 0, quizBanks: 0, quizMcq: 0, quizWritten: 0,
      guideMcq: 0, guideWritten: 0, pdfBank: 0, englishBank: 0, mathBank: 0,
      uniqueMcq: 0, uniqueTf: 0, uniqueWritten: 0, uniqueShort: 0, uniqueQa: 0, sources: {}
    };
    const map = UNIT_MAP[s.id] || {};
    const prefix = GUIDE_PREFIX[s.id] || null;

    /* ملفات المادة من data.js */
    s.lectures.forEach((l) => {
      const kind = kindOf(l.meta);
      const L = S.LESSONS[s.id + ':' + l.n];
      const hasLesson = !!(L && !L.needs_input && (L.concepts || []).length);
      const bank = (S.QUIZZES[s.id] || {})[l.n] || [];
      const quizMcq = bank.filter((q) => q.t !== 'short').length;
      const quizWritten = bank.filter((q) => q.t === 'short').length;
      const unit = map[l.n] || null;
      const guideHref = (prefix && unit) ? 'pages/' + prefix + '-' + String(unit).padStart(2, '0') + '.html' : null;
      c.files++;
      if (kind === 'lecture') c.lectures++;
      else if (kind === 'tutorial') c.tutorials++;
      else if (kind === 'lab') c.labs++;
      else if (kind === 'sheet' || kind === 'drill') c.sheets++;
      else if (kind === 'summary') c.summaries++;
      else c.other++;
      if (hasLesson) c.explanations++;
      if (bank.length) c.quizBanks++;
      c.quizMcq += quizMcq; c.quizWritten += quizWritten;
      bank.forEach((q, i) => {
        addQuestion(s.id, s.id + '/' + l.n + '#' + i, q.q, typeOf(q), c, 'quizzes', q);
      });
      sub.units.push({
        n: l.n, unit, title: l.title, kind, file: l.file,
        guide: guideHref && exists(guideHref) ? guideHref : null,
        lesson: hasLesson, quiz: bank.length, quizMcq, quizWritten
      });
    });
    (s.extra || []).forEach((e) => {
      const kind = kindOf(e.meta);
      c.files++;
      if (kind === 'summary') c.summaries++; else c.other++;
    });

    /* بنك صفحات الشرح + الوحدات اللي ملهاش ملف في data.js */
    const bank = guideBanks[s.id];
    if (bank) {
      const unitsWithFile = new Set(sub.units.map((u) => u.unit).filter(Boolean));
      Object.keys(bank).sort().forEach((n) => {
        const L = bank[n];
        c.guideUnits++;
        (L.mcq || []).forEach((q, i) => {
          addQuestion(s.id, s.id + '/guide-' + n + '#' + i, q.q, typeOf(q), c, 'guide', q);
          c.guideMcq++;
        });
        (L.written || []).forEach((w, i) => {
          const text = w.q || w.title || w.prompt || '';
          addQuestion(s.id, s.id + '/guide-' + n + '/w' + i, text, 'written', c, 'guide', w);
          c.guideWritten++;
        });
        const unitNo = +n;
        if (!unitsWithFile.has(unitNo)) {
          const href = 'pages/' + (GUIDE_PREFIX[s.id] || s.id) + '-' + n + '.html';
          sub.guideOnly.push({ unit: unitNo, title: L.title || '', href: exists(href) ? href : null, mcq: (L.mcq || []).length });
        }
      });
    }

    /* بنك ملف IT (١٢٠ سؤال من ملف الدكتور) */
    if (s.id === 'it' && Array.isArray(S.IT_BANK) && S.IT_BANK.length) {
      c.pdfBank = S.IT_BANK.length;
      S.IT_BANK.forEach((q, i) => {
        addQuestion('it', 'it/pdf-bank#' + i, q.q, typeOf(q), c, 'pdf', q);
      });
    }

    /* بنوك JSON إضافية (بنك الرياضة ١٥٧ سؤال سؤال/إجابة وأي بنك جديد بنفس الشكل) */
    JSON_BANKS.filter((b) => b.subject === s.id).forEach((b) => {
      const data = loadJsonBank(b.file, b.global);
      if (!data || !Array.isArray(data.sections)) return;
      let n = 0;
      data.sections.forEach((sec) => {
        (sec.items || []).forEach((it) => {
          if (!it || !it.q) return;
          n++;
          const where = b.file.split('/').pop().replace('.js', '') + '/s' + (sec.n || '') + '#' + (it.n || n);
          addQuestion(s.id, where, it.q, b.kind, c, b.src, null);
        });
      });
      c.mathBank = n;
      if (data.total && data.total !== n) out.warnings.push('بنك ' + b.file + ': total مكتوب ' + data.total + ' والمقروء ' + n);
    });

    /* بنك قسم الإنجليزي (assets/js/en): امتحان + ١٥ سؤال + قطع قراءة + كويزات الدروس */
    if (s.id === 'english' && S.EN) {
      const E = S.EN;
      const enSub = { uniqueMcq: 0, uniqueTf: 0, uniqueWritten: 0 };
      let before = 0;
      const push = (where, q, i) => {
        if (!q || !q.q) return;
        before++;
        addQuestion('english', where + '#' + i, q.q, typeOf(q), c, 'english', q);
      };
      (E.examBank || []).forEach((q, i) => push('english/exam-bank', q, i));
      (E.q15 || []).forEach((q, i) => push('english/review-15', q, i));
      (E.reading || []).forEach((r) => (r.qs || []).forEach((q, i) => push('english/reading-' + r.id, q, i)));
      (E.lessons || []).forEach((l) => (l.quiz || []).forEach((q, i) => push('english/lesson-' + l.n, q, i)));
      c.englishBank = before;
    }

    sub.counts = c;
    sub.questions = {
      total: c.uniqueMcq + c.uniqueTf + c.uniqueWritten + (c.uniqueQa || 0),
      mcq: c.uniqueMcq,
      tf: c.uniqueTf,
      written: c.uniqueWritten,
      short: c.uniqueShort || 0,
      qa: c.uniqueQa || 0
    };
    out.subjects[s.id] = sub;
    totals.subjects++;
    for (const k of Object.keys(c)) if (k in totals) totals[k] += c[k];
  }

  /* ---------- أسئلة المحاكاة المتخصصة (نفس قواعد صفحات exam-english/exam-programming) ----------
     بنحسبها هنا عشان الرئيسية وخطة المذاكرة يعرضوا نفس رقم الصفحة، مش رقم تاني. */
  const S2 = S;
  function simPool(list, filter) {
    const seen = new Set();
    let n = 0;
    list.forEach((q) => {
      if (!q || !q.q || !Array.isArray(q.o) || q.o.length < 2 || typeof q.a !== 'number') return;
      if (q.o.some((o) => !String(o == null ? '' : o).trim())) return;
      if (filter && !filter(q)) return;
      const k = norm(q.q);
      if (!k || seen.has(k)) return;
      seen.add(k); n++;
    });
    return n;
  }
  out.sim = {};
  {
    const E = S.EN || {};
    const enList = [];
    ((S.QUIZZES || {}).english || {})['12'] && ((S.QUIZZES || {}).english || {})['12'].forEach((q) => enList.push(q));
    (E.reading || []).forEach((r) => (r.qs || []).forEach((q) => enList.push(q)));
    (E.examBank || []).forEach((q) => { if (String(q.type || '').toLowerCase() === 'tf' || /^true or false/i.test(String(q.q || ''))) enList.push(q); });
    out.sim.english = { draw: 60, minutes: 60, pool: simPool(enList) };
    const prList = [];
    const QB = (S.QUIZZES || {}).programming || {};
    Object.keys(QB).sort().forEach((l) => (QB[l] || []).forEach((q) => { if (q && q.t !== 'short') prList.push(q); }));
    Object.keys(S.PROG || {}).sort().forEach((n) => (S.PROG[n].mcq || []).forEach((q) => prList.push(q)));
    out.sim.programming = { draw: 40, minutes: 60, pool: simPool(prList) };
  }
  totals.sim = out.sim;

  totals.uniqueMcq = 0; totals.uniqueTf = 0; totals.uniqueWritten = 0; totals.uniqueShort = 0; totals.uniqueQa = 0; totals.sources = {};
  Object.values(out.subjects).forEach((s) => {
    totals.uniqueMcq += s.questions.mcq; totals.uniqueTf += s.questions.tf; totals.uniqueWritten += s.questions.written;
    totals.uniqueShort += (s.questions.short || 0);
    totals.uniqueQa += (s.questions.qa || 0);
    Object.entries(s.counts.sources || {}).forEach(([src, m]) => {
      const agg = totals.sources[src] = totals.sources[src] || { mcq: 0, tf: 0, written: 0 };
      agg.mcq += m.mcq || 0; agg.tf += m.tf || 0; agg.written += m.written || 0; agg.qa = (agg.qa || 0) + (m.qa || 0);
    });
  });
  totals.questions = totals.uniqueMcq + totals.uniqueTf + totals.uniqueWritten + totals.uniqueQa;
  totals.typeConflicts = (out.typeConflicts || []).length;
  totals.duplicates = (out.duplicates || []).length;
  totals.duplicatesExact = (out.duplicatesExact || []).length;
  totals.keptSeparate = (out.keptSeparate || []).length;
  out.totals = totals;
  return out;
}

function render(index) {
  return '/* ملف مولّد من scripts/build-content-index.js — متعدّلش بإيد. */\n' +
    'window.CONTENT_INDEX = ' + JSON.stringify(index, null, 1) + ';\n';
}

if (require.main === module) {
  const index = build();
  const body = render(index);
  const target = path.join(ROOT, 'assets/js/content-index.js');
  if (process.argv.includes('--print')) {
    process.stdout.write(body);
  } else {
    fs.writeFileSync(target, body);
    const t = index.totals;
    console.log('wrote assets/js/content-index.js');
    console.log('subjects', t.subjects, '| files', t.files, '| lectures', t.lectures, '| tutorials', t.tutorials, '| labs', t.labs);
    console.log('explanations', t.explanations, '| guide units', t.guideUnits);
    console.log('questions unique', t.questions, '(mcq', t.uniqueMcq, '+ tf', t.uniqueTf, '+ written', t.uniqueWritten, 'منها إجابة قصيرة', t.uniqueShort, '+ qa', t.uniqueQa, ')');
  console.log('by source', JSON.stringify(t.sources));
  console.log('type conflicts', t.typeConflicts);
    console.log('duplicates found', index.duplicates.length);
  }
}

module.exports = { build, norm, render };
