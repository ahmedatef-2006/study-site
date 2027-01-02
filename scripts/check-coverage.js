#!/usr/bin/env node
/* فحص التغطية + قرارات الأسئلة المتشابهة
   - كل محاضرة: شرح + بنك أسئلة + صفحة دليل (لو ليها)
   - كل مادة: ليلة الامتحان + آخر ساعة + محاكاة
   - الأسئلة الـ٢١ المتشابهة: قرار لكل واحدة وسبب
   التشغيل: node scripts/check-coverage.js            (تقرير)
            node scripts/check-coverage.js --json     (JSON) */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
global.window = {};
require(path.join(ROOT, 'assets/js/content-index.js'));
const CI = global.window.CONTENT_INDEX;

const NIGHT = { data:'pages/data-exam.html', it:'pages/it-exam.html', math:'pages/math-exam.html', ppcs:'pages/ppc-exam.html', programming:'pages/prog-exam.html', english:'pages/en-exam.html' };
const LASTHOUR = { english:'pages/en-last.html', programming:'pages/prog-last.html', it:'pages/it-last.html', ppcs:'pages/ppc-last.html', data:'pages/data-exam.html', math:'pages/math-exam.html' };
const exists = (p) => fs.existsSync(path.join(ROOT, p));

const coverage = { subjects: [], gaps: [] };
for (const [sid, s] of Object.entries(CI.subjects)) {
  const row = { id: sid, lectures: s.units.length, withGuide: 0, withQuiz: 0, missingQuiz: [], missingGuide: [], night: !!NIGHT[sid] && exists(NIGHT[sid]), lastHour: !!LASTHOUR[sid] && exists(LASTHOUR[sid]) };
  s.units.forEach((u) => {
    if (u.guide) row.withGuide++; else row.missingGuide.push(u.n);
    if (u.quiz) row.withQuiz++; else row.missingQuiz.push(u.n);
  });
  (s.guideOnly || []).forEach((g) => { if (!g.href) coverage.gaps.push(`${sid}: وحدة شرح ${g.unit} بدون صفحة`); });
  if (!row.night) coverage.gaps.push(`${sid}: مفيش صفحة ليلة امتحان`);
  if (!row.lastHour) coverage.gaps.push(`${sid}: مفيش صفحة آخر ساعة`);
  /* ملف زي data:06b هو تكملة للمحاضرة 06 اللي ليها بنك — مش محاضرة ناقصة تدريب */
  row.coveredByBase = [];
  row.realMissing = row.missingQuiz.filter((n) => {
    if (/b$/.test(String(n)) && s.units.some((u) => String(u.n) === String(n).replace(/b$/, '') && u.quiz)) {
      row.coveredByBase.push(n);
      return false;
    }
    return true;
  });
  row.realMissing.forEach((n) => coverage.gaps.push(`${sid}: محاضرة ${n} بدون بنك أسئلة مستقل`));
  coverage.filesWithoutBank = (coverage.filesWithoutBank || []).concat(row.realMissing.map((n) => sid + ':' + n));
  coverage.coveredByBase = (coverage.coveredByBase || []).concat(row.coveredByBase.map((n) => sid + ':' + n));
  coverage.subjects.push(row);
}

/* قرارات الأسئلة المتشابهة — مراجعة فردية (النص واحد، الخيارات/الصياغة مختلفة) */
const DUP_REASONS = {
  'programming/05#2|programming/guide-05#8': 'break: نفس المفهوم بصياغة وخيارات مختلفة — يُحتسب مرة واحدة والاتنين يفضلوا في المحتوى',
  'programming/05#9|programming/guide-05#9': 'continue: نفس المفهوم بصياغة مختلفة — يُحتسب مرة واحدة',
  'programming/06#1|programming/guide-06#5': 'return: نفس المفهوم بصياغة مختلفة — يُحتسب مرة واحدة',
  'programming/07#5|programming/guide-07#8': 'read(): نفس المفهوم بصياغة مختلفة — يُحتسب مرة واحدة',
  'programming/07#7|programming/guide-07#25': 'writelines(): نفس المفهوم بصياغة مختلفة — يُحتسب مرة واحدة',
  'data/guide-03#1|data/guide-04#1': 'garbage in, garbage out: نفس المفهوم بصياغة مختلفة — يُحتسب مرة واحدة',
  'it/01#6|it/guide-01#6': 'Byte = 8 bits: نفس السؤال بخيارات مختلفة — يُحتسب مرة واحدة',
  'english/08#2|english/12#42': 'analyze: نفس المعنى بصياغة مختلفة — يُحتسب مرة واحدة',
  'english/08#4|english/12#47': 'operating system: نفس المعنى بصياغة مختلفة — يُحتسب مرة واحدة',
  'english/exam-bank#41|english/review-15#10': 'صح/غلط Superintelligent AI: نفس النص ونفس الإجابة بعدد خيارات مختلف — يُحتسب مرة واحدة',
  'english/exam-bank#42|english/review-15#11': 'صح/غلط دقة نتائج AI: نفس النص ونفس الإجابة بعدد خيارات مختلف — يُحتسب مرة واحدة',
  'english/exam-bank#43|english/review-15#14': 'صح/غلط «repeated the experiment again»: نفس النص ونفس الإجابة — يُحتسب مرة واحدة'
};

/* قرارات الأسئلة المتشابهة */
const kept = (CI.keptSeparate || []).map((k) => ({
  subject: k.subject, text: k.text, first: k.first, again: k.again,
  decision: 'يتحسب سؤالين منفصلين', reason: k.reason
}));
const decisions = (CI.duplicates || []).map((d, i) => {
  let decision, reason;
  if (d.sameAns && d.sameCount) {
    decision = 'يُحتسب مرة واحدة (نسخة مطابقة)';
    reason = 'نفس النص ونفس الإجابة ونفس عدد الخيارات — تكرار حقيقي، مش محتاج تعديل في المحتوى';
  } else if (d.sameAns && !d.sameCount) {
    decision = 'يتحفظ الاتنين';
    reason = 'نفس الإجابة بس عدد الخيارات مختلف — البدائل مختلفة، فالسؤال بيقيس نفس المفهوم بشكلين';
  } else if (!d.sameAns) {
    decision = 'يتحفظ الاتنين — يحتاج مراجعة بشرية';
    reason = 'نفس النص بإجابة مختلفة: ممكن يكون سؤال «أي العبارات صح» بيلف على خيار مختلف، أو تعارض حقيقي في المفتاح';
  } else {
    decision = 'يتحفظ الاتنين';
    reason = 'الخيارات مختلفة فالمعنى مختلف';
  }
  const custom = DUP_REASONS[d.first + '|' + d.again] || DUP_REASONS[d.again + '|' + d.first];
  if (custom) { reason = custom; decision = 'يُحتسب مرة واحدة'; }
  return { n: i + 1, subject: d.subject, text: d.text, first: d.first, again: d.again, kind: d.kind, sameAns: d.sameAns, sameCount: d.sameCount, sameOpts: d.sameOpts, decision, reason };
});

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ coverage, decisions, kept }, null, 1));
} else {
  console.log('== تغطية المحاضرات ==');
  coverage.subjects.forEach((r) => {
    console.log(`${r.id.padEnd(12)} محاضرات ${String(r.lectures).padStart(2)} · بصفحة شرح ${String(r.withGuide).padStart(2)} · ببنك أسئلة ${String(r.withQuiz).padStart(2)} · ليلة امتحان ${r.night?'✓':'✗'} · آخر ساعة ${r.lastHour?'✓':'✗'}`);
  });
  console.log('\n== فجوات ==');
  console.log(coverage.gaps.length ? coverage.gaps.join('\n') : 'مفيش فجوات');
  const filesNoBank = coverage.filesWithoutBank || [];
  console.log('\nمحاضرات بدون بنك مستقل: ' + filesNoBank.length + ' — ' + filesNoBank.join(' · '));
  if ((coverage.coveredByBase || []).length) {
    console.log('ملفات بتستخدم بنك المحاضرة الأساسية (مش ناقصة تدريب): ' + coverage.coveredByBase.join(' · '));
  }
  console.log('\n== أسئلة مختلفة بنفس النص — بتتحسب منفصلة (' + kept.length + ') ==');
  kept.forEach((k, i) => console.log(`${i + 1}. [${k.subject}] ${k.text.slice(0, 60)} → ${k.reason}`));
  console.log('\n== أسئلة متشابهة — بتتحسب مرة واحدة (' + decisions.length + ') ==');
  decisions.forEach((d) => console.log(`${d.n}. [${d.subject}] ${d.text.slice(0, 50)} → ${d.decision} — ${d.reason}`));
}
